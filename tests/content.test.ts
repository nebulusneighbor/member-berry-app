// Validates the real decks shipped in content/decks.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { buildIndex, parseDeck, validate } from "../src/core/content.js";
import { emptyState, Scheduler } from "../src/core/scheduler.js";
import { planSession, Session } from "../src/core/session.js";

const dir = join(process.cwd(), "content", "decks");
const decks = readdirSync(dir)
  .filter((f) => f.endsWith(".md"))
  .map((f) => parseDeck(readFileSync(join(dir, f), "utf8"), f));

test("all decks parse and cross-validate", () => {
  assert.ok(decks.length >= 5);
  assert.deepEqual(validate(decks), []);
});

test("every concept has a recall-style prompt, an explanation, and https resources", () => {
  for (const d of decks) {
    assert.ok(d.resources.length > 0, `${d.id} has resources`);
    for (const r of d.resources) assert.match(r.url, /^https:\/\//, `${d.id}/${r.id}`);
    for (const c of d.concepts) {
      assert.ok(c.explanation.length > 40, `${c.id} explanation`);
      assert.ok(c.prompts.some((p) => p.kind !== "pretest"), `${c.id} prompt`);
      for (const p of c.prompts) assert.ok(p.question && p.answer, `${c.id}/${p.id}`);
    }
  }
});

test("a first session over the real content runs end to end", () => {
  const index = buildIndex(decks);
  const state = emptyState();
  const sched = new Scheduler();
  let now = Date.parse("2026-12-03T09:00:00");
  const session = new Session(state, index, sched, planSession(state, index, sched, now), () => now);
  const decksSeen = new Set(session.queue.map((s) => index.concepts.get(s.conceptId)!.deckId));
  assert.ok(decksSeen.size >= 3, "new concepts are spread across topics");
  while (!session.done) {
    now += 20_000;
    if (session.current!.type === "recall") session.answer(3);
    else session.acknowledge();
  }
  assert.equal(session.summary().learned, state.settings.newPerDay);
});
