import { test } from "node:test";
import assert from "node:assert/strict";
import { buildIndex, parseDeck } from "../src/core/content.js";
import { DAY_MS } from "../src/core/memory.js";
import { emptyState, Scheduler } from "../src/core/scheduler.js";
import { buildTest, depthQueue, gradeFor, KnowledgeTest, summarize, verdictFor } from "../src/core/benchmark.js";
import { deserialize, serialize } from "../src/core/store.js";

const T0 = Date.parse("2026-12-02T10:00:00");
function deck(id: string, n: number) {
  const concepts = Array.from(
    { length: n },
    (_, i) => `# ${id} concept ${i} {#c${i}}\n\nExplanation ${i}.\n\n?recall Q${i}?\n= A${i}.\n\n?explain Why ${i}?\n= Because ${i}.\n`,
  ).join("\n");
  return parseDeck(`---\nid: ${id}\ntitle: ${id.toUpperCase()}\ntrack: T\ndescription: d\n---\n\n${concepts}`);
}
const index = buildIndex([deck("aa", 12), deck("bb", 6)]);
const sched = new Scheduler();

/** State where aa/c0..c8 have been studied, with recall decaying by index. */
function studiedState() {
  const st = emptyState();
  for (let i = 0; i < 9; i++) {
    const c = index.concepts.get(`aa/c${i}`)!;
    sched.grade(st, c, 3, T0 - (i + 1) * 3 * DAY_MS, { promptId: null, kind: "review" });
  }
  return st;
}

test("confidence and outcome map to verdicts and grades", () => {
  assert.equal(verdictFor("sure", "right"), "space");
  assert.equal(verdictFor("unsure", "right"), "steady");
  assert.equal(verdictFor("guess", "right"), "depth");
  assert.equal(verdictFor("sure", "partial"), "depth");
  assert.deepEqual([gradeFor("sure", "missed"), gradeFor("sure", "partial"), gradeFor("guess", "right"), gradeFor("unsure", "right"), gradeFor("sure", "right")], [1, 2, 2, 3, 4]);
});

test("a benchmark stays in scope, mixes recall bands and uses transfer prompts", () => {
  const st = studiedState();
  const items = buildTest(st, index, sched, T0, { kind: "benchmark", decks: ["aa"], size: 6, seed: 1 });
  assert.equal(items.length, 6);
  assert.ok(items.every((i) => i.conceptId.startsWith("aa/") && !i.isNew));
  assert.equal(new Set(items.map((i) => i.conceptId)).size, 6);
  assert.ok(items.every((i) => i.promptId.startsWith("explain")));
  // Weak (c6-c8) and strong (c0-c2) concepts are both represented.
  const nums = items.map((i) => Number(i.conceptId.split("/c")[1]));
  assert.ok(nums.some((n) => n >= 6) && nums.some((n) => n <= 2), nums.join(","));
});

test("placement adds unstudied concepts; only confident right ones enter review", () => {
  const st = studiedState();
  const items = buildTest(st, index, sched, T0, { kind: "benchmark", decks: ["aa"], size: 10, placement: true, seed: 2 });
  const fresh = items.filter((i) => i.isNew);
  assert.ok(fresh.length >= 2);
  const q = new KnowledgeTest(st, index, sched, fresh, { kind: "benchmark", decks: ["aa"], label: "AA" }, () => T0);
  q.answer("sure", "right");
  q.answer("unsure", "right");
  assert.equal(st.items[fresh[0].conceptId].phase, "learning");
  assert.equal(st.items[fresh[1].conceptId].phase, "new");
  assert.equal(st.items[fresh[1].conceptId].pretested, true);
});

test("answers reschedule: sure+right spaces out, misses come back and get flagged", () => {
  const st = studiedState();
  const items = [
    { conceptId: "aa/c8", promptId: "explain-1", isNew: false },
    { conceptId: "aa/c7", promptId: "explain-1", isNew: false },
  ];
  const before = st.items["aa/c8"].due!;
  const q = new KnowledgeTest(st, index, sched, items, { kind: "benchmark", decks: ["aa"], label: "AA" }, () => T0);
  const a = q.answer("sure", "right");
  const b = q.answer("unsure", "missed");
  q.commit();
  q.commit();
  assert.equal(st.tests.length, 1);
  assert.ok(st.items["aa/c8"].due! > before);
  assert.ok(a.gapAfter! > 1);
  assert.ok(b.gapAfter! < 0.1);
  assert.deepEqual(depthQueue(st, index, ["aa"]), ["aa/c7"]);
  const sm = summarize(st.tests[0]);
  assert.equal(sm.score, 0.5);
  assert.equal(sm.space.length, 1);
  assert.equal(sm.depth.length, 1);
  // Flagged concepts take the in-depth set's places first (order within the set is shuffled).
  assert.deepEqual(buildTest(st, index, sched, T0 + 1000, { kind: "depth", decks: ["aa"], size: 1 }).map((i) => i.conceptId), ["aa/c7"]);
  // A clean review afterwards clears the flag.
  sched.grade(st, index.concepts.get("aa/c7")!, 3, T0 + DAY_MS, { promptId: null, kind: "review" });
  assert.deepEqual(depthQueue(st, index, ["aa"]), []);
  // Tests survive backups.
  assert.equal(deserialize(serialize(st)).tests.length, 1);
  assert.deepEqual(deserialize(JSON.stringify({ items: {} })).tests, []);
});

test("spacing check only offers strong concepts", () => {
  const st = studiedState();
  const items = buildTest(st, index, sched, T0, { kind: "space", decks: ["aa", "bb"], size: 20 });
  for (const i of items) assert.ok(sched.retrievability(st.items[i.conceptId], T0) >= 0.8);
  assert.ok(items.length < 9);
});
