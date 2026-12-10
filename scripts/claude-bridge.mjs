#!/usr/bin/env node
// Member Berry ⇄ Claude Code bridge.
//
// Lets the web app chat through the Claude Code CLI on this computer, using the
// login you already have there (e.g. Google sign-in to your Claude plan) instead
// of an API key. Each chat message runs `claude -p` headless with no tools,
// streams the reply back to the browser, and resumes the same Claude Code
// session for follow-ups.
//
// It also serves the app itself at http://127.0.0.1:8787/ (passed through from
// the live GitHub Pages site, so it stays current; falls back to the local dist/
// build when offline). Point the desktop launcher there: the page and the bridge
// then share an origin, which sidesteps browsers' blocks on public websites
// calling localhost.
//
// Safety:
//  - listens on 127.0.0.1 only;
//  - /chat answers only browser origins on the allowlist (the Member Berry site,
//    this bridge, localhost dev servers), so other websites can't use your login;
//  - Claude runs with every tool disabled and no MCP servers: it can only talk.
//
// Run:  node scripts/claude-bridge.mjs     (or: npm run bridge)
// Env:  MB_BRIDGE_PORT (default 8787), MB_BRIDGE_ORIGINS (comma list, added to
//       the defaults), CLAUDE_BIN (path to the claude CLI; default "claude").

import { spawn, execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { homedir } from "node:os";
import { extname, join, normalize } from "node:path";

const PORT = Number(process.env.MB_BRIDGE_PORT ?? 8787);
const CLAUDE = process.env.CLAUDE_BIN || "claude";
const ORIGINS = new Set(
  ["https://nebulusneighbor.github.io", ...(process.env.MB_BRIDGE_ORIGINS ?? "").split(",")].map((s) => s.trim()).filter(Boolean),
);
const LOCAL_ORIGIN = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
// Sessions live in their own folder: no project CLAUDE.md, and easy to find with
// `cd ~/.local/share/member-berry/bridge && claude --resume`.
const CWD = join(process.env.XDG_DATA_HOME || join(homedir(), ".local", "share"), "member-berry", "bridge");
mkdirSync(CWD, { recursive: true });

const SITE = (process.env.MB_BRIDGE_SITE ?? "https://nebulusneighbor.github.io/member-berry-app").replace(/\/$/, "");
const DIST = join(new URL("..", import.meta.url).pathname, "dist");
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
};

/** Serve the app: live site first (always current), local build as the fallback. */
async function serveApp(path, res) {
  const rel = path === "/" ? "/index.html" : path;
  try {
    const r = await fetch(SITE + rel, { signal: AbortSignal.timeout(8000), cache: "no-store" });
    if (r.ok || r.status === 404) {
      const type = r.headers.get("content-type") ?? TYPES[extname(rel)] ?? "application/octet-stream";
      res.writeHead(r.status, { "Content-Type": type, "Cache-Control": "no-cache" });
      res.end(Buffer.from(await r.arrayBuffer()));
      return;
    }
  } catch {
    /* offline: fall through to the local build */
  }
  const file = normalize(join(DIST, rel));
  if (!file.startsWith(DIST)) return void res.writeHead(403).end();
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-cache" }).end(body);
  } catch {
    res.writeHead(404).end("not found");
  }
}

// ---------- live link for the Claude Code MCP server (scripts/member-berry-mcp.mjs) ----------
// The app publishes what's on screen; an open `claude` session reads it through
// MCP tools and can send notes back, which the app picks up by polling /inbox.
// These routes need the X-Member-Berry header: browsers can't send a custom
// header cross-origin without a CORS preflight, which other sites fail.
let screen = null; // latest state published by the app
const inbox = []; // { id, t, text } notes from Claude Code to the app
let nextNote = 1;
const MAX_STATE = 400_000;

async function live(req, res, path) {
  if (req.headers["x-member-berry"] !== "1") return void res.writeHead(403).end("missing X-Member-Berry header");
  const json = (code, obj) => res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store" }).end(JSON.stringify(obj));
  if (path === "/state" && req.method === "POST") {
    try {
      screen = { ...(await readJson(req, MAX_STATE)), receivedAt: Date.now() };
      return json(200, { ok: true });
    } catch (e) {
      return json(400, { error: String(e.message) });
    }
  }
  if (path === "/state" && req.method === "GET") return json(200, screen ?? { none: true });
  if (path === "/inbox" && req.method === "POST") {
    try {
      const { text } = await readJson(req, 50_000);
      if (typeof text !== "string" || !text.trim()) return json(400, { error: "text required" });
      inbox.push({ id: nextNote++, t: Date.now(), text: text.slice(0, 20_000) });
      while (inbox.length > 50) inbox.shift();
      return json(200, { ok: true, delivered: !!screen && Date.now() - screen.receivedAt < 120_000 });
    } catch (e) {
      return json(400, { error: String(e.message) });
    }
  }
  if (path === "/inbox" && req.method === "GET") {
    const after = Number(new URL(req.url ?? "/", "http://x").searchParams.get("after") ?? 0);
    return json(200, { notes: inbox.filter((n) => n.id > after) });
  }
  res.writeHead(405).end();
}

const MAX_PROMPT = 120_000;
const MAX_SYSTEM = 20_000;
const MAX_RUNNING = 2;
let running = 0;

let version = "unknown";
execFile(CLAUDE, ["--version"], { timeout: 15_000 }, (err, out) => {
  version = err ? `unavailable (${err.code ?? err.message})` : out.trim();
  console.log(`claude CLI: ${version}`);
});

const allowed = (origin) => !!origin && (ORIGINS.has(origin) || LOCAL_ORIGIN.test(origin));

function cors(req, res) {
  const origin = req.headers.origin;
  if (!allowed(origin)) return false;
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Member-Berry");
  // Chrome's private/local network access preflight for public sites calling localhost.
  if (req.headers["access-control-request-private-network"]) res.setHeader("Access-Control-Allow-Private-Network", "true");
  return true;
}

function readJson(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error("request too large"));
        req.destroy();
      } else chunks.push(c);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(new Error("invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function chat(req, res) {
  let body;
  try {
    body = await readJson(req, MAX_PROMPT + MAX_SYSTEM + 4096);
  } catch (e) {
    res.writeHead(400).end(String(e.message));
    return;
  }
  const { prompt, system, sessionId, model, effort } = body ?? {};
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > MAX_PROMPT) return void res.writeHead(400).end("bad prompt");
  if (typeof system !== "string" || system.length > MAX_SYSTEM) return void res.writeHead(400).end("bad system prompt");
  if (sessionId != null && !UUID.test(sessionId)) return void res.writeHead(400).end("bad session id");
  if (model != null && !/^claude-[a-z0-9-]{1,40}$/.test(model)) return void res.writeHead(400).end("bad model");
  if (effort != null && !["low", "medium", "high"].includes(effort)) return void res.writeHead(400).end("bad effort");
  if (running >= MAX_RUNNING) return void res.writeHead(429).end("busy");

  const session = sessionId ?? randomUUID();
  const args = [
    "-p",
    "--output-format", "stream-json",
    "--include-partial-messages",
    "--verbose",
    "--tools", "",
    "--strict-mcp-config",
    "--system-prompt", system,
    ...(sessionId ? ["--resume", session] : ["--session-id", session]),
    ...(model ? ["--model", model] : []),
    ...(effort ? ["--effort", effort] : []),
  ];
  // Use the CLI's own login, never a stray API key from the environment.
  const env = { ...process.env };
  delete env.ANTHROPIC_API_KEY;
  delete env.ANTHROPIC_AUTH_TOKEN;

  running++;
  const child = spawn(CLAUDE, args, { cwd: CWD, env, stdio: ["pipe", "pipe", "pipe"] });
  res.writeHead(200, { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" });
  const out = (obj) => res.write(JSON.stringify(obj) + "\n");
  out({ t: "start", sessionId: session });

  let buf = "";
  let stderr = "";
  let error = null;
  let sawText = false;
  child.stdout.setEncoding("utf8");
  child.stdout.on("data", (chunk) => {
    buf += chunk;
    let nl;
    while ((nl = buf.indexOf("\n")) !== -1) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line) continue;
      let ev;
      try {
        ev = JSON.parse(line);
      } catch {
        continue;
      }
      const d = ev.type === "stream_event" ? ev.event : null;
      if (d?.type === "content_block_delta" && d.delta?.type === "text_delta" && d.delta.text) {
        sawText = true;
        out({ t: "delta", text: d.delta.text });
      } else if (d?.type === "content_block_start" && d.index > 0 && d.content_block?.type === "text" && sawText) {
        out({ t: "delta", text: "\n\n" });
      } else if (ev.type === "result" && ev.is_error) {
        error = String(ev.result ?? ev.subtype ?? "Claude Code returned an error");
      }
    }
  });
  child.stderr.setEncoding("utf8");
  child.stderr.on("data", (c) => (stderr = (stderr + c).slice(-2000)));
  child.on("error", (e) => (error = `Couldn't start the claude CLI (${CLAUDE}): ${e.message}`));
  child.stdin.end(prompt);

  // Browser closed the request (Stop button, closed drawer): stop Claude too.
  res.on("close", () => {
    if (child.exitCode === null) child.kill("SIGTERM");
  });
  child.on("close", (code) => {
    running--;
    if (!error && code !== 0 && !res.destroyed) error = stderr.trim() || `claude exited with code ${code}`;
    if (!res.destroyed) {
      out({ t: "done", sessionId: session, ...(error ? { error } : {}) });
      res.end();
    }
  });
}

createServer(async (req, res) => {
  const path = new URL(req.url ?? "/", "http://x").pathname;
  const hasOrigin = !!req.headers.origin;
  // A browser always sends Origin on cross-origin requests and on POSTs; plain
  // same-origin GETs (the app's own pages) may omit it.
  if (hasOrigin && !cors(req, res)) return void res.writeHead(403).end("origin not allowed");
  if (req.method === "OPTIONS") return void res.writeHead(hasOrigin ? 204 : 403).end();
  if (req.method === "GET" && path === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({ ok: true, bridge: 1, claude: version }));
    return;
  }
  if (path === "/chat") {
    if (req.method !== "POST" || !hasOrigin) return void res.writeHead(403).end("origin required");
    return chat(req, res);
  }
  if (path === "/state" || path === "/inbox") return live(req, res, path);
  if (req.method === "GET") return serveApp(path, res);
  res.writeHead(405).end();
}).listen(PORT, "127.0.0.1", () => console.log(`Member Berry at http://127.0.0.1:${PORT}/ with Claude Code chat (sessions in ${CWD})`));
