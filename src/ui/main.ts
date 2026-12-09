// App shell: hash routing, rendering, and wiring between UI and the core engine.
// Deliberately framework-free (no build-time deps) so it runs as a PWA and inside
// a Capacitor WebView unchanged. Swap for a framework later if it earns its keep.

import { buildIndex, type ContentIndex } from "../core/content.js";
import { DAY_MS } from "../core/memory.js";
import { dayKey, deckSettingsFor, defaultDeckSettings, Scheduler } from "../core/scheduler.js";
import { planSession, Session, type Step } from "../core/session.js";
import { calibration, deckProgress, forecast, streak } from "../core/stats.js";
import { deserialize, LocalStorageAdapter, serialize, type StorageAdapter } from "../core/store.js";
import { GRADE_LABELS, type AppState, type ContentBundle, type Grade } from "../core/types.js";
import { escapeHtml as esc, renderMarkdown as md } from "./markdown.js";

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
    ctx = {
      index: buildIndex(bundle),
      state,
      scheduler: new Scheduler(),
      storage,
      session: null,
      revealed: false,
      shownAt: 0,
      sessionDecks: null,
    };
    window.addEventListener("hashchange", render);
    document.addEventListener("click", onClick);
    document.addEventListener("change", onChange);
    document.addEventListener("keydown", onKey);
    render();
    registerServiceWorker();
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
  const r = route();
  const views: Record<string, () => string> = {
    home: viewHome,
    session: viewSession,
    deck: () => viewDeck(r.arg ?? ""),
    concept: () => viewConcept(r.arg ?? ""),
    atlas: viewAtlas,
    stats: viewStats,
    settings: viewSettings,
  };
  const body = (views[r.name] ?? viewHome)();
  const tab = (name: string, label: string) =>
    `<a href="#/${name}" class="${r.name === name ? "active" : ""}">${label}</a>`;
  const nav =
    r.name === "session"
      ? ""
      : `<nav class="tabs">${tab("home", "Today")}${tab("stats", "Progress")}${tab("settings", "Settings")}</nav>`;
  viewers?.disposeViewers();
  app().innerHTML = `<main>${body}</main>${nav}`;
  window.scrollTo(0, 0);
  mount3d();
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
  const plan = planSession(state, index, scheduler, now);
  const progress = deckProgress(state, index, scheduler, now);
  const s = streak(state, now);
  const started = Object.values(state.items).some((i) => i.phase !== "new");

  const decks = progress
    .map((p) => {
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
    })
    .join("");

  const intro = started
    ? ""
    : `<div class="card intro"><h2>How this works</h2>
        <p>Each session mixes <strong>reviews</strong> of what you've learned (scheduled just before you'd forget) with a few <strong>new concepts</strong>.</p>
        <p>New concepts start with a <em>guess</em> (even wrong guesses help), then a short lesson, then you recall it a few cards later. Answer from memory before revealing, and grade yourself honestly.</p></div>`;

  return `
    <header class="top"><h1>Member Berry</h1>${s ? `<span class="streak">🔥 ${s}</span>` : ""}</header>
    ${intro}
    <div class="card today">
      <div class="today-nums">
        <div><b>${plan.dueTotal}</b><span>due</span></div>
        <div><b>${plan.newConcepts.length}</b><span>new today</span></div>
        <div><b>${forecast(state, now, 2)[1] ?? 0}</b><span>tomorrow</span></div>
      </div>
      <button class="primary big" data-action="start" ${
        plan.reviews.length + plan.newConcepts.length ? "" : "disabled"
      }>${plan.reviews.length + plan.newConcepts.length ? "Start session" : "All caught up ✓"}</button>
      ${
        plan.reviews.length + plan.newConcepts.length === 0
          ? `<button class="ghost" data-action="start-extra">Learn 3 more new concepts</button>`
          : ""
      }
    </div>
    <h2 class="section">Topics</h2>
    <div class="decks">${decks}</div>`;
}

function viewSession(): string {
  const s = ctx.session;
  if (!s) return `<div class="card"><p>No session running.</p><a class="button" href="#/home">Back</a></div>`;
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
    <div class="chips"><span class="chip step-${step.type}">${label}</span><span class="chip">${esc(deck.title)}</span></div>
    <article class="card study-card">${renderStep(step)}</article>`;
}

function renderStep(step: Step): string {
  const s = ctx.session!;
  const concept = s.concept(step);
  const src = concept.source ? ctx.index.resources.get(`${concept.deckId}/${concept.source}`) : undefined;
  const sourceLink = src
    ? `<a class="source" href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.title)} ↗</a>`
    : "";

  if (step.type === "study") {
    return `<h2>${esc(concept.title)}</h2>
      <div class="md">${md(concept.explanation)}</div>
      ${sourceLink}
      <div class="actions"><button class="primary" data-action="ack">Got it</button></div>`;
  }

  const prompt = s.prompt(step)!;
  const kindNote: Record<string, string> = {
    pretest: "You haven't learned this yet — make your best guess. Being wrong is fine; it primes learning.",
    recall: "Answer from memory before revealing.",
    explain: "Explain it in your own words before revealing.",
    apply: "Work it out before revealing.",
    compare: "Contrast them before revealing.",
  };
  const answer = ctx.revealed
    ? `<div class="answer"><div class="label">Answer</div><div class="md">${md(prompt.answer)}</div>${
        step.type === "recall" ? sourceLink : ""
      }</div>`
    : "";
  const scratch = ctx.revealed
    ? ""
    : `<textarea class="scratch" rows="3" placeholder="${
        step.type === "pretest" ? "Your guess (optional)" : "Type your answer (optional)"
      }"></textarea>`;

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
    <button class="primary big" data-action="home">Done</button></div>`;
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
  return `
    <header class="top"><a href="#/home" class="back">‹</a><h1>${esc(deck.title)}</h1></header>
    <p class="muted">${esc(deck.description)}</p>
    <div class="card row-actions">
      <button class="primary" data-action="start-deck" data-deck="${esc(deck.id)}">Study this topic only</button>
      <label class="toggle"><input type="checkbox" data-setting="deck-enabled" data-deck="${esc(deck.id)}" ${
        ds.enabled ? "checked" : ""
      }> Include in daily sessions</label>
      ${deck.explore === "brain" ? `<a class="button" href="#/atlas">🧠 Explore the 3D brain atlas</a>` : ""}
    </div>
    <h2 class="section">Resources</h2>
    <ul class="resources">${resources}</ul>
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
        .map((p) => `<details class="qa"><summary class="md">${md(p.question)}</summary><div class="md">${md(p.answer)}</div></details>`)
        .join("")
    : `<p class="muted small">Questions unlock after you meet this concept in a session (seeing answers first would spoil the retrieval practice).</p>`;
  return `
    <header class="top"><a href="#/deck/${encodeURIComponent(deck.id)}" class="back">‹</a><h1>${esc(c.title)}</h1></header>
    <p class="muted small">${esc(deck.title)}${c.tags.length ? " · " + c.tags.map(esc).join(", ") : ""}</p>
    <article class="card study-card"><div class="md">${md(c.explanation)}</div>${
      src ? `<a class="source" href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.title)} ↗</a>` : ""
    }</article>
    <h2 class="section">Questions</h2>
    <div class="card">${prompts}</div>`;
}

function viewAtlas(): string {
  return `
    <header class="top"><a href="#/deck/neuroanatomy" class="back">‹</a><h1>3D brain atlas</h1></header>
    <p class="muted small">A schematic model: relations and positions are accurate, shapes are simplified. Turn on X-ray to see deep structures, pick <b>Medial</b> for a midline cut, or tap <b>Quiz me</b>.</p>
    <div class="viewer3d atlas" data-model="brain" data-mode="atlas" data-params="{}"><div class="viewer3d-placeholder">Loading 3D view…</div></div>`;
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
    <header class="top"><h1>Progress</h1></header>
    <div class="card today-nums">
      <div><b>${items.filter((i) => i.phase === "maintenance").length}</b><span>kept</span></div>
      <div><b>${items.filter((i) => i.phase === "learning").length}</b><span>learning</span></div>
      <div><b>${reviews}</b><span>reviews</span></div>
    </div>
    <h2 class="section">Upcoming reviews</h2>
    <div class="card forecast">${bars}</div>
    <h2 class="section">Calibration</h2>
    <div class="card">
      <p class="muted">Does the model's predicted recall match what actually happens? If "actual" runs well below "predicted", reviews are coming too late.</p>
      <table class="cal"><thead><tr><th>Bin</th><th>Predicted</th><th>Actual</th><th>n</th></tr></thead><tbody>${calRows}</tbody></table>
    </div>`;
}

function viewSettings(): string {
  const st = ctx.state.settings;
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

// ---------- actions ----------

function startSession(opts: { deckFilter?: string[]; extraNew?: number } = {}) {
  const now = Date.now();
  const { state, index, scheduler } = ctx;
  let plan = planSession(state, index, scheduler, now, { deckFilter: opts.deckFilter });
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
  ctx.shownAt = Date.now();
  go("#/session");
}

function advanceRender() {
  ctx.revealed = false;
  ctx.shownAt = Date.now();
  save();
  render();
}

function onClick(e: Event) {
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
      return startSession({ deckFilter: [el.dataset.deck!], extraNew: 0 });
    case "reveal":
      ctx.revealed = true;
      return render();
    case "ack":
      s?.acknowledge();
      return advanceRender();
    case "grade": {
      const ms = Date.now() - ctx.shownAt;
      s?.answer(Number(el.dataset.grade) as Grade, ms);
      return advanceRender();
    }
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
  if (route().name !== "session" || !ctx.session || ctx.session.done) return;
  if ((e.target as HTMLElement).closest("textarea, input, select, .viewer3d")) return;
  if (e.key === "Escape") document.querySelector(".figure.zoomed")?.classList.remove("zoomed");
  const step = ctx.session.current!;
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    if (step.type === "study" || (step.type === "pretest" && ctx.revealed)) {
      ctx.session.acknowledge();
      advanceRender();
    } else if (!ctx.revealed) {
      ctx.revealed = true;
      render();
    }
  } else if (ctx.revealed && step.type === "recall" && "1234".includes(e.key)) {
    ctx.session.answer(Number(e.key) as Grade, Date.now() - ctx.shownAt);
    advanceRender();
  }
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

async function importBackup(input: HTMLInputElement) {
  const file = input.files?.[0];
  if (!file) return;
  try {
    const next = deserialize(await file.text());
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
