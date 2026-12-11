// Rich media in cards: expression compiler, ![image] and ::3d lines, renderer output.
import { test } from "node:test";
import assert from "node:assert/strict";
import { BRAIN_STRUCTURES } from "../src/core/brain-atlas.js";
import { compile } from "../src/core/expr.js";
import { checkModel, parseImageLine, parseModelLine, scanMedia } from "../src/core/media.js";
import { renderMarkdown } from "../src/ui/markdown.js";

test("expression compiler: precedence, implicit multiplication, functions", () => {
  const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-12, `${a} ≈ ${b}`);
  near(compile("2x-x^2")(3), -3);
  near(compile("-x^2")(3), -9);
  near(compile("2^3^2")(0), 512); // right-associative
  near(compile("sqrt(x)")(16), 4);
  near(compile("sin(pi*x)")(0.5), 1);
  near(compile("2(x+1)")(1), 4);
  near(compile("x sin(x)")(Math.PI / 2), Math.PI / 2);
  near(compile("exp(1)")(0), Math.E);
  assert.throws(() => compile("x +"));
  assert.throws(() => compile("alert(1)"));
  assert.throws(() => compile("x)"));
});

test("image lines: local media and https only; captions may contain brackets", () => {
  assert.deepEqual(parseImageLine("![Area on [0, 1]](media/calc/a.svg)"), { alt: "Area on [0, 1]", src: "media/calc/a.svg" });
  assert.ok(parseImageLine("![x](https://example.org/a.png)"));
  assert.equal(parseImageLine("![x](javascript:alert(1))"), null);
  assert.equal(parseImageLine("![x](media/../secret.svg)"), null);
  assert.equal(parseImageLine("![x](/etc/passwd)"), null);
});

test("3d lines parse and validate", () => {
  const m = parseModelLine("::3d brain highlight=hippocampus,amygdala view=medial")!;
  assert.equal(m.model, "brain");
  assert.deepEqual(checkModel(m), []);
  assert.ok(checkModel(parseModelLine("::3d brain highlight=hippocampuss")!).length);
  assert.ok(checkModel(parseModelLine("::3d teapot")!).length);
  assert.deepEqual(checkModel(parseModelLine("::3d revolution f=sqrt(x) a=0 b=4")!), []);
  assert.ok(checkModel(parseModelLine("::3d revolution f=sqrt( a=0 b=4")!).length);
  assert.ok(checkModel(parseModelLine("::3d revolution f=x a=0")!).length);
});

test("scanMedia ignores code fences and reports malformed lines", () => {
  const r = scanMedia("```\n![not](media/x.svg)\n```\n![ok](media/a.svg)\n::3d\n");
  assert.equal(r.images.length, 1);
  assert.equal(r.bad.length, 1);
});

test("renderer emits escaped figure and viewer blocks", () => {
  const html = renderMarkdown('Intro\n\n![A "quoted" <cap>](media/neuro/x.png)\n::3d brain highlight=thalamus\nAfter');
  assert.match(html, /<figure class="figure"><img src="media\/neuro\/x.png" alt="A &quot;quoted&quot; &lt;cap&gt;"/);
  assert.match(html, /<div class="viewer3d" data-model="brain" data-params="\{&quot;highlight&quot;:&quot;thalamus&quot;\}">/);
  assert.ok(!html.includes("<cap>"));
});

test("brain atlas ids are unique kebab-case", () => {
  const ids = BRAIN_STRUCTURES.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z-]+$/);
});

test("markdown pipe tables render escaped, with inline formatting", () => {
  const html = renderMarkdown("Before\n\n| A | B |\n|---|---|\n| **x** | <y> |\n| 1 | 2 |\n\nAfter");
  assert.match(html, /<table><thead><tr><th>A<\/th><th>B<\/th><\/tr><\/thead>/);
  assert.match(html, /<td><strong>x<\/strong><\/td><td>&lt;y&gt;<\/td>/);
  assert.match(html, /<td>1<\/td><td>2<\/td>/);
  assert.match(html, /<p>After<\/p>/);
});

test("markdown strikethrough marks incorrect forms", () => {
  const html = renderMarkdown("Say **should have**, not ~~should of~~.");
  assert.match(html, /<del>should of<\/del>/);
  assert.match(html, /<strong>should have<\/strong>/);
});
