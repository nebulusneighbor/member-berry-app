import { test } from "node:test";
import assert from "node:assert/strict";
import { buildIndex, parseDeck } from "../src/core/content.js";
import { DAY_MS } from "../src/core/memory.js";
import { dayKey, emptyState, Scheduler } from "../src/core/scheduler.js";
import { planSession, Session } from "../src/core/session.js";
import { deserialize, serialize } from "../src/core/store.js";
import { newTopicGoal } from "../src/core/goals.js";
import {
  ActiveClock,
  addTime,
  APP_BUCKET,
  dailyTime,
  fmtDuration,
  IDLE_MS,
  subjects,
  timeBySubject,
  timeWindow,
  understanding,
} from "../src/core/time.js";

const T0 = Date.parse("2026-12-02T10:00:00");

function deck(id: string, n: number, subject?: string, level?: number) {
  const concepts = Array.from(
    { length: n },
    (_, i) => `# ${id} concept ${i} {#c${i}}\n\nExplanation ${i}.\n\n?recall Q${i}?\n= A${i}.\n`,
  ).join("\n");
  const extra = subject ? `subject: ${subject}\nlevel: ${level}\n` : "";
  return parseDeck(`---\nid: ${id}\ntitle: ${id.toUpperCase()}\ntrack: T\ndescription: d\n${extra}---\n\n${concepts}`);
}
const index = buildIndex([deck("m1", 10, "Maths", 1), deck("m2", 10, "Maths", 2), deck("bio", 8)]);
const sched = new Scheduler();

function study(state = emptyState(), now: number, grade: 1 | 3 = 3, deckFilter?: string[]) {
  const plan = planSession(state, index, sched, now, { deckFilter });
  let t = now;
  const s = new Session(state, index, sched, plan, () => (t += 20_000));
  while (!s.done) {
    if (s.current!.type === "recall") s.answer(grade, 15_000);
    else s.acknowledge();
  }
  return state;
}

test("active clock counts interaction plus up to the idle cutoff, never hidden time", () => {
  const c = new ActiveClock(0, 1000);
  assert.equal(c.take(500), 500);
  assert.equal(c.take(3000), 500); // idle after 1000ms
  c.activity(5000);
  assert.equal(c.take(5200), 200); // gap 3000..5000 was idle
  assert.equal(c.take(5600, false), 0); // hidden
  assert.equal(c.take(5800), 200);
});

test("time is stored per day and deck and survives backups", () => {
  const st = emptyState();
  addTime(st, "m1", 60_000, T0);
  addTime(st, "m1", 30_000, T0 + 1000);
  addTime(st, null, 5000, T0);
  addTime(st, "bio", 120_000, T0 + DAY_MS);
  assert.equal(st.time[dayKey(T0)]["m1"], 90_000);
  assert.equal(st.time[dayKey(T0)][APP_BUCKET], 5000);
  const back = deserialize(serialize(st));
  assert.deepEqual(back.time, st.time);
  assert.deepEqual(deserialize(JSON.stringify({ items: {}, log: [] })).time, {});

  const win = timeWindow(st, T0 + DAY_MS, 3);
  assert.deepEqual(win.map((d) => d.total), [0, 95_000, 120_000]);
  const bySubj = timeBySubject(index, win);
  assert.equal(bySubj.get("Maths"), 90_000);
  assert.equal(bySubj.get("BIO"), 120_000);
  assert.equal(bySubj.get("General"), 5000);
});

test("days before tracking are estimated from gaps between answers", () => {
  const st = study(emptyState(), T0);
  const days = dailyTime(st);
  assert.equal(days.length, 1);
  assert.ok(days[0].estimated);
  assert.ok(days[0].total > 0);
  // Tracked time replaces the estimate for that day.
  addTime(st, "m1", 1234, T0);
  const d2 = dailyTime(st);
  assert.equal(d2[0].estimated, false);
  assert.equal(d2[0].total, 1234);
});

test("subjects group decks; understanding starts empty", () => {
  const subs = subjects(index);
  assert.deepEqual(subs.map((s) => s.subject), ["Maths", "BIO"]);
  const u = understanding(emptyState(), index, sched, T0, subs[0].decks);
  assert.equal(u.level, "not-started");
  assert.equal(u.refresher.need, "none");
  assert.equal(u.knownNow, 0);
  assert.equal(fmtDuration(90 * 60_000), "1h 30m");
});

test("understanding grows with study and a refresher is advised after a long break", () => {
  let st = emptyState();
  st.settings.newPerDay = 10;
  let t = T0;
  for (let d = 0; d < 6; d++, t += DAY_MS) st = study(st, t, 3, ["m1"]);
  const m1 = index.decks.filter((d) => d.id === "m1");
  const fresh = understanding(st, index, sched, t, m1);
  assert.ok(fresh.seen >= 8, `seen ${fresh.seen}`);
  assert.ok(fresh.knownNow > 0.5, `known ${fresh.knownNow}`);
  assert.ok(["developing", "solid", "strong"].includes(fresh.level), fresh.level);
  assert.ok(fresh.timeMs > 0);

  // Subject view: started levels only, so untouched m2 doesn't halve the estimate.
  const maths = index.decks.filter((d) => d.subject === "Maths");
  const subj = understanding(st, index, sched, t, maths, { startedOnly: true });
  assert.equal(subj.total, 10);
  const whole = understanding(st, index, sched, t, maths);
  assert.equal(whole.total, 20);

  const later = understanding(st, index, sched, t + 60 * DAY_MS, m1);
  assert.equal(later.refresher.need, "now");
  assert.ok(later.refresher.conceptIds.length > 0);
  assert.ok(later.refresher.minutes > 0);
  assert.ok(later.recallNow! < fresh.recallNow!);
});

test("a goal that's behind pace asks for work and estimates time left", () => {
  const st = emptyState();
  const g = newTopicGoal(st, index, "m2", "learn", "2026-12-10", T0 - 5 * DAY_MS);
  st.goals.topics.push(g);
  st.goals.setAt = T0 - 5 * DAY_MS;
  const u = understanding(st, index, sched, T0, index.decks.filter((d) => d.id === "m2"));
  assert.equal(u.refresher.need, "now");
  assert.match(u.refresher.reasons.join(" "), /behind pace/);
  assert.ok((u.goalMinutes ?? 0) > 0);
});

test("idle cutoff is a couple of minutes", () => {
  assert.equal(IDLE_MS, 120_000);
});
