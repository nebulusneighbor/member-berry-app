// Persistence behind a small interface so the Android build can swap
// localStorage for Capacitor Preferences/SQLite without touching the engine.

import { defaultGoals, defaultSettings, emptyState } from "./scheduler.js";
import type { AppState } from "./types.js";

export interface StorageAdapter {
  load(): Promise<string | null>;
  save(serialized: string): Promise<void>;
}

export const CURRENT_SCHEMA = 1;

export function serialize(state: AppState): string {
  return JSON.stringify(state);
}

/** Parse + migrate. Unknown/old fields are filled from defaults so upgrades never brick a phone. */
export function deserialize(raw: string | null): AppState {
  if (!raw) return emptyState();
  const parsed = JSON.parse(raw) as Partial<AppState>;
  if (typeof parsed !== "object" || parsed === null) throw new Error("Not a Member Berry backup");
  const base = emptyState();
  return {
    schemaVersion: CURRENT_SCHEMA,
    settings: { ...defaultSettings(), ...(parsed.settings ?? {}), decks: { ...(parsed.settings?.decks ?? {}) } },
    items: parsed.items ?? base.items,
    log: Array.isArray(parsed.log) ? parsed.log : base.log,
    newIntroduced: parsed.newIntroduced ?? base.newIntroduced,
    goals: {
      ...defaultGoals(),
      ...(parsed.goals ?? {}),
      topics: Array.isArray(parsed.goals?.topics) ? parsed.goals.topics : [],
    },
    checkins: Array.isArray(parsed.checkins) ? parsed.checkins : [],
    links: parsed.links && typeof parsed.links === "object" ? parsed.links : {},
    time: parsed.time && typeof parsed.time === "object" ? parsed.time : {},
    tests: Array.isArray(parsed.tests) ? parsed.tests : [],
  };
}

export class MemoryStorage implements StorageAdapter {
  value: string | null = null;
  async load() {
    return this.value;
  }
  async save(s: string) {
    this.value = s;
  }
}

export class LocalStorageAdapter implements StorageAdapter {
  constructor(private key = "memberberry.state.v1") {}
  async load() {
    return globalThis.localStorage?.getItem(this.key) ?? null;
  }
  async save(s: string) {
    globalThis.localStorage?.setItem(this.key, s);
  }
}
