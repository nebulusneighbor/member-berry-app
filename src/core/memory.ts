// Memory model: predicts recall probability and updates per-item state.
//
// Forgetting curve: a power law, R(t) = (1 + t / (9 S))^-1, which gives R = 0.9
// when t = S. This is the curve shape used by FSRS (Ye et al., KDD 2022 lineage).
// Stability growth is larger when an item is reviewed at lower retrievability,
// i.e. effortful-but-successful retrieval strengthens memory more
// (Bjork & Bjork's storage vs retrieval strength; spacing effect).
//
// IMPORTANT: the parameters below are hand-set heuristics, not fitted values.
// The review log (types.ts ReviewEvent) is kept so they can be fitted to the
// learner's own data later. Everything model-specific sits behind the
// `MemoryModel` interface so FSRS, half-life regression, etc. can be swapped in.

import type { Grade, ItemState } from "./types.js";

export const DAY_MS = 86_400_000;

export interface ModelParams {
  /** Stability (days) after the first successful study, indexed by grade 1..4. */
  initialStability: [number, number, number, number];
  initialDifficulty: number;
  /** Overall growth rate of stability on successful recall. */
  growth: number;
  /** How strongly growth decays as stability gets large. */
  stabilityDecay: number;
  /** How much a lower retrievability at review boosts growth. */
  retrievabilityGain: number;
  hardMultiplier: number;
  easyMultiplier: number;
  /** Fraction of stability retained after a lapse (before the power term). */
  lapseFactor: number;
  lapsePower: number;
  minStability: number;
  maxStability: number;
}

export const DEFAULT_PARAMS: ModelParams = {
  initialStability: [0.15, 0.6, 1.5, 4],
  initialDifficulty: 5,
  growth: 10,
  stabilityDecay: 0.2,
  retrievabilityGain: 1.5,
  hardMultiplier: 0.5,
  easyMultiplier: 1.4,
  lapseFactor: 0.3,
  lapsePower: 0.9,
  minStability: 0.05,
  maxStability: 3650,
};

export interface MemoryModel {
  retrievability(stabilityDays: number, elapsedDays: number): number;
  /** Days until retrievability falls to `target`. */
  intervalFor(stabilityDays: number, target: number): number;
  update(state: ItemState, grade: Grade, now: number): ItemState;
}

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

export function createModel(params: ModelParams = DEFAULT_PARAMS): MemoryModel {
  const retrievability = (s: number, t: number) => {
    if (t <= 0) return 1;
    return 1 / (1 + t / (9 * Math.max(s, params.minStability)));
  };

  const intervalFor = (s: number, target: number) => {
    const r = clamp(target, 0.5, 0.99);
    return 9 * s * (1 / r - 1);
  };

  const nextDifficulty = (d: number, grade: Grade) => {
    const delta = { 1: 1.0, 2: 0.4, 3: -0.15, 4: -0.6 }[grade];
    // Mean reversion toward the initial difficulty keeps one bad day from sticking.
    const reverted = 0.9 * (d + delta) + 0.1 * params.initialDifficulty;
    return clamp(reverted, 1, 10);
  };

  const update = (state: ItemState, grade: Grade, now: number): ItemState => {
    const next: ItemState = { ...state, reps: state.reps + 1, lastReview: now };

    // First real retrieval (or a reset item): seed stability from the grade.
    if (state.lastReview === null || state.stability <= 0) {
      next.stability = params.initialStability[grade - 1];
      next.difficulty = clamp(params.initialDifficulty + (3 - grade), 1, 10);
      if (grade === 1) next.lapses = state.lapses; // a miss on first sight isn't a lapse
      return next;
    }

    const elapsed = Math.max(0, (now - state.lastReview) / DAY_MS);
    const r = retrievability(state.stability, elapsed);
    next.difficulty = nextDifficulty(state.difficulty, grade);

    if (grade === 1) {
      next.lapses = state.lapses + 1;
      next.stability = clamp(
        params.lapseFactor * Math.pow(state.stability, params.lapsePower),
        params.minStability,
        state.stability,
      );
      return next;
    }

    const difficultyTerm = (11 - next.difficulty) / 10;
    const sizeTerm = Math.pow(state.stability, -params.stabilityDecay);
    const effortTerm = Math.exp(params.retrievabilityGain * (1 - r)) - 1;
    const gradeTerm = grade === 2 ? params.hardMultiplier : grade === 4 ? params.easyMultiplier : 1;
    const growth = 1 + params.growth * difficultyTerm * sizeTerm * effortTerm * gradeTerm;
    next.stability = clamp(state.stability * growth, params.minStability, params.maxStability);
    return next;
  };

  return { retrievability, intervalFor, update };
}

/**
 * Deadline-aware cap on the review gap. Cepeda et al. (2008, Psych Science) found
 * the optimal gap is ~20% of the retention interval at about a week, falling to
 * ~5% at a year. We interpolate on a log scale between those anchors.
 */
export function deadlineGapRatio(daysUntilDeadline: number): number {
  const d = Math.max(1, daysUntilDeadline);
  const lo = Math.log(7);
  const hi = Math.log(365);
  const x = clamp((Math.log(d) - lo) / (hi - lo), 0, 1);
  return 0.2 + (0.05 - 0.2) * x;
}
