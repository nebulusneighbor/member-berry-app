// Parse content/decks/*.md -> dist/content/bundle.json (and validate).
// Usage: node scripts/build-content.mjs [--check]
import { access, readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { mediaRefs, parseDeck, validate } from "../build/src/core/content.js";

const root = new URL("..", import.meta.url).pathname;
const deckDir = join(root, "content", "decks");
const checkOnly = process.argv.includes("--check");

const order = JSON.parse(await readFile(join(root, "content", "order.json"), "utf8"));
const files = (await readdir(deckDir)).filter((f) => f.endsWith(".md"));
const decks = [];
for (const f of files) decks.push(parseDeck(await readFile(join(deckDir, f), "utf8"), `content/decks/${f}`));
decks.sort((a, b) => (order.indexOf(a.id) + 1 || 99) - (order.indexOf(b.id) + 1 || 99));

const problems = validate(decks);
for (const { conceptId, src } of mediaRefs(decks)) {
  try {
    await access(join(root, "content", src));
  } catch {
    problems.push(`${conceptId}: missing image content/${src}`);
  }
}
if (problems.length) {
  console.error("Content problems:\n  " + problems.join("\n  "));
  process.exit(1);
}
const concepts = decks.reduce((n, d) => n + d.concepts.length, 0);
const prompts = decks.reduce((n, d) => n + d.concepts.reduce((m, c) => m + c.prompts.length, 0), 0);
console.log(`content ok: ${decks.length} decks, ${concepts} concepts, ${prompts} prompts`);
for (const d of decks) console.log(`  ${d.id.padEnd(14)} ${String(d.concepts.length).padStart(3)} concepts  ${d.title}`);

if (!checkOnly) {
  await mkdir(join(root, "dist", "content"), { recursive: true });
  const bundle = { version: 1, generatedAt: new Date().toISOString(), decks };
  await writeFile(join(root, "dist", "content", "bundle.json"), JSON.stringify(bundle));
}
