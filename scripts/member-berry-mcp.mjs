#!/usr/bin/env node
// Member Berry MCP server for Claude Code: lets a `claude` session in your
// terminal see what you're studying in the app and send notes back to it.
//
//   claude mcp add --scope user member-berry -- node /path/to/member-berry-app/scripts/member-berry-mcp.mjs
//
// It talks to the bridge (scripts/claude-bridge.mjs) on 127.0.0.1:8787, which the
// app publishes its screen to. Open the app from http://127.0.0.1:8787/.
// Minimal MCP over stdio (newline-delimited JSON-RPC 2.0), no dependencies.

const BRIDGE = process.env.MB_BRIDGE_URL ?? "http://127.0.0.1:8787";
const H = { "X-Member-Berry": "1" };

const TOOLS = [
  {
    name: "get_current_screen",
    description:
      "What the learner is looking at in Member Berry right now: the screen (study card, concept page, topic, Today…), and for a card the concept, question, the learner's typed answer, and, only once they have revealed it, the answer, lesson and lecture links. Call this whenever they refer to 'this card', 'this question' or what they're studying. If the answer isn't revealed yet, don't give it away: help them retrieve it with hints.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_study_progress",
    description:
      "The learner's goals and recent study: daily/weekly targets, streak, last 14 days of activity, topic goals with pace and status, weak spots, last weekly check-in. Use it for coaching, planning and accountability questions.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "find_concept",
    description:
      "Search Member Berry's concepts by title or tag and return the matching lessons with their lecture links (no flashcard answers). Use it to look up related concepts or what a topic covers.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Words to match in concept titles, tags or topic names" },
        limit: { type: "integer", minimum: 1, maximum: 10, description: "Most results to return (default 3)" },
      },
      required: ["query"],
      additionalProperties: false,
    },
  },
  {
    name: "send_to_app",
    description:
      "Show a short note in the Member Berry app on the learner's screen (rendered as simple markdown: paragraphs, lists, **bold**, *italic*, `code`; no headings, tables or LaTeX). Use it for hints, a mnemonic, or a reminder they should see while studying; keep it brief.",
    inputSchema: {
      type: "object",
      properties: { text: { type: "string", description: "The note, in simple markdown" } },
      required: ["text"],
      additionalProperties: false,
    },
  },
];

async function bridge(path, init = {}) {
  let r;
  try {
    r = await fetch(BRIDGE + path, { ...init, headers: { ...H, ...(init.headers ?? {}) }, signal: AbortSignal.timeout(8000) });
  } catch {
    throw new Error(
      `Can't reach the Member Berry bridge at ${BRIDGE}. Start it (npm run bridge, or scripts/install-bridge.sh) and open the app from ${BRIDGE}/.`,
    );
  }
  if (!r.ok) throw new Error(`bridge ${path}: HTTP ${r.status} ${await r.text()}`);
  return r.json();
}

const ago = (t) => {
  const s = Math.round((Date.now() - t) / 1000);
  return s < 90 ? `${s}s ago` : `${Math.round(s / 60)} min ago`;
};

let bundle = null;
async function concepts() {
  bundle ??= await bridge("/content/bundle.json");
  return bundle.decks.flatMap((d) => d.concepts.map((c) => ({ ...c, deck: d })));
}

async function callTool(name, args) {
  if (name === "get_current_screen") {
    const s = await bridge("/state");
    if (s.none) return "Member Berry hasn't published anything yet. Ask the learner to open the app from http://127.0.0.1:8787/ (the public website can't reach this computer).";
    return `Updated ${ago(s.receivedAt)}.\n${s.screenText}`;
  }
  if (name === "get_study_progress") {
    const s = await bridge("/state");
    if (s.none || !s.progress) return "No progress published yet: open the app from http://127.0.0.1:8787/.";
    return s.progress;
  }
  if (name === "find_concept") {
    const words = String(args?.query ?? "").toLowerCase().split(/\W+/).filter(Boolean);
    if (!words.length) throw new Error("query is empty");
    const limit = Math.min(10, Math.max(1, Number(args?.limit ?? 3)));
    const all = await concepts();
    const scored = all
      .map((c) => {
        const hay = `${c.title} ${c.tags.join(" ")} ${c.deck.title}`.toLowerCase();
        return { c, score: words.filter((w) => hay.includes(w)).length + (c.title.toLowerCase().includes(words.join(" ")) ? 2 : 0) };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
    if (!scored.length) return `No concepts match "${args.query}".`;
    return scored
      .map(({ c }) => {
        const src = c.source ? c.deck.resources.find((r) => r.id === c.source) : null;
        return `## ${c.title} (${c.deck.title})\n${c.explanation}${src ? `\n\nLecture: ${src.title}: ${src.url}` : ""}`;
      })
      .join("\n\n---\n\n");
  }
  if (name === "send_to_app") {
    const text = String(args?.text ?? "").trim();
    if (!text) throw new Error("text is empty");
    const r = await bridge("/inbox", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
    return r.delivered ? "Shown in the app." : "Queued, but the app hasn't checked in recently: it will appear when Member Berry is open at http://127.0.0.1:8787/.";
  }
  throw new Error(`Unknown tool ${name}`);
}

// ---------- JSON-RPC over stdio ----------
const write = (msg) => process.stdout.write(JSON.stringify(msg) + "\n");
const reply = (id, result) => write({ jsonrpc: "2.0", id, result });
const fail = (id, code, message) => write({ jsonrpc: "2.0", id, error: { code, message } });

async function handle(msg) {
  const { id, method, params } = msg;
  if (id === undefined) return; // notifications (initialized, cancelled…)
  switch (method) {
    case "initialize":
      return reply(id, {
        protocolVersion: params?.protocolVersion ?? "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: "member-berry", version: "1.0.0" },
        instructions:
          "Member Berry is the learner's spaced-retrieval study app, open alongside this terminal. Use get_current_screen when they mention the card or question in front of them, get_study_progress for goals and pacing, find_concept to look up lessons, and send_to_app to put a short hint on their screen. Never reveal a card's answer before they have revealed it in the app.",
      });
    case "ping":
      return reply(id, {});
    case "tools/list":
      return reply(id, { tools: TOOLS });
    case "tools/call":
      try {
        const text = await callTool(params?.name, params?.arguments ?? {});
        return reply(id, { content: [{ type: "text", text }] });
      } catch (e) {
        return reply(id, { content: [{ type: "text", text: String(e.message ?? e) }], isError: true });
      }
    default:
      return fail(id, -32601, `Method not found: ${method}`);
  }
}

let buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  buf += chunk;
  let nl;
  while ((nl = buf.indexOf("\n")) !== -1) {
    const line = buf.slice(0, nl).trim();
    buf = buf.slice(nl + 1);
    if (!line) continue;
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      write({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
      continue;
    }
    void handle(msg);
  }
});
process.stdin.on("end", () => process.exit(0));
