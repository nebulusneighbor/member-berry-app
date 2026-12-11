// Content-as-data: decks are Markdown files (see docs/CONTENT_FORMAT.md) parsed
// into the Deck/Concept model. The same parser runs in the build script and can
// run in the app later (e.g. importing your own decks on the phone).

import { checkModel, scanMedia } from "./media.js";
import type { Concept, ContentBundle, Deck, Prompt, PromptKind, Resource } from "./types.js";

const PROMPT_KINDS: PromptKind[] = ["pretest", "recall", "explain", "apply", "compare"];
const META_KEYS = ["group", "tags", "source", "requires"] as const;

export class ContentError extends Error {}

export function parseDeck(markdown: string, fileLabel = "deck"): Deck {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let i = 0;
  const fail = (msg: string): never => {
    throw new ContentError(`${fileLabel}:${i + 1}: ${msg}`);
  };

  // Front matter
  if (lines[0]?.trim() !== "---") fail("deck must start with a --- front matter block");
  const front: Record<string, string> = {};
  i = 1;
  while (i < lines.length && lines[i].trim() !== "---") {
    const m = lines[i].match(/^(\w+):\s*(.*)$/);
    if (m) front[m[1]] = m[2].trim();
    i++;
  }
  if (i >= lines.length) fail("unterminated front matter");
  i++;
  for (const k of ["id", "title", "track"]) if (!front[k]) fail(`front matter missing "${k}"`);
  const deckId = front.id;
  if (!/^[a-z0-9-]+$/.test(deckId)) fail(`deck id "${deckId}" must be kebab-case`);

  const resources: Resource[] = [];
  const concepts: Concept[] = [];
  let section: "preamble" | "resources" | "concept" = "preamble";
  let current: (Concept & { _body: string[] }) | null = null;
  let prompt: { kind: PromptKind; q: string[]; a: string[] | null } | null = null;
  let inFence = false;
  let metaOpen = false;
  const kindCount: Record<string, number> = {};

  const flushPrompt = () => {
    if (!prompt || !current) return;
    if (prompt.a === null) fail(`prompt in "${current.title}" has no "=" answer`);
    kindCount[prompt.kind] = (kindCount[prompt.kind] ?? 0) + 1;
    const p: Prompt = {
      id: `${prompt.kind}-${kindCount[prompt.kind]}`,
      kind: prompt.kind,
      question: trimBlock(prompt.q),
      answer: trimBlock(prompt.a!),
    };
    current.prompts.push(p);
    prompt = null;
  };

  const flushConcept = () => {
    flushPrompt();
    if (!current) return;
    const { _body, ...c } = current;
    c.explanation = trimBlock(_body);
    if (!c.explanation) fail(`concept "${c.title}" has no explanation`);
    if (!c.prompts.some((p) => p.kind !== "pretest")) fail(`concept "${c.title}" needs a non-pretest prompt`);
    concepts.push(c);
    current = null;
  };

  for (; i < lines.length; i++) {
    const line = lines[i];
    const isFence = /^\s*```/.test(line);

    if (!inFence) {
      const conceptHead = line.match(/^#\s+(.+?)\s*\{#([a-z0-9-]+)\}\s*$/);
      if (conceptHead) {
        flushConcept();
        section = "concept";
        for (const k of Object.keys(kindCount)) delete kindCount[k];
        current = {
          id: `${deckId}/${conceptHead[2]}`,
          deckId,
          title: conceptHead[1],
          explanation: "",
          prompts: [],
          tags: [],
          requires: [],
          _body: [],
        };
        metaOpen = true;
        continue;
      }
      if (/^#\s/.test(line)) fail(`concept heading needs an id, e.g. "# Title {#slug}"`);
      if (/^##\s+Resources\s*$/i.test(line)) {
        flushConcept();
        section = "resources";
        continue;
      }
    }

    if (section === "resources") {
      if (!line.trim()) continue;
      const m = line.match(/^-\s*([a-z0-9-]+)\s*\|\s*\[(.+?)\]\((\S+?)\)\s*\|\s*([^|]+?)\s*(?:\|\s*(\S+)\s*)?$/);
      if (!m) fail(`bad resource line (want "- id | [Title](url) | origin | kind")`);
      else resources.push({ id: m[1], title: m[2], url: m[3], origin: m[4], kind: m[5] });
      continue;
    }
    if (section !== "concept" || !current) {
      if (line.trim()) fail("text outside a concept or resources section");
      continue;
    }
    const cur: Concept & { _body: string[] } = current;

    if (metaOpen && !inFence) {
      const m = line.match(/^(\w+):\s*(.*)$/);
      if (m && (META_KEYS as readonly string[]).includes(m[1])) {
        const v = m[2].trim();
        if (m[1] === "group") cur.group = v;
        if (m[1] === "source") cur.source = v;
        if (m[1] === "tags") cur.tags = splitList(v);
        if (m[1] === "requires")
          cur.requires = splitList(v).map((r) => (r.includes("/") ? r : `${deckId}/${r}`));
        continue;
      }
      if (!line.trim()) continue;
      metaOpen = false;
    }

    if (!inFence) {
      const q = line.match(/^\?(\w+)\s+(.*)$/);
      if (q) {
        if (!PROMPT_KINDS.includes(q[1] as PromptKind)) fail(`unknown prompt kind "?${q[1]}"`);
        flushPrompt();
        prompt = { kind: q[1] as PromptKind, q: [q[2]], a: null };
        continue;
      }
      const a = line.match(/^=\s?(.*)$/);
      if (a && prompt && prompt.a === null) {
        prompt.a = [a[1]];
        continue;
      }
    }
    if (isFence) inFence = !inFence;

    if (prompt) (prompt.a ?? prompt.q).push(line);
    else cur._body.push(line);
  }
  if (inFence) fail("unclosed ``` code fence");
  flushConcept();

  return {
    id: deckId,
    title: front.title,
    track: front.track,
    description: front.description ?? "",
    ...(front.explore ? { explore: front.explore } : {}),
    ...(front.subject ? { subject: front.subject } : {}),
    ...(front.level ? { level: Number(front.level) } : {}),
    ...(front.start === "paused" ? { startPaused: true } : {}),
    ...(front.lang ? { lang: front.lang } : {}),
    resources,
    concepts,
  };
}

function splitList(v: string): string[] {
  return v
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function trimBlock(lines: string[]): string {
  let start = 0;
  let end = lines.length;
  while (start < end && !lines[start].trim()) start++;
  while (end > start && !lines[end - 1].trim()) end--;
  return lines.slice(start, end).join("\n");
}

export interface ContentIndex {
  decks: Deck[];
  concepts: Map<string, Concept>;
  resources: Map<string, Resource>;
}

export function buildIndex(bundle: ContentBundle | Deck[]): ContentIndex {
  const decks = Array.isArray(bundle) ? bundle : bundle.decks;
  const concepts = new Map<string, Concept>();
  const resources = new Map<string, Resource>();
  for (const d of decks) {
    for (const c of d.concepts) concepts.set(c.id, c);
    for (const r of d.resources) resources.set(`${d.id}/${r.id}`, r);
  }
  return { decks, concepts, resources };
}

/** Cross-deck checks the per-file parser can't do. Returns a list of problems. */
export function validate(decks: Deck[]): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  const deckIds = new Set<string>();
  for (const d of decks) {
    if (deckIds.has(d.id)) problems.push(`duplicate deck id ${d.id}`);
    deckIds.add(d.id);
    for (const c of d.concepts) {
      if (ids.has(c.id)) problems.push(`duplicate concept id ${c.id}`);
      ids.add(c.id);
    }
  }
  for (const d of decks) {
    const resIds = new Set(d.resources.map((r) => r.id));
    for (const c of d.concepts) {
      for (const r of c.requires) if (!ids.has(r)) problems.push(`${c.id} requires unknown ${r}`);
      if (c.source && !resIds.has(c.source)) problems.push(`${c.id} cites unknown resource ${c.source}`);
      const media = scanMedia([c.explanation, ...c.prompts.flatMap((p) => [p.question, p.answer])].join("\n"));
      for (const b of media.bad) problems.push(`${c.id}: ${b}`);
      for (const m of media.models) for (const p of checkModel(m)) problems.push(`${c.id}: ${p}`);
    }
    if (d.level !== undefined && !(Number.isInteger(d.level) && d.level >= 1)) problems.push(`${d.id}: level must be a positive integer`);
    if (d.explore && d.explore !== "brain") problems.push(`${d.id}: unknown explore "${d.explore}"`);
  }
  return problems;
}

/** Local media files (media/…) referenced by any card, for build-time existence checks. */
export function mediaRefs(decks: Deck[]): { conceptId: string; src: string }[] {
  const out: { conceptId: string; src: string }[] = [];
  for (const d of decks)
    for (const c of d.concepts) {
      const text = [c.explanation, ...c.prompts.flatMap((p) => [p.question, p.answer])].join("\n");
      for (const img of scanMedia(text).images) if (img.src.startsWith("media/")) out.push({ conceptId: c.id, src: img.src });
    }
  return out;
}
