// "Ask Claude": a chat drawer for talking through an answer, going deeper on a
// concept, or getting coaching on goals. Two ways to reach Claude:
//  - Claude Code on this computer, through scripts/claude-bridge.mjs on
//    127.0.0.1: uses the CLI's existing login (your Claude plan), no key;
//  - the learner's own Anthropic API key (stored on this device only, never in
//    backups), calling the API directly with the vendored SDK.
// "Auto" uses the bridge when it answers, otherwise the key.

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

export type Backend = "auto" | "bridge" | "api";

export interface TutorConfig {
  apiKey: string;
  model: string;
  effort: "low" | "medium" | "high";
  backend: Backend;
}

export const BRIDGE_URL = "http://127.0.0.1:8787";

let bridgeUp: boolean | null = null;
let bridgeChecked = 0;

/** Is the Claude Code bridge running on this computer? (cached for 20 s) */
export async function checkBridge(force = false): Promise<boolean> {
  if (!force && bridgeUp !== null && Date.now() - bridgeChecked < 20_000) return bridgeUp;
  try {
    const r = await fetch(`${BRIDGE_URL}/health`, { signal: AbortSignal.timeout(1200), cache: "no-store" });
    bridgeUp = r.ok && (await r.json()).bridge === 1;
  } catch {
    bridgeUp = false;
  }
  bridgeChecked = Date.now();
  return bridgeUp;
}

export const bridgeKnown = () => bridgeUp;

/** Which backend a send would use right now (null = nothing configured). */
async function resolveBackend(cfg: TutorConfig): Promise<"bridge" | "api" | null> {
  if (cfg.backend === "api") return cfg.apiKey ? "api" : null;
  if (cfg.backend === "bridge") return (await checkBridge()) ? "bridge" : null;
  if (await checkBridge()) return "bridge";
  return cfg.apiKey ? "api" : null;
}

const CFG_KEY = "memberberry.claude.v1";

export function loadConfig(): TutorConfig {
  const base: TutorConfig = { apiKey: "", model: MODELS[0].id, effort: "medium", backend: "auto" };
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
  /** Claude Code session id when chatting through the bridge. */
  bridgeSession: string | null;
  backend: "bridge" | "api" | null;
  /** What the drawer shows (the API history also holds thinking blocks). */
  view: { role: "user" | "assistant" | "error"; text: string }[];
  /** Unsent text in the input box, kept while the learner moves between cards. */
  draft: string;
}

const threads = new Map<string, Thread>();
let current: Thread | null = null;
let sdk: SDK | null = null;
let running: { abort(): void } | null = null;
/** The thread whose reply is streaming (it may not be the one on screen). */
let runningThread: Thread | null = null;
let drawer: HTMLElement | null = null;
/** Pinned: stay on this conversation instead of following the card on screen. */
let pinned = false;
/** Collapsed to its header so the card underneath can be read. */
let minimized = false;

export const isOpen = () => !!current;
export const openKey = () => current?.topic.key ?? null;

function threadFor(topic: TutorTopic): Thread {
  let t = threads.get(topic.key);
  if (!t) {
    t = { topic, messages: [], view: [], bridgeSession: null, backend: null, draft: "" };
    threads.set(topic.key, t);
  } else t.topic = topic; // fresher context (e.g. the learner's typed answer)
  return t;
}

/** The thread whose input box is currently in the drawer. */
let drawnThread: Thread | null = null;

function saveDraft() {
  const ta = drawer?.querySelector<HTMLTextAreaElement>("textarea.tutor-text");
  if (ta && drawnThread) drawnThread.draft = ta.value;
}

/**
 * The learner moved to another card or page while the chat is open: switch to that
 * card's own conversation (each card keeps its thread), unless the chat is pinned.
 * A reply still streaming for the previous card keeps going and is there on return.
 */
export function followTutor(topic: TutorTopic | null): void {
  if (!current) return;
  if (!topic || pinned) {
    if (current.topic.key === topic?.key) current.topic = topic;
    return draw();
  }
  saveDraft();
  current = threadFor(topic);
  draw();
}

export function openTutor(topic: TutorTopic, ask?: string): void {
  saveDraft();
  const t = threadFor(topic);
  current = t;
  minimized = false;
  if (pinned && current.topic.key !== topic.key) pinned = false;
  ensureDrawer();
  draw();
  const opened = t;
  void resolveBackend(loadConfig()).then((b) => {
    if (current !== opened) return;
    via = b;
    draw();
    if (ask && b) void send(ask);
    else (drawer?.querySelector("textarea.tutor-text") as HTMLTextAreaElement | null)?.focus();
  });
}

/** Backend shown in the drawer (resolved when it opens). */
let via: "bridge" | "api" | null | undefined;

/** Hide the drawer. A reply that is still streaming finishes in the background. */
export function closeTutor(): void {
  saveDraft();
  current = null;
  pinned = false;
  minimized = false;
  drawer?.classList.remove("open", "min");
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
  saveDraft(); // the box is rebuilt below; keep what the learner was typing
  drawnThread = null;
  const t = current;
  const cfg = loadConfig();
  drawer.classList.add("open");
  drawer.classList.toggle("min", minimized);
  document.body.classList.toggle("tutor-open", !minimized);
  const busyElsewhere = !!running && runningThread !== t;
  const busyHere = !!running && runningThread === t;
  const viaLabel = via === "bridge" ? " · via Claude Code" : via === "api" ? " · via API key" : "";
  const head = `<header class="tutor-head">
      <div><b>${t.topic.mode === "coach" ? "Coach" : "Ask Claude"}</b><div class="muted small">${esc(t.topic.title)}${viaLabel}</div></div>
      ${t.view.length && !minimized ? `<button class="ghost small" data-tutor="clear" title="Start over">New chat</button>` : ""}
      ${
        t.topic.mode === "tutor"
          ? `<button class="ghost small${pinned ? " on" : ""}" data-tutor="pin" aria-pressed="${pinned}" title="${
              pinned ? "Pinned: this chat stays while you move between cards. Tap to follow the card on screen." : "Following the card on screen. Tap to keep this chat while you move around."
            }">${pinned ? "📌 Pinned" : "📌"}</button>`
          : ""
      }
      <button class="ghost small" data-tutor="min" aria-label="${minimized ? "Expand" : "Minimize"}" title="${minimized ? "Expand" : "Minimize (keep the chat, see the card)"}">${minimized ? "▴" : "▾"}</button>
      <button class="ghost small" data-tutor="close" aria-label="Close">✕</button></header>`;
  if (minimized) {
    drawer.innerHTML = head;
    return;
  }

  if (via === undefined) {
    drawer.innerHTML = `${head}<div class="tutor-log"><p class="muted small">Connecting…</p></div>`;
    return;
  }
  if (via === null) {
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
    ${busyElsewhere ? `<p class="muted small tutor-busy">Claude is still answering about “${esc(runningThread!.topic.title)}”. You can type; send once it finishes.</p>` : ""}
    <form class="tutor-input">
      <textarea class="tutor-text" rows="2" placeholder="Ask a follow-up…">${esc(t.draft)}</textarea>
      ${
        busyHere
          ? `<button type="button" data-tutor="stop">Stop</button>`
          : `<button class="primary" type="submit" ${running ? "disabled" : ""}>Send</button>`
      }
    </form>`;
  drawnThread = t;
  const logEl = drawer.querySelector(".tutor-log")!;
  logEl.scrollTop = logEl.scrollHeight;
}

function setupForm(cfg: TutorConfig): string {
  return `<div class="tutor-setup">
    <p><b>On a computer with Claude Code:</b> run the Member Berry bridge and open the app from <a href="http://127.0.0.1:8787/">127.0.0.1:8787</a>. Ask Claude then uses your Claude Code login (your Claude plan), with no key. In the app folder run</p>
    <pre><code>scripts/install-bridge.sh</code></pre>
    <p class="muted small">This installs it as a background service and points the desktop launcher at it (or run <code>npm run bridge</code> once). <button class="small" data-tutor="retry">Try again</button></p>
    ${cfg.backend === "bridge" ? `<p class="muted small">Settings → Claude is set to Claude Code only.</p>` : ""}
    <p><b>Anywhere (e.g. your phone):</b> paste an Anthropic API key. You can create one in the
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
    case "retry":
      via = undefined;
      draw();
      void checkBridge(true).then(() => resolveBackend(loadConfig())).then((b) => {
        via = b;
        draw();
      });
      return;
    case "stop":
      running?.abort();
      return;
    case "pin":
      pinned = !pinned;
      return draw();
    case "min":
      saveDraft();
      minimized = !minimized;
      return draw();
    case "clear":
      if (runningThread === current) running?.abort();
      current.messages = [];
      current.view = [];
      current.bridgeSession = null;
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
    if (cfg.backend === "bridge") cfg.backend = "auto";
    saveConfig(cfg);
    via = "api";
    return draw();
  }
  const ta = form.querySelector("textarea");
  const text = ta?.value.trim();
  if (text && !running) {
    ta!.value = "";
    current!.draft = "";
    void send(text);
  }
}

async function send(text: string) {
  const t = current;
  if (!t || running) return;
  const cfg = loadConfig();
  const backend = via ?? (await resolveBackend(cfg));
  if (!backend) return draw();
  // A thread started on one backend continues there; switching starts fresh.
  if (t.backend && t.backend !== backend) {
    t.messages = [];
    t.bridgeSession = null;
  }
  t.backend = backend;
  if (backend === "bridge") return sendViaBridge(t, text, cfg);
  // Context rides on the first user turn of each thread; history is append-only
  // so the prompt cache and preserved thinking stay valid across turns.
  const content = t.messages.length ? text : `<context>\n${t.topic.context}\n</context>\n\n${text}`;
  t.messages.push({ role: "user", content });
  t.view.push({ role: "user", text }, { role: "assistant", text: "" });
  const reply = t.view[t.view.length - 1];
  let aborted = false;
  running = { abort: () => (aborted = true) };
  runningThread = t;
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
    runningThread = null;
    if (current) draw();
  }
}

/** Stream a reply from Claude Code through the local bridge (NDJSON lines). */
async function sendViaBridge(t: Thread, text: string, cfg: TutorConfig) {
  const first = !t.bridgeSession;
  const prompt = first ? `<context>\n${t.topic.context}\n</context>\n\n${text}` : text;
  t.view.push({ role: "user", text }, { role: "assistant", text: "" });
  const reply = t.view[t.view.length - 1];
  const ctl = new AbortController();
  running = { abort: () => ctl.abort() };
  runningThread = t;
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
  let error: string | null = null;
  try {
    const res = await fetch(`${BRIDGE_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt,
        system: t.topic.mode === "coach" ? SYSTEM_COACH : SYSTEM_TUTOR,
        sessionId: t.bridgeSession,
        model: cfg.model,
        effort: cfg.effort,
      }),
      signal: ctl.signal,
    });
    if (!res.ok || !res.body) throw new Error(res.status === 429 ? "Claude Code is busy with another reply. Try again in a moment." : `bridge answered ${res.status}: ${await res.text()}`);
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    let buf = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += value;
      let nl;
      while ((nl = buf.indexOf("\n")) !== -1) {
        const line = buf.slice(0, nl);
        buf = buf.slice(nl + 1);
        if (!line.trim()) continue;
        const ev = JSON.parse(line) as { t: string; text?: string; sessionId?: string; error?: string };
        if (ev.t === "start" && ev.sessionId) t.bridgeSession = ev.sessionId;
        else if (ev.t === "delta" && ev.text) {
          reply.text += ev.text;
          frame ||= requestAnimationFrame(paint);
        } else if (ev.t === "done" && ev.error) error = ev.error;
      }
    }
    // If the very first turn failed, the session may not exist yet: start over next time.
    if (error && first && !reply.text) t.bridgeSession = null;
  } catch (err) {
    if (ctl.signal.aborted) error = "Stopped.";
    else {
      error = err instanceof TypeError ? "Lost the connection to the Claude Code bridge. Is it still running?" : String(err instanceof Error ? err.message : err);
      bridgeUp = null;
    }
    if (first && !reply.text) t.bridgeSession = null;
  } finally {
    if (frame) cancelAnimationFrame(frame);
    if (error) {
      if (!reply.text) t.view.pop();
      const hint = /log ?in|auth|credential/i.test(error) ? " Open a terminal and run `claude` to sign in again." : "";
      t.view.push({ role: "error", text: error + hint });
    }
    running = null;
    runningThread = null;
    if (current) draw();
  }
}
