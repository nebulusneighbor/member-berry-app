// Knowledge tests: benchmark what you actually know, then sort it into what needs
// in-depth review and what can be given more space.
//
// Before revealing, the learner says how sure they are; after, how they did.
// Confidence matters as much as correctness: a right answer you guessed is not
// yet knowledge, and a confident right answer is evidence the gap can grow.
// Each answer is a real retrieval, so it is graded through the scheduler:
//   missed -> Again, partial -> Hard, right but unsure -> Good, right and sure -> Easy.
// Concepts never studied can be placement-tested: a confident right answer
// enters them into review as already known; anything else leaves them new
// (marked pretested) so they get the normal lesson first.

import { chooseVariant } from "./session.js";
import { hash01, type Scheduler } from "./scheduler.js";
import type { ContentIndex } from "./content.js";
import type { AppState, Concept, Grade, Prompt } from "./types.js";

export type Confidence = "guess" | "unsure" | "sure";
export type Outcome = "missed" | "partial" | "right";
export type Verdict = "depth" | "steady" | "space";
export type TestKind = "benchmark" | "depth" | "space";

export interface TestAnswer {
  conceptId: string;
  promptId: string;
  /** Model-predicted recall before the test (null for never-studied concepts). */
  predicted: number | null;
  confidence: Confidence;
  outcome: Outcome;
  verdict: Verdict;
  /** Grade given to the scheduler, or null when a new concept was left new. */
  grade: Grade | null;
  /** Days until the next review before and after this answer (null = not scheduled). */
  gapBefore: number | null;
  gapAfter: number | null;
}

export interface TestRecord {
  t: number;
  kind: TestKind;
  /** Deck ids in scope. */
  decks: string[];
  label: string;
  answers: TestAnswer[];
}

export interface TestItem {
  conceptId: string;
  promptId: string;
  isNew: boolean;
}

/** Score in [0, 1]: right = 1, partial = 0.5; a guessed right answer counts half. */
export function answerScore(a: Pick<TestAnswer, "outcome" | "confidence">): number {
  if (a.outcome === "missed") return 0;
  if (a.outcome === "partial") return 0.5;
  return a.confidence === "guess" ? 0.5 : 1;
}

export function verdictFor(confidence: Confidence, outcome: Outcome): Verdict {
  if (outcome !== "right" || confidence === "guess") return "depth";
  return confidence === "sure" ? "space" : "steady";
}

export function gradeFor(confidence: Confidence, outcome: Outcome): Grade {
  if (outcome === "missed") return 1;
  if (outcome === "partial" || confidence === "guess") return 2;
  return confidence === "sure" ? 4 : 3;
}

export interface TestSummary {
  n: number;
  score: number | null;
  /** Mean predicted recall over studied concepts, for comparison with score. */
  expected: number | null;
  /** Share of "sure" answers that were right (calibration). */
  sureRight: number | null;
  depth: TestAnswer[];
  steady: TestAnswer[];
  space: TestAnswer[];
}

export function summarize(rec: TestRecord): TestSummary {
  const a = rec.answers;
  const mean = (xs: number[]) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null);
  const sure = a.filter((x) => x.confidence === "sure");
  return {
    n: a.length,
    score: mean(a.map(answerScore)),
    expected: mean(a.filter((x) => x.predicted !== null).map((x) => x.predicted!)),
    sureRight: sure.length ? sure.filter((x) => x.outcome === "right").length / sure.length : null,
    depth: a.filter((x) => x.verdict === "depth"),
    steady: a.filter((x) => x.verdict === "steady"),
    space: a.filter((x) => x.verdict === "space"),
  };
}

const studied = (state: AppState, id: string) => {
  const it = state.items[id];
  return !!it && it.phase !== "new" && it.lastReview !== null;
};

/** The most recent test verdict per concept. */
export function latestVerdicts(state: AppState): Map<string, { verdict: Verdict; t: number }> {
  const out = new Map<string, { verdict: Verdict; t: number }>();
  for (const rec of state.tests) for (const a of rec.answers) out.set(a.conceptId, { verdict: a.verdict, t: rec.t });
  return out;
}

/**
 * Concepts flagged for in-depth review: the latest test said "depth" and there has
 * been no clean review since. Most recent flags first.
 */
export function depthQueue(state: AppState, index: ContentIndex, deckIds?: string[]): string[] {
  const out: { id: string; t: number }[] = [];
  for (const [id, v] of latestVerdicts(state)) {
    const c = index.concepts.get(id);
    if (!c || v.verdict !== "depth" || (deckIds && !deckIds.includes(c.deckId))) continue;
    const cleanSince = state.log.some((e) => e.conceptId === id && e.kind === "review" && e.t > v.t && (e.grade ?? 0) >= 3);
    if (!cleanSince) out.push({ id, t: v.t });
  }
  return out.sort((a, b) => b.t - a.t).map((x) => x.id);
}

/** Prefer transfer prompts (explain/apply/compare) for studied concepts; plain recall for placement. */
function testPrompt(c: Concept, state: AppState, isNew: boolean, salt: number): Prompt {
  if (isNew) return chooseVariant(c, undefined, true);
  const item = state.items[c.id];
  const transfer = c.prompts.filter((p) => p.kind !== "pretest" && p.kind !== "recall" && p.id !== item?.lastVariant);
  if (transfer.length) return transfer[Math.floor(hash01(`${c.id}:t:${salt}`) * transfer.length)];
  return chooseVariant(c, item, false, salt);
}

export interface BuildOpts {
  kind: TestKind;
  decks: string[];
  size: number;
  /** Benchmark only: also placement-test concepts not studied yet. */
  placement?: boolean;
  /** Varies the sample between tests. */
  seed?: number;
}

/**
 * Build a test.
 * - benchmark: a representative sample of the topic, stratified by predicted
 *   recall (weak / middling / strong in equal measure) so the score means the
 *   same thing each time; optional placement items spread through the curriculum.
 * - depth: concepts flagged by earlier tests, then the weakest by predicted recall.
 * - space: strong concepts (high recall, few lapses) checked early so the
 *   confident ones can be pushed further out.
 */
export function buildTest(state: AppState, index: ContentIndex, scheduler: Scheduler, now: number, opts: BuildOpts): TestItem[] {
  const seed = opts.seed ?? now;
  const inScope = index.decks.filter((d) => opts.decks.includes(d.id)).flatMap((d) => d.concepts);
  const seen = inScope.filter((c) => studied(state, c.id));
  const r = (c: Concept) => scheduler.retrievability(state.items[c.id], now);
  const shuffle = <T extends { id: string }>(xs: T[]) =>
    [...xs].sort((a, b) => hash01(`${a.id}:${seed}`) - hash01(`${b.id}:${seed}`));
  let picked: { c: Concept; isNew: boolean }[] = [];

  if (opts.kind === "benchmark") {
    const unseen = inScope.filter((c) => !studied(state, c.id));
    const placeN = opts.placement ? Math.min(unseen.length, Math.max(seen.length ? Math.round(opts.size * 0.3) : opts.size, 0)) : 0;
    const seenN = Math.min(seen.length, opts.size - placeN);
    const byR = [...seen].sort((a, b) => r(a) - r(b));
    const third = Math.ceil(byR.length / 3);
    const bands = [byR.slice(0, third), byR.slice(third, 2 * third), byR.slice(2 * third)].map(shuffle);
    for (let i = 0; picked.length < seenN; i++) {
      const band = bands[i % 3];
      if (band.length) picked.push({ c: band.shift()!, isNew: false });
    }
    // Placement: evenly spaced through the curriculum, so it probes the whole topic.
    for (let k = 0; k < placeN; k++) {
      const i = Math.floor(((k + hash01(`p:${seed}`)) * unseen.length) / placeN);
      picked.push({ c: unseen[Math.min(i, unseen.length - 1)], isNew: true });
    }
  } else if (opts.kind === "depth") {
    const flagged = depthQueue(state, index, opts.decks)
      .map((id) => index.concepts.get(id)!)
      .filter((c) => studied(state, c.id));
    const flaggedSet = new Set(flagged.map((c) => c.id));
    const weakest = seen.filter((c) => !flaggedSet.has(c.id)).sort((a, b) => r(a) - r(b));
    picked = [...flagged, ...weakest].slice(0, opts.size).map((c) => ({ c, isNew: false }));
  } else {
    const strong = seen
      .filter((c) => state.items[c.id].lapses <= 1 && r(c) >= 0.8 && latestVerdicts(state).get(c.id)?.verdict !== "depth")
      // Soonest due first: those benefit most from being confirmed and pushed out.
      .sort((a, b) => (state.items[a.id].due ?? Infinity) - (state.items[b.id].due ?? Infinity));
    picked = strong.slice(0, opts.size).map((c) => ({ c, isNew: false }));
  }

  // Shuffle the order so difficulty bands aren't blocked together.
  return shuffle(picked.map((p) => ({ ...p, id: p.c.id }))).map((p, i) => ({
    conceptId: p.c.id,
    promptId: testPrompt(p.c, state, p.isNew, seed + i).id,
    isNew: p.isNew,
  }));
}

/** A test in progress. Answers are applied to the schedule as they are given. */
export class KnowledgeTest {
  pos = 0;
  readonly record: TestRecord;
  constructor(
    private state: AppState,
    private index: ContentIndex,
    private scheduler: Scheduler,
    readonly items: TestItem[],
    meta: { kind: TestKind; decks: string[]; label: string },
    private clock: () => number = Date.now,
  ) {
    this.record = { t: clock(), ...meta, answers: [] };
  }

  get done() {
    return this.pos >= this.items.length;
  }
  get current(): TestItem | null {
    return this.items[this.pos] ?? null;
  }
  concept(item: TestItem): Concept {
    return this.index.concepts.get(item.conceptId)!;
  }
  prompt(item: TestItem): Prompt {
    const c = this.concept(item);
    return c.prompts.find((p) => p.id === item.promptId) ?? c.prompts[0];
  }

  answer(confidence: Confidence, outcome: Outcome, responseMs: number | null = null): TestAnswer {
    const item = this.current;
    if (!item) throw new Error("Test is finished");
    const now = this.clock();
    const c = this.concept(item);
    const prev = this.state.items[c.id];
    const predicted = item.isNew || !prev ? null : this.scheduler.retrievability(prev, now);
    const gapBefore = prev?.due != null ? Math.max(0, (prev.due - now) / 86_400_000) : null;
    const verdict = verdictFor(confidence, outcome);
    let grade: Grade | null = gradeFor(confidence, outcome);
    if (item.isNew && verdict !== "space") {
      // Not yet known: leave it for the normal lesson, primed by this attempt.
      grade = null;
      this.scheduler.recordExposure(this.state, c, "pretest", now, item.promptId);
    } else {
      this.scheduler.grade(this.state, c, grade, now, { promptId: item.promptId, kind: "review", responseMs });
    }
    const after = this.state.items[c.id];
    const gapAfter = grade !== null && after?.due != null ? (after.due - now) / 86_400_000 : null;
    const a: TestAnswer = { conceptId: c.id, promptId: item.promptId, predicted, confidence, outcome, verdict, grade, gapBefore, gapAfter };
    this.record.answers.push(a);
    this.pos++;
    return a;
  }

  /** Save the record (possibly partial) into state. Idempotent. */
  commit(): void {
    if (!this.record.answers.length) return;
    if (!this.state.tests.includes(this.record)) this.state.tests.push(this.record);
  }
}

/** Latest benchmark score per deck, with the previous one for a trend. */
export function benchmarkHistory(state: AppState, deckId: string): { t: number; score: number }[] {
  return state.tests
    .filter((r) => r.kind === "benchmark" && r.decks.includes(deckId))
    .map((r) => {
      const own = r.answers.filter((a) => a.conceptId.startsWith(deckId + "/"));
      return { t: r.t, score: own.length ? own.reduce((s, a) => s + answerScore(a), 0) / own.length : NaN };
    })
    .filter((x) => !Number.isNaN(x.score));
}
