// Goals, pace and accountability. Everything here is derived from the review log
// and item states, so it needs no extra bookkeeping and works on old backups.
//
// - Daily target: cards answered per day; a day "counts" when the target is met.
// - Weekly target: number of study days Mon–Sun.
// - Topic goals: learn (see every concept) or master (graduate every concept) a
//   deck by a date. Pace is linear from the day the goal was set; the planner
//   uses the per-day quota to put goal decks first when choosing new concepts.
// - Focus: weak spots (recent misses, fading recall) ranked for targeted review.

import type { ContentIndex } from "./content.js";
import { DAY_MS } from "./memory.js";
import { dayKey, type Scheduler } from "./scheduler.js";
import type { AppState, Concept, TopicGoal } from "./types.js";

/** Graduating a concept takes several spaced sessions (≈1d, 3d gaps), so a
 * mastery goal needs new learning to finish about this many days early. */
export const MASTER_LEAD_DAYS = 7;

// ---------- day arithmetic on day keys (YYYY-MM-DD, local, 4am rollover) ----------

const keyNum = (k: string) => Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)) / DAY_MS;

/** Whole days from day key a to day key b (b - a). */
export function daysBetween(a: string, b: string): number {
  return Math.round(keyNum(b) - keyNum(a));
}

export function addDays(k: string, n: number): string {
  const d = new Date((keyNum(k) + n) * DAY_MS);
  return d.toISOString().slice(0, 10);
}

/** Monday of the week containing day key k. */
export function weekStart(k: string): string {
  const dow = new Date(keyNum(k) * DAY_MS).getUTCDay(); // 0 = Sunday
  return addDays(k, -((dow + 6) % 7));
}

// ---------- activity ----------

export interface DayActivity {
  day: string;
  cards: number;
  newLearned: number;
  correct: number;
}

/** Per-day activity for the `days` days ending today (oldest first). */
export function activity(state: AppState, now: number, days: number): DayActivity[] {
  const today = dayKey(now);
  const first = addDays(today, -(days - 1));
  const map = new Map<string, DayActivity>();
  for (let i = 0; i < days; i++) {
    const d = addDays(first, i);
    map.set(d, { day: d, cards: 0, newLearned: state.newIntroduced[d] ?? 0, correct: 0 });
  }
  for (const e of state.log) {
    if (e.kind !== "review") continue;
    const a = map.get(dayKey(e.t));
    if (!a) continue;
    a.cards++;
    if ((e.grade ?? 1) >= 2) a.correct++;
  }
  return [...map.values()];
}

export const dayMet = (state: AppState, a: DayActivity) =>
  state.goals.dailyCards > 0 ? a.cards >= state.goals.dailyCards : a.cards > 0;

/** Consecutive days the daily target was met; today only extends it (never breaks it). */
export function goalStreak(state: AppState, now: number): number {
  const acts = activity(state, now, 400);
  let i = acts.length - 1;
  if (!dayMet(state, acts[i])) i--;
  let n = 0;
  while (i >= 0 && dayMet(state, acts[i])) {
    n++;
    i--;
  }
  return n;
}

export interface WeekStatus {
  week: string;
  days: (DayActivity & { met: boolean; future: boolean })[];
  studyDays: number;
  metDays: number;
  cards: number;
  target: number;
  /** Days left in the week after today. */
  daysLeft: number;
  /** Can the weekly day target still be reached? */
  reachable: boolean;
}

export function weekStatus(state: AppState, now: number, offsetWeeks = 0): WeekStatus {
  const today = dayKey(now);
  const week = addDays(weekStart(today), -7 * offsetWeeks);
  const acts = activity(state, now, daysBetween(week, today) + 1).filter((a) => a.day >= week);
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(week, i);
    const a = acts.find((x) => x.day === day) ?? { day, cards: 0, newLearned: 0, correct: 0 };
    return { ...a, met: dayMet(state, a), future: day > today };
  });
  const studyDays = days.filter((d) => d.cards > 0).length;
  const metDays = days.filter((d) => d.met).length;
  const daysLeft = offsetWeeks === 0 ? 6 - daysBetween(week, today) : 0;
  const todayMet = days.find((d) => d.day === today)?.met ?? false;
  return {
    week,
    days,
    studyDays,
    metDays,
    cards: days.reduce((s, d) => s + d.cards, 0),
    target: state.goals.daysPerWeek,
    daysLeft,
    reachable: metDays + daysLeft + (offsetWeeks === 0 && !todayMet ? 1 : 0) >= state.goals.daysPerWeek,
  };
}

// ---------- topic goals ----------

export type GoalStatus = "done" | "ahead" | "on-track" | "behind" | "overdue";

export interface TopicGoalProgress {
  goal: TopicGoal;
  deckTitle: string;
  total: number;
  /** Concepts counting toward the target now (seen for learn, kept for master). */
  done: number;
  /** Concepts seen at least once (new learning). */
  learned: number;
  /** Where linear pace says `done` should be today. */
  expected: number;
  status: GoalStatus;
  daysLeft: number;
  /** New concepts per day needed from today to finish new learning in time. */
  neededPerDay: number;
  /** New concepts per day over the last 7 days. */
  recentPerDay: number;
  /** Day key when new learning finishes at the recent pace (null = no recent pace). */
  projected: string | null;
  /** New concepts to introduce today to stay on pace (after any already done today). */
  quotaToday: number;
}

const seen = (state: AppState, id: string) => {
  const it = state.items[id];
  return !!it && it.phase !== "new";
};

export function countDone(state: AppState, concepts: Concept[], target: TopicGoal["target"]): number {
  return concepts.filter((c) =>
    target === "learn" ? seen(state, c.id) : state.items[c.id]?.phase === "maintenance",
  ).length;
}

/** When each concept was first studied (epoch ms), from the log. */
function firstStudied(state: AppState): Map<string, number> {
  const m = new Map<string, number>();
  for (const e of state.log) if (e.kind === "study" && !m.has(e.conceptId)) m.set(e.conceptId, e.t);
  return m;
}

export function topicGoalProgress(
  state: AppState,
  index: ContentIndex,
  goal: TopicGoal,
  now: number,
  studied = firstStudied(state),
): TopicGoalProgress | null {
  const deck = index.decks.find((d) => d.id === goal.deckId);
  if (!deck) return null;
  const today = dayKey(now);
  const total = deck.concepts.length;
  const done = countDone(state, deck.concepts, goal.target);
  const learned = countDone(state, deck.concepts, "learn");

  // Linear pace from the day the goal was set to the deadline.
  const span = Math.max(1, daysBetween(goal.since, goal.by) + 1);
  const elapsed = Math.min(span, Math.max(0, daysBetween(goal.since, today)));
  const expected = Math.min(total, goal.startDone + ((total - goal.startDone) * elapsed) / span);

  // New-learning schedule: mastery goals must finish learning early.
  const learnBy = goal.target === "master" ? addDays(goal.by, -MASTER_LEAD_DAYS) : goal.by;
  const daysLeft = daysBetween(today, goal.by) + 1; // today counts
  const learnDaysLeft = Math.max(1, daysBetween(today, learnBy) + 1);
  const toLearn = total - learned;
  const neededPerDay = toLearn / learnDaysLeft;

  const weekAgo = now - 7 * DAY_MS;
  const todayStart = Date.parse(today + "T00:00:00") + 4 * 3_600_000;
  let lastWeek = 0;
  let learnedToday = 0;
  for (const c of deck.concepts) {
    const t = studied.get(c.id);
    if (t === undefined) continue;
    if (t >= weekAgo) lastWeek++;
    if (t >= todayStart) learnedToday++;
  }
  const recentPerDay = lastWeek / 7;
  const projected = toLearn === 0 ? today : recentPerDay > 0 ? addDays(today, Math.ceil(toLearn / recentPerDay)) : null;
  // Spread the remaining work evenly, counting what was already learned today.
  const quotaToday = toLearn === 0 ? 0 : Math.max(0, Math.ceil((toLearn + learnedToday) / learnDaysLeft) - learnedToday);

  let status: GoalStatus;
  if (done >= total) status = "done";
  else if (daysLeft <= 0) status = "overdue";
  else if (done >= expected + 1) status = "ahead";
  else if (done >= Math.floor(expected) - 1) status = "on-track";
  else status = "behind";

  return {
    goal,
    deckTitle: deck.title,
    total,
    done,
    learned,
    expected,
    status,
    daysLeft,
    neededPerDay,
    recentPerDay,
    projected,
    quotaToday,
  };
}

export function allGoalProgress(state: AppState, index: ContentIndex, now: number): TopicGoalProgress[] {
  const studied = firstStudied(state);
  return state.goals.topics
    .map((g) => topicGoalProgress(state, index, g, now, studied))
    .filter((p): p is TopicGoalProgress => p !== null);
}

/** Deck id -> new concepts to introduce today for goals (most urgent deck first). */
export function goalQuotas(state: AppState, index: ContentIndex, now: number): Map<string, number> {
  const out = new Map<string, number>();
  const progress = allGoalProgress(state, index, now)
    .filter((p) => p.status !== "done" && p.quotaToday > 0)
    .sort((a, b) => b.neededPerDay - a.neededPerDay);
  for (const p of progress) out.set(p.goal.deckId, Math.max(out.get(p.goal.deckId) ?? 0, p.quotaToday));
  return out;
}

export function newTopicGoal(
  state: AppState,
  index: ContentIndex,
  deckId: string,
  target: TopicGoal["target"],
  by: string,
  now: number,
): TopicGoal {
  const deck = index.decks.find((d) => d.id === deckId);
  if (!deck) throw new Error(`Unknown deck ${deckId}`);
  return {
    id: `${deckId}:${target}:${now.toString(36)}`,
    deckId,
    target,
    by,
    since: dayKey(now),
    startDone: countDone(state, deck.concepts, target),
  };
}

// ---------- focus: what to review ----------

export interface WeakSpot {
  conceptId: string;
  title: string;
  deckId: string;
  score: number;
  reasons: string[];
  recall: number;
}

/** Seen concepts ranked by recent trouble: misses, "hard" grades, and fading recall. */
export function weakSpots(
  state: AppState,
  index: ContentIndex,
  scheduler: Scheduler,
  now: number,
  limit = 6,
  windowDays = 14,
): WeakSpot[] {
  const since = now - windowDays * DAY_MS;
  const misses = new Map<string, number>();
  const hards = new Map<string, number>();
  for (const e of state.log) {
    if (e.kind !== "review" || e.t < since) continue;
    if (e.grade === 1) misses.set(e.conceptId, (misses.get(e.conceptId) ?? 0) + 1);
    else if (e.grade === 2) hards.set(e.conceptId, (hards.get(e.conceptId) ?? 0) + 1);
  }
  const out: WeakSpot[] = [];
  for (const it of Object.values(state.items)) {
    if (it.phase === "new" || it.lastReview === null) continue;
    const c = index.concepts.get(it.conceptId);
    if (!c) continue;
    const m = misses.get(c.id) ?? 0;
    const h = hards.get(c.id) ?? 0;
    const r = scheduler.retrievability(it, now);
    const reasons: string[] = [];
    let score = 0;
    if (m) {
      score += 2 * m;
      reasons.push(`missed ${m}× in ${windowDays}d`);
    }
    if (h) {
      score += h;
      reasons.push(`hard ${h}×`);
    }
    if (r < 0.85) {
      score += (0.9 - r) * 10;
      reasons.push(`recall ~${Math.round(r * 100)}% now`);
    }
    if (it.lapses >= 2 && !m) {
      score += 0.5 * it.lapses;
      reasons.push(`${it.lapses} lapses overall`);
    }
    if (score > 0) out.push({ conceptId: c.id, title: c.title, deckId: c.deckId, score, reasons, recall: r });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, limit);
}

/** Concepts first studied in the last `days` days, newest first. */
export function recentlyLearned(state: AppState, index: ContentIndex, now: number, days = 3) {
  const since = now - days * DAY_MS;
  return [...firstStudied(state)]
    .filter(([id, t]) => t >= since && index.concepts.has(id))
    .sort((a, b) => b[1] - a[1])
    .map(([id, t]) => ({ concept: index.concepts.get(id)!, t }));
}

// ---------- accountability ----------

export interface Nudge {
  level: "info" | "warn" | "good";
  text: string;
  /** Optional hash link for the nudge's action. */
  href?: string;
  action?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

export function nudges(state: AppState, index: ContentIndex, now: number, dueTotal: number): Nudge[] {
  const g = state.goals;
  const out: Nudge[] = [];
  if (g.setAt === null) return out;
  const acts = activity(state, now, 8);
  const today = acts[acts.length - 1];
  const yesterday = acts[acts.length - 2];
  const setDay = dayKey(g.setAt);

  if (yesterday.day >= setDay && g.dailyCards > 0 && !dayMet(state, yesterday)) {
    out.push({
      level: "warn",
      text: yesterday.cards
        ? `Yesterday: ${yesterday.cards}/${g.dailyCards} cards, short of your daily goal.`
        : `You didn't study yesterday. Today is a fresh start, so hit your ${g.dailyCards} cards.`,
    });
  }
  // Two or more days off in a row is where habits break.
  const missedRun = (() => {
    let n = 0;
    for (let i = acts.length - 2; i >= 0 && acts[i].cards === 0 && acts[i].day >= setDay; i--) n++;
    return n;
  })();
  if (missedRun >= 2)
    out.push({ level: "warn", text: `${missedRun} days without studying. Reviews are piling up (${dueTotal} due). A short session today resets the habit.` });

  const wk = weekStatus(state, now);
  if (wk.week >= weekStart(setDay)) {
    if (!wk.reachable)
      out.push({ level: "warn", text: `This week's goal of ${g.daysPerWeek} study days is out of reach (${wk.metDays} so far). Make it as many as you can.` });
    else if (wk.metDays >= g.daysPerWeek)
      out.push({ level: "good", text: `Weekly goal met: ${wk.metDays}/${g.daysPerWeek} days. 🎉` });
    else {
      const need = g.daysPerWeek - wk.metDays;
      const slack = wk.daysLeft + (dayMet(state, today) ? 0 : 1) - need;
      if (slack <= 0) out.push({ level: "warn", text: `You need every remaining day this week (${plural(need, "day")}) to hit ${g.daysPerWeek} study days.` });
    }
  }

  for (const p of allGoalProgress(state, index, now)) {
    const goalName = `${p.goal.target === "master" ? "Master" : "Learn"} ${p.deckTitle}`;
    if (p.status === "behind") {
      const gap = Math.ceil(p.expected - p.done);
      out.push({
        level: "warn",
        text: `${goalName}: ${plural(gap, "concept")} behind pace. Needs ${p.neededPerDay.toFixed(1)}/day (recent ${p.recentPerDay.toFixed(1)}/day).`,
        href: `#/deck/${encodeURIComponent(p.goal.deckId)}`,
      });
    } else if (p.status === "overdue") {
      out.push({ level: "warn", text: `${goalName} passed its date (${p.goal.by}) at ${p.done}/${p.total}. Set a new date in Goals.`, href: "#/goals" });
    }
  }
  if (dueTotal >= state.settings.newItemBacklogLimit && g.topics.length)
    out.push({ level: "warn", text: `${dueTotal} reviews are due, so new concepts are paused until the backlog drops. Clear reviews first to keep your topic goals on pace.` });

  if (checkinDue(state, now))
    out.push({ level: "info", text: "Weekly check-in: look back at last week and adjust your goals.", href: "#/goals", action: "checkin" });
  return out;
}

/** A check-in is due for last week if goals existed before this week and it isn't logged. */
export function checkinDue(state: AppState, now: number): string | null {
  if (state.goals.setAt === null) return null;
  const thisWeek = weekStart(dayKey(now));
  const lastWeek = addDays(thisWeek, -7);
  if (dayKey(state.goals.setAt) >= thisWeek) return null;
  return state.checkins.some((c) => c.week === lastWeek) ? null : lastWeek;
}

/** Plain-text snapshot of goals and recent work, for the Claude coach. */
export function coachingSnapshot(state: AppState, index: ContentIndex, scheduler: Scheduler, now: number, dueTotal: number): string {
  const g = state.goals;
  const acts = activity(state, now, 14);
  const lines: string[] = [];
  lines.push(`Today is ${dayKey(now)}.`);
  lines.push(`Daily goal: ${g.dailyCards || "none"} cards/day; weekly goal: ${g.daysPerWeek} study days.`);
  if (g.plan) lines.push(`Study plan (implementation intention): ${g.plan}`);
  if (g.why) lines.push(`Why it matters to them: ${g.why}`);
  lines.push(`Daily goal streak: ${goalStreak(state, now)} days. Reviews due now: ${dueTotal}.`);
  lines.push("Last 14 days (day: cards answered, % correct, new concepts):");
  for (const a of acts)
    lines.push(`  ${a.day}: ${a.cards} cards${a.cards ? `, ${Math.round((100 * a.correct) / a.cards)}%` : ""}, ${a.newLearned} new${dayMet(state, a) ? " ✓goal" : ""}`);
  const goals = allGoalProgress(state, index, now);
  if (goals.length) {
    lines.push("Topic goals:");
    for (const p of goals)
      lines.push(
        `  ${p.goal.target} "${p.deckTitle}" by ${p.goal.by}: ${p.done}/${p.total} (expected ~${Math.round(p.expected)} by now; status ${p.status}; needs ${p.neededPerDay.toFixed(1)} new/day, recent ${p.recentPerDay.toFixed(1)}/day${p.projected ? `, projected finish ${p.projected}` : ""}).`,
      );
  } else lines.push("No topic goals set.");
  const weak = weakSpots(state, index, scheduler, now, 8);
  if (weak.length) {
    lines.push("Weak spots:");
    for (const w of weak) lines.push(`  ${w.title} (${index.decks.find((d) => d.id === w.deckId)?.title}): ${w.reasons.join(", ")}`);
  }
  const last = [...state.checkins].sort((a, b) => b.t - a.t)[0];
  if (last) lines.push(`Last weekly check-in (${last.week}): rated ${last.rating}/5. "${last.note}"`);
  return lines.join("\n");
}
