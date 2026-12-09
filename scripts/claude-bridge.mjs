#!/usr/bin/env node
// Member Berry ⇄ Claude Code bridge.
//
// Lets the web app chat through the Claude Code CLI on this computer, using the
// login you already have there (e.g. Google sign-in to your Claude plan) instead
// of an API key. Each chat message runs `claude -p` headless with no tools,
// streams the reply back to the browser, and resumes the same Claude Code
// session for follow-ups.
//
// Safety:
//  - listens on 127.0.0.1 only;
//  - answers only browser origins on the allowlist (the Member Berry site and
//    localhost dev servers), so other websites can't use your Claude login;
//  - Claude runs with every tool disabled and no MCP servers: it can only talk.
//
// Run:  node scripts/claude-bridge.mjs     (or: npm run bridge)
// Env:  MB_BRIDGE_PORT (default 8787), MB_BRIDGE_ORIGINS (comma list, added to
//       the defaults), CLAUDE_BIN (path to the claude CLI; default "claude").

import { spawn, execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { createServer } from "node:http";
import { homedir } from "node:os";
import { join } from "node:path";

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
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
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
  const ok = cors(req, res);
  if (!ok) {
    res.writeHead(403).end("origin not allowed");
    return;
  }
  if (req.method === "OPTIONS") return void res.writeHead(204).end();
  const path = new URL(req.url ?? "/", "http://x").pathname;
  if (req.method === "GET" && path === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({ ok: true, bridge: 1, claude: version }));
    return;
  }
  if (req.method === "POST" && path === "/chat") return chat(req, res);
  res.writeHead(404).end();
}).listen(PORT, "127.0.0.1", () => console.log(`Member Berry Claude bridge on http://127.0.0.1:${PORT} (sessions in ${CWD})`));
