// App shell: hash routing, rendering, and wiring between UI and the core engine.
// Deliberately framework-free (no build-time deps) so it runs as a PWA and inside
// a Capacitor WebView unchanged. Swap for a framework later if it earns its keep.

import { buildIndex, type ContentIndex } from "../core/content.js";
import { DAY_MS } from "../core/memory.js";
import { dayKey, deckSettingsFor, defaultDeckSettings, Scheduler } from "../core/scheduler.js";
import { planSession, Session, type Step } from "../core/session.js";
import {
  benchmarkHistory,
  buildTest,
  depthQueue,
  KnowledgeTest,
  summarize,
  type Confidence,
  type Outcome,
  type TestAnswer,
  type TestKind,
  type TestRecord,
} from "../core/benchmark.js";
import {
  activity,
  addDays,
  allGoalProgress,
  checkinDue,
  coachingSnapshot,
  goalStreak,
  newTopicGoal,
  nudges,
  recentlyLearned,
  weakSpots,
  weekStart,
  weekStatus,
  type TopicGoalProgress,
} from "../core/goals.js";
import { calibration, deckProgress, forecast, streak } from "../core/stats.js";
import {
  ActiveClock,
  addTime,
  dailyTime,
  fmtDuration,
  GENERAL,
  LEVEL_LABEL,
  subjects,
  timeBySubject,
  timeSnapshot,
  timeWindow,
  understanding,
  type DayTime,
  type Understanding,
} from "../core/time.js";
import { deserialize, LocalStorageAdapter, serialize, type StorageAdapter } from "../core/store.js";
import { GRADE_LABELS, type AppState, type Concept, type ContentBundle, type Deck, type Grade, type UserLink } from "../core/types.js";
import { escapeHtml as esc, renderMarkdown as md } from "./markdown.js";
import * as tutor from "./tutor.js";

interface Ctx {
  index: ContentIndex;
  state: AppState;
  scheduler: Scheduler;
  storage: StorageAdapter;
  session: Session | null;
  /** UI state for the current card. */
  revealed: boolean;
  shownAt: number;
  sessionDecks: string[] | null;
  /** What the learner typed on the current card (kept after reveal, shared with Claude). */
  scratch: string;
  /** Days shown in the study-time chart. */
  timeRange: 7 | 30 | 90;
  /** Looking back at a finished card: its index in session.history (null = the live card). */
  viewing: number | null;
  /** What was typed on each finished card, by session.history index. */
  mine: string[];
  /** The "what I've reviewed" list is open in the session. */
  showLog: boolean;
  /** Knowledge test in progress, and the confidence given on its current question. */
  test: KnowledgeTest | null;
  testConf: Confidence | null;
  /** Test tab choices: "deck:<id>" or "subj:<name>", question count, placement. */
  testScope: string | null;
  testSize: number;
  testPlacement: boolean;
}

// ---------- study-time tracking ----------
// Active time is credited to the deck on screen (the current card's deck in a
// session, the deck or concept page) or to the general bucket elsewhere.

const clock = new ActiveClock(Date.now());
/** Deck the time since the last flush belongs to (null = not topic-specific). */
let timeBucket: string | null = null;
let unsavedMs = 0;
let lastTimeSave = Date.now();

function currentBucket(): string | null {
  const r = route();
  if (r.name === "session") {
    const s = ctx.session;
    return s && !s.done && s.current ? s.concept(s.current).deckId : null;
  }
  if (r.name === "deck") return r.arg ?? null;
  if (r.name === "concept") return ctx.index.concepts.get(r.arg ?? "")?.deckId ?? null;
  if (r.name === "atlas") return "neuroanatomy";
  if (r.name === "quiz") {
    const q = ctx.test;
    return q && !q.done && q.current ? q.concept(q.current).deckId : null;
  }
  return null;
}

function flushTime(forceSave = false, visible = document.visibilityState === "visible") {
  if (!ctx) return;
  const now = Date.now();
  const ms = clock.take(now, visible);
  if (ms > 0) {
    addTime(ctx.state, timeBucket, ms, now);
    unsavedMs += ms;
  }
  if (unsavedMs > 0 && (forceSave || now - lastTimeSave > 30_000)) {
    unsavedMs = 0;
    lastTimeSave = now;
    save();
  }
}

function startTimeTracking() {
  const poke = () => clock.activity(Date.now());
  for (const ev of ["pointerdown", "keydown", "wheel", "touchstart", "input", "scroll"])
    window.addEventListener(ev, poke, { passive: true, capture: true });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flushTime(true, true); // the time up to leaving counts
    } else {
      clock.take(Date.now(), false); // drop the time spent away
      poke();
    }
  });
  window.addEventListener("pagehide", () => flushTime(true, true));
  setInterval(() => flushTime(), 15_000);
  timeBucket = currentBucket();
}

let ctx: Ctx;
/** 3D viewers load lazily (three.js is large) and only when a page contains one. */
let viewers: typeof import("./viewer3d.js") | null = null;
const app = () => document.getElementById("app")!;

async function boot() {
  try {
    const res = await fetch("content/bundle.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`content/bundle.json: HTTP ${res.status}`);
    const bundle = (await res.json()) as ContentBundle;
    const storage = new LocalStorageAdapter();
    const state = deserialize(await storage.load());
    applyPausedDefaults(state, bundle.decks);
    ctx = {
      index: buildIndex(bundle),
      state,
      scheduler: new Scheduler(),
      storage,
      session: null,
      revealed: false,
      shownAt: 0,
      sessionDecks: null,
      scratch: "",
      timeRange: 7,
      viewing: null,
      mine: [],
      showLog: false,
      test: null,
      testConf: null,
      testScope: null,
      testSize: 10,
      testPlacement: false,
    };
    // The Claude chat stays open while navigating; it follows the page (see syncTutor).
    window.addEventListener("hashchange", () => render());
    document.addEventListener("click", onClick);
    document.addEventListener("change", onChange);
    document.addEventListener("input", (e) => {
      const el = e.target as HTMLElement;
      if (el.matches("textarea.scratch")) ctx.scratch = (el as HTMLTextAreaElement).value;
    });
    document.addEventListener("keydown", onKey);
    render();
    startTimeTracking();
    registerServiceWorker();
    startLiveLink();
  } catch (err) {
    app().innerHTML = `<div class="card error"><h2>Couldn't start</h2><p>${esc(String(err))}</p></div>`;
  }
}

function registerServiceWorker() {
  // Skip inside the Capacitor shell (assets are already local) and on plain file URLs.
  const isNative = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !isNative) {
    // Stay current: check for a new deploy on focus and hourly; when a new worker takes
    // over, reload into it (unless mid-session, in which case the next launch picks it up).
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker
      .register("sw.js")
      .then((reg) => {
        const check = () => void reg.update().catch(() => {});
        window.addEventListener("focus", check);
        setInterval(check, 60 * 60 * 1000);
      })
      .catch(() => {});
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloading) return;
      if (ctx.session && !ctx.session.done) return;
      reloading = true;
      location.reload();
    });
  }
}

const save = () => ctx.storage.save(serialize(ctx.state));

// ---------- routing ----------

function route(): { name: string; arg?: string } {
  const h = location.hash.replace(/^#\/?/, "");
  const [name, ...rest] = h.split("/");
  return { name: name || "home", arg: rest.length ? decodeURIComponent(rest.join("/")) : undefined };
}

function go(hash: string) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

function render() {
  flushTime();
  const r = route();
  const views: Record<string, () => string> = {
    home: viewHome,
    session: viewSession,
    deck: () => viewDeck(r.arg ?? ""),
    concept: () => viewConcept(r.arg ?? ""),
    atlas: viewAtlas,
    goals: () => viewGoals(r.arg),
    stats: viewStats,
    history: viewHistory,
    settings: viewSettings,
    test: () => viewTest(r.arg),
    quiz: viewQuiz,
    testresult: () => viewTestResult(r.arg),
  };
  const body = (views[r.name] ?? viewHome)();
  const tab = (name: string, label: string) =>
    `<a href="#/${name}" class="${r.name === name ? "active" : ""}">${label}</a>`;
  const nav =
    r.name === "session" || r.name === "quiz"
      ? ""
      : `<nav class="tabs">${tab("home", "Today")}${tab("test", "Test")}${tab("goals", "Goals")}${tab("stats", "Progress")}${tab("settings", "Settings")}</nav>`;
  viewers?.disposeViewers();
  app().innerHTML = `<main>${body}</main>${nav}`;
  timeBucket = currentBucket();
  markSpeakable(app());
  window.scrollTo(0, 0);
  mount3d();
  schedulePublish();
  syncTutor();
  const status = document.getElementById("bridge-status");
  if (status)
    void tutor.checkBridge(true).then((up) => {
      status.textContent = up ? "running ✓ (chats use your Claude Code login)" : "not running";
    });
}

function mount3d() {
  if (!app().querySelector(".viewer3d")) return;
  const run = (m: typeof import("./viewer3d.js")) => m.mountViewers(app());
  if (viewers) return run(viewers);
  import("./viewer3d.js")
    .then((m) => {
      viewers = m;
      run(m);
    })
    .catch((err) => {
      for (const el of app().querySelectorAll(".viewer3d"))
        el.innerHTML = `<div class="viewer3d-placeholder">Couldn't load the 3D viewer (${esc(String(err))}).</div>`;
    });
}

// ---------- views ----------

function viewHome(): string {
  const now = Date.now();
  const { state, index, scheduler } = ctx;
  const g = state.goals;
  const plan = planSession(state, index, scheduler, now);
  const progress = deckProgress(state, index, scheduler, now);
  const started = Object.values(state.items).some((i) => i.phase !== "new");
  const today = activity(state, now, 1)[0];
  const goalsSet = g.setAt !== null;
  const gs = goalStreak(state, now);
  const s = streak(state, now);

  const deckCard = (p: (typeof progress)[number]) => {
      const ds = deckSettingsFor(state.settings, p.deckId);
      const deck = index.decks.find((d) => d.id === p.deckId)!;
      const pct = (n: number) => (100 * n) / Math.max(1, p.total);
      return `<a class="deck ${ds.enabled ? "" : "disabled"}" href="#/deck/${encodeURIComponent(p.deckId)}">
        <div class="deck-head"><span class="deck-title">${esc(p.title)}</span>
          ${p.due ? `<span class="pill due">${p.due} due</span>` : ""}
          ${ds.enabled ? "" : `<span class="pill">paused</span>`}</div>
        <div class="deck-track">${esc(deck.track)}</div>
        <div class="bar" aria-label="progress">
          <span class="seg maint" style="width:${pct(p.maintenance)}%"></span>
          <span class="seg learn" style="width:${pct(p.learning)}%"></span>
        </div>
        <div class="deck-meta">${p.maintenance} kept · ${p.learning} learning · ${p.unseen} new${
          p.meanRecall !== null ? ` · ~${Math.round(p.meanRecall * 100)}% recall now` : ""
        }</div>
      </a>`;
  };
  // Group by subject (decks without one keep their own title as the subject).
  const groups = new Map<string, typeof progress>();
  for (const p of progress) {
    const deck = index.decks.find((d) => d.id === p.deckId)!;
    const subj = deck.subject ?? deck.title;
    groups.set(subj, [...(groups.get(subj) ?? []), p]);
  }
  const decks = [...groups]
    .map(([subj, ps]) => {
      if (ps.length === 1 && !index.decks.find((d) => d.id === ps[0].deckId)!.subject) return deckCard(ps[0]);
      const on = ps.filter((p) => deckSettingsFor(state.settings, p.deckId).enabled).length;
      const due = ps.reduce((n, p) => n + p.due, 0);
      const total = ps.reduce((n, p) => n + p.total, 0);
      const seen = ps.reduce((n, p) => n + p.maintenance + p.learning, 0);
      return `<details class="subject" ${on ? "open" : ""}>
        <summary><span class="deck-title">${esc(subj)}</span>
          <span class="muted small">${ps.length} level${ps.length === 1 ? "" : "s"} · ${seen}/${total} seen${on ? "" : " · paused"}</span>
          ${due ? `<span class="pill due">${due} due</span>` : ""}</summary>
        <div class="decks">${ps.map(deckCard).join("")}</div>
      </details>`;
    })
    .join("");

  const intro = started
    ? ""
    : `<div class="card intro"><h2>How this works</h2>
        <p>Each session mixes <strong>reviews</strong> of what you've learned (scheduled just before you'd forget) with a few <strong>new concepts</strong>.</p>
        <p>New concepts start with a <em>guess</em> (even wrong guesses help), then a short lesson, then you recall it a few cards later. Answer from memory before revealing, and grade yourself honestly.</p></div>`;

  const setup = goalsSet
    ? ""
    : `<a class="card setup" href="#/goals"><b>🎯 Set your goals</b><span class="muted small">A daily target, study days per week and topic deadlines. Member Berry then paces your sessions and holds you to them.</span></a>`;

  const notes = nudges(state, index, now, plan.dueTotal)
    .map((n) => {
      const body = `<span>${esc(n.text)}</span>`;
      return n.href
        ? `<a class="nudge ${n.level}" href="${n.href}">${body}<span class="go">›</span></a>`
        : `<div class="nudge ${n.level}">${body}</div>`;
    })
    .join("");

  // Today: progress toward the daily target + what the session will contain.
  const target = g.dailyCards;
  const pct = target ? Math.min(100, (100 * today.cards) / target) : 0;
  const quotas = allGoalProgress(state, index, now).filter((p) => p.quotaToday > 0 && p.status !== "done");
  const goalNew = plan.newConcepts.filter((id) => quotas.some((q) => id.startsWith(q.goal.deckId + "/"))).length;
  const todo = plan.reviews.length + plan.newConcepts.length;
  const todayCard = `<div class="card today">
      ${
        goalsSet && target
          ? `<div class="target"><div class="target-head"><b>${today.cards} / ${target}</b> cards today${
              today.cards >= target ? ` <span class="pill good">goal met ✓</span>` : ""
            }</div><div class="progress big"><span style="width:${pct}%"></span></div></div>`
          : ""
      }
      <div class="today-nums">
        <div><b>${plan.dueTotal}</b><span>due</span></div>
        <div><b>${plan.newConcepts.length}</b><span>new${goalNew ? ` (${goalNew} for goals)` : ""}</span></div>
        <div><b>${forecast(state, now, 2)[1] ?? 0}</b><span>tomorrow</span></div>
      </div>
      <button class="primary big" data-action="start" ${todo ? "" : "disabled"}>${todo ? "Start session" : "All caught up ✓"}</button>
      ${todo === 0 ? `<button class="ghost" data-action="start-extra">Learn 3 more new concepts</button>` : ""}
      ${g.plan ? `<p class="muted small plan-line">Your plan: ${esc(g.plan)}</p>` : ""}
    </div>`;

  // This week at a glance.
  let week = "";
  if (goalsSet) {
    const wk = weekStatus(state, now);
    const tk = dayKey(now);
    const dots = wk.days
      .map((d, i) => {
        const cls = d.future ? "future" : d.met ? "met" : d.cards ? "partial" : d.day === tk ? "today" : "missed";
        return `<div class="wday ${cls}" title="${d.day}: ${d.cards} cards"><span>${"MTWTFSS"[i]}</span><i></i></div>`;
      })
      .join("");
    week = `<div class="card week"><div class="week-head"><b>This week</b><span class="muted small">${wk.metDays}/${wk.target} goal days · ${wk.cards} cards</span></div><div class="wdays">${dots}</div></div>`;
  }

  // Topic goals.
  const goalCards = allGoalProgress(state, index, now).map((p) => goalProgressHtml(p)).join("");

  // Focus: what to review.
  const weak = weakSpots(state, index, scheduler, now, 5);
  const recent = recentlyLearned(state, index, now, 3).slice(0, 6);
  const all = dailyTime(state);
  const refreshers = subjects(index)
    .map(({ subject, decks }) => ({ subject, u: understanding(state, index, scheduler, now, decks, { startedOnly: true, all }) }))
    .filter((r) => r.u.refresher.need === "now" && r.u.refresher.conceptIds.length)
    .slice(0, 3);
  const refresherHtml = refreshers.length
    ? `<p class="muted small">Refresher suggested:</p><ul class="weak">${refreshers
        .map(
          (r) =>
            `<li><button class="small" data-action="drill" data-ids="${esc(r.u.refresher.conceptIds.join(","))}">Refresh ${esc(r.subject)} · ${r.u.refresher.conceptIds.length} concepts · ~${r.u.refresher.minutes} min</button><small>${esc(r.u.refresher.reasons[0] ?? "")}</small></li>`,
        )
        .join("")}</ul>`
    : "";
  const focus =
    weak.length || recent.length || refresherHtml
      ? `<h2 class="section">Focus</h2><div class="card focus">${refresherHtml}
        ${
          weak.length
            ? `<p class="muted small">Weak spots from your recent reviews:</p><ul class="weak">${weak
                .map(
                  (w) =>
                    `<li><a href="#/concept/${encodeURIComponent(w.conceptId)}">${esc(w.title)}</a><small>${esc(
                      deckTitle(w.deckId),
                    )} · ${esc(w.reasons.join(", "))}</small></li>`,
                )
                .join("")}</ul>
              <button data-action="drill" data-ids="${esc(weak.map((w) => w.conceptId).join(","))}">🎯 Drill these ${weak.length}</button>`
            : ""
        }
        ${
          recent.length
            ? `<p class="muted small">Learned in the last 3 days (reread if shaky):</p><div class="chip-list">${recent
                .map((r) => `<a class="chip" href="#/concept/${encodeURIComponent(r.concept.id)}">${esc(r.concept.title)}</a>`)
                .join("")}</div>`
            : ""
        }
      </div>`
      : "";

  const streakPill = goalsSet ? (gs ? `<span class="streak" title="Days in a row meeting your daily goal">🎯 ${gs}</span>` : "") : s ? `<span class="streak">🔥 ${s}</span>` : "";
  return `
    <header class="top"><h1>Member Berry</h1>${streakPill}</header>
    ${intro}${setup}
    ${notes ? `<div class="nudges">${notes}</div>` : ""}
    ${todayCard}
    ${week}
    ${goalCards ? `<h2 class="section">Goals</h2><div class="goal-list">${goalCards}</div>` : ""}
    ${focus}
    ${
      goalsSet
        ? `<button class="ghost wide" data-action="coach">💬 Talk through my progress with Claude</button>`
        : ""
    }
    ${g.why ? `<p class="why">“${esc(g.why)}”</p>` : ""}
    <h2 class="section">Topics</h2>
    <div class="decks">${decks}</div>`;
}

const deckTitle = (id: string) => ctx.index.decks.find((d) => d.id === id)?.title ?? id;

const STATUS_LABEL: Record<string, string> = {
  done: "done ✓",
  ahead: "ahead",
  "on-track": "on track",
  behind: "behind",
  overdue: "overdue",
};

function goalProgressHtml(p: TopicGoalProgress, withRemove = false): string {
  const pct = (100 * p.done) / Math.max(1, p.total);
  const exp = (100 * p.expected) / Math.max(1, p.total);
  const verb = p.goal.target === "master" ? "Master" : "Learn";
  const pace =
    p.status === "done"
      ? "Goal reached."
      : p.status === "overdue"
        ? `Date passed (${p.goal.by}). Set a new date.`
        : `${p.daysLeft} day${p.daysLeft === 1 ? "" : "s"} left · needs ${p.neededPerDay.toFixed(1)} new/day · recent ${p.recentPerDay.toFixed(1)}/day${
            p.projected ? ` · at this pace done ${p.projected}` : ""
          }${p.goal.target === "master" ? ` · ${p.learned}/${p.total} seen` : ""}`;
  return `<div class="card goal ${p.status}">
      <div class="goal-head"><a href="#/deck/${encodeURIComponent(p.goal.deckId)}"><b>${verb} ${esc(p.deckTitle)}</b></a>
        <span class="pill st-${p.status}">${STATUS_LABEL[p.status]}</span>
        ${withRemove ? `<button class="ghost small" data-action="goal-remove" data-id="${esc(p.goal.id)}" aria-label="Remove goal">✕</button>` : ""}</div>
      <div class="muted small">${p.done}/${p.total} ${p.goal.target === "master" ? "kept" : "seen"} · by ${esc(p.goal.by)}</div>
      <div class="bar pace"><span class="seg maint" style="width:${pct}%"></span><i class="expected" style="left:${exp}%" title="Where you should be today"></i></div>
      <div class="muted small">${pace}</div>
    </div>`;
}

const STEP_LABEL = { pretest: "Guess first", study: "Learn", recall: "Review" } as const;

/** Back/forward through this session's finished cards, and the list of what was reviewed. */
function sessionNav(s: Session): string {
  const n = s.history.length;
  if (!n) return "";
  const v = ctx.viewing;
  const where = v === null ? (s.done ? "" : "Current card") : `Card ${v + 1} of ${n} done`;
  const log = ctx.showLog ? `<ol class="session-log">${s.history.map((h, i) => historyRow(s, h, i)).join("")}</ol>` : "";
  return `<div class="session-nav">
      <button class="small" data-action="nav-back" ${v === 0 ? "disabled" : ""} title="Previous card (←)">← Back</button>
      <span class="muted small">${where}</span>
      ${v !== null ? `<button class="small" data-action="nav-fwd" title="Next card (→)">Forward →</button>` : ""}
      ${v !== null && !s.done ? `<button class="small primary" data-action="nav-live">Return to current</button>` : ""}
      <button class="small ghost" data-action="toggle-log" aria-expanded="${ctx.showLog}">🕘 Reviewed (${n})</button>
    </div>${log}`;
}

function gradePill(g: Grade | null): string {
  return g === null ? "" : `<span class="pill gp g${g}">${GRADE_LABELS[g]}</span>`;
}

function historyRow(s: Session, h: Session["history"][number], i: number): string {
  const c = s.concept(h.step);
  const here = ctx.viewing === i ? " class=\"here\"" : "";
  return `<li${here}><button class="linkish" data-action="nav-to" data-i="${i}">
      <span class="chip step-${h.step.type}">${STEP_LABEL[h.step.type]}</span> ${esc(c.title)}</button> ${gradePill(h.grade)}</li>`;
}

/** A finished card, shown read-only: the question, what was typed, the answer and the grade given. */
function viewPastCard(s: Session, i: number): string {
  const h = s.history[i];
  const c = s.concept(h.step);
  const deck = ctx.index.decks.find((d) => d.id === c.deckId)!;
  const p = s.prompt(h.step);
  const mine = ctx.mine[i] ?? "";
  const body =
    h.step.type === "study" || !p
      ? `<h2>${esc(c.title)}</h2><div class="md">${md(c.explanation)}</div>${lectureHtml(c)}`
      : `<div class="concept-title">${esc(c.title)}</div>
        <div class="question md">${md(p.question)}</div>
        ${mine ? `<div class="mine"><div class="label">${h.step.type === "pretest" ? "Your guess" : "Your answer"}</div><div class="pre">${esc(mine)}</div></div>` : ""}
        <div class="answer"><div class="label">Answer</div><div class="md">${md(p.answer)}</div></div>
        ${h.grade !== null ? `<p class="small">You graded it ${gradePill(h.grade)}</p>` : ""}
        <details class="lesson"><summary>📖 Review the lesson</summary><div class="md">${md(c.explanation)}</div></details>
        ${lectureHtml(c)}`;
  return `<div class="chips"><span class="chip">Looking back</span><span class="chip step-${h.step.type}">${STEP_LABEL[h.step.type]}</span><span class="chip">${esc(deck.title)}</span></div>
    <article class="card study-card past"${speakLang(deck)}>${body}
      <div class="actions"><button data-action="ask">💬 Ask Claude</button><a class="button ghost" href="#/concept/${encodeURIComponent(c.id)}">Open concept page</a></div>
    </article>`;
}

function viewSession(): string {
  const s = ctx.session;
  if (!s) return `<div class="card"><p>No session running.</p><a class="button" href="#/home">Back</a></div>`;
  if (ctx.viewing !== null && s.history[ctx.viewing]) {
    const total = s.queue.length;
    const pct = Math.round((100 * (total - s.remaining)) / Math.max(1, total));
    return `<header class="session-top">
        <button class="ghost small" data-action="quit">✕</button>
        <div class="progress"><span style="width:${pct}%"></span></div>
        <span class="count">${s.remaining}</span>
      </header>${sessionNav(s)}${viewPastCard(s, ctx.viewing)}`;
  }
  if (s.done) return viewSummary(s);

  const step = s.current!;
  const concept = s.concept(step);
  const deck = ctx.index.decks.find((d) => d.id === concept.deckId)!;
  const label = { pretest: "Guess first", study: "Learn", recall: step.type === "recall" && step.isNew ? "Recall" : "Review" }[
    step.type
  ];
  const total = s.queue.length;
  const pct = Math.round((100 * (total - s.remaining)) / Math.max(1, total));

  return `
    <header class="session-top">
      <button class="ghost small" data-action="quit">✕</button>
      <div class="progress"><span style="width:${pct}%"></span></div>
      <span class="count">${s.remaining}</span>
    </header>
    ${sessionNav(s)}
    <div class="chips"><span class="chip step-${step.type}">${label}</span><span class="chip">${esc(deck.title)}</span></div>
    <article class="card study-card"${speakLang(deck)}>${renderStep(step)}</article>`;
}

function renderStep(step: Step): string {
  const s = ctx.session!;
  const concept = s.concept(step);

  if (step.type === "study") {
    return `<h2>${esc(concept.title)}</h2>
      <div class="md">${md(concept.explanation)}</div>
      ${lectureHtml(concept)}
      <div class="actions"><button data-action="ask">💬 Ask Claude</button><button class="primary" data-action="ack">Got it</button></div>`;
  }

  const prompt = s.prompt(step)!;
  const kindNote: Record<string, string> = {
    pretest: "You haven't learned this yet — make your best guess. Being wrong is fine; it primes learning.",
    recall: "Answer from memory before revealing.",
    explain: "Explain it in your own words before revealing.",
    apply: "Work it out before revealing.",
    compare: "Contrast them before revealing.",
  };
  const mine = ctx.scratch.trim()
    ? `<div class="mine"><div class="label">${step.type === "pretest" ? "Your guess" : "Your answer"}</div><div class="pre">${esc(ctx.scratch.trim())}</div></div>`
    : "";
  const answer = ctx.revealed
    ? `${mine}<div class="answer"><div class="label">Answer</div><div class="md">${md(prompt.answer)}</div></div>
      ${
        step.type === "recall"
          ? `<div class="ask-row">${
              ctx.scratch.trim() ? `<button class="small" data-action="ask" data-ask="check">Check my answer with Claude</button>` : ""
            }<button class="small" data-action="ask" data-ask="why">💬 Ask Claude</button></div>
            <details class="lesson"><summary>📖 Review the lesson</summary><div class="md">${md(concept.explanation)}</div></details>
            ${lectureHtml(concept)}`
          : ""
      }`
    : "";
  const scratch = ctx.revealed
    ? ""
    : `<textarea class="scratch" rows="3" placeholder="${
        step.type === "pretest" ? "Your guess (optional)" : "Type your answer (optional)"
      }">${esc(ctx.scratch)}</textarea>`;

  let actions: string;
  if (!ctx.revealed) {
    actions = `<button class="primary" data-action="reveal">Show answer</button>`;
  } else if (step.type === "pretest") {
    actions = `<button class="primary" data-action="ack">Continue to lesson</button>`;
  } else {
    const now = Date.now();
    actions = `<div class="grades">${([1, 2, 3, 4] as Grade[])
      .map((g) => {
        const { next } = ctx.scheduler.computeNext(ctx.state, concept, g, now);
        return `<button class="grade g${g}" data-action="grade" data-grade="${g}">
          <span>${GRADE_LABELS[g]}</span><small>${fmtInterval((next.due! - now) / DAY_MS)}</small></button>`;
      })
      .join("")}</div>`;
  }

  return `<div class="concept-title">${esc(concept.title)}</div>
    <p class="hint">${kindNote[prompt.kind]}</p>
    <div class="question md">${md(prompt.question)}</div>
    ${scratch}${answer}
    <div class="actions">${actions}</div>`;
}

function viewSummary(s: Session): string {
  const sum = s.summary();
  const acc = sum.firstTryAccuracy === null ? "—" : `${Math.round(sum.firstTryAccuracy * 100)}%`;
  const tomorrow = forecast(ctx.state, Date.now(), 2)[1] ?? 0;
  return `<div class="card summary"><h2>Session complete</h2>
    <div class="today-nums">
      <div><b>${sum.learned}</b><span>new learned</span></div>
      <div><b>${sum.reviewed}</b><span>reviewed</span></div>
      <div><b>${acc}</b><span>first-try</span></div>
    </div>
    <p class="muted">${tomorrow} review${tomorrow === 1 ? "" : "s"} due tomorrow. Coming back across days is what makes it stick.</p>
    <button class="primary big" data-action="home">Done</button></div>
    ${
      s.history.length
        ? `<div class="card"><h3>What you went through</h3><p class="muted small">Tap a card to look back at it (or use ← →). Ask Claude about any of them.</p>
            <ol class="session-log">${s.history.map((h, i) => historyRow(s, h, i)).join("")}</ol>
            <a class="small" href="#/history">All recent reviews →</a></div>`
        : ""
    }`;
}

function viewDeck(deckId: string): string {
  const deck = ctx.index.decks.find((d) => d.id === deckId);
  if (!deck) return `<div class="card"><p>Unknown topic.</p></div>`;
  const now = Date.now();
  const ds = deckSettingsFor(ctx.state.settings, deck.id);
  const rows = deck.concepts
    .map((c) => {
      const it = ctx.state.items[c.id];
      let status = `<span class="pill">new</span>`;
      if (it && it.phase !== "new") {
        const r = Math.round(ctx.scheduler.retrievability(it, now) * 100);
        const due = it.due !== null && it.due <= now;
        status = `<span class="pill ${it.phase}">${it.phase === "maintenance" ? "kept" : "learning"} · ${r}%</span>${
          due ? `<span class="pill due">due</span>` : ""
        }`;
      }
      return `<li><a href="#/concept/${encodeURIComponent(c.id)}">${esc(c.title)}</a><span class="status">${status}</span></li>`;
    })
    .join("");
  const resources = deck.resources
    .map(
      (r) =>
        `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)} ↗</a><small>${esc(r.origin)}</small></li>`,
    )
    .join("");
  const deckGoal = allGoalProgress(ctx.state, ctx.index, now).find((p) => p.goal.deckId === deck.id);
  const ahead = planSession(ctx.state, ctx.index, ctx.scheduler, now, { deckFilter: [deck.id], ahead: true }).ahead;
  return `
    <header class="top"><a href="#/home" class="back">‹</a><h1>${esc(deck.title)}</h1></header>
    <p class="muted">${esc(deck.description)}</p>
    <div class="card row-actions">
      <button class="primary" data-action="start-deck" data-deck="${esc(deck.id)}">Study this topic only</button>
      <a class="button" href="#/test/${encodeURIComponent(deck.id)}">📏 Test my knowledge</a>
      <label class="toggle"><input type="checkbox" data-setting="deck-enabled" data-deck="${esc(deck.id)}" ${
        ds.enabled ? "checked" : ""
      }> Include in daily sessions</label>
      ${deck.explore === "brain" ? `<a class="button" href="#/atlas">🧠 Explore the 3D brain atlas</a>` : ""}
      ${ahead ? `<p class="muted small">You're up to date here. Studying now goes ahead of schedule: early reviews, weakest first, plus a few new concepts if any are left.</p>` : ""}
    </div>
    ${deckGoal ? goalProgressHtml(deckGoal) : `<a class="button wide" href="#/goals/${encodeURIComponent(deck.id)}">🎯 Set a goal for this topic</a>`}
    ${(() => {
      const u = understanding(ctx.state, ctx.index, ctx.scheduler, now, [deck]);
      return `<h2 class="section">Your understanding</h2>
        <div class="card understanding"><div class="u-head">${understandingBar(u)}<span>${levelPill(u)}</span></div>${understandingDetail(u)}</div>`;
    })()}
    <h2 class="section">Lecture material</h2>
    <ul class="resources">${resources}${userLinksHtml(deck.id)}</ul>
    ${addLinkForm(deck.id, "Add your own lecture slides, recordings or notes for this topic")}
    <h2 class="section">Concepts (${deck.concepts.length})</h2>
    <ul class="concepts">${rows}</ul>`;
}

function viewConcept(id: string): string {
  const c = ctx.index.concepts.get(id);
  if (!c) return `<div class="card"><p>Unknown concept.</p><a class="button" href="#/home">Back</a></div>`;
  const deck = ctx.index.decks.find((d) => d.id === c.deckId)!;
  const src = c.source ? ctx.index.resources.get(`${c.deckId}/${c.source}`) : undefined;
  const seen = ctx.state.items[c.id] && ctx.state.items[c.id].phase !== "new";
  const prompts = seen
    ? c.prompts
        .filter((p) => p.kind !== "pretest")
        .map((p) => `<details class="qa"${speakLang(deck)}><summary class="md">${md(p.question)}</summary><div class="md">${md(p.answer)}</div></details>`)
        .join("")
    : `<p class="muted small">Questions unlock after you meet this concept in a session (seeing answers first would spoil the retrieval practice).</p>`;
  return `
    <header class="top"><a href="#/deck/${encodeURIComponent(deck.id)}" class="back">‹</a><h1>${esc(c.title)}</h1></header>
    <p class="muted small">${esc(deck.title)}${c.tags.length ? " · " + c.tags.map(esc).join(", ") : ""}</p>
    <article class="card study-card"${speakLang(deck)}><div class="md">${md(c.explanation)}</div>
      <div class="actions"><button data-action="ask" data-concept="${esc(c.id)}">💬 Ask Claude about this</button></div></article>
    <h2 class="section">Lecture material</h2>
    <ul class="resources">${
      src
        ? `<li><a href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.title)} ↗</a><small>${esc(src.origin)} · source for this concept</small></li>`
        : ""
    }${userLinksHtml(c.id)}${userLinksHtml(deck.id, "your topic link")}</ul>
    ${addLinkForm(c.id, "Pin a lecture link to this concept (e.g. the slide deck or the timestamp in a recording)")}
    <p class="muted small"><a href="#/deck/${encodeURIComponent(deck.id)}">All ${esc(deck.title)} resources ›</a></p>
    <h2 class="section">Questions</h2>
    <div class="card">${prompts}</div>`;
}

// ---------- lecture material ----------

const isUrl = (u: string) => /^https?:\/\/\S+$/i.test(u);

/** The concept's source plus the learner's own links for the concept and its topic. */
function lectureLinks(c: Concept): (UserLink & { origin: string })[] {
  const out: (UserLink & { origin: string })[] = [];
  const src = c.source ? ctx.index.resources.get(`${c.deckId}/${c.source}`) : undefined;
  if (src) out.push({ title: src.title, url: src.url, origin: src.origin });
  for (const l of ctx.state.links[c.id] ?? []) out.push({ ...l, origin: "your link" });
  for (const l of ctx.state.links[c.deckId] ?? []) out.push({ ...l, origin: "your topic link" });
  return out;
}

function lectureHtml(c: Concept): string {
  const links = lectureLinks(c);
  if (!links.length) return "";
  return `<div class="lecture"><span class="muted small">Lecture material:</span> ${links
    .map((l) => `<a class="source" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)} ↗</a>`)
    .join(" ")} <a class="small" href="#/concept/${encodeURIComponent(c.id)}">add a link</a></div>`;
}

function userLinksHtml(key: string, label = "your link"): string {
  return (ctx.state.links[key] ?? [])
    .map(
      (l, i) =>
        `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)} ↗</a><small>${label}
          <button class="ghost small" data-action="link-remove" data-key="${esc(key)}" data-i="${i}" aria-label="Remove link">✕</button></small></li>`,
    )
    .join("");
}

function addLinkForm(key: string, hint: string): string {
  return `<details class="add-link"><summary>+ Add lecture link</summary>
    <div class="form" data-link-form="${esc(key)}">
      <p class="muted small">${esc(hint)}.</p>
      <label>Title <input name="title" placeholder="Week 3 slides"></label>
      <label>URL <input name="url" type="url" placeholder="https://…"></label>
      <button data-action="link-add" data-key="${esc(key)}">Save link</button>
    </div></details>`;
}

// ---------- Claude ----------

function conceptContext(c: Concept, card?: { question: string; answer: string; kind: string; mine?: string }): string {
  const deck = ctx.index.decks.find((d) => d.id === c.deckId)!;
  const parts = [
    `Topic: ${deck.title} (${deck.track})`,
    `Concept: ${c.title}`,
    `Lesson text:\n${c.explanation}`,
  ];
  if (card) {
    parts.push(`Flashcard (${card.kind}) question:\n${card.question}`, `Flashcard answer:\n${card.answer}`);
    parts.push(`Learner's typed answer:\n${(card.mine ?? ctx.scratch).trim() || "(they didn't type one)"}`);
  } else {
    const qs = c.prompts.filter((p) => p.kind !== "pretest").map((p) => `- Q: ${p.question}\n  A: ${p.answer}`);
    if (qs.length) parts.push(`Practice questions on this concept:\n${qs.join("\n")}`);
  }
  const it = ctx.state.items[c.id];
  if (it && it.phase !== "new")
    parts.push(
      `Learner's record on this concept: ${it.reps} reviews, ${it.lapses} lapses, phase "${it.phase}", predicted recall now ${Math.round(
        ctx.scheduler.retrievability(it, Date.now()) * 100,
      )}%.`,
    );
  const links = lectureLinks(c);
  if (links.length) parts.push(`Lecture material:\n${links.map((l) => `- ${l.title} (${l.origin}): ${l.url}`).join("\n")}`);
  return parts.join("\n\n");
}

/** The card on screen in the session: the live one, or a finished one being looked back at. */
function cardOnScreen(): { step: Step; revealed: boolean; mine: string } | null {
  const s = ctx.session;
  if (!s) return null;
  if (ctx.viewing !== null) {
    const h = s.history[ctx.viewing];
    return h ? { step: h.step, revealed: true, mine: ctx.mine[ctx.viewing] ?? "" } : null;
  }
  return s.current ? { step: s.current, revealed: ctx.revealed, mine: ctx.scratch } : null;
}

function cardTopic(): tutor.TutorTopic | null {
  const s = ctx.session;
  const on = cardOnScreen();
  if (!s || !on) return null;
  const c = s.concept(on.step);
  const p = s.prompt(on.step);
  const card = p && on.revealed ? { question: p.question, answer: p.answer, kind: p.kind, mine: on.mine } : undefined;
  const starters = card
    ? [
        ...(on.mine.trim() ? [{ label: "Check my answer", prompt: "Check my answer against the card's answer. What did I get right, what did I miss?" }] : []),
        { label: "Why is this the answer?", prompt: "Why is this the answer? Walk me through the reasoning." },
        { label: "Go deeper", prompt: "Go deeper: what's the underlying mechanism or idea here, and what do people commonly get wrong?" },
        { label: "Another example", prompt: "Give me a different concrete example of this." },
        { label: "Quiz me", prompt: "Ask me one probing question about this, wait for my answer, then give feedback." },
      ]
    : [
        { label: "Explain it differently", prompt: "Explain this concept a different way, with an analogy." },
        { label: "Worked example", prompt: "Walk me through a worked example." },
        { label: "Why does it matter?", prompt: "Why does this matter, and where does it come up?" },
      ];
  return { key: `card:${c.id}`, title: c.title, context: conceptContext(c, card), starters, mode: "tutor" };
}

function askAboutCard(kind?: string) {
  const topic = cardTopic();
  if (!topic) return;
  tutor.openTutor(topic, kind === "check" ? topic.starters[0].prompt : undefined);
}

/** Keep an open Claude chat on whatever the screen now shows (each card keeps its own thread). */
function syncTutor() {
  if (!tutor.isOpen() || tutor.openKey() === "coach") return;
  const r = route();
  if (r.name === "session") return tutor.followTutor(cardTopic());
  if (r.name === "concept" && r.arg) return tutor.followTutor(conceptTopic(r.arg));
  tutor.followTutor(null);
}

function askAboutConcept(id: string) {
  const topic = conceptTopic(id);
  if (topic) tutor.openTutor(topic);
}

function conceptTopic(id: string): tutor.TutorTopic | null {
  const c = ctx.index.concepts.get(id);
  if (!c) return null;
  return {
    key: `concept:${c.id}`,
    title: c.title,
    context: conceptContext(c),
    mode: "tutor",
    starters: [
      { label: "Explain it differently", prompt: "Explain this concept a different way, with an analogy." },
      { label: "Go deeper", prompt: "Go deeper than the lesson: the mechanism, edge cases and common misconceptions." },
      { label: "Worked example", prompt: "Walk me through a worked example." },
      { label: "Connect it", prompt: "How does this connect to the other topics I'm studying?" },
      { label: "Quiz me", prompt: "Quiz me on this one question at a time, with feedback after each answer." },
    ],
  };
}

function openCoach() {
  const now = Date.now();
  const plan = planSession(ctx.state, ctx.index, ctx.scheduler, now);
  tutor.openTutor({
    key: "coach",
    title: "Your goals and recent study",
    context: `${coachingSnapshot(ctx.state, ctx.index, ctx.scheduler, now, plan.dueTotal)}\n${timeSnapshot(ctx.state, ctx.index, ctx.scheduler, now)}`,
    mode: "coach",
    starters: [
      { label: "How am I doing?", prompt: "How am I doing against my goals? Be honest." },
      { label: "Plan my week", prompt: "Plan my study for the next 7 days so I stay on pace." },
      { label: "I fell behind", prompt: "I've fallen behind. Help me make a realistic catch-up plan." },
      { label: "Adjust my goals", prompt: "Are my goals realistic given my recent pace? Suggest specific adjustments." },
    ],
  });
}

// ---------- goals ----------

function viewGoals(preselectDeck?: string): string {
  const now = Date.now();
  const { state, index } = ctx;
  const g = state.goals;
  const progress = allGoalProgress(state, index, now);
  const defaultBy = addDays(dayKey(now), 30);
  const due = checkinDue(state, now);
  let checkin = "";
  if (due) {
    const wk = weekStatus(state, now, 1);
    const goalLines = progress
      .map((p) => `<li>${p.goal.target === "master" ? "Master" : "Learn"} ${esc(p.deckTitle)}: ${p.done}/${p.total} (${STATUS_LABEL[p.status]})</li>`)
      .join("");
    checkin = `<h2 class="section">Weekly check-in</h2>
      <div class="card checkin form" data-week="${due}">
        <p><b>Week of ${due}:</b> ${wk.metDays}/${wk.target} goal days, ${wk.studyDays} study days, ${wk.cards} cards.</p>
        ${goalLines ? `<ul class="small">${goalLines}</ul>` : ""}
        <label>How did the week go?</label>
        <div class="rating">${[1, 2, 3, 4, 5]
          .map((r) => `<label><input type="radio" name="rating" value="${r}" ${r === 3 ? "checked" : ""}><span>${["😞", "😕", "😐", "🙂", "😄"][r - 1]}</span></label>`)
          .join("")}</div>
        <label>What got in the way, and what will you do differently this week?
          <textarea name="note" rows="3" placeholder="e.g. Skipped two evenings after late shifts. I'll study at lunch on those days."></textarea></label>
        <button class="primary" data-action="checkin-save">Save check-in</button>
      </div>`;
  }
  const history = [...state.checkins]
    .sort((a, b) => b.t - a.t)
    .slice(0, 6)
    .map((c) => `<li><b>${c.week}</b> ${["😞", "😕", "😐", "🙂", "😄"][c.rating - 1]} <span class="muted">${esc(c.note)}</span></li>`)
    .join("");
  const deckOpts = index.decks
    .map((d) => `<option value="${esc(d.id)}" ${d.id === preselectDeck ? "selected" : ""}>${esc(d.title)}</option>`)
    .join("");
  return `
    <header class="top"><h1>Goals</h1>${g.setAt !== null ? `<span class="streak">🎯 ${goalStreak(state, now)}</span>` : ""}</header>
    ${checkin}
    <h2 class="section">Habit</h2>
    <div class="card form goals-form">
      <label>Cards per day <input type="number" name="dailyCards" min="0" max="500" value="${g.dailyCards}"></label>
      <p class="muted small">Every answered card counts (reviews and new). 20–40 is a sustainable daily habit for most people.</p>
      <label>Study days per week <select name="daysPerWeek">${[1, 2, 3, 4, 5, 6, 7]
        .map((n) => `<option value="${n}" ${n === g.daysPerWeek ? "selected" : ""}>${n}</option>`)
        .join("")}</select></label>
      <label>My plan: when and where will I study?
        <textarea name="plan" rows="2" placeholder="After my morning coffee, at my desk, before opening email.">${esc(g.plan)}</textarea></label>
      <p class="muted small">A specific when-and-where plan makes you far more likely to follow through (Gollwitzer, 1999). It's shown on the Today page.</p>
      <label>Why this matters to me
        <textarea name="why" rows="2" placeholder="I want neuroanatomy solid before my qualifying exam.">${esc(g.why)}</textarea></label>
      <button class="primary" data-action="goals-save">${g.setAt === null ? "Set goals" : "Save"}</button>
    </div>
    <h2 class="section">Topic goals</h2>
    ${progress.map((p) => goalProgressHtml(p, true)).join("") || `<p class="muted small">No topic goals yet. Add one and your sessions will prioritize that topic's new concepts to keep you on pace.</p>`}
    <div class="card form goal-add">
      <label>Topic <select name="deck">${deckOpts}</select></label>
      <label>Goal <select name="target">
        <option value="learn">Learn every concept (see each at least once)</option>
        <option value="master">Master every concept (each graduated to "kept")</option></select></label>
      <label>By <input type="date" name="by" value="${defaultBy}" min="${dayKey(now)}"></label>
      <label class="toggle"><input type="checkbox" name="exam"> It's an exam or deadline: tighten review spacing for that date</label>
      <button data-action="goal-add">Add topic goal</button>
    </div>
    ${g.setAt !== null ? `<button class="ghost wide" data-action="coach">💬 Talk through my goals with Claude</button>` : ""}
    ${history ? `<h2 class="section">Past check-ins</h2><div class="card"><ul class="checkins">${history}</ul></div>` : ""}`;
}

// ---------- live link to a Claude Code session (via the bridge + MCP server) ----------

/** True when the app is served by the local bridge, which relays to `claude` in a terminal. */
const viaBridge = () => location.origin === tutor.BRIDGE_URL;
let publishTimer = 0;
let lastNote = -1;

function schedulePublish() {
  if (!viaBridge()) return;
  clearTimeout(publishTimer);
  publishTimer = window.setTimeout(publishScreen, 500);
}

function screenText(): string {
  const r = route();
  const lines: string[] = [];
  const s = ctx.session;
  if (r.name === "session" && s && !s.done && s.current) {
    const step = s.current;
    const c = s.concept(step);
    const deck = ctx.index.decks.find((d) => d.id === c.deckId)!;
    const p = s.prompt(step);
    lines.push(`Screen: study session, card ${s.queue.length - s.remaining + 1} of ${s.queue.length}.`);
    lines.push(`Topic: ${deck.title}. Concept: ${c.title}.`);
    if (step.type === "study") {
      lines.push("Card type: lesson (they are reading it now).", `Lesson:\n${c.explanation}`);
    } else if (p) {
      const kind = step.type === "pretest" ? "pretest guess (they haven't learned this yet)" : `${p.kind} question`;
      lines.push(`Card type: ${kind}.`, `Question:\n${p.question}`);
      lines.push(`Their typed answer so far: ${ctx.scratch.trim() || "(nothing typed)"}`);
      if (ctx.revealed) {
        lines.push(`Answer (revealed):\n${p.answer}`, `Lesson:\n${c.explanation}`);
      } else lines.push("The answer is NOT revealed yet: don't give it away; offer hints or questions.");
    }
    if (step.type === "study" || ctx.revealed) {
      const links = lectureLinks(c);
      if (links.length) lines.push(`Lecture material:\n${links.map((l) => `- ${l.title} (${l.origin}): ${l.url}`).join("\n")}`);
    }
  } else if (r.name === "quiz" && ctx.test && !ctx.test.done && ctx.test.current) {
    const q = ctx.test;
    const c = q.concept(q.current!);
    const p = q.prompt(q.current!);
    lines.push(`Screen: knowledge test (${TEST_KIND_LABEL[q.record.kind]}), question ${q.pos + 1} of ${q.items.length}.`);
    lines.push(`Topic: ${deckTitle(c.deckId)}. Concept: ${c.title}.`, `Question:\n${p.question}`);
    lines.push(`Their typed answer so far: ${ctx.scratch.trim() || "(nothing typed)"}`);
    if (ctx.revealed) lines.push(`They said they were: ${CONF_LABEL[ctx.testConf!]}.`, `Answer (revealed):\n${p.answer}`, `Lesson:\n${c.explanation}`);
    else lines.push("This is a test: the answer is NOT revealed. Don't hint or give it away; it would spoil the benchmark.");
  } else if (r.name === "concept" && r.arg && ctx.index.concepts.has(r.arg)) {
    const c = ctx.index.concepts.get(r.arg)!;
    lines.push(`Screen: concept page for "${c.title}" (${deckTitle(c.deckId)}).`, `Lesson:\n${c.explanation}`);
    const links = lectureLinks(c);
    if (links.length) lines.push(`Lecture material:\n${links.map((l) => `- ${l.title} (${l.origin}): ${l.url}`).join("\n")}`);
  } else if (r.name === "deck" && r.arg) {
    const d = ctx.index.decks.find((x) => x.id === r.arg);
    if (d) {
      const now = Date.now();
      lines.push(`Screen: topic page "${d.title}". Concepts and status:`);
      for (const c of d.concepts) {
        const it = ctx.state.items[c.id];
        lines.push(
          `- ${c.title}: ${!it || it.phase === "new" ? "not learned yet" : `${it.phase}, recall ~${Math.round(ctx.scheduler.retrievability(it, now) * 100)}%`}`,
        );
      }
    }
  } else {
    const names: Record<string, string> = { test: "Test page (knowledge tests)", quiz: "Test results", testresult: "Test results", home: "Today page", goals: "Goals page", stats: "Progress page", settings: "Settings", atlas: "3D brain atlas" };
    lines.push(`Screen: ${names[r.name] ?? r.name}.${s?.done ? " They just finished a study session." : ""}`);
  }
  return lines.join("\n\n");
}

function publishScreen() {
  const now = Date.now();
  const plan = planSession(ctx.state, ctx.index, ctx.scheduler, now);
  void fetch("/state", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Member-Berry": "1" },
    body: JSON.stringify({
      route: location.hash,
      screenText: screenText(),
      progress: `${coachingSnapshot(ctx.state, ctx.index, ctx.scheduler, now, plan.dueTotal)}\n${timeSnapshot(ctx.state, ctx.index, ctx.scheduler, now)}`,
    }),
  }).catch(() => {});
}

async function pollInbox() {
  if (document.visibilityState !== "visible") return;
  try {
    const r = await fetch(`/inbox?after=${Math.max(0, lastNote)}`, { headers: { "X-Member-Berry": "1" }, cache: "no-store" });
    const { notes } = (await r.json()) as { notes: { id: number; t: number; text: string }[] };
    for (const n of notes) {
      // On first contact, skip stale notes from before this page load.
      if (lastNote >= 0 || Date.now() - n.t < 60_000) showNote(n.text);
      lastNote = Math.max(lastNote, n.id);
    }
    if (lastNote < 0) lastNote = 0;
  } catch {
    /* bridge restarting; try again next tick */
  }
}

function showNote(text: string) {
  let box = document.getElementById("cli-notes");
  if (!box) {
    box = document.createElement("div");
    box.id = "cli-notes";
    document.body.appendChild(box);
    box.addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest(".cli-note-close");
      if (b) b.closest(".cli-note")?.remove();
    });
  }
  const el = document.createElement("div");
  el.className = "cli-note";
  el.innerHTML = `<div class="cli-note-head"><span>🖥 Claude Code</span><button class="ghost small cli-note-close" aria-label="Dismiss">✕</button></div><div class="md">${md(text)}</div>`;
  box.appendChild(el);
  while (box.children.length > 3) box.firstElementChild!.remove();
}

function startLiveLink() {
  if (!viaBridge()) return;
  document.addEventListener("input", (e) => {
    if ((e.target as HTMLElement).matches("textarea.scratch")) schedulePublish();
  });
  document.addEventListener("visibilitychange", schedulePublish);
  setInterval(() => void pollInbox(), 3000);
  void pollInbox();
}

function viewAtlas(): string {
  return `
    <header class="top"><a href="#/deck/neuroanatomy" class="back">‹</a><h1>3D brain atlas</h1></header>
    <p class="muted small">A schematic model: relations and positions are accurate, shapes are simplified. Turn on X-ray to see deep structures, pick <b>Medial</b> for a midline cut, or tap <b>Quiz me</b>.</p>
    <div class="viewer3d atlas" data-model="brain" data-mode="atlas" data-params="{}"><div class="viewer3d-placeholder">Loading 3D view…</div></div>`;
}

/** Everything reviewed in the last two weeks, newest first, grouped by day. */
function viewHistory(): string {
  const now = Date.now();
  const since = now - 14 * DAY_MS;
  const events = ctx.state.log.filter((e) => e.t >= since && ctx.index.concepts.has(e.conceptId)).sort((a, b) => b.t - a.t);
  const kindLabel = { pretest: "Guessed", study: "Learned", review: "Reviewed" } as const;
  const byDay = new Map<string, typeof events>();
  for (const e of events) {
    const k = dayKey(e.t);
    byDay.set(k, [...(byDay.get(k) ?? []), e]);
  }
  const days = [...byDay]
    .map(([day, evs]) => {
      const reviews = evs.filter((e) => e.kind === "review");
      const missed = reviews.filter((e) => e.grade === 1).length;
      const rows = evs
        .map((e) => {
          const c = ctx.index.concepts.get(e.conceptId)!;
          const time = new Date(e.t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          return `<li><span class="muted small">${time}</span>
            <a href="#/concept/${encodeURIComponent(c.id)}">${esc(c.title)}</a>
            <span class="muted small">${esc(deckTitle(c.deckId))} · ${kindLabel[e.kind]}</span> ${gradePill(e.grade)}</li>`;
        })
        .join("");
      return `<details class="card history-day"${day === dayKey(now) ? " open" : ""}>
          <summary><b>${day === dayKey(now) ? "Today" : day === dayKey(now - DAY_MS) ? "Yesterday" : esc(new Date(day + "T12:00:00").toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" }))}</b>
            <span class="muted small">${reviews.length} reviewed${missed ? ` · ${missed} missed` : ""} · ${evs.length - reviews.length} learned/guessed</span></summary>
          <ol class="history-list">${rows}</ol></details>`;
    })
    .join("");
  return `<h1>What you've reviewed</h1>
    <p class="muted">The last 14 days. Open a concept to reread it, see its questions, or ask Claude about it.</p>
    ${days || `<div class="card"><p class="muted">Nothing yet — start a session from Today.</p></div>`}`;
}

function viewStats(): string {
  const now = Date.now();
  const { state } = ctx;
  const fc = forecast(state, now, 7);
  const max = Math.max(1, ...fc);
  const days = ["Today", "+1", "+2", "+3", "+4", "+5", "+6"];
  const bars = fc
    .map(
      (n, i) =>
        `<div class="fbar"><span class="fill" style="height:${(100 * n) / max}%"></span><b>${n}</b><small>${days[i]}</small></div>`,
    )
    .join("");
  const cal = calibration(state);
  const calRows = cal.length
    ? cal
        .map(
          (b) =>
            `<tr><td>${Math.round(b.lo * 100)}–${Math.round(b.hi * 100)}%</td><td>${Math.round(
              b.predicted * 100,
            )}%</td><td>${Math.round(b.actual * 100)}%</td><td>${b.n}</td></tr>`,
        )
        .join("")
    : `<tr><td colspan="4" class="muted">Appears after your first spaced reviews.</td></tr>`;
  const reviews = state.log.filter((e) => e.kind === "review").length;
  const items = Object.values(state.items);
  return `
    <header class="top"><h1>Progress</h1><a class="button small ghost" href="#/history">🕘 What I've reviewed</a></header>
    <div class="card today-nums">
      <div><b>${items.filter((i) => i.phase === "maintenance").length}</b><span>kept</span></div>
      <div><b>${items.filter((i) => i.phase === "learning").length}</b><span>learning</span></div>
      <div><b>${reviews}</b><span>reviews</span></div>
    </div>
    ${viewTime()}
    <h2 class="section">Upcoming reviews</h2>
    <div class="card forecast">${bars}</div>
    <h2 class="section">Calibration</h2>
    <div class="card">
      <p class="muted">Does the model's predicted recall match what actually happens? If "actual" runs well below "predicted", reviews are coming too late.</p>
      <table class="cal"><thead><tr><th>Bin</th><th>Predicted</th><th>Actual</th><th>n</th></tr></thead><tbody>${calRows}</tbody></table>
    </div>`;
}

// ---------- study time & understanding ----------

const SERIES_SLOTS = 7;

/** Fixed colour per subject: the most-studied subjects (all time) get slots 1–7, so
 * changing the chart range never repaints a subject. The rest fold into "Other". */
function subjectColors(all: DayTime[]): Map<string, string> {
  const totals = [...timeBySubject(ctx.index, all)].filter(([s]) => s !== GENERAL).sort((a, b) => b[1] - a[1]);
  return new Map(totals.slice(0, SERIES_SLOTS).map(([s], i) => [s, `var(--s${i + 1})`]));
}

interface TimeBin {
  label: string;
  title: string;
  bySubject: Map<string, number>;
  total: number;
  estimated: boolean;
}

function timeBins(win: DayTime[], range: number): TimeBin[] {
  const fmtDay = (k: string) => new Date(k + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const groups: DayTime[][] = [];
  if (range > 30) {
    // Weekly bars for long ranges.
    for (const d of win) {
      const wk = weekStart(d.day);
      const last = groups[groups.length - 1];
      if (last && weekStart(last[0].day) === wk) last.push(d);
      else groups.push([d]);
    }
  } else for (const d of win) groups.push([d]);
  return groups.map((g, i) => {
    const bySubject = timeBySubject(ctx.index, g);
    const total = g.reduce((n, d) => n + d.total, 0);
    const first = g[0].day;
    const label =
      range === 7
        ? new Date(first + "T12:00:00").toLocaleDateString(undefined, { weekday: "narrow" })
        : range === 30
          ? i % 7 === 0 ? fmtDay(first) : ""
          : i % 3 === 0 ? fmtDay(first) : "";
    const title = g.length > 1 ? `Week of ${fmtDay(first)}` : fmtDay(first);
    return { label, title, bySubject, total, estimated: g.some((d) => d.estimated && d.total > 0) };
  });
}

function timeChartSvg(bins: TimeBin[], colors: Map<string, string>): string {
  const W = 340,
    H = 150,
    top = 16,
    bottom = 20;
  const plotH = H - top - bottom;
  const max = Math.max(60_000, ...bins.map((b) => b.total));
  const n = bins.length;
  const slot = W / n;
  const barW = Math.max(2, slot - (n > 14 ? 2 : 6));
  const order = [...colors.keys()];
  const fill = (subj: string) => colors.get(subj) ?? "var(--s-other)";
  let bars = "";
  bins.forEach((b, i) => {
    const x = i * slot + (slot - barW) / 2;
    let y = top + plotH;
    const parts = [...b.bySubject].sort((p, q) => {
      const a = order.indexOf(p[0]), c = order.indexOf(q[0]);
      return (a < 0 ? 99 : a) - (c < 0 ? 99 : c);
    });
    const segs = parts
      .map(([subj, ms]) => {
        const h = (ms / max) * plotH;
        y -= h;
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" fill="${fill(subj)}" stroke="var(--surface)" stroke-width="1"/>`;
      })
      .join("");
    const detail = `${b.title}: ${fmtDuration(b.total)}${b.estimated ? " (estimated)" : ""}${parts.length ? " — " + [...parts].sort((p, q) => q[1] - p[1]).map(([s, ms]) => `${s} ${fmtDuration(ms)}`).join(", ") : ""}`;
    bars += `<g class="tbar${b.estimated ? " est" : ""}">${segs}<rect class="hit" x="${(i * slot).toFixed(1)}" y="0" width="${slot.toFixed(1)}" height="${H}" fill="transparent" data-action="time-bar" data-detail="${esc(detail)}"><title>${esc(detail)}</title></rect>
      ${b.label ? `<text x="${(i * slot + slot / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle">${esc(b.label)}</text>` : ""}</g>`;
  });
  const grid = `<line x1="0" x2="${W}" y1="${top}" y2="${top}" class="grid"/><line x1="0" x2="${W}" y1="${top + plotH}" y2="${top + plotH}" class="axis"/>
    <text x="0" y="${top - 5}" class="ylab">${fmtDuration(max)}</text>`;
  return `<svg class="time-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Study time per ${n > 31 ? "week" : "day"}, stacked by subject">${grid}${bars}</svg>`;
}

const pctTxt = (x: number | null) => (x === null ? "—" : `${Math.round(x * 100)}%`);
const NEED_LABEL = { none: "", soon: "Refresher soon", now: "Refresher now" };

function understandingBar(u: Understanding): string {
  return `<div class="ubar" title="${Math.round(u.knownNow * 100)}% of the topic you'd likely recall now">
    <span style="width:${(100 * u.knownNow).toFixed(1)}%"></span></div>`;
}

function levelPill(u: Understanding): string {
  return `<span class="pill lvl-${u.level}">${LEVEL_LABEL[u.level]}</span>${
    u.refresher.need !== "none" ? `<span class="pill need-${u.refresher.need}">${NEED_LABEL[u.refresher.need]}</span>` : ""
  }`;
}

/** Full breakdown of an understanding estimate, with the refresher action. */
function understandingDetail(u: Understanding, scopeNote = ""): string {
  if (!u.seen && !u.timeMs) return `<p class="muted small">Not studied yet.</p>`;
  const last = u.lastStudied === null ? "—" : fmtAgo(Date.now() - u.lastStudied);
  const metric = (v: string, l: string) => `<div><b>${v}</b><span>${l}</span></div>`;
  const reasons = u.refresher.reasons.length ? `<ul class="reasons">${u.refresher.reasons.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : "";
  const action =
    u.refresher.conceptIds.length
      ? `<button class="${u.refresher.need === "now" ? "primary" : ""}" data-action="drill" data-ids="${esc(u.refresher.conceptIds.join(","))}">Refresh ${u.refresher.conceptIds.length} concept${u.refresher.conceptIds.length === 1 ? "" : "s"} (~${u.refresher.minutes} min)</button>`
      : "";
  const goal = u.goals.length
    ? `<p class="muted small">${u.goals
        .map((p) => `${p.goal.target === "master" ? "Master" : "Learn"} by ${p.goal.by}: ${p.done}/${p.total}, ${STATUS_LABEL[p.status] ?? p.status}`)
        .join(" · ")}${u.goalMinutes ? ` · about <b>${fmtDuration(u.goalMinutes * 60_000)}</b> of study left (≈${fmtDuration((u.goalMinutes * 60_000) / Math.max(1, Math.min(...u.goals.map((p) => p.daysLeft))))}/day)` : ""}</p>`
    : "";
  return `<div class="umetrics">
      ${metric(pctTxt(u.knownNow), "of topic recallable now")}
      ${metric(pctTxt(u.recallNow), "recall of what you've met")}
      ${metric(`${u.seen}/${u.total}`, `met · ${u.kept} kept`)}
      ${metric(pctTxt(u.accuracy30), "right first time (30d)")}
      ${metric(u.durabilityDays === null ? "—" : fmtInterval(u.durabilityDays), "typical memory lasts")}
      ${metric(fmtDuration(u.timeMs), `studied · ${fmtDuration(u.time7Ms)} this week`)}
    </div>
    <p class="muted small">Best guess from ${u.reviews} review${u.reviews === 1 ? "" : "s"} (${u.confidence} confidence). Last studied ${last}.${
      Math.abs(u.calibration - 1) >= 0.08
        ? ` You recall ${u.calibration < 1 ? "less" : "more"} on this topic than the memory model predicts, so the estimate is adjusted ${u.calibration < 1 ? "down" : "up"} (×${u.calibration.toFixed(2)}).`
        : ""
    }${scopeNote ? " " + scopeNote : ""}</p>
    ${goal}${reasons}${action}`;
}

function fmtAgo(ms: number): string {
  const d = Math.floor(ms / DAY_MS);
  if (d <= 0) return "today";
  if (d === 1) return "yesterday";
  return `${d} days ago`;
}

function viewTime(): string {
  const now = Date.now();
  const { state, index, scheduler } = ctx;
  const all = dailyTime(state);
  const range = ctx.timeRange;
  const win = timeWindow(state, now, range, all);
  const colors = subjectColors(all);
  const bins = timeBins(win, range);
  const total = win.reduce((n, d) => n + d.total, 0);
  const studyDays = win.filter((d) => d.total > 0).length;
  const today = win[win.length - 1].total;
  const rangeBtn = (r: number) => `<button class="small ${range === r ? "primary" : "ghost"}" data-action="time-range" data-range="${r}">${r}d</button>`;

  const inRange = timeBySubject(index, win);
  const allTime = timeBySubject(index, all);
  const legendItems = [...colors.keys()].filter((s) => inRange.get(s));
  const hasOther = [...inRange.keys()].some((s) => !colors.has(s) && inRange.get(s));
  const legend = [...legendItems.map((s) => [s, colors.get(s)!] as const), ...(hasOther ? [["Other & general", "var(--s-other)"] as const] : [])]
    .map(([s, c]) => `<span class="lg"><i style="background:${c}"></i>${esc(s)}</span>`)
    .join("");

  const rows = subjects(index)
    .map(({ subject, decks }) => {
      const u = understanding(state, index, scheduler, now, decks, { startedOnly: true, all });
      return { subject, decks, u, t: inRange.get(subject) ?? 0, tAll: allTime.get(subject) ?? 0 };
    })
    .filter((r) => r.u.seen || r.tAll)
    .sort((a, b) => b.t - a.t || b.tAll - a.tAll);
  const untouched = subjects(index).length - rows.length;
  const table = rows.length
    ? rows
        .map(({ subject, decks, u, t, tAll }) => {
          const levels =
            decks.length > 1
              ? decks
                  .map((d) => {
                    const ud = understanding(state, index, scheduler, now, [d], { all });
                    if (!ud.seen && !ud.timeMs) return "";
                    return `<div class="level-row"><a href="#/deck/${encodeURIComponent(d.id)}">${esc(d.title)}</a>
                      <span class="muted small">${fmtDuration(ud.timeMs)} · ${pctTxt(ud.knownNow)} known · ${ud.seen}/${ud.total} met</span>
                      <span>${levelPill(ud)}</span></div>`;
                  })
                  .join("")
              : "";
          const started = decks.filter((d) => d.concepts.some((c) => state.items[c.id] && state.items[c.id].phase !== "new")).length;
          const scope = decks.length > 1 ? `Covers the ${started} of ${decks.length} levels you've started.` : "";
          return `<details class="subj-row">
            <summary>
              <i class="sw" style="background:${colors.get(subject) ?? "var(--s-other)"}"></i>
              <span class="subj-name">${esc(subject)}</span>
              <span class="subj-time"><b>${fmtDuration(t)}</b><small>${fmtDuration(tAll)} total</small></span>
              <span class="subj-u">${understandingBar(u)}<small>${pctTxt(u.knownNow)} · ${LEVEL_LABEL[u.level]}</small></span>
              ${u.refresher.need !== "none" ? `<span class="pill need-${u.refresher.need}" title="${esc(u.refresher.reasons.join("; "))}">${u.refresher.need === "now" ? "refresh" : "soon"}</span>` : `<span></span>`}
            </summary>
            <div class="subj-body">${understandingDetail(u, scope)}${levels ? `<div class="levels">${levels}</div>` : ""}</div>
          </details>`;
        })
        .join("")
    : `<p class="muted small">Study a topic and your time and understanding appear here.</p>`;
  const general = allTime.get(GENERAL) ?? 0;
  const anyEstimated = bins.some((b) => b.estimated);

  return `
    <h2 class="section">Study time</h2>
    <div class="card time">
      <div class="range">${rangeBtn(7)}${rangeBtn(30)}${rangeBtn(90)}</div>
      <div class="time-head"><div class="today-nums">
        <div><b>${fmtDuration(today)}</b><span>today</span></div>
        <div><b>${fmtDuration(total)}</b><span>last ${range} days</span></div>
        <div><b>${fmtDuration(studyDays ? total / studyDays : 0)}</b><span>per study day</span></div>
      </div></div>
      ${total ? timeChartSvg(bins, colors) : `<p class="muted small">No study time in the last ${range} days.</p>`}
      <div class="legend">${legend}</div>
      <p id="time-detail" class="muted small">Tap a bar for details.${anyEstimated ? " Faded bars are estimated from your answers (before time tracking began)." : ""}</p>
    </div>
    <h2 class="section">By subject</h2>
    <p class="muted small">Time counts only while the app is open and in use. Understanding is a best guess from the memory model: the share of the subject you'd likely recall right now, how long memories last and how often you get cards right. Tap a subject for the breakdown.</p>
    <div class="card subj-table">${table}</div>
    <p class="muted small">${untouched ? `${untouched} subject${untouched === 1 ? "" : "s"} not started yet. ` : ""}${general ? `${fmtDuration(general)} on Today, Goals and Settings.` : ""}</p>`;
}

function viewSettings(): string {
  const st = ctx.state.settings;
  const claude = tutor.loadConfig();
  const deckRows = ctx.index.decks
    .map((d) => {
      const ds = deckSettingsFor(st, d.id);
      return `<div class="deck-setting">
        <div class="deck-title">${esc(d.title)}</div>
        <label class="toggle"><input type="checkbox" data-setting="deck-enabled" data-deck="${d.id}" ${
          ds.enabled ? "checked" : ""
        }> Active</label>
        <label>Priority <select data-setting="deck-weight" data-deck="${d.id}">${[0.5, 1, 1.5, 2]
          .map((w) => `<option value="${w}" ${w === ds.weight ? "selected" : ""}>${w}×</option>`)
          .join("")}</select></label>
        <label>Deadline <input type="date" data-setting="deck-deadline" data-deck="${d.id}" value="${
          ds.deadline ? ds.deadline.slice(0, 10) : ""
        }"></label>
      </div>`;
    })
    .join("");
  return `
    <header class="top"><h1>Settings</h1></header>
    <div class="card form">
      <label>Target recall when a review comes due
        <select data-setting="targetRetention">${[0.8, 0.85, 0.9, 0.95]
          .map((v) => `<option value="${v}" ${v === st.targetRetention ? "selected" : ""}>${Math.round(v * 100)}%</option>`)
          .join("")}</select></label>
      <p class="muted small">Higher = more frequent reviews. 90% is a good default.</p>
      <label>New concepts per day <input type="number" min="0" max="50" data-setting="newPerDay" value="${st.newPerDay}"></label>
      <label>Max reviews per session <input type="number" min="5" max="500" data-setting="maxReviewsPerSession" value="${
        st.maxReviewsPerSession
      }"></label>
    </div>
    <h2 class="section">Topics</h2>
    <div class="card">${deckRows}
      <p class="muted small">A deadline (e.g. an exam or talk) shortens gaps to suit the date (Cepeda et al., 2008).</p></div>
    <h2 class="section">Claude</h2>
    <div class="card form">
      <label>Connection <select data-claude="backend">${(
        [
          ["auto", "Auto: Claude Code if running, else API key"],
          ["bridge", "Claude Code on this computer"],
          ["api", "API key"],
        ] as const
      )
        .map(([v, l]) => `<option value="${v}" ${v === claude.backend ? "selected" : ""}>${l}</option>`)
        .join("")}</select></label>
      <p class="muted small">Claude Code bridge: <span id="bridge-status">checking…</span></p>
      <p class="muted small"><b>Claude Code</b> uses the login you already have in the Claude Code CLI (e.g. Google sign-in to your Claude plan), with no key. Install it on this computer with <code>scripts/install-bridge.sh</code> in the app folder, then open the app from <a href="http://127.0.0.1:8787/">127.0.0.1:8787</a> (the desktop launcher is switched there for you). Browsers block the public website from reaching it, and it isn't reachable from your phone.</p>
      <p class="muted small"><b>API key</b> works anywhere.
        ${claude.apiKey ? `Key saved: <code>${esc(claude.apiKey.slice(0, 10))}…${esc(claude.apiKey.slice(-4))}</code>` : "No key saved yet."}</p>
      <label>API key <input type="password" data-claude="apiKey" autocomplete="off" placeholder="${claude.apiKey ? "Replace key…" : "sk-ant-…"}"></label>
      <label>Model <select data-claude="model">${tutor.MODELS.map(
        (m) => `<option value="${m.id}" ${m.id === claude.model ? "selected" : ""}>${esc(m.label)}</option>`,
      ).join("")}</select></label>
      <label>Thinking effort <select data-claude="effort">${(["low", "medium", "high"] as const)
        .map((e) => `<option value="${e}" ${e === claude.effort ? "selected" : ""}>${e}</option>`)
        .join("")}</select></label>
      <p class="muted small">Higher effort gives more careful answers but is slower and costs more. Get a key in the
        <a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener">Claude Console ↗</a>. It's stored only on this device, is never included in backups, and is sent only to Anthropic.</p>
      ${claude.apiKey ? `<button class="danger" data-action="claude-forget">Remove key from this device</button>` : ""}
    </div>
    <h2 class="section">Your data</h2>
    <div class="card row-actions">
      <button data-action="export">Export backup (file)</button>
      <button data-action="copy-backup">Copy backup to clipboard</button>
      <label class="button">Import backup<input type="file" accept="application/json" data-action-change="import" hidden></label>
      <button class="danger" data-action="reset">Reset all progress</button>
      <p class="muted small">Progress is stored on this device. Export regularly; the review log is also what a personalized memory model will be fitted on.</p>
    </div>
    <p class="muted small center">Member Berry v0.1 · content from OSSU and linked sources</p>`;
}

// ---------- knowledge tests (benchmark / in-depth / spacing) ----------

const TEST_KIND_LABEL: Record<TestKind, string> = { benchmark: "Benchmark", depth: "In-depth set", space: "Spacing check" };
const CONF_LABEL: Record<Confidence, string> = { guess: "Guessing", unsure: "Unsure", sure: "Sure" };
const OUTCOME_LABEL: Record<Outcome, string> = { missed: "Missed it", partial: "Partly", right: "Got it" };

/** "deck:<id>" or "subj:<name>" -> deck ids in scope. */
function testScopeDecks(scope: string): string[] {
  if (scope.startsWith("subj:")) {
    const name = scope.slice(5);
    return subjects(ctx.index).find((x) => x.subject === name)?.decks.map((d) => d.id) ?? [];
  }
  const id = scope.slice(5);
  return ctx.index.decks.some((d) => d.id === id) ? [id] : [];
}
function testScopeLabel(scope: string): string {
  return scope.startsWith("subj:") ? scope.slice(5) : deckTitle(scope.slice(5));
}
const studiedIn = (deckIds: string[]) =>
  ctx.index.decks
    .filter((d) => deckIds.includes(d.id))
    .reduce((n, d) => n + d.concepts.filter((c) => ctx.state.items[c.id] && ctx.state.items[c.id].phase !== "new").length, 0);

function defaultTestScope(): string {
  // The topic studied most recently.
  for (let i = ctx.state.log.length - 1; i >= 0; i--) {
    const e = ctx.state.log[i];
    if (e.kind === "review" && ctx.index.decks.some((d) => d.id === e.deckId)) return `deck:${e.deckId}`;
  }
  return `deck:${ctx.index.decks[0]?.id ?? ""}`;
}

function viewTest(arg?: string): string {
  if (arg && ctx.index.decks.some((d) => d.id === arg)) ctx.testScope = `deck:${arg}`;
  ctx.testScope ??= defaultTestScope();
  const scope = ctx.testScope;
  const decks = testScopeDecks(scope);
  const now = Date.now();
  const { state, index, scheduler } = ctx;
  const seen = studiedIn(decks);
  const total = index.decks.filter((d) => decks.includes(d.id)).reduce((n, d) => n + d.concepts.length, 0);
  const size = ctx.testSize;
  const counts = {
    depth: buildTest(state, index, scheduler, now, { kind: "depth", decks, size: 200 }).length,
    flagged: depthQueue(state, index, decks).length,
    space: buildTest(state, index, scheduler, now, { kind: "space", decks, size: 200 }).length,
  };
  const opts = subjects(index)
    .map(({ subject, decks: ds }) => {
      const whole = ds.length > 1 ? `<option value="subj:${esc(subject)}" ${scope === `subj:${subject}` ? "selected" : ""}>All of ${esc(subject)}</option>` : "";
      return `<optgroup label="${esc(subject)}">${whole}${ds
        .map((d) => `<option value="deck:${esc(d.id)}" ${scope === `deck:${d.id}` ? "selected" : ""}>${esc(d.title)}</option>`)
        .join("")}</optgroup>`;
    })
    .join("");

  const kindCard = (kind: TestKind, icon: string, blurb: string, n: number, disabledNote: string) =>
    `<div class="card test-kind">
      <div><b>${icon} ${TEST_KIND_LABEL[kind]}</b><p class="muted small">${blurb}</p></div>
      ${
        n > 0
          ? `<button class="${kind === "benchmark" ? "primary" : ""}" data-action="test-start" data-kind="${kind}">Start · ${Math.min(n, size)} question${Math.min(n, size) === 1 ? "" : "s"}</button>`
          : `<span class="muted small">${disabledNote}</span>`
      }
    </div>`;

  const benchN = seen + (ctx.testPlacement ? total - seen : 0);
  const standings = index.decks
    .filter((d) => decks.includes(d.id))
    .map((d) => {
      const hist = benchmarkHistory(state, d.id);
      const last = hist.at(-1);
      const prev = hist.at(-2);
      const trend = last && prev ? ` <span class="${last.score >= prev.score ? "up" : "down"}">${last.score >= prev.score ? "▲" : "▼"} from ${pctTxt(prev.score)}</span>` : "";
      const deep = depthQueue(state, index, [d.id]).length;
      return `<li><a href="#/deck/${encodeURIComponent(d.id)}">${esc(d.title)}</a>
        <span class="small">${last ? `<b>${pctTxt(last.score)}</b>${trend} · ${fmtAgo(now - last.t)}` : `<span class="muted">not benchmarked</span>`}${
          deep ? ` · <span class="flag">${deep} to review in depth</span>` : ""
        }</span></li>`;
    })
    .join("");

  const past = [...state.tests]
    .reverse()
    .slice(0, 8)
    .map((r) => {
      const sm = summarize(r);
      return `<li><a href="#/testresult/${r.t}">${esc(TEST_KIND_LABEL[r.kind])}: ${esc(r.label)}</a>
        <span class="small muted">${pctTxt(sm.score)} · ${sm.n} q · ${fmtAgo(now - r.t)}</span></li>`;
    })
    .join("");

  return `
    <header class="top"><h1>Test</h1></header>
    ${ctx.test && !ctx.test.done ? `<a class="card setup" href="#/quiz"><b>▶ Resume your ${TEST_KIND_LABEL[ctx.test.record.kind].toLowerCase()}</b><span class="muted small">${esc(ctx.test.record.label)}: ${ctx.test.items.length - ctx.test.pos} questions left</span></a>` : ""}
    <p class="muted small">Check what you really know. Say how sure you are before you see each answer; that sorts the topic into what needs in-depth review and what can be spaced further apart. Every answer counts as a review.</p>
    <div class="card form test-form">
      <label>Topic <select data-test="scope">${opts}</select></label>
      <label>Questions <select data-test="size">${[5, 10, 20, 30]
        .map((n) => `<option value="${n}" ${n === size ? "selected" : ""}>${n}</option>`)
        .join("")}</select></label>
      <p class="muted small">${seen} of ${total} concepts studied in ${esc(testScopeLabel(scope))}.</p>
    </div>
    ${kindCard(
      "benchmark",
      "📏",
      `A representative sample: weak, middling and strong concepts in equal measure, so your score is comparable from test to test.
       <label class="toggle"><input type="checkbox" data-test="placement" ${ctx.testPlacement ? "checked" : ""}> Include concepts I haven't studied (placement: what you already know skips ahead)</label>`,
      benchN,
      "Study a few concepts here first, or turn on placement.",
    )}
    ${kindCard(
      "depth",
      "🔍",
      `${counts.flagged ? `<b>${counts.flagged}</b> flagged by your tests, then` : "Your"} weakest concepts by predicted recall. Harder question variants, with the lesson open after each answer.`,
      counts.depth,
      "Nothing studied here yet.",
    )}
    ${kindCard(
      "space",
      "🌱",
      "Strong concepts checked early. The ones you're sure of are pushed further out, freeing time for the weak spots.",
      counts.space,
      "No strong concepts here yet (recall ≥ 80%, at most one lapse).",
    )}
    ${standings ? `<h2 class="section">Benchmarks</h2><div class="card"><ul class="test-standings">${standings}</ul></div>` : ""}
    ${past ? `<h2 class="section">Past tests</h2><div class="card"><ul class="test-past">${past}</ul></div>` : ""}`;
}

function startTest(kind: TestKind) {
  const scope = ctx.testScope ?? defaultTestScope();
  const decks = testScopeDecks(scope);
  const now = Date.now();
  const items = buildTest(ctx.state, ctx.index, ctx.scheduler, now, {
    kind,
    decks,
    size: ctx.testSize,
    placement: kind === "benchmark" && ctx.testPlacement,
  });
  if (!items.length) {
    alert("Nothing to test here yet.");
    return;
  }
  ctx.test = new KnowledgeTest(ctx.state, ctx.index, ctx.scheduler, items, { kind, decks, label: testScopeLabel(scope) });
  ctx.testConf = null;
  ctx.revealed = false;
  ctx.scratch = "";
  ctx.shownAt = now;
  go("#/quiz");
}

function viewQuiz(): string {
  const q = ctx.test;
  if (!q) return `<div class="card"><p>No test running.</p><a class="button" href="#/test">Back</a></div>`;
  if (q.done) return testResultHtml(q.record, true);
  const item = q.current!;
  const c = q.concept(item);
  const p = q.prompt(item);
  const deck = ctx.index.decks.find((d) => d.id === c.deckId)!;
  const pct = Math.round((100 * q.pos) / q.items.length);
  const mine = ctx.scratch.trim() ? `<div class="mine"><div class="label">Your answer</div><div class="pre">${esc(ctx.scratch.trim())}</div></div>` : "";
  const body = !ctx.revealed
    ? `<textarea class="scratch" rows="3" placeholder="Type your answer (optional)">${esc(ctx.scratch)}</textarea>
       <p class="hint">How sure are you? (picking one shows the answer)</p>
       <div class="grades three">${(["guess", "unsure", "sure"] as Confidence[])
         .map((k, i) => `<button class="grade conf-${k}" data-action="test-conf" data-conf="${k}"><span>${CONF_LABEL[k]}</span><small>${i + 1}</small></button>`)
         .join("")}</div>`
    : `${mine}<div class="answer"><div class="label">Answer</div><div class="md">${md(p.answer)}</div></div>
       <details class="lesson" ${q.record.kind === "depth" ? "open" : ""}><summary>📖 The lesson</summary><div class="md">${md(c.explanation)}</div></details>
       <p class="hint">You said: <b>${CONF_LABEL[ctx.testConf!]}</b>. How did you do?</p>
       <div class="grades three">${(["missed", "partial", "right"] as Outcome[])
         .map((o, i) => `<button class="grade out-${o}" data-action="test-out" data-out="${o}"><span>${OUTCOME_LABEL[o]}</span><small>${i + 1}</small></button>`)
         .join("")}</div>`;
  return `
    <header class="session-top">
      <button class="ghost small" data-action="test-quit">✕</button>
      <div class="progress"><span style="width:${pct}%"></span></div>
      <span class="count">${q.items.length - q.pos}</span>
    </header>
    <div class="chips"><span class="chip step-recall">${TEST_KIND_LABEL[q.record.kind]}</span><span class="chip">${esc(deck.title)}</span>${
      item.isNew ? `<span class="chip step-pretest">Not studied yet</span>` : ""
    }</div>
    <article class="card study-card"${speakLang(deck)}>
      <div class="concept-title">${esc(c.title)}</div>
      <div class="question md">${md(p.question)}</div>
      ${body}
    </article>`;
}

function gapTxt(a: TestAnswer): string {
  if (a.grade === null) return "left for its lesson";
  const after = a.gapAfter === null ? "—" : fmtInterval(a.gapAfter);
  if (a.gapBefore === null) return `next in ${after}`;
  return `${a.gapBefore < 0.01 ? "was due now" : `was due in ${fmtInterval(a.gapBefore)}`} → ${after}`;
}

function testResultHtml(rec: TestRecord, live: boolean): string {
  const sm = summarize(rec);
  const row = (a: TestAnswer) => {
    const c = ctx.index.concepts.get(a.conceptId);
    return `<li><a href="#/concept/${encodeURIComponent(a.conceptId)}">${esc(c?.title ?? a.conceptId)}</a>
      <small>${CONF_LABEL[a.confidence].toLowerCase()} · ${OUTCOME_LABEL[a.outcome].toLowerCase()} · ${gapTxt(a)}</small></li>`;
  };
  const drillIds = sm.depth.filter((a) => a.grade !== null).map((a) => a.conceptId);
  const cmp =
    sm.expected === null || sm.score === null
      ? ""
      : `<p class="muted small">The memory model expected about ${pctTxt(sm.expected)}. ${
          sm.score > sm.expected + 0.1
            ? "You know this better than your review history suggests."
            : sm.score < sm.expected - 0.1
              ? "You know this less well than your review history suggests; the in-depth set below is where to spend time."
              : "That matches how you've been reviewing."
        }</p>`;
  const calib =
    sm.sureRight === null
      ? ""
      : `<p class="muted small">When you said “sure” you were right ${pctTxt(sm.sureRight)} of the time${sm.sureRight < 0.8 ? ": be a little more sceptical of that feeling" : ""}.</p>`;
  const section = (title: string, note: string, xs: TestAnswer[], cls: string) =>
    xs.length ? `<div class="card ${cls}"><h3>${title} <span class="muted small">${xs.length}</span></h3><p class="muted small">${note}</p><ul class="test-list">${xs.map(row).join("")}</ul></div>` : "";
  return `
    <div class="card summary"><h2>${TEST_KIND_LABEL[rec.kind]}: ${esc(rec.label)}</h2>
      <div class="today-nums">
        <div><b>${pctTxt(sm.score)}</b><span>score</span></div>
        <div><b>${sm.depth.length}</b><span>review in depth</span></div>
        <div><b>${sm.space.length}</b><span>more space</span></div>
      </div>
      ${cmp}${calib}
      ${drillIds.length ? `<button class="primary big" data-action="drill" data-ids="${esc(drillIds.join(","))}">🔍 Drill the in-depth set now</button>` : ""}
      <button class="${drillIds.length ? "ghost" : "primary big"}" data-action="test-done">${live ? "Done" : "Back to tests"}</button>
    </div>
    ${section("🔍 Review in depth", "Missed, partly right, or right by guessing. These come back soon; read the lesson and use the drill.", sm.depth, "test-depth")}
    ${section("🌱 More space", "Right and sure. Graded Easy, so their reviews spread further apart.", sm.space, "test-space")}
    ${section("Steady", "Right but unsure. Kept on their normal schedule.", sm.steady, "")}`;
}

function viewTestResult(arg?: string): string {
  const rec = ctx.state.tests.find((r) => String(r.t) === arg);
  if (!rec) return `<div class="card"><p>Test not found.</p><a class="button" href="#/test">Back</a></div>`;
  return `<header class="top"><a href="#/test" class="back">‹</a><h1>Test result</h1></header>${testResultHtml(rec, false)}`;
}

function testConfidence(conf: Confidence) {
  ctx.testConf = conf;
  ctx.revealed = true;
  render();
}

function testOutcome(out: Outcome) {
  const q = ctx.test;
  if (!q || q.done || !ctx.testConf) return;
  q.answer(ctx.testConf, out, Date.now() - ctx.shownAt);
  q.commit();
  save();
  ctx.testConf = null;
  ctx.revealed = false;
  ctx.scratch = "";
  ctx.shownAt = Date.now();
  render();
}

// ---------- actions ----------

function startSession(opts: { deckFilter?: string[]; extraNew?: number; focus?: string[]; ahead?: boolean } = {}) {
  const now = Date.now();
  const { state, index, scheduler } = ctx;
  let plan = planSession(state, index, scheduler, now, {
    deckFilter: opts.deckFilter,
    focus: opts.focus,
    ahead: opts.ahead,
  });
  if (opts.extraNew) {
    // Temporarily raise today's allowance for an explicit "learn more" request.
    const saved = state.settings.newPerDay;
    state.settings.newPerDay = (state.newIntroduced[dayKey(now)] ?? 0) + opts.extraNew;
    plan = planSession(state, index, scheduler, now, { deckFilter: opts.deckFilter });
    state.settings.newPerDay = saved;
  }
  if (!plan.reviews.length && !plan.newConcepts.length) {
    alert("Nothing to study right now — everything is scheduled for later.");
    return;
  }
  ctx.session = new Session(state, index, scheduler, plan);
  ctx.revealed = false;
  ctx.scratch = "";
  ctx.viewing = null;
  ctx.mine = [];
  ctx.showLog = false;
  ctx.shownAt = Date.now();
  go("#/session");
}

/** Finish the live card (acknowledge or grade), remembering what was typed on it. */
function complete(finish: (s: Session) => void) {
  const s = ctx.session;
  if (!s || s.done) return;
  ctx.mine[s.history.length] = ctx.scratch.trim();
  finish(s);
  advanceRender();
}

function advanceRender() {
  ctx.viewing = null;
  ctx.scratch = "";
  ctx.revealed = false;
  ctx.shownAt = Date.now();
  save();
  render();
}

const speakLang = (deck: Deck) => (deck.lang ? ` data-speak-lang="${esc(deck.lang)}"` : "");

/** In language decks, bold text is target-language: mark it so a tap reads it aloud. */
function markSpeakable(root: HTMLElement) {
  const canSpeak = "speechSynthesis" in window;
  for (const el of root.querySelectorAll<HTMLElement>("[data-speak-lang] .md strong")) {
    // Each phrase takes its direction from its own text, so Hebrew punctuation stays put in English lines.
    el.dir = "auto";
    if (canSpeak) el.classList.add("speak");
  }
}

function speak(text: string, lang: string) {
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\(.*?\)/g, "").trim());
  u.lang = lang;
  const voice = synth.getVoices().find((v) => v.lang.replace("_", "-").toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
  if (voice) u.voice = voice;
  u.rate = 0.9;
  synth.speak(u);
}

function onClick(e: Event) {
  const say = (e.target as HTMLElement).closest<HTMLElement>("strong.speak");
  if (say) {
    const lang = say.closest<HTMLElement>("[data-speak-lang]")?.dataset.speakLang;
    if (lang) speak(say.textContent ?? "", lang);
    return;
  }
  const img = (e.target as HTMLElement).closest<HTMLImageElement>("img[data-zoom]");
  if (img) {
    img.closest("figure")?.classList.toggle("zoomed");
    return;
  }
  const el = (e.target as HTMLElement).closest<HTMLElement>("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  const s = ctx.session;
  switch (action) {
    case "start":
      return startSession();
    case "start-extra":
      return startSession({ extraNew: 3 });
    case "start-deck":
      return startSession({ deckFilter: [el.dataset.deck!], ahead: true });
    case "test-start":
      return startTest(el.dataset.kind as TestKind);
    case "test-conf":
      return testConfidence(el.dataset.conf as Confidence);
    case "test-out":
      return testOutcome(el.dataset.out as Outcome);
    case "test-quit":
      if (!ctx.test || ctx.test.done || confirm("End this test? Answers so far are kept.")) {
        const q = ctx.test;
        ctx.test = null;
        if (q?.record.answers.length) return go(`#/testresult/${q.record.t}`);
        go("#/test");
      }
      return;
    case "test-done":
      ctx.test = null;
      return go("#/test");
    case "drill":
      ctx.test = null;
      return startSession({ focus: (el.dataset.ids ?? "").split(",").filter(Boolean) });
    case "time-range": {
      const y = window.scrollY;
      ctx.timeRange = Number(el.dataset.range) === 90 ? 90 : Number(el.dataset.range) === 30 ? 30 : 7;
      render();
      window.scrollTo(0, y);
      return;
    }
    case "time-bar": {
      const out = document.getElementById("time-detail");
      if (out) out.textContent = el.dataset.detail ?? "";
      app().querySelectorAll(".tbar.sel").forEach((g) => g.classList.remove("sel"));
      el.closest(".tbar")?.classList.add("sel");
      return;
    }
    case "ask":
      if (el.dataset.concept) return askAboutConcept(el.dataset.concept);
      return askAboutCard(el.dataset.ask);
    case "coach":
      return openCoach();
    case "claude-forget": {
      const cfg = tutor.loadConfig();
      cfg.apiKey = "";
      tutor.saveConfig(cfg);
      return render();
    }
    case "link-add": {
      const key = el.dataset.key!;
      const form = el.closest<HTMLElement>("[data-link-form]")!;
      const title = (form.querySelector<HTMLInputElement>("[name=title]")!.value || "").trim();
      const url = (form.querySelector<HTMLInputElement>("[name=url]")!.value || "").trim();
      if (!isUrl(url)) return alert("Enter a full link starting with https://");
      (ctx.state.links[key] ??= []).push({ title: title || url.replace(/^https?:\/\//, "").slice(0, 60), url });
      save();
      return render();
    }
    case "link-remove": {
      const list = ctx.state.links[el.dataset.key!];
      if (!list || !confirm("Remove this link?")) return;
      list.splice(Number(el.dataset.i), 1);
      if (!list.length) delete ctx.state.links[el.dataset.key!];
      save();
      return render();
    }
    case "goals-save": {
      const f = el.closest<HTMLElement>(".goals-form")!;
      const val = (n: string) => (f.querySelector(`[name=${n}]`) as HTMLInputElement).value;
      const g = ctx.state.goals;
      g.dailyCards = clampInt(val("dailyCards"), 0, 500);
      g.daysPerWeek = clampInt(val("daysPerWeek"), 1, 7);
      g.plan = val("plan").trim();
      g.why = val("why").trim();
      g.setAt ??= Date.now();
      save();
      return go("#/home");
    }
    case "goal-add": {
      const f = el.closest<HTMLElement>(".goal-add")!;
      const val = (n: string) => (f.querySelector(`[name=${n}]`) as HTMLInputElement).value;
      const by = val("by");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(by) || by < dayKey(Date.now())) return alert("Pick a date from today on.");
      const deckId = val("deck");
      const target = val("target") === "master" ? "master" : "learn";
      const now = Date.now();
      const g = ctx.state.goals;
      g.topics = g.topics.filter((t) => !(t.deckId === deckId && t.target === target));
      g.topics.push(newTopicGoal(ctx.state, ctx.index, deckId, target, by, now));
      g.setAt ??= now;
      const ds = (ctx.state.settings.decks[deckId] ??= defaultDeckSettings());
      ds.enabled = true; // a goal on a paused topic would never move
      if ((f.querySelector("[name=exam]") as HTMLInputElement).checked) ds.deadline = new Date(by + "T23:59:00").toISOString();
      save();
      return render();
    }
    case "goal-remove": {
      if (!confirm("Remove this goal?")) return;
      ctx.state.goals.topics = ctx.state.goals.topics.filter((t) => t.id !== el.dataset.id);
      save();
      return render();
    }
    case "checkin-save": {
      const f = el.closest<HTMLElement>(".checkin")!;
      const rating = Number((f.querySelector("[name=rating]:checked") as HTMLInputElement | null)?.value ?? 3) as 1 | 2 | 3 | 4 | 5;
      const note = (f.querySelector("[name=note]") as HTMLTextAreaElement).value.trim();
      ctx.state.checkins.push({ week: f.dataset.week!, rating, note, t: Date.now() });
      save();
      return render();
    }
    case "reveal":
      ctx.revealed = true;
      return render();
    case "ack":
      return complete((ss) => ss.acknowledge());
    case "grade": {
      const ms = Date.now() - ctx.shownAt;
      return complete((ss) => ss.answer(Number(el.dataset.grade) as Grade, ms));
    }
    case "nav-back":
      return navigate(-1);
    case "nav-fwd":
      return navigate(1);
    case "nav-live":
      ctx.viewing = null;
      return render();
    case "nav-to":
      ctx.viewing = Number(el.dataset.i);
      ctx.showLog = false;
      return render();
    case "toggle-log":
      ctx.showLog = !ctx.showLog;
      return render();
    case "quit":
      if (!s || s.done || confirm("End this session? Progress so far is saved.")) {
        ctx.session = null;
        go("#/home");
      }
      return;
    case "home":
      ctx.session = null;
      return go("#/home");
    case "export":
      return exportBackup();
    case "copy-backup":
      navigator.clipboard
        .writeText(serialize(ctx.state))
        .then(() => alert("Backup copied. Paste it somewhere safe (notes, email to yourself)."))
        .catch((err) => alert(`Couldn't copy: ${err}`));
      return;
    case "reset":
      if (confirm("Delete all progress on this device? Export a backup first if unsure.")) {
        ctx.state = deserialize(null);
        save();
        go("#/home");
      }
      return;
  }
}

function onChange(e: Event) {
  const el = e.target as HTMLInputElement | HTMLSelectElement;
  if (el.dataset.claude) {
    const cfg = tutor.loadConfig();
    const k = el.dataset.claude;
    if (k === "apiKey") {
      if (!el.value.trim()) return;
      cfg.apiKey = el.value.trim();
    } else if (k === "model") cfg.model = el.value;
    else if (k === "effort") cfg.effort = el.value as tutor.TutorConfig["effort"];
    else if (k === "backend") cfg.backend = el.value as tutor.Backend;
    tutor.saveConfig(cfg);
    if (k === "apiKey") render();
    return;
  }
  if (el.dataset.test) {
    if (el.dataset.test === "scope") ctx.testScope = el.value;
    else if (el.dataset.test === "size") ctx.testSize = clampInt(el.value, 1, 100);
    else if (el.dataset.test === "placement") ctx.testPlacement = (el as HTMLInputElement).checked;
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
    return;
  }
  if (el.dataset.actionChange === "import") {
    void importBackup(el as HTMLInputElement);
    return;
  }
  const key = el.dataset.setting;
  if (!key) return;
  const st = ctx.state.settings;
  const deckId = el.dataset.deck;
  const deck = deckId ? (st.decks[deckId] ??= defaultDeckSettings()) : null;
  switch (key) {
    case "targetRetention":
      st.targetRetention = Number(el.value);
      break;
    case "newPerDay":
      st.newPerDay = clampInt(el.value, 0, 50);
      break;
    case "maxReviewsPerSession":
      st.maxReviewsPerSession = clampInt(el.value, 5, 500);
      break;
    case "deck-enabled":
      deck!.enabled = (el as HTMLInputElement).checked;
      break;
    case "deck-weight":
      deck!.weight = Number(el.value);
      break;
    case "deck-deadline":
      deck!.deadline = el.value ? new Date(el.value + "T23:59:00").toISOString() : null;
      break;
  }
  save();
}

function onKey(e: KeyboardEvent) {
  if (route().name === "quiz" && ctx.test && !ctx.test.done) {
    if ((e.target as HTMLElement).closest("textarea, input, select, button, #tutor")) return;
    const k = Number(e.key);
    if (k >= 1 && k <= 3) {
      if (!ctx.revealed) testConfidence((["guess", "unsure", "sure"] as Confidence[])[k - 1]);
      else testOutcome((["missed", "partial", "right"] as Outcome[])[k - 1]);
    }
    return;
  }
  if (route().name !== "session" || !ctx.session) return;
  if ((e.target as HTMLElement).closest("textarea, input, select, button, .viewer3d, #tutor")) return;
  if (e.key === "Escape") document.querySelector(".figure.zoomed")?.classList.remove("zoomed");
  if (e.key === "ArrowLeft") return navigate(-1);
  if (e.key === "ArrowRight") return navigate(1);
  if (ctx.session.done || ctx.viewing !== null) return;
  const step = ctx.session.current!;
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    if (step.type === "study" || (step.type === "pretest" && ctx.revealed)) {
      complete((s) => s.acknowledge());
    } else if (!ctx.revealed) {
      ctx.revealed = true;
      render();
    }
  } else if (ctx.revealed && step.type === "recall" && "1234".includes(e.key)) {
    const ms = Date.now() - ctx.shownAt;
    complete((s) => s.answer(Number(e.key) as Grade, ms));
  }
}

/** Step through the cards already done this session (-1 back, +1 forward toward the live card). */
function navigate(dir: -1 | 1) {
  const s = ctx.session;
  if (!s || !s.history.length) return;
  const last = s.history.length - 1;
  if (dir < 0) ctx.viewing = ctx.viewing === null ? last : Math.max(0, ctx.viewing - 1);
  else if (ctx.viewing === null) return;
  else ctx.viewing = ctx.viewing >= last ? null : ctx.viewing + 1;
  render();
}

const clampInt = (v: string, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(Number(v) || 0)));

function exportBackup() {
  const blob = new Blob([serialize(ctx.state)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `memberberry-backup-${dayKey(Date.now())}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

/** Decks marked `start: paused` begin paused unless the user has already set them. */
function applyPausedDefaults(state: AppState, decks: Deck[]) {
  for (const d of decks)
    if (d.startPaused && !state.settings.decks[d.id]) state.settings.decks[d.id] = { ...defaultDeckSettings(), enabled: false };
}

async function importBackup(input: HTMLInputElement) {
  const file = input.files?.[0];
  if (!file) return;
  try {
    const next = deserialize(await file.text());
    applyPausedDefaults(next, ctx.index.decks);
    if (!confirm(`Replace current progress with this backup (${Object.keys(next.items).length} items)?`)) return;
    ctx.state = next;
    await save();
    go("#/home");
  } catch (err) {
    alert(`Couldn't import: ${err}`);
  }
}

export function fmtInterval(days: number): string {
  const mins = days * 1440;
  if (mins < 60) return `${Math.max(1, Math.round(mins))}m`;
  if (days < 1) return `${Math.round(mins / 60)}h`;
  if (days < 30) return `${Math.round(days)}d`;
  if (days < 365) return `${Math.round(days / 30)}mo`;
  return `${(days / 365).toFixed(1)}y`;
}

if (typeof document !== "undefined") boot();
