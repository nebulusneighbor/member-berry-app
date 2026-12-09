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

// Card images: content/media -> dist/media
const media = [];
const walk = async (dir, rel) => {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) await walk(join(dir, e.name), `${rel}/${e.name}`);
    else if (/\.(svg|png|jpe?g|webp)$/i.test(e.name)) media.push(`${rel}/${e.name}`);
  }
};
await walk(join(root, "content", "media"), "media");
await cp(join(root, "content", "media"), join(dist, "media"), { recursive: true });

// three.js for the 3D viewers, vendored so the app works offline (see the import map in index.html)
const three = join(root, "node_modules", "three");
const vendor = [
  ["build/three.module.js", "vendor/three/three.module.js"],
  ["build/three.core.js", "vendor/three/three.core.js"],
  ["examples/jsm/controls/OrbitControls.js", "vendor/three/addons/controls/OrbitControls.js"],
];
for (const [from, to] of vendor) {
  await mkdir(join(dist, to, ".."), { recursive: true });
  await cp(join(three, from), join(dist, to));
}

// Anthropic SDK for "Ask Claude": bundled once into a single browser module (the
// app itself stays bundler-free; the import map points "@anthropic-ai/sdk" here).
const { build: esbuild } = await import("esbuild");
await esbuild({
  stdin: { contents: 'export { default, Anthropic } from "@anthropic-ai/sdk";', resolveDir: root, loader: "js" },
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  minify: true,
  legalComments: "inline",
  outfile: join(dist, "vendor", "anthropic", "sdk.js"),
  logLevel: "warning",
});
vendor.push(["", "vendor/anthropic/sdk.js"]);

try {
  await stat(join(dist, "content", "bundle.json"));
} catch {
  throw new Error("dist/content/bundle.json missing — run scripts/build-content.mjs first");
}

const icons = (await readdir(join(dist, "icons"))).map((f) => `icons/${f}`);
const build = new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14);
const sw = (await readFile(join(dist, "sw.js"), "utf8"))
  .replace("__BUILD__", build)
  .replace('"__ASSETS__"', [...assets, ...icons, ...vendor.map(([, to]) => to), ...media].map((a) => JSON.stringify(a)).join(", "));
await writeFile(join(dist, "sw.js"), sw);
console.log(`web build ${build}: ${assets.length} modules, ${media.length} media files -> ${relative(root, dist)}/`);
