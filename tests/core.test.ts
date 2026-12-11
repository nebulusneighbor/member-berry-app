import { test } from "node:test";
import assert from "node:assert/strict";
import { createModel, DAY_MS, deadlineGapRatio } from "../src/core/memory.js";
import { buildIndex, ContentError, parseDeck, validate } from "../src/core/content.js";
import { dayKey, emptyState, newItemState, Scheduler } from "../src/core/scheduler.js";
import { interleave, planSession, Session } from "../src/core/session.js";
import { deserialize, serialize } from "../src/core/store.js";
import { calibration, forecast } from "../src/core/stats.js";
import type { Grade } from "../src/core/types.js";

const T0 = Date.parse("2026-12-01T10:00:00");

const DECK_A = `---
id: alpha
title: Alpha
track: Test
description: A test deck
---

## Resources
- book | [The Book](https://example.com/book) | OSSU · Test | book

# First idea {#first}
group: g1
tags: a, b
source: book

The first idea, explained.

\`\`\`python
# not a heading
x = 1
\`\`\`

?pretest Guess the first idea?
= It is the first idea.

?recall What is the first idea?
= The first one.

?apply Use it.
= Like this:
\`\`\`
?not a prompt
= not an answer
\`\`\`

# Second idea {#second}
group: g1
requires: first

Second explanation.

?recall What is the second idea?
= The second one.

# Third idea {#third}

Third explanation.

?explain Why third?
= Because.
`;

const DECK_B = `---
id: beta
title: Beta
track: Test
---

# B one {#b1}

B one.

?recall B one?
= yes

# B two {#b2}

B two.

?recall B two?
= yes
`;

const decks = () => [parseDeck(DECK_A, "alpha.md"), parseDeck(DECK_B, "beta.md")];

test("forgetting curve: R = 0.9 at t = S, decreasing in t", () => {
  const m = createModel();
  assert.ok(Math.abs(m.retrievability(5, 5) - 0.9) < 1e-9);
  assert.ok(m.retrievability(5, 10) < m.retrievability(5, 5));
  assert.equal(m.retrievability(5, 0), 1);
  assert.ok(Math.abs(m.intervalFor(5, 0.9) - 5) < 1e-9);
  assert.ok(m.intervalFor(5, 0.8) > m.intervalFor(5, 0.9));
});

test("stability grows more when recall was harder (desirable difficulty)", () => {
  const m = createModel();
  const base = { ...newItemState("x"), phase: "learning" as const, stability: 2, difficulty: 5, lastReview: T0 };
  const early = m.update(base, 3, T0 + 1 * DAY_MS);
  const late = m.update(base, 3, T0 + 6 * DAY_MS);
  assert.ok(late.stability > early.stability, `${late.stability} > ${early.stability}`);
  const lapse = m.update(base, 1, T0 + 6 * DAY_MS);
  assert.ok(lapse.stability < base.stability);
  assert.equal(lapse.lapses, 1);
  const easy = m.update(base, 4, T0 + 3 * DAY_MS);
  const hard = m.update(base, 2, T0 + 3 * DAY_MS);
  assert.ok(easy.stability > hard.stability);
  assert.ok(hard.difficulty > easy.difficulty);
});

test("deadline gap ratio follows Cepeda et al. anchors", () => {
  assert.ok(Math.abs(deadlineGapRatio(7) - 0.2) < 1e-9);
  assert.ok(Math.abs(deadlineGapRatio(365) - 0.05) < 1e-9);
  const mid = deadlineGapRatio(60);
  assert.ok(mid < 0.2 && mid > 0.05);
});

test("parser: metadata, prompts, fences, resources", () => {
  const [a] = decks();
  assert.equal(a.id, "alpha");
  assert.equal(a.resources.length, 1);
  assert.equal(a.resources[0].url, "https://example.com/book");
  assert.equal(a.concepts.length, 3);
  const first = a.concepts[0];
  assert.equal(first.id, "alpha/first");
  assert.deepEqual(first.tags, ["a", "b"]);
  assert.equal(first.group, "g1");
  assert.match(first.explanation, /# not a heading/);
  assert.deepEqual(
    first.prompts.map((p) => p.id),
    ["pretest-1", "recall-1", "apply-1"],
  );
  assert.match(first.prompts[2].answer, /\?not a prompt/);
  assert.deepEqual(a.concepts[1].requires, ["alpha/first"]);
  assert.deepEqual(validate(decks()), []);
});

test("parser: rejects malformed decks with a line number", () => {
  assert.throws(() => parseDeck("no front matter"), ContentError);
  assert.throws(() => parseDeck("---\nid: x\ntitle: X\ntrack: T\n---\n# Bad heading\n"), /needs an id/);
  assert.throws(
    () => parseDeck("---\nid: x\ntitle: X\ntrack: T\n---\n# A {#a}\n\nText\n\n?pretest only?\n= ok\n"),
    /non-pretest/,
  );
  assert.throws(() => parseDeck("---\nid: x\ntitle: X\ntrack: T\n---\n# A {#a}\n\nText\n\n?wat q\n= a\n"), /unknown prompt kind/);
});

test("successive relearning: graduates after 3 clean days, lapses send it back", () => {
  const index = buildIndex(decks());
  const s = new Scheduler();
  const state = emptyState();
  const c = index.concepts.get("alpha/first")!;
  let t = T0;
  const g = (grade: Grade) => s.grade(state, c, grade, t, { promptId: "recall-1", kind: "review" });

  g(3);
  assert.equal(state.items[c.id].phase, "learning");
  assert.equal(state.items[c.id].cleanSessions, 1);
  // Learning-phase gaps are capped at 1, 3, 7 days.
  assert.ok(state.items[c.id].due! - t <= 1 * DAY_MS + 1);
  g(3); // same day: doesn't count again
  assert.equal(state.items[c.id].cleanSessions, 1);

  t += DAY_MS;
  g(3);
  t += 3 * DAY_MS;
  g(3);
  assert.equal(state.items[c.id].phase, "maintenance");

  t += 20 * DAY_MS;
  g(1);
  assert.ok(state.items[c.id].due! - t <= 11 * 60_000, "a miss is re-queued within minutes");
  assert.equal(state.items[c.id].phase, "learning");
  assert.equal(state.log.filter((e) => e.kind === "review").length, 5);
  assert.ok(state.log.at(-1)!.predicted! < 0.9);
});

test("deadline caps the gap", () => {
  const index = buildIndex(decks());
  const s = new Scheduler();
  const state = emptyState();
  state.settings.graduateAfter = 1;
  const c = index.concepts.get("beta/b1")!;
  state.items[c.id] = { ...newItemState(c.id), phase: "maintenance", stability: 200, lastReview: T0, cleanSessions: 5 };
  const free = s.nextGapDays(state.items[c.id], state.settings, { enabled: true, weight: 1, deadline: null }, T0);
  const deadline = new Date(T0 + 30 * DAY_MS).toISOString();
  const capped = s.nextGapDays(state.items[c.id], state.settings, { enabled: true, weight: 1, deadline }, T0);
  assert.ok(free > 100);
  assert.ok(capped < 30 * 0.2 && capped > 0.5, `capped=${capped}`);
});

test("planSession: respects newPerDay, prerequisites, round-robin across decks", () => {
  const index = buildIndex(decks());
  const state = emptyState();
  state.settings.newPerDay = 3;
  const plan = planSession(state, index, new Scheduler(), T0);
  // Round-robin across decks (the starting deck rotates daily); "second" requires
  // "first", so it can only come after it.
  assert.equal(plan.newConcepts.length, 3);
  assert.ok(plan.newConcepts.includes("alpha/first") && plan.newConcepts.includes("beta/b1"));
  assert.ok(!plan.newConcepts.includes("alpha/second") || plan.newConcepts.indexOf("alpha/second") > plan.newConcepts.indexOf("alpha/first"));
  assert.notEqual(plan.newConcepts[0].split("/")[0], plan.newConcepts[1].split("/")[0], "alternates decks");
  state.settings.newPerDay = 4;
  const plan4 = planSession(state, index, new Scheduler(), T0);
  assert.ok(plan4.newConcepts.includes("alpha/second"));
  state.settings.decks.beta = { enabled: false, weight: 1, deadline: null };
  const onlyAlpha = planSession(state, index, new Scheduler(), T0);
  assert.ok(onlyAlpha.newConcepts.every((id) => id.startsWith("alpha/")));
});

test("interleave alternates decks when possible", () => {
  const index = buildIndex(decks());
  const order = interleave(["alpha/first", "alpha/third", "beta/b1", "beta/b2"], index);
  for (let i = 1; i < order.length; i++) {
    assert.notEqual(index.concepts.get(order[i])!.deckId, index.concepts.get(order[i - 1])!.deckId);
  }
});

test("session: pretest -> study -> delayed recall; misses are re-asked", () => {
  const index = buildIndex(decks());
  const state = emptyState();
  state.settings.newPerDay = 3;
  const sched = new Scheduler();
  let now = T0;
  const plan = planSession(state, index, sched, now);
  const session = new Session(state, index, sched, plan, () => now);

  const types = session.queue.map((s) => `${s.type}:${s.conceptId}`);
  const lead = "alpha/first";
  const preAt = types.indexOf(`pretest:${lead}`);
  assert.ok(preAt >= 0 && preAt <= 1, "new concepts open the session");
  assert.equal(types[preAt + 1], `study:${lead}`);
  const studyAt = types.indexOf(`study:${lead}`);
  const recallAt = types.indexOf(`recall:${lead}`);
  assert.ok(recallAt > studyAt + 1, "recall should not immediately follow study");
  types.forEach((t, i) => {
    if (t.startsWith("pretest:")) assert.equal(types[i + 1], t.replace("pretest:", "study:"), "pretest must lead straight into its lesson");
  });

  let missedOnce = false;
  let guard = 0;
  while (!session.done && guard++ < 50) {
    const step = session.current!;
    now += 30_000;
    if (step.type !== "recall") session.acknowledge();
    else if (step.conceptId === "beta/b1" && !missedOnce) {
      missedOnce = true;
      session.answer(1);
    } else session.answer(3);
  }
  assert.ok(session.done);
  // Every finished card is in the history, in order, with the grade given on recalls.
  assert.equal(session.history.length, session.queue.length);
  session.history.forEach((h, k) => assert.deepEqual(h.step, session.queue[k]));
  assert.ok(session.history.every((h) => (h.step.type === "recall") === (h.grade !== null)));
  assert.ok(session.history.some((h) => h.step.conceptId === "beta/b1" && h.grade === 1));
  const b1Attempts = session.results.filter((r) => r.conceptId === "beta/b1");
  assert.equal(b1Attempts.length, 2);
  assert.equal(state.newIntroduced[dayKey(T0)], 3);
  const sum = session.summary();
  assert.equal(sum.learned, 3);
  assert.ok(sum.firstTryAccuracy! < 1);
  // New budget is used up for today
  assert.equal(planSession(state, index, sched, now).newConcepts.length, 0);
  // Tomorrow, the learned items come back due
  const tomorrow = planSession(state, index, sched, now + 1.5 * DAY_MS);
  assert.ok(tomorrow.reviews.length >= 3);
  assert.ok(forecast(state, now, 7).reduce((a, b) => a + b, 0) >= 3);
});

test("store round-trip and migration of partial data", () => {
  const state = emptyState();
  state.items.x = newItemState("x");
  const back = deserialize(serialize(state));
  assert.deepEqual(back, state);
  const partial = deserialize(JSON.stringify({ items: {}, settings: { newPerDay: 2 } }));
  assert.equal(partial.settings.newPerDay, 2);
  assert.equal(partial.settings.targetRetention, 0.9);
  assert.deepEqual(partial.log, []);
});

test("calibration bins first attempts by predicted recall", () => {
  const state = emptyState();
  const base = { conceptId: "c", deckId: "d", promptId: null, kind: "review" as const, elapsedDays: 1,
    stabilityBefore: 1, stabilityAfter: 2, responseMs: null };
  state.log.push({ ...base, t: T0, predicted: 0.92, grade: 3 });
  state.log.push({ ...base, conceptId: "e", t: T0, predicted: 0.93, grade: 1 });
  state.log.push({ ...base, t: T0 + 1000, predicted: 0.99, grade: 3 }); // same concept & day: ignored
  const bins = calibration(state);
  assert.equal(bins.length, 1);
  assert.equal(bins[0].n, 2);
  assert.equal(bins[0].actual, 0.5);
});
