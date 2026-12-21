// Core domain types. Kept framework-free so the engine can run in the browser,
// in Node (tests, build scripts), and later inside a native Android shell.

import type { TestRecord } from "./benchmark.js";

/** One way of asking about a concept. Rotating variants promotes transfer. */
export type PromptKind = "pretest" | "recall" | "explain" | "apply" | "compare";

export interface Prompt {
  id: string; // stable within the concept, e.g. "recall-1"
  kind: PromptKind;
  question: string; // markdown-lite
  answer: string; // markdown-lite
}

export interface Resource {
  id: string;
  title: string;
  url: string;
  /** Where it comes from, e.g. "OSSU · Core systems" or "Supplementary". */
  origin: string;
  kind?: string; // course | book | video | paper | site
}

export interface Concept {
  id: string; // globally unique: `${deckId}/${slug}`
  deckId: string;
  title: string;
  /** Teaching text shown in acquisition mode (worked example lives here). */
  explanation: string;
  prompts: Prompt[];
  tags: string[];
  /** Concepts in the same group are easy to confuse; the session interleaves them. */
  group?: string;
  /** Resource id this concept is drawn from. */
  source?: string;
  /** Concept ids that should be learned first (soft ordering for new items). */
  requires: string[];
}

export interface Deck {
  id: string;
  title: string;
  track: string;
  description: string;
  /** Optional explorer linked from the deck page, e.g. "brain" (3D atlas). */
  explore?: string;
  /** Library grouping, e.g. "Biology"; decks of one subject are listed together. */
  subject?: string;
  /** Gradation within a subject: 1 = foundations, higher = more advanced. */
  level?: number;
  /** Ship paused: the deck appears in the library but adds nothing until turned on. */
  startPaused?: boolean;
  /** BCP-47 language for speech (language decks), e.g. "es-ES". */
  lang?: string;
  resources: Resource[];
  concepts: Concept[];
}

export interface ContentBundle {
  version: number;
  generatedAt: string;
  decks: Deck[];
}

/** Self-graded recall quality after the answer is revealed. */
export type Grade = 1 | 2 | 3 | 4; // again | hard | good | easy

export const GRADE_LABELS: Record<Grade, string> = {
  1: "Again",
  2: "Hard",
  3: "Good",
  4: "Easy",
};

export type Phase = "new" | "learning" | "maintenance";

/** Per-concept memory state. Times are epoch milliseconds. */
export interface ItemState {
  conceptId: string;
  phase: Phase;
  /** Days until predicted recall drops to 90% (see memory.ts). */
  stability: number;
  /** 1 (easy) .. 10 (hard). */
  difficulty: number;
  lastReview: number | null;
  due: number | null;
  reps: number;
  lapses: number;
  /** Distinct days on which the first attempt was correct (successive relearning). */
  cleanSessions: number;
  lastSessionDay: string | null;
  lastVariant: string | null;
  pretested: boolean;
}

export type EventKind = "pretest" | "study" | "review";

/** Append-only log; the raw material for fitting a personal memory model later. */
export interface ReviewEvent {
  t: number;
  conceptId: string;
  deckId: string;
  promptId: string | null;
  kind: EventKind;
  grade: Grade | null;
  /** Predicted recall probability at the moment of review (null for new items). */
  predicted: number | null;
  elapsedDays: number | null;
  stabilityBefore: number | null;
  stabilityAfter: number | null;
  responseMs: number | null;
}

export interface DeckSettings {
  enabled: boolean;
  /** Relative importance used when the review budget is tight. */
  weight: number;
  /** Optional ISO date; switches the deck into deadline-aware spacing. */
  deadline: string | null;
}

export interface Settings {
  targetRetention: number; // e.g. 0.9
  newPerDay: number;
  maxReviewsPerSession: number;
  /** New items are paused when this many reviews are already due. */
  newItemBacklogLimit: number;
  /** Clean sessions needed before an item graduates to maintenance. */
  graduateAfter: number;
  decks: Record<string, DeckSettings>;
}

/** "Learn" = every concept seen at least once; "master" = every concept graduated to kept. */
export type TopicTarget = "learn" | "master";

export interface TopicGoal {
  id: string;
  deckId: string;
  target: TopicTarget;
  /** Day key (YYYY-MM-DD) by which the target should be reached. */
  by: string;
  /** Day key the goal was set; pace is measured from here. */
  since: string;
  /** Concepts already counting toward the target when the goal was set. */
  startDone: number;
}

export interface Goals {
  /** Cards answered per day (reviews + new recalls). 0 = no daily target. */
  dailyCards: number;
  /** Study days per week (Mon–Sun). */
  daysPerWeek: number;
  /** Implementation intention: when/where/after what you'll study. */
  plan: string;
  /** Why it matters; shown back on the Today page. */
  why: string;
  topics: TopicGoal[];
  /** When goals were first saved (null = never set up). */
  setAt: number | null;
}

/** End-of-week reflection: the accountability loop. */
export interface WeeklyCheckin {
  /** Day key of the Monday that started the week being reviewed. */
  week: string;
  rating: 1 | 2 | 3 | 4 | 5;
  note: string;
  t: number;
}

/** A user-added link to lecture material (slides, recordings, notes) for a deck or concept. */
export interface UserLink {
  title: string;
  url: string;
}

export interface AppState {
  schemaVersion: number;
  settings: Settings;
  items: Record<string, ItemState>;
  log: ReviewEvent[];
  /** Day key -> number of new concepts introduced (enforces newPerDay). */
  newIntroduced: Record<string, number>;
  goals: Goals;
  checkins: WeeklyCheckin[];
  /** Deck id or concept id -> the user's own lecture links. */
  links: Record<string, UserLink[]>;
  /** Day key -> deck id (or "_app") -> active milliseconds in the app (see time.ts). */
  time: Record<string, Record<string, number>>;
  /** Knowledge tests taken (see benchmark.ts). */
  tests: TestRecord[];
}
