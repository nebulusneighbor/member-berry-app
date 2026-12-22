import { test } from "node:test";
import assert from "node:assert/strict";
import { buildIndex, parseDeck } from "../src/core/content.js";
import { DAY_MS } from "../src/core/memory.js";
import { dayKey, emptyState, Scheduler } from "../src/core/scheduler.js";
import { planSession, Session } from "../src/core/session.js";
import { deserialize, serialize } from "../src/core/store.js";
import {
  activity,
  addDays,
  checkinDue,
  daysBetween,
  goalQuotas,
  goalStreak,
  newTopicGoal,
  nudges,
  topicGoalProgress,
  weakSpots,
  weekStart,
  weekStatus,
} from "../src/core/goals.js";

const T0 = Date.parse("2026-12-02T10:00:00"); // a Wednesday

function deck(id: string, n: number) {
  const concepts = Array.from(
    { length: n },
    (_, i) => `# ${id} concept ${i} {#c${i}}\n\nExplanation ${i}.\n\n?recall Q${i}?\n= A${i}.\n`,
  ).join("\n");
  return parseDeck(`---\nid: ${id}\ntitle: ${id.toUpperCase()}\ntrack: T\ndescription: d\n---\n\n${concepts}`);
}
const index = buildIndex([deck("aa", 10), deck("bb", 20)]);
const sched = new Scheduler();

/** Run a full session where every recall is graded `grade`. */
function study(state = emptyState(), now: number, grade: 1 | 3 = 3, opts = {}) {
  const plan = planSession(state, index, sched, now, opts);
  let t = now;
  const s = new Session(state, index, sched, plan, () => (t += 1000));
  while (!s.done) {
    if (s.current!.type === "recall") s.answer(grade);
    else s.acknowledge();
  }
  return state;
}

test("day-key arithmetic", () => {
  assert.equal(daysBetween("2026-12-30", "2027-01-02"), 3);
  assert.equal(addDays("2026-12-30", 3), "2027-01-02");
  assert.equal(weekStart("2026-12-02"), "2026-11-30"); // Wed -> Mon
  assert.equal(weekStart("2026-12-06"), "2026-11-30"); // Sun -> Mon
  assert.equal(weekStart("2026-11-30"), "2026-11-30");
});

test("old backups gain default goals; goals round-trip", () => {
  const old = JSON.stringify({ schemaVersion: 1, items: {}, log: [], newIntroduced: {} });
  const st = deserialize(old);
  assert.equal(st.goals.topics.length, 0);
  assert.equal(st.goals.setAt, null);
  assert.deepEqual(st.checkins, []);
  st.goals.dailyCards = 33;
  st.links["aa"] = [{ title: "Slides", url: "https://example.com/s" }];
  const back = deserialize(serialize(st));
  assert.equal(back.goals.dailyCards, 33);
  assert.equal(back.links["aa"][0].title, "Slides");
});

test("activity, daily target and goal streak", () => {
  const st = emptyState();
  st.goals.dailyCards = 3;
  st.settings.newPerDay = 4;
  study(st, T0 - 2 * DAY_MS);
  study(st, T0 - DAY_MS);
  const acts = activity(st, T0, 3);
  assert.equal(acts.length, 3);
  assert.ok(acts[0].cards >= 3 && acts[1].cards >= 3 && acts[2].cards === 0);
  assert.equal(goalStreak(st, T0), 2, "today not done yet doesn't break the streak");
  st.goals.dailyCards = 500;
  assert.equal(goalStreak(st, T0), 0);
});

test("topic goal pace: status, quota and planner priority", () => {
  const st = emptyState();
  st.settings.newPerDay = 2;
  // Learn all 20 'bb' concepts within 5 days -> 4/day.
  const goal = newTopicGoal(st, index, "bb", "learn", addDays(dayKey(T0), 4), T0);
  st.goals.topics.push(goal);
  st.goals.setAt = T0;
  const p0 = topicGoalProgress(st, index, goal, T0)!;
  assert.equal(p0.quotaToday, 4);
  assert.equal(p0.neededPerDay, 4);
  assert.equal(goalQuotas(st, index, T0).get("bb"), 4);

  // Goal quota raises the daily budget above newPerDay and goes to the goal deck first.
  const plan = planSession(st, index, sched, T0);
  assert.ok(plan.newConcepts.length >= 4);
  assert.deepEqual(plan.newConcepts.slice(0, 4).map((id) => id.split("/")[0]), ["bb", "bb", "bb", "bb"]);

  study(st, T0);
  const p1 = topicGoalProgress(st, index, goal, T0 + 1000 * 60)!;
  assert.equal(p1.quotaToday, 0, "quota met for today");
  assert.ok(p1.learned >= 4);

  // Two idle days later we're behind.
  const later = T0 + 2 * DAY_MS;
  const p2 = topicGoalProgress(st, index, goal, later)!;
  assert.equal(p2.status, "behind");
  assert.ok(nudges(st, index, later, 0).some((n) => n.text.includes("behind pace")));
});

test("mastery goals finish new learning a week early", () => {
  const st = emptyState();
  const goal = newTopicGoal(st, index, "aa", "master", addDays(dayKey(T0), 9), T0);
  const p = topicGoalProgress(st, index, goal, T0)!;
  assert.equal(p.neededPerDay, 10 / 3); // 10 concepts over the 3 days before the lead time
});

test("focus drill reviews exactly the weak spots", () => {
  const st = emptyState();
  st.settings.newPerDay = 3;
  study(st, T0, 1); // miss every first recall
  const weak = weakSpots(st, index, sched, T0 + 60_000);
  assert.ok(weak.length >= 1);
  assert.ok(weak[0].reasons.some((r) => r.startsWith("missed")));
  const plan = planSession(st, index, sched, T0 + 60_000, { focus: weak.map((w) => w.conceptId) });
  assert.deepEqual(plan.reviews, weak.map((w) => w.conceptId));
  assert.equal(plan.newConcepts.length, 0);
});

test("weekly status and check-in due", () => {
  const st = emptyState();
  st.goals.daysPerWeek = 7;
  st.goals.setAt = T0 - 10 * DAY_MS;
  const wk = weekStatus(st, T0);
  assert.equal(wk.week, "2026-11-30");
  assert.equal(wk.days.length, 7);
  assert.equal(wk.reachable, false, "Mon and Tue already missed");
  assert.equal(checkinDue(st, T0), "2026-11-23");
  st.checkins.push({ week: "2026-11-23", rating: 4, note: "ok", t: T0 });
  assert.equal(checkinDue(st, T0), null);
});

test("a goal blocked by another deck's prerequisite pulls that prerequisite in", () => {
  const pre = parseDeck(`---\nid: pre\ntitle: Pre\ntrack: T\ndescription: d\n---\n\n# Base {#base}\n\nB.\n\n?recall Q?\n= A.\n`);
  const post = parseDeck(
    `---\nid: post\ntitle: Post\ntrack: T\ndescription: d\n---\n\n# Built {#built}\nrequires: pre/base\n\nX.\n\n?recall Q?\n= A.\n`,
  );
  const idx = buildIndex([pre, post]);
  const st = emptyState();
  st.settings.newPerDay = 0;
  st.goals.topics.push(newTopicGoal(st, idx, "post", "learn", addDays(dayKey(T0), 1), T0));
  const plan = planSession(st, idx, sched, T0);
  assert.equal(plan.newConcepts[0], "pre/base");
});

test("studying one topic only never pulls in another deck's prerequisite", () => {
  const pre = parseDeck(`---\nid: pre\ntitle: Pre\ntrack: T\ndescription: d\n---\n\n# Base {#base}\n\nB.\n\n?recall Q?\n= A.\n`);
  const post = parseDeck(
    `---\nid: post\ntitle: Post\ntrack: T\ndescription: d\n---\n\n# Built {#built}\nrequires: pre/base\n\nX.\n\n?recall Q?\n= A.\n\n# Free {#free}\n\nF.\n\n?recall Q?\n= A.\n`,
  );
  const idx = buildIndex([pre, post]);
  const st = emptyState();
  st.goals.topics.push(newTopicGoal(st, idx, "post", "learn", addDays(dayKey(T0), 1), T0));
  const plan = planSession(st, idx, sched, T0, { deckFilter: ["post"] });
  assert.ok(plan.newConcepts.length > 0);
  assert.ok(plan.newConcepts.every((id) => id.startsWith("post/")), plan.newConcepts.join(","));
});

test("a chosen topic can be studied even when it is up to date", () => {
  const idx = buildIndex([deck("one", 5), deck("two", 5)]);
  const st = emptyState();
  st.settings.newPerDay = 0;
  const learned = ["one/c0", "one/c1"];
  learned.forEach((id, i) => {
    sched.grade(st, idx.concepts.get(id)!, 3, T0 - (i + 1) * 3_600_000, { promptId: null, kind: "review" });
  });
  const normal = planSession(st, idx, sched, T0, { deckFilter: ["one"] });
  assert.equal(normal.reviews.length + normal.newConcepts.length, 0, "nothing scheduled");

  const plan = planSession(st, idx, sched, T0, { deckFilter: ["one"], ahead: true });
  assert.equal(plan.ahead, true);
  assert.deepEqual(plan.reviews, ["one/c1", "one/c0"], "weakest memory first");
  assert.equal(plan.newConcepts.length, 3);
  assert.ok(plan.newConcepts.every((id) => id.startsWith("one/")));

  // Due items still take the normal path.
  st.items["one/c0"].due = T0 - 1;
  const due = planSession(st, idx, sched, T0, { deckFilter: ["one"], ahead: true });
  assert.deepEqual(due.reviews, ["one/c0"]);
  assert.ok(!due.ahead);
});

test("a chosen topic opens even if all of it waits on another deck", () => {
  const pre = parseDeck(`---\nid: pre\ntitle: Pre\ntrack: T\ndescription: d\n---\n\n# Base {#base}\n\nB.\n\n?recall Q?\n= A.\n`);
  const post = parseDeck(
    `---\nid: post\ntitle: Post\ntrack: T\ndescription: d\n---\n\n# Built {#built}\nrequires: pre/base\n\nX.\n\n?recall Q?\n= A.\n`,
  );
  const plan = planSession(emptyState(), buildIndex([pre, post]), sched, T0, { deckFilter: ["post"], ahead: true });
  assert.deepEqual(plan.newConcepts, ["post/built"]);
});

test("new concepts rotate across decks day to day", () => {
  const many = buildIndex(Array.from({ length: 5 }, (_, i) => deck(`d${i}`, 3)));
  const st = emptyState();
  st.settings.newPerDay = 2;
  const firstDecks = new Set<string>();
  for (let d = 0; d < 5; d++) firstDecks.add(planSession(st, many, sched, T0 + d * DAY_MS).newConcepts[0].split("/")[0]);
  assert.equal(firstDecks.size, 5, "every deck gets a turn at the front");
});
