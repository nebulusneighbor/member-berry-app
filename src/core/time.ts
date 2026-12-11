// Study time and understanding. Time is logged as active milliseconds per day per
// deck (the app counts time only while it's visible and you've interacted within
// the idle cutoff). Days from before time tracking existed are estimated from the
// review log: gaps between consecutive answers that are shorter than the idle
// cutoff count as study time.
//
// Understanding is a best guess built from the memory model, not a test score:
// - recall now: mean predicted recall over the concepts you've met, scaled by how
//   your actual results on this topic compare with the model's predictions;
// - known now: the share of the WHOLE topic you'd likely recall right now
//   (unseen concepts count as 0), which is the headline number;
// - durability: median stability, i.e. how long memories last before recall
//   drops to 90%;
// - accuracy: first-try correctness over the last 30 days;
// - confidence: how much review evidence the guess rests on.
// A refresher is advised when enough of what you've met has faded, reviews are
// overdue, the topic hasn't been touched for a while, or a goal needs it.

import type { ContentIndex } from "./content.js";
import { DAY_MS } from "./memory.js";
import { dayKey, type Scheduler } from "./scheduler.js";
import { addDays, allGoalProgress, type TopicGoalProgress } from "./goals.js";
import type { AppState, Deck } from "./types.js";

/** Time with no interaction after which the app stops counting. */
export const IDLE_MS = 2 * 60_000;
/** Bucket for time spent on pages that aren't about one topic (Today, Goals, Settings). */
export const APP_BUCKET = "_app";
/** Seconds per card assumed before there's enough data to measure it. */
const DEFAULT_SEC_PER_REVIEW = 40;
const DEFAULT_SEC_PER_NEW = 180;

// ---------- active-time clock ----------

/**
 * Counts active time. Call `activity(now)` on any interaction and `take(now, visible)`
 * periodically; `take` returns the milliseconds to credit since the previous call.
 * Time after the last interaction counts for up to IDLE_MS, so reading a card counts
 * but a phone left on the table does not.
 */
export class ActiveClock {
  private lastTick: number;
  private lastActivity: number;
  constructor(now: number, private idleMs = IDLE_MS) {
    this.lastTick = now;
    this.lastActivity = now;
  }
  private pending = 0;
  private credit(now: number) {
    return Math.max(0, Math.min(now, this.lastActivity + this.idleMs) - this.lastTick);
  }
  activity(now: number) {
    this.pending += this.credit(now);
    this.lastTick = now;
    this.lastActivity = now;
  }
  take(now: number, visible = true): number {
    const ms = this.pending + (visible ? this.credit(now) : 0);
    this.pending = 0;
    this.lastTick = now;
    return ms;
  }
}

export function addTime(state: AppState, deckId: string | null, ms: number, now: number) {
  if (!(ms > 0)) return;
  const day = (state.time[dayKey(now)] ??= {});
  const k = deckId ?? APP_BUCKET;
  day[k] = (day[k] ?? 0) + Math.round(ms);
}

// ---------- daily time (tracked + estimated) ----------

export interface DayTime {
  day: string;
  /** Deck id (or APP_BUCKET) -> ms. */
  byDeck: Record<string, number>;
  total: number;
  /** True when the day predates tracking and comes from the review log. */
  estimated: boolean;
}

/** Estimate per-day, per-deck study time from gaps between logged answers. */
function estimateFromLog(state: AppState): Map<string, Record<string, number>> {
  const out = new Map<string, Record<string, number>>();
  const evs = [...state.log].sort((a, b) => a.t - b.t);
  for (let i = 1; i < evs.length; i++) {
    const gap = evs[i].t - evs[i - 1].t;
    if (gap <= 0 || gap > IDLE_MS * 2.5) continue;
    const d = dayKey(evs[i].t);
    const rec = out.get(d) ?? {};
    rec[evs[i].deckId] = (rec[evs[i].deckId] ?? 0) + gap;
    out.set(d, rec);
  }
  return out;
}

/** Every day with study time, oldest first: tracked where available, else estimated. */
export function dailyTime(state: AppState): DayTime[] {
  const est = estimateFromLog(state);
  const days = new Set([...Object.keys(state.time), ...est.keys()]);
  return [...days].sort().map((day) => {
    const tracked = state.time[day];
    const byDeck = tracked ? { ...tracked } : { ...(est.get(day) ?? {}) };
    const total = Object.values(byDeck).reduce((s, v) => s + v, 0);
    return { day, byDeck, total, estimated: !tracked };
  });
}

/** Time for each of the `days` days ending today (oldest first), zero-filled. */
export function timeWindow(state: AppState, now: number, days: number, all = dailyTime(state)): DayTime[] {
  const map = new Map(all.map((d) => [d.day, d]));
  const first = addDays(dayKey(now), -(days - 1));
  return Array.from({ length: days }, (_, i) => {
    const day = addDays(first, i);
    return map.get(day) ?? { day, byDeck: {}, total: 0, estimated: false };
  });
}

// ---------- subjects ----------

/** The subject a deck belongs to (its own title when it has none). */
export const subjectOf = (deck: Deck) => deck.subject ?? deck.title;

/** Subjects in curriculum order, with their decks. */
export function subjects(index: ContentIndex): { subject: string; decks: Deck[] }[] {
  const m = new Map<string, Deck[]>();
  for (const d of index.decks) m.set(subjectOf(d), [...(m.get(subjectOf(d)) ?? []), d]);
  return [...m].map(([subject, decks]) => ({ subject, decks }));
}

/** Sum time per subject over the given days. Non-topic time goes to "General". */
export function timeBySubject(index: ContentIndex, days: DayTime[]): Map<string, number> {
  const subj = new Map(index.decks.map((d) => [d.id, subjectOf(d)]));
  const out = new Map<string, number>();
  for (const d of days)
    for (const [k, ms] of Object.entries(d.byDeck)) {
      const s = subj.get(k) ?? GENERAL;
      out.set(s, (out.get(s) ?? 0) + ms);
    }
  return out;
}
export const GENERAL = "General";

// ---------- understanding ----------

export type Level = "not-started" | "beginning" | "developing" | "solid" | "strong";
export type Confidence = "low" | "medium" | "high";
export type RefresherNeed = "none" | "soon" | "now";

export interface Understanding {
  total: number;
  seen: number;
  kept: number;
  /** Mean predicted recall over concepts met (null if none). */
  recallNow: number | null;
  /** Expected share of the whole topic recalled right now, 0..1. */
  knownNow: number;
  /** Observed ÷ predicted recall on this topic (1 = the model is right; <1 = you
   * recall less than it predicts, so estimates are scaled down). */
  calibration: number;
  /** Median stability of concepts met, in days. */
  durabilityDays: number | null;
  /** First-try accuracy on reviews in the last 30 days (null if none). */
  accuracy30: number | null;
  reviews: number;
  level: Level;
  confidence: Confidence;
  /** Active study time, all time, ms. */
  timeMs: number;
  /** Active study time in the last 7 days, ms. */
  time7Ms: number;
  lastStudied: number | null;
  refresher: {
    need: RefresherNeed;
    reasons: string[];
    /** Concepts to refresh, weakest first. */
    conceptIds: string[];
    /** Estimated minutes for the refresher. */
    minutes: number;
  };
  /** Estimated minutes still needed for this topic's goals (null without a goal). */
  goalMinutes: number | null;
  goals: TopicGoalProgress[];
}

export const LEVEL_LABEL: Record<Level, string> = {
  "not-started": "Not started",
  beginning: "Just begun",
  developing: "Developing",
  solid: "Solid",
  strong: "Strong",
};

const median = (xs: number[]) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** Per-card time from this learner's data where there's enough of it. */
function pace(state: AppState, deckIds: Set<string>, timeMs: number) {
  const evs = state.log.filter((e) => deckIds.has(e.deckId));
  const reviews = evs.filter((e) => e.kind === "review" && e.responseMs !== null && e.responseMs < IDLE_MS);
  const secPerReview =
    reviews.length >= 10
      ? reviews.reduce((s, e) => s + (e.responseMs ?? 0), 0) / reviews.length / 1000 + 8 // + reading/grading
      : DEFAULT_SEC_PER_REVIEW;
  const learned = new Set(evs.filter((e) => e.kind === "study").map((e) => e.conceptId)).size;
  // Time not explained by reviews went into new learning.
  const reviewMs = evs.filter((e) => e.kind === "review").length * secPerReview * 1000;
  const secPerNew = learned >= 5 ? Math.min(900, Math.max(60, (timeMs - reviewMs) / learned / 1000)) : DEFAULT_SEC_PER_NEW;
  return { secPerReview, secPerNew };
}

/**
 * Understanding of a set of decks (one level, or every level of a subject). For a
 * subject, pass `startedOnly` so untouched advanced levels don't drag the estimate
 * down; their absence is reported through `seen`/`total` instead.
 */
export function understanding(
  state: AppState,
  index: ContentIndex,
  scheduler: Scheduler,
  now: number,
  decks: Deck[],
  opts: { startedOnly?: boolean; all?: DayTime[] } = {},
): Understanding {
  const all = opts.all ?? dailyTime(state);
  const ids = new Set(decks.map((d) => d.id));
  const started = (d: Deck) => d.concepts.some((c) => state.items[c.id] && state.items[c.id].phase !== "new");
  const scope = opts.startedOnly ? decks.filter(started) : decks;
  const concepts = scope.flatMap((d) => d.concepts);
  const total = concepts.length;
  const target = state.settings.targetRetention;

  // Review evidence: accuracy, per-concept misses, and how this learner's results
  // compare with the model's predictions on this topic (its local calibration).
  const since30 = now - 30 * DAY_MS;
  const since60 = now - 60 * DAY_MS;
  const firstOfDay = new Set<string>();
  const misses30 = new Map<string, number>();
  let reviews = 0,
    acc = 0,
    accN = 0,
    predSum = 0,
    predHit = 0,
    lastStudied: number | null = null;
  for (const e of state.log) {
    if (!ids.has(e.deckId)) continue;
    lastStudied = Math.max(lastStudied ?? 0, e.t);
    if (e.kind !== "review") continue;
    reviews++;
    if (e.t < since60) continue;
    const k = `${e.conceptId}:${dayKey(e.t)}`;
    if (firstOfDay.has(k)) continue;
    firstOfDay.add(k);
    const ok = (e.grade ?? 1) >= 2;
    if (e.predicted !== null) {
      predSum += e.predicted;
      predHit += ok ? 1 : 0;
    }
    if (e.t < since30) continue;
    accN++;
    if (ok) acc++;
    else misses30.set(e.conceptId, (misses30.get(e.conceptId) ?? 0) + 1);
  }
  // Shrunk toward 1 so a handful of reviews can't swing the estimate much.
  const PRIOR = 8;
  const calibration = Math.min(1.1, Math.max(0.4, (predHit + PRIOR) / (predSum + PRIOR)));

  let seen = 0,
    kept = 0,
    rSum = 0;
  const stabilities: number[] = [];
  const fading: { id: string; r: number }[] = [];
  for (const c of concepts) {
    const it = state.items[c.id];
    if (!it || it.phase === "new" || it.lastReview === null) continue;
    seen++;
    if (it.phase === "maintenance") kept++;
    const r = Math.min(0.99, scheduler.retrievability(it, now) * calibration);
    rSum += r;
    stabilities.push(it.stability);
    const missed = misses30.get(c.id) ?? 0;
    if (r < target - 0.05 || (it.due !== null && it.due <= now) || missed >= 2) fading.push({ id: c.id, r: r - 0.1 * missed });
  }

  let timeMs = 0,
    time7Ms = 0;
  const weekAgo = addDays(dayKey(now), -6);
  for (const d of all)
    for (const [k, ms] of Object.entries(d.byDeck))
      if (ids.has(k)) {
        timeMs += ms;
        if (d.day >= weekAgo) time7Ms += ms;
      }

  const recallNow = seen ? rSum / seen : null;
  const knownNow = total ? rSum / total : 0;
  const durabilityDays = median(stabilities);
  const accuracy30 = accN ? acc / accN : null;
  const coverage = total ? seen / total : 0;

  let level: Level;
  if (!seen) level = "not-started";
  else if (coverage < 0.2 || reviews < 5) level = "beginning";
  else if (knownNow < 0.5 || (durabilityDays ?? 0) < 3) level = "developing";
  else if (knownNow < 0.8 || kept / total < 0.6 || (accuracy30 !== null && accN >= 10 && accuracy30 < 0.8)) level = "solid";
  else level = "strong";
  const confidence: Confidence = reviews >= 60 && seen >= 10 ? "high" : reviews >= 15 ? "medium" : "low";

  // ---- refresher ----
  const goals = allGoalProgress(state, index, now).filter((p) => ids.has(p.goal.deckId));
  const reasons: string[] = [];
  let need: RefresherNeed = "none";
  const bump = (n: RefresherNeed) => {
    if (n === "now" || (n === "soon" && need === "none")) need = n;
  };
  const daysIdle = lastStudied === null ? null : Math.floor((now - lastStudied) / DAY_MS);
  if (seen) {
    const share = fading.length / seen;
    if (fading.length >= 3 && share >= 0.2) {
      bump("now");
      reasons.push(`${fading.length} of ${seen} concepts are fading, overdue or repeatedly missed`);
    } else if (fading.length) {
      bump("soon");
      reasons.push(`${fading.length} concept${fading.length === 1 ? " is" : "s are"} fading, due or repeatedly missed`);
    }
    if (recallNow !== null && recallNow < 0.7) {
      bump("now");
      reasons.push(`average recall has dropped to ~${Math.round(recallNow * 100)}%`);
    }
    if (daysIdle !== null && daysIdle >= 14 && (durabilityDays ?? 0) < daysIdle) {
      bump(daysIdle >= 30 ? "now" : "soon");
      reasons.push(`not studied for ${daysIdle} days, longer than most of these memories last (~${Math.round(durabilityDays ?? 0)}d)`);
    }
    if (accuracy30 !== null && accN >= 10 && accuracy30 < 0.7) {
      bump("soon");
      reasons.push(`only ${Math.round(accuracy30 * 100)}% right first time this month: reread the lessons, not just the cards`);
    }
  }
  for (const p of goals) {
    const name = `${p.goal.target === "master" ? "mastery" : "learning"} goal (${p.goal.by})`;
    if (p.status === "behind" || p.status === "overdue") {
      bump("now");
      reasons.push(`${name} is ${p.status === "behind" ? "behind pace" : "past its date"}`);
    } else if (p.goal.target === "master" && p.status !== "done" && p.daysLeft <= 14 && fading.length) {
      bump("now");
      reasons.push(`${name} is ${p.daysLeft} days away and some concepts are slipping`);
    }
  }

  const { secPerReview, secPerNew } = pace(state, ids, timeMs);
  const conceptIds = fading.sort((a, b) => a.r - b.r).slice(0, 20).map((f) => f.id);
  const minutes = Math.max(1, Math.round((conceptIds.length * secPerReview * 1.3) / 60)); // misses come back

  let goalMinutes: number | null = null;
  if (goals.length) {
    goalMinutes = 0;
    for (const p of goals) {
      if (p.status === "done") continue;
      const toLearn = p.total - p.learned;
      // Each new concept needs its lesson plus ~4 spaced recalls before it's kept.
      const recallsLeft = p.goal.target === "master" ? toLearn * 4 + (p.learned - p.done) * 2 : 0;
      goalMinutes += (toLearn * secPerNew + recallsLeft * secPerReview) / 60;
    }
    goalMinutes = Math.round(goalMinutes);
  }

  return {
    total,
    seen,
    kept,
    recallNow,
    knownNow,
    calibration,
    durabilityDays,
    accuracy30,
    reviews,
    level,
    confidence,
    timeMs,
    time7Ms,
    lastStudied,
    refresher: { need, reasons, conceptIds: need === "none" ? [] : conceptIds, minutes: need === "none" ? 0 : minutes },
    goalMinutes,
    goals,
  };
}

// ---------- formatting & coaching ----------

export function fmtDuration(ms: number): string {
  const m = Math.round(ms / 60_000);
  if (m < 1) return ms > 0 ? "<1m" : "0m";
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  return `${h}h ${String(m % 60).padStart(2, "0")}m`;
}

/** Plain-text summary of time and understanding per subject, for the Claude coach. */
export function timeSnapshot(state: AppState, index: ContentIndex, scheduler: Scheduler, now: number): string {
  const all = dailyTime(state);
  const w7 = timeWindow(state, now, 7, all);
  const lines = [`Study time last 7 days: ${fmtDuration(w7.reduce((s, d) => s + d.total, 0))} (${w7.map((d) => `${d.day.slice(5)} ${fmtDuration(d.total)}`).join(", ")}).`];
  lines.push("Per subject (time all-time / last 7d; estimated understanding; refresher):");
  for (const { subject, decks } of subjects(index)) {
    const u = understanding(state, index, scheduler, now, decks, { startedOnly: true, all });
    if (!u.seen && !u.timeMs) continue;
    lines.push(
      `  ${subject}: ${fmtDuration(u.timeMs)} / ${fmtDuration(u.time7Ms)}; ${LEVEL_LABEL[u.level]} (${Math.round(u.knownNow * 100)}% of started levels recallable now, ${u.seen}/${u.total} met, ${u.confidence} confidence); refresher ${u.refresher.need}${u.refresher.reasons.length ? ` (${u.refresher.reasons.join("; ")})` : ""}${u.goalMinutes !== null ? `; ~${u.goalMinutes} min left for goals` : ""}.`,
    );
  }
  return lines.join("\n");
}
