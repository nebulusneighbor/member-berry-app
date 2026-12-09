// "Ask Claude": a chat drawer for talking through an answer, going deeper on a
// concept, or getting coaching on goals. Runs entirely in the browser with the
// learner's own Anthropic API key (stored on this device only, never in backups).
//
// The SDK is vendored as one browser module (see scripts/build-web.mjs) and
// loaded lazily the first time a chat is sent.

import type Anthropic from "@anthropic-ai/sdk";
import { escapeHtml as esc, renderMarkdown as md } from "./markdown.js";

type SDK = typeof import("@anthropic-ai/sdk");
type MessageParam = Anthropic.Beta.BetaMessageParam;

export interface TutorStarter {
  label: string;
  prompt: string;
}

export interface TutorTopic {
  /** Conversation key: one thread per concept (or "coach"). */
  key: string;
  title: string;
  /** Material Claude should ground its answers in (lesson, question, answer, links…). */
  context: string;
  starters: TutorStarter[];
  mode: "tutor" | "coach";
}

export const MODELS = [
  { id: "claude-opus-5-5", label: "Claude Opus 5.5 (best)" },
  { id: "claude-sonnet-5-5", label: "Claude Sonnet 5.5 (faster, cheaper)" },
  { id: "claude-haiku-5-5", label: "Claude Haiku 5.5 (fastest, cheapest)" },
];

export interface TutorConfig {
  apiKey: string;
  model: string;
  effort: "low" | "medium" | "high";
}

const CFG_KEY = "memberberry.claude.v1";

export function loadConfig(): TutorConfig {
  const base: TutorConfig = { apiKey: "", model: MODELS[0].id, effort: "medium" };
  try {
    return { ...base, ...JSON.parse(localStorage.getItem(CFG_KEY) ?? "{}") };
  } catch {
    return base;
  }
}

export function saveConfig(cfg: TutorConfig): void {
  localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
}

const SYSTEM_TUTOR = `You are the tutor inside Member Berry, a spaced-retrieval study app. The learner has just been working on the flashcard concept described in the context below. Help them understand it deeply: explain why an answer is right, check their own answer against it, untangle misconceptions, give examples and analogies, and connect it to neighbouring ideas when they want to go deeper.

How to respond:
- Ground your answers in the lesson and answer provided. If the course material and the card disagree with what you know, say so plainly.
- Be concise by default (a short paragraph or a few bullets). Go long only when they ask to go deeper or for a worked example.
- When checking their answer, say what is right, what is missing or wrong, and the one idea that fixes it.
- Prefer making them think: where it helps, end with one short question they can answer from memory.
- When pointing them to review, refer to the lecture links in the context by name; don't invent other sources or URLs.
- Formatting: the app renders only paragraphs, "- " and "1. " lists, **bold**, *italic*, \`inline code\`, fenced code blocks and [links](https://…). No headings, tables or LaTeX: write maths in plain Unicode (x², √x, ∫₀¹ f(x) dx, π, ≤) or in code blocks.`;

const SYSTEM_COACH = `You are the study coach inside Member Berry, a spaced-retrieval study app. The context below is a snapshot of the learner's goals and recent activity. Keep them on pace and accountable to the goals they set for themselves, with warmth but without flattery.

How to respond:
- Start from the data: name what they did well and where they slipped, with numbers.
- Turn it into a concrete plan for today and the coming days (how many cards, which topics, which weak spots to drill).
- If a goal is unrealistic given their recent pace, say so and propose a specific adjustment (new date or daily pace) rather than vague encouragement.
- Ask about obstacles when they miss targets, and help them form a specific if-then plan ("After X, I will Y").
- Be brief: a few short paragraphs or bullets.
- Formatting: paragraphs, "- " and "1. " lists, **bold**, *italic* only. No headings or tables.`;

interface Thread {
  topic: TutorTopic;
  messages: MessageParam[];
  /** What the drawer shows (the API history also holds thinking blocks). */
  view: { role: "user" | "assistant" | "error"; text: string }[];
}

const threads = new Map<string, Thread>();
let current: Thread | null = null;
let sdk: SDK | null = null;
let running: { abort(): void } | null = null;
let drawer: HTMLElement | null = null;

export const isOpen = () => !!current;
export const openKey = () => current?.topic.key ?? null;

export function openTutor(topic: TutorTopic, ask?: string): void {
  let t = threads.get(topic.key);
  if (!t) {
    t = { topic, messages: [], view: [] };
    threads.set(topic.key, t);
  } else t.topic = topic; // fresher context (e.g. the learner's typed answer)
  current = t;
  ensureDrawer();
  draw();
  if (ask && loadConfig().apiKey) void send(ask);
  else (drawer!.querySelector("textarea") as HTMLTextAreaElement | null)?.focus();
}

export function closeTutor(): void {
  running?.abort();
  running = null;
  current = null;
  drawer?.classList.remove("open");
  document.body.classList.remove("tutor-open");
}

function ensureDrawer() {
  if (drawer) return;
  drawer = document.createElement("aside");
  drawer.id = "tutor";
  drawer.className = "tutor";
  drawer.setAttribute("aria-label", "Ask Claude");
  document.body.appendChild(drawer);
  drawer.addEventListener("click", onDrawerClick);
  drawer.addEventListener("submit", onDrawerSubmit);
  drawer.addEventListener("keydown", (e) => {
    if (e.key === "Escape") return closeTutor();
    const ta = e.target as HTMLElement;
    if (e.key === "Enter" && !e.shiftKey && ta.matches("textarea.tutor-text")) {
      e.preventDefault();
      ta.closest("form")?.requestSubmit();
    }
  });
}

function draw() {
  if (!drawer || !current) return;
  const t = current;
  const cfg = loadConfig();
  drawer.classList.add("open");
  document.body.classList.add("tutor-open");
  const head = `<header class="tutor-head">
      <div><b>${t.topic.mode === "coach" ? "Coach" : "Ask Claude"}</b><div class="muted small">${esc(t.topic.title)}</div></div>
      ${t.view.length ? `<button class="ghost small" data-tutor="clear" title="Start over">New chat</button>` : ""}
      <button class="ghost small" data-tutor="close" aria-label="Close">✕</button></header>`;

  if (!cfg.apiKey) {
    drawer.innerHTML = `${head}<div class="tutor-log">${setupForm(cfg)}</div>`;
    return;
  }
  const log = t.view.length
    ? t.view
        .map((m) =>
          m.role === "user"
            ? `<div class="msg user">${esc(m.text)}</div>`
            : m.role === "error"
              ? `<div class="msg error">${esc(m.text)}</div>`
              : `<div class="msg assistant md">${md(m.text) || '<span class="typing">Thinking…</span>'}</div>`,
        )
        .join("")
    : `<p class="muted small">${
        t.topic.mode === "coach"
          ? "Claude sees your goals, the last two weeks of activity and your weak spots."
          : "Claude sees this card's lesson, question, answer, your typed answer and the lecture links."
      } Pick a starter or ask anything.</p>`;
  const starters = t.topic.starters
    .map((s, i) => `<button class="chip-btn" data-tutor="starter" data-i="${i}" ${running ? "disabled" : ""}>${esc(s.label)}</button>`)
    .join("");
  drawer.innerHTML = `${head}
    <div class="tutor-log">${log}</div>
    <div class="tutor-starters">${starters}</div>
    <form class="tutor-input">
      <textarea class="tutor-text" rows="2" placeholder="Ask a follow-up…" ${running ? "disabled" : ""}></textarea>
      ${
        running
          ? `<button type="button" data-tutor="stop">Stop</button>`
          : `<button class="primary" type="submit">Send</button>`
      }
    </form>`;
  const logEl = drawer.querySelector(".tutor-log")!;
  logEl.scrollTop = logEl.scrollHeight;
}

function setupForm(cfg: TutorConfig): string {
  return `<div class="tutor-setup">
    <p>To chat with Claude, paste an Anthropic API key. You can create one in the
      <a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener">Claude Console ↗</a>. Usage is billed to that key.</p>
    <form data-tutor-form="setup" class="form">
      <label>API key <input type="password" name="apiKey" autocomplete="off" placeholder="sk-ant-…" required></label>
      <label>Model <select name="model">${MODELS.map(
        (m) => `<option value="${m.id}" ${m.id === cfg.model ? "selected" : ""}>${esc(m.label)}</option>`,
      ).join("")}</select></label>
      <button class="primary" type="submit">Save and start</button>
    </form>
    <p class="muted small">The key stays on this device (not in backups or anywhere else) and is sent only to Anthropic's API. Change or remove it in Settings.</p>
  </div>`;
}

function onDrawerClick(e: Event) {
  const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tutor]");
  if (!el || !current) return;
  switch (el.dataset.tutor) {
    case "close":
      return closeTutor();
    case "stop":
      running?.abort();
      return;
    case "clear":
      running?.abort();
      current.messages = [];
      current.view = [];
      return draw();
    case "starter":
      return void send(current.topic.starters[Number(el.dataset.i)].prompt);
  }
}

function onDrawerSubmit(e: Event) {
  e.preventDefault();
  const form = e.target as HTMLFormElement;
  if (form.dataset.tutorForm === "setup") {
    const data = new FormData(form);
    const cfg = loadConfig();
    cfg.apiKey = String(data.get("apiKey") ?? "").trim();
    cfg.model = String(data.get("model") ?? cfg.model);
    saveConfig(cfg);
    return draw();
  }
  const ta = form.querySelector("textarea");
  const text = ta?.value.trim();
  if (text) void send(text);
}

async function send(text: string) {
  const t = current;
  if (!t || running) return;
  const cfg = loadConfig();
  // Context rides on the first user turn of each thread; history is append-only
  // so the prompt cache and preserved thinking stay valid across turns.
  const content = t.messages.length ? text : `<context>\n${t.topic.context}\n</context>\n\n${text}`;
  t.messages.push({ role: "user", content });
  t.view.push({ role: "user", text }, { role: "assistant", text: "" });
  const reply = t.view[t.view.length - 1];
  let aborted = false;
  running = { abort: () => (aborted = true) };
  draw();

  let frame = 0;
  const paint = () => {
    frame = 0;
    if (current !== t || !drawer) return;
    const bubbles = drawer.querySelectorAll(".msg.assistant");
    const last = bubbles[bubbles.length - 1];
    if (last) last.innerHTML = md(reply.text) || '<span class="typing">Thinking…</span>';
    const logEl = drawer.querySelector(".tutor-log");
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
  };

  try {
    sdk ??= await import("@anthropic-ai/sdk");
    const client = new sdk.default({ apiKey: cfg.apiKey, dangerouslyAllowBrowser: true });
    // Server-side fallback: if a safety classifier declines, the API retries on a
    // fallback model in the same call (not offered for Haiku).
    const fallback = cfg.model === "claude-haiku-5-5" ? {} : { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const };
    const stream = client.beta.messages.stream({
      model: cfg.model,
      max_tokens: 16000,
      system: t.topic.mode === "coach" ? SYSTEM_COACH : SYSTEM_TUTOR,
      cache_control: { type: "ephemeral" },
      thinking: { type: "adaptive" },
      output_config: { effort: cfg.effort },
      messages: t.messages,
      ...fallback,
    });
    running = { abort: () => stream.abort() };
    if (aborted) stream.abort();
    draw();
    stream.on("text", (delta) => {
      reply.text += delta;
      frame ||= requestAnimationFrame(paint);
    });
    const final = await stream.finalMessage();
    if (final.stop_reason === "refusal") {
      reply.text ||= "Claude declined to answer this one. Try rephrasing the question.";
      t.messages.pop(); // don't keep a refused turn in the history
    } else {
      if (final.stop_reason === "max_tokens") reply.text += "\n\n*(Reply cut off at the length limit.)*";
      t.messages.push({ role: "assistant", content: final.content });
    }
  } catch (err) {
    t.messages.pop();
    const E = sdk?.default;
    let msg = `Something went wrong: ${err instanceof Error ? err.message : String(err)}`;
    if (E && err instanceof E.APIUserAbortError) msg = "Stopped.";
    else if (E && err instanceof E.AuthenticationError) msg = "Anthropic rejected the API key. Check it in Settings → Claude.";
    else if (E && err instanceof E.PermissionDeniedError) msg = "This API key can't use that model. Pick another model in Settings → Claude.";
    else if (E && err instanceof E.RateLimitError) msg = "Rate limited. Wait a moment and try again.";
    else if (E && err instanceof E.APIConnectionError) msg = "Couldn't reach Anthropic. Are you online?";
    else if (E && err instanceof E.APIError) msg = `Anthropic API error ${err.status ?? ""}: ${err.message}`;
    if (!reply.text) t.view.pop();
    t.view.push({ role: "error", text: msg });
  } finally {
    if (frame) cancelAnimationFrame(frame);
    running = null;
    if (current === t) draw();
  }
}
