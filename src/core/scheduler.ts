// Turns graded answers into new item states and due dates.
//
// Two modes per item:
//  - learning: successive relearning (Rawson & Dunlosky). An item needs
//    `graduateAfter` distinct days where the first attempt is correct. Gaps are
//    capped short (1d, 3d, 7d) so those sessions actually happen.
//  - maintenance: the memory model schedules the review for when predicted
//    recall reaches the target retention (default 0.9).
// A deck with a deadline also caps gaps at a fraction of the time remaining
// (Cepeda et al., 2008).

import { createModel, DAY_MS, deadlineGapRatio, type MemoryModel } from "./memory.js";
import type {
  AppState,
  Concept,
  DeckSettings,
  EventKind,
  Goals,
  Grade,
  ItemState,
  ReviewEvent,
  Settings,
} from "./types.js";

/** Days roll over at 4am local time so late-night study counts as "today". */
export const DAY_START_HOUR = 4;

export function dayKey(now: number): string {
  const d = new Date(now - DAY_START_HOUR * 3_600_000);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export const LEARNING_GAP_CAPS_DAYS = [1, 3, 7];
export const RELEARN_STEP_DAYS = 10 / 1440;

export function newItemState(conceptId: string): ItemState {
  return {
    conceptId,
    phase: "new",
    stability: 0,
    difficulty: 5,
    lastReview: null,
    due: null,
    reps: 0,
    lapses: 0,
    cleanSessions: 0,
    lastSessionDay: null,
    lastVariant: null,
    pretested: false,
  };
}

export function defaultDeckSettings(): DeckSettings {
  return { enabled: true, weight: 1, deadline: null };
}

export function defaultSettings(): Settings {
  return {
    targetRetention: 0.9,
    newPerDay: 6,
    maxReviewsPerSession: 40,
    newItemBacklogLimit: 60,
    graduateAfter: 3,
    decks: {},
  };
}

export function defaultGoals(): Goals {
  return { dailyCards: 20, daysPerWeek: 5, plan: "", why: "", topics: [], setAt: null };
}

export function emptyState(): AppState {
  return {
    schemaVersion: 1,
    settings: defaultSettings(),
    items: {},
    log: [],
    newIntroduced: {},
    goals: defaultGoals(),
    checkins: [],
    links: {},
    time: {},
    tests: [],
  };
}

export function deckSettingsFor(settings: Settings, deckId: string): DeckSettings {
  return settings.decks[deckId] ?? defaultDeckSettings();
}

export class Scheduler {
  readonly model: MemoryModel;
  constructor(model: MemoryModel = createModel()) {
    this.model = model;
  }

  /** Predicted probability of recall right now (1 for never-reviewed items). */
  retrievability(item: ItemState, now: number): number {
    if (item.lastReview === null) return 1;
    return this.model.retrievability(item.stability, (now - item.lastReview) / DAY_MS);
  }

  /** Gap in days before the next review, after all caps are applied. */
  nextGapDays(item: ItemState, settings: Settings, deck: DeckSettings, now: number, capBonus = 0): number {
    let gap = this.model.intervalFor(item.stability, settings.targetRetention);
    if (item.phase === "learning") {
      const k = Math.min(Math.max(item.cleanSessions - 1 + capBonus, 0), LEARNING_GAP_CAPS_DAYS.length - 1);
      const cap = LEARNING_GAP_CAPS_DAYS[k];
      gap = Math.min(gap, cap);
    }
    if (deck.deadline) {
      const daysLeft = (Date.parse(deck.deadline) - now) / DAY_MS;
      if (daysLeft > 0) gap = Math.min(gap, Math.max(0.5, daysLeft * deadlineGapRatio(daysLeft)));
    }
    // Small fuzz (deterministic per item+rep) stops reviews clumping on one day.
    if (gap >= 3) gap *= 1 + 0.05 * (hash01(`${item.conceptId}:${item.reps}`) - 0.5);
    // Never schedule sooner than ~10 minutes.
    return Math.max(gap, 10 / 1440);
  }

  /** Pure: what would happen to this item if it were graded now? (No mutation.) */
  computeNext(state: AppState, concept: Concept, grade: Grade, now: number) {
    const prev = state.items[concept.id] ?? newItemState(concept.id);
    const today = dayKey(now);
    const firstAttemptToday = prev.lastSessionDay !== today;
    const predicted = prev.lastReview === null ? null : this.retrievability(prev, now);
    const elapsed = prev.lastReview === null ? null : (now - prev.lastReview) / DAY_MS;

    const next = this.model.update(prev, grade, now);
    if (next.phase === "new") next.phase = "learning";
    if (firstAttemptToday) {
      if (grade >= 2) next.cleanSessions = prev.cleanSessions + 1;
      else if (prev.phase === "maintenance") {
        // A lapse in maintenance sends the item back through relearning.
        next.phase = "learning";
        next.cleanSessions = Math.max(0, state.settings.graduateAfter - 2);
      }
    }
    next.lastSessionDay = today;
    if (next.phase === "learning" && next.cleanSessions >= state.settings.graduateAfter) {
      next.phase = "maintenance";
    }
    const deck = deckSettingsFor(state.settings, concept.deckId);
    // A miss gets a short relearning step (~10 min) instead of a model interval.
    // "Easy" while learning may skip one step of the 1d/3d/7d ladder.
    const gapDays =
      grade === 1
        ? RELEARN_STEP_DAYS
        : this.nextGapDays(next, state.settings, deck, now, grade === 4 ? 1 : 0);
    next.due = now + gapDays * DAY_MS;
    return { prev, next, predicted, elapsed };
  }

  /**
   * Apply one graded answer. Only the first attempt on a given day counts toward
   * successive relearning; re-asks after a miss still update memory.
   */
  grade(
    state: AppState,
    concept: Concept,
    grade: Grade,
    now: number,
    opts: { promptId: string | null; kind: EventKind; responseMs?: number | null },
  ): ItemState {
    const { prev, next, predicted, elapsed } = this.computeNext(state, concept, grade, now);
    if (opts.promptId) next.lastVariant = opts.promptId;
    state.items[concept.id] = next;
    state.log.push({
      t: now,
      conceptId: concept.id,
      deckId: concept.deckId,
      promptId: opts.promptId,
      kind: opts.kind,
      grade,
      predicted,
      elapsedDays: elapsed,
      stabilityBefore: prev.lastReview === null ? null : prev.stability,
      stabilityAfter: next.stability,
      responseMs: opts.responseMs ?? null,
    });
    return next;
  }

  /** Record a pretest guess or a study view: logged, but not a memory update. */
  recordExposure(
    state: AppState,
    concept: Concept,
    kind: "pretest" | "study",
    now: number,
    promptId: string | null = null,
  ): void {
    const prev = state.items[concept.id] ?? newItemState(concept.id);
    if (kind === "pretest") prev.pretested = true;
    state.items[concept.id] = prev;
    const ev: ReviewEvent = {
      t: now,
      conceptId: concept.id,
      deckId: concept.deckId,
      promptId,
      kind,
      grade: null,
      predicted: null,
      elapsedDays: null,
      stabilityBefore: null,
      stabilityAfter: null,
      responseMs: null,
    };
    state.log.push(ev);
  }
}

/** Deterministic hash of a string into [0, 1). */
export function hash01(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}
