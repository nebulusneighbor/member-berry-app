// Assemble the static web app in dist/: web/ shell + compiled JS + content bundle.
// No bundler needed: the browser loads native ES modules.
import { cp, mkdir, readdir, readFile, writeFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const dist = join(root, "dist");
await mkdir(dist, { recursive: true });
await cp(join(root, "web"), dist, { recursive: true });

// Compiled modules (skip source maps/tests) -> dist/js
const assets = [];
for (const dir of ["core", "ui"]) {
  const from = join(root, "build", "src", dir);
  const to = join(dist, "js", dir);
  await mkdir(to, { recursive: true });
  for (const f of await readdir(from)) {
    if (!f.endsWith(".js")) continue;
    await cp(join(from, f), join(to, f));
    assets.push(`js/${dir}/${f}`);
  }
}

try {
  await stat(join(dist, "content", "bundle.json"));
} catch {
  throw new Error("dist/content/bundle.json missing — run scripts/build-content.mjs first");
}

const icons = (await readdir(join(dist, "icons"))).map((f) => `icons/${f}`);
const build = new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14);
const sw = (await readFile(join(dist, "sw.js"), "utf8"))
  .replace("__BUILD__", build)
  .replace('"__ASSETS__"', [...assets, ...icons].map((a) => JSON.stringify(a)).join(", "));
await writeFile(join(dist, "sw.js"), sw);
console.log(`web build ${build}: ${assets.length} modules -> ${relative(root, dist)}/`);
