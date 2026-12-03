// Builds and runs a study session.
//
// Acquisition (new concepts): pretest guess -> study the explanation -> a recall
// attempt a few cards later, repeated until correct (retrieval to criterion).
// Maintenance (due concepts): one recall attempt with a rotated prompt variant;
// misses are re-asked later in the same session.
// Ordering alternates decks/groups so topics are mixed rather than blocked.

import { dayKey, deckSettingsFor, hash01, newItemState, type Scheduler } from "./scheduler.js";
import type { AppState, Concept, Grade, ItemState, Prompt } from "./types.js";
import type { ContentIndex } from "./content.js";

export type Step =
  | { type: "pretest"; conceptId: string; promptId: string }
  | { type: "study"; conceptId: string }
  | { type: "recall"; conceptId: string; promptId: string; isNew: boolean; attempt: number };

export interface SessionPlan {
  reviews: string[];
  newConcepts: string[];
  dueTotal: number;
}

/** Choose what to study now: the most at-risk due items, then a few new ones. */
export function planSession(
  state: AppState,
  index: ContentIndex,
  scheduler: Scheduler,
  now: number,
  opts: { maxNew?: number; deckFilter?: string[] } = {},
): SessionPlan {
  const { settings } = state;
  const deckOk = (deckId: string) =>
    deckSettingsFor(settings, deckId).enabled && (!opts.deckFilter || opts.deckFilter.includes(deckId));

  const due: { id: string; priority: number }[] = [];
  for (const item of Object.values(state.items)) {
    const concept = index.concepts.get(item.conceptId);
    if (!concept || !deckOk(concept.deckId)) continue;
    if (item.phase === "new" || item.due === null || item.due > now) continue;
    const r = scheduler.retrievability(item, now);
    const weight = deckSettingsFor(settings, concept.deckId).weight;
    // Learning-phase items get a boost: successive relearning depends on them.
    const phaseBoost = item.phase === "learning" ? 1.5 : 1;
    due.push({ id: item.conceptId, priority: (1 - r + 0.01) * weight * phaseBoost });
  }
  due.sort((a, b) => b.priority - a.priority);
  const reviews = due.slice(0, settings.maxReviewsPerSession).map((d) => d.id);

  const today = dayKey(now);
  const introducedToday = state.newIntroduced[today] ?? 0;
  let newBudget = Math.max(0, settings.newPerDay - introducedToday);
  if (opts.maxNew !== undefined) newBudget = Math.min(newBudget, opts.maxNew);
  if (due.length >= settings.newItemBacklogLimit) newBudget = 0;

  const newConcepts = pickNewConcepts(state, index, newBudget, deckOk);
  return { reviews, newConcepts, dueTotal: due.length };
}

/** Round-robin across decks (curriculum order within each) so new learning is spread. */
function pickNewConcepts(
  state: AppState,
  index: ContentIndex,
  budget: number,
  deckOk: (deckId: string) => boolean,
): string[] {
  if (budget <= 0) return [];
  const seen = (id: string) => {
    const it = state.items[id];
    return it !== undefined && it.phase !== "new";
  };
  const queues = index.decks
    .filter((d) => deckOk(d.id))
    .map((d) => d.concepts.filter((c) => !seen(c.id)));
  const picked: string[] = [];
  const pickedSet = new Set<string>();
  const ready = (c: Concept) => c.requires.every((r) => seen(r) || pickedSet.has(r) || !index.concepts.has(r));
  let progress = true;
  while (picked.length < budget && progress) {
    progress = false;
    for (const q of queues) {
      if (picked.length >= budget) break;
      const i = q.findIndex(ready);
      if (i === -1) continue;
      const [c] = q.splice(i, 1);
      picked.push(c.id);
      pickedSet.add(c.id);
      progress = true;
    }
  }
  return picked;
}

/** Rotate prompt variants: avoid repeating the last one, prefer recall for first contact. */
export function chooseVariant(concept: Concept, item: ItemState | undefined, isNew: boolean, salt = 0): Prompt {
  const pool = concept.prompts.filter((p) => p.kind !== "pretest");
  if (pool.length === 0) throw new Error(`Concept ${concept.id} has no non-pretest prompts`);
  if (isNew) return pool.find((p) => p.kind === "recall") ?? pool[0];
  const candidates = pool.length > 1 ? pool.filter((p) => p.id !== item?.lastVariant) : pool;
  const i = Math.floor(hash01(`${concept.id}:${item?.reps ?? 0}:${salt}`) * candidates.length);
  return candidates[i];
}

/** Interleave: avoid the same deck/group back-to-back when an alternative exists. */
export function interleave(ids: string[], index: ContentIndex): string[] {
  const pool = [...ids];
  const out: string[] = [];
  let lastDeck: string | null = null;
  let lastGroup: string | null = null;
  while (pool.length) {
    let i = pool.findIndex((id) => {
      const c = index.concepts.get(id)!;
      return c.deckId !== lastDeck && (c.group ?? c.id) !== lastGroup;
    });
    if (i === -1) i = pool.findIndex((id) => (index.concepts.get(id)!.group ?? id) !== lastGroup);
    if (i === -1) i = 0;
    const [id] = pool.splice(i, 1);
    const c = index.concepts.get(id)!;
    lastDeck = c.deckId;
    lastGroup = c.group ?? c.id;
    out.push(id);
  }
  return out;
}

const REQUEUE_GAP = 3;
const MAX_ATTEMPTS = 4;
/** Cards between studying a new concept and first being asked to recall it. */
const NEW_RECALL_DELAY = 2;

export class Session {
  readonly queue: Step[] = [];
  private pos = 0;
  private countedNew = new Set<string>();
  readonly results: { conceptId: string; grade: Grade; isNew: boolean; attempt: number }[] = [];

  constructor(
    private state: AppState,
    private index: ContentIndex,
    private scheduler: Scheduler,
    plan: SessionPlan,
    private clock: () => number = () => Date.now(),
  ) {
    const newSet = new Set(plan.newConcepts);
    const order = interleave([...plan.reviews, ...plan.newConcepts], index);
    for (const id of order) {
      const concept = index.concepts.get(id)!;
      if (newSet.has(id)) {
        const pre = concept.prompts.find((p) => p.kind === "pretest");
        if (pre) this.queue.push({ type: "pretest", conceptId: id, promptId: pre.id });
        this.queue.push({ type: "study", conceptId: id });
      } else {
        const prompt = chooseVariant(concept, state.items[id], false);
        this.queue.push({ type: "recall", conceptId: id, promptId: prompt.id, isNew: false, attempt: 1 });
      }
    }
    // Place each new concept's first recall a little after its study card.
    for (const id of plan.newConcepts) {
      const studyAt = this.queue.findIndex((s) => s.type === "study" && s.conceptId === id);
      const prompt = chooseVariant(index.concepts.get(id)!, state.items[id], true);
      let at = Math.min(this.queue.length, studyAt + 1 + NEW_RECALL_DELAY);
      // Don't wedge a recall between another concept's pretest and its lesson.
      while (at < this.queue.length && this.queue[at - 1].type === "pretest") at++;
      this.queue.splice(at, 0, { type: "recall", conceptId: id, promptId: prompt.id, isNew: true, attempt: 1 });
    }
  }

  get current(): Step | null {
    return this.queue[this.pos] ?? null;
  }

  get remaining(): number {
    return this.queue.length - this.pos;
  }

  get done(): boolean {
    return this.pos >= this.queue.length;
  }

  concept(step: Step): Concept {
    return this.index.concepts.get(step.conceptId)!;
  }

  prompt(step: Step): Prompt | null {
    if (step.type === "study") return null;
    return this.concept(step).prompts.find((p) => p.id === step.promptId) ?? null;
  }

  /** Advance past a pretest or study card. */
  acknowledge(): void {
    const step = this.current;
    if (!step || step.type === "recall") throw new Error("acknowledge() needs a pretest or study step");
    const now = this.clock();
    const concept = this.concept(step);
    if (step.type === "pretest") {
      this.scheduler.recordExposure(this.state, concept, "pretest", now, step.promptId);
    } else {
      this.scheduler.recordExposure(this.state, concept, "study", now);
      const today = dayKey(now);
      const item = this.state.items[concept.id] ?? newItemState(concept.id);
      if (item.phase === "new" && !this.countedNew.has(concept.id)) {
        this.countedNew.add(concept.id);
        this.state.newIntroduced[today] = (this.state.newIntroduced[today] ?? 0) + 1;
      }
    }
    this.pos++;
  }

  /** Grade a recall step; misses are re-queued (with another variant if possible). */
  answer(grade: Grade, responseMs: number | null = null): void {
    const step = this.current;
    if (!step || step.type !== "recall") throw new Error("answer() needs a recall step");
    const concept = this.concept(step);
    this.scheduler.grade(this.state, concept, grade, this.clock(), {
      promptId: step.promptId,
      kind: "review",
      responseMs,
    });
    this.results.push({ conceptId: concept.id, grade, isNew: step.isNew, attempt: step.attempt });
    this.pos++;
    if (grade === 1 && step.attempt < MAX_ATTEMPTS) {
      const item = this.state.items[concept.id];
      const prompt = chooseVariant(concept, item, false, step.attempt);
      const at = Math.min(this.queue.length, this.pos + REQUEUE_GAP);
      this.queue.splice(at, 0, { ...step, promptId: prompt.id, attempt: step.attempt + 1 });
    }
  }

  summary() {
    const firstTries = this.results.filter((r) => r.attempt === 1);
    const correct = firstTries.filter((r) => r.grade >= 2).length;
    return {
      reviewed: firstTries.filter((r) => !r.isNew).length,
      learned: new Set(this.results.filter((r) => r.isNew).map((r) => r.conceptId)).size,
      firstTryAccuracy: firstTries.length ? correct / firstTries.length : null,
    };
  }
}
