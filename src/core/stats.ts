// Read-only summaries for the stats screen. Calibration compares the model's
// predicted recall with what actually happened — the honest check on whether
// the scheduler is working (feelings of fluency are not).

import type { ContentIndex } from "./content.js";
import { DAY_MS } from "./memory.js";
import { dayKey, type Scheduler } from "./scheduler.js";
import type { AppState } from "./types.js";

export interface CalibrationBin {
  lo: number;
  hi: number;
  n: number;
  predicted: number;
  actual: number;
}

export function calibration(state: AppState, bins = [0, 0.5, 0.7, 0.8, 0.9, 0.95, 1.0001]): CalibrationBin[] {
  const out: CalibrationBin[] = [];
  for (let b = 0; b < bins.length - 1; b++) {
    const lo = bins[b];
    const hi = bins[b + 1];
    // Only first attempts of the day with a prediction count.
    const evs = firstAttemptsOfDay(state).filter((e) => e.predicted !== null && e.predicted >= lo && e.predicted < hi);
    if (!evs.length) continue;
    const predicted = evs.reduce((s, e) => s + (e.predicted ?? 0), 0) / evs.length;
    const actual = evs.filter((e) => (e.grade ?? 1) >= 2).length / evs.length;
    out.push({ lo, hi: Math.min(hi, 1), n: evs.length, predicted, actual });
  }
  return out;
}

function firstAttemptsOfDay(state: AppState) {
  const seen = new Set<string>();
  return state.log.filter((e) => {
    if (e.kind !== "review") return false;
    const k = `${e.conceptId}:${dayKey(e.t)}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

export interface DeckProgress {
  deckId: string;
  title: string;
  total: number;
  unseen: number;
  learning: number;
  maintenance: number;
  due: number;
  /** Mean predicted recall over seen concepts right now. */
  meanRecall: number | null;
}

export function deckProgress(state: AppState, index: ContentIndex, scheduler: Scheduler, now: number): DeckProgress[] {
  return index.decks.map((d) => {
    let unseen = 0,
      learning = 0,
      maintenance = 0,
      due = 0,
      rSum = 0,
      rN = 0;
    for (const c of d.concepts) {
      const it = state.items[c.id];
      if (!it || it.phase === "new") {
        unseen++;
        continue;
      }
      if (it.phase === "learning") learning++;
      else maintenance++;
      if (it.due !== null && it.due <= now) due++;
      rSum += scheduler.retrievability(it, now);
      rN++;
    }
    return {
      deckId: d.id,
      title: d.title,
      total: d.concepts.length,
      unseen,
      learning,
      maintenance,
      due,
      meanRecall: rN ? rSum / rN : null,
    };
  });
}

/** Reviews falling due on each of the next `days` days (index 0 = due now or today). */
export function forecast(state: AppState, now: number, days = 7): number[] {
  const out = new Array(days).fill(0);
  const todayStart = Date.parse(dayKey(now) + "T00:00:00");
  for (const it of Object.values(state.items)) {
    if (it.due === null || it.phase === "new") continue;
    const d = Math.max(0, Math.floor((it.due - todayStart) / DAY_MS));
    if (d < days) out[d]++;
  }
  return out;
}

export function streak(state: AppState, now: number): number {
  const days = new Set(state.log.filter((e) => e.kind === "review").map((e) => dayKey(e.t)));
  let n = 0;
  let t = now;
  if (!days.has(dayKey(t))) t -= DAY_MS; // today not done yet doesn't break the streak
  while (days.has(dayKey(t))) {
    n++;
    t -= DAY_MS;
  }
  return n;
}
