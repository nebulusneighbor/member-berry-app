// Generate the calculus figures in content/media/calc/*.svg (committed; re-run after edits).
// Usage: node scripts/make-figures.mjs
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const out = join(new URL("..", import.meta.url).pathname, "content", "media", "calc");
await mkdir(out, { recursive: true });

const C = { axis: "#2b2f3a", grid: "#e6e8ee", f: "#3466e0", g: "#e07a1f", h: "#1a9e68", r: "#cc3f3f", fill: "#3466e0", text: "#2b2f3a" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** A 2D plot in data coordinates. */
function plot({ x0, x1, y0, y1, w = 520, h = 340, title = "" }) {
  const pad = { l: 40, r: 16, t: title ? 30 : 14, b: 30 };
  const X = (x) => pad.l + ((x - x0) / (x1 - x0)) * (w - pad.l - pad.r);
  const Y = (y) => h - pad.b - ((y - y0) / (y1 - y0)) * (h - pad.t - pad.b);
  const body = [];
  const under = [];
  const clipped = [];
  const p = {
    X, Y,
    grid(step = 1, ystep = step) {
      for (let x = Math.ceil(x0 / step) * step; x <= x1 + 1e-9; x += step)
        under.push(`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="${C.grid}"/>`);
      for (let y = Math.ceil(y0 / ystep) * ystep; y <= y1 + 1e-9; y += ystep)
        under.push(`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${C.grid}"/>`);
      return p;
    },
    axes(step = 1, ystep = step, fmt = (v) => +v.toFixed(2), yfmt = (v) => +v.toFixed(2)) {
      const ax = Math.min(Math.max(0, y0), y1), ay = Math.min(Math.max(0, x0), x1);
      body.push(`<line x1="${X(x0)}" y1="${Y(ax)}" x2="${X(x1)}" y2="${Y(ax)}" stroke="${C.axis}" stroke-width="1.3"/>`);
      body.push(`<line x1="${X(ay)}" y1="${Y(y0)}" x2="${X(ay)}" y2="${Y(y1)}" stroke="${C.axis}" stroke-width="1.3"/>`);
      for (let x = Math.ceil(x0 / step) * step; x <= x1 + 1e-9; x += step) {
        if (Math.abs(x) < 1e-9) continue;
        body.push(`<line x1="${X(x)}" y1="${Y(ax) - 3}" x2="${X(x)}" y2="${Y(ax) + 3}" stroke="${C.axis}"/>`);
        body.push(`<text x="${X(x)}" y="${Y(ax) + 15}" font-size="11" text-anchor="middle" fill="${C.text}">${fmt(x)}</text>`);
      }
      for (let y = Math.ceil(y0 / ystep) * ystep; y <= y1 + 1e-9; y += ystep) {
        if (Math.abs(y) < 1e-9) continue;
        body.push(`<line x1="${X(ay) - 3}" y1="${Y(y)}" x2="${X(ay) + 3}" y2="${Y(y)}" stroke="${C.axis}"/>`);
        body.push(`<text x="${X(ay) - 6}" y="${Y(y) + 4}" font-size="11" text-anchor="end" fill="${C.text}">${yfmt(y)}</text>`);
      }
      return p;
    },
    fn(f, a = x0, b = x1, color = C.f, extra = "") {
      const pts = [];
      let d = "";
      const n = 400;
      for (let i = 0; i <= n; i++) {
        const x = a + ((b - a) * i) / n, y = f(x);
        if (!Number.isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) { d += pts.length ? "" : ""; pts.length = 0; d += " "; continue; }
        d += `${pts.length ? "L" : "M"}${X(x).toFixed(1)},${Y(y).toFixed(1)}`;
        pts.push(1);
      }
      clipped.push(`<path d="${d}" fill="none" stroke="${color}" stroke-width="2.4" ${extra}/>`);
      return p;
    },
    param(fx, fy, t0, t1, color = C.f, n = 600) {
      let d = "";
      for (let i = 0; i <= n; i++) {
        const t = t0 + ((t1 - t0) * i) / n;
        d += `${i ? "L" : "M"}${X(fx(t)).toFixed(1)},${Y(fy(t)).toFixed(1)}`;
      }
      clipped.push(`<path d="${d}" fill="none" stroke="${color}" stroke-width="2.4"/>`);
      return p;
    },
    area(f, g, a, b, color = C.fill, opacity = 0.22) {
      const n = 200, top = [], bot = [];
      for (let i = 0; i <= n; i++) {
        const x = a + ((b - a) * i) / n;
        top.push(`${X(x).toFixed(1)},${Y(f(x)).toFixed(1)}`);
        bot.push(`${X(x).toFixed(1)},${Y(g(x)).toFixed(1)}`);
      }
      clipped.push(`<polygon points="${[...top, ...bot.reverse()].join(" ")}" fill="${color}" fill-opacity="${opacity}"/>`);
      return p;
    },
    rect(xa, xb, ya, yb, color = C.g, opacity = 0.28) {
      clipped.push(`<rect x="${X(xa)}" y="${Y(Math.max(ya, yb))}" width="${X(xb) - X(xa)}" height="${Math.abs(Y(ya) - Y(yb))}" fill="${color}" fill-opacity="${opacity}" stroke="${color}" stroke-width="1.2"/>`);
      return p;
    },
    line(xa, ya, xb, yb, color = C.r, extra = "") {
      const sw = /stroke-width/.test(extra) ? "" : `stroke-width="2"`;
      clipped.push(`<line x1="${X(xa)}" y1="${Y(ya)}" x2="${X(xb)}" y2="${Y(yb)}" stroke="${color}" ${sw} ${extra}/>`);
      return p;
    },
    dot(x, y, color = C.axis, open = false) {
      body.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="${open ? "#fff" : color}" stroke="${color}" stroke-width="2"/>`);
      return p;
    },
    label(x, y, text, color = C.text, anchor = "start", size = 13) {
      body.push(`<text x="${X(x)}" y="${Y(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-style="italic">${esc(text)}</text>`);
      return p;
    },
    svg() {
      const t = title ? `<text x="${w / 2}" y="20" font-size="14" font-weight="600" text-anchor="middle" fill="${C.text}">${esc(title)}</text>` : "";
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif">
<rect width="${w}" height="${h}" fill="#fff"/>${t}
<defs><clipPath id="plot"><rect x="${X(x0)}" y="${Y(y1)}" width="${X(x1) - X(x0)}" height="${Y(y0) - Y(y1)}"/></clipPath></defs>
${under.join("\n")}
<g clip-path="url(#plot)">
${clipped.join("\n")}
</g>
${body.join("\n")}
</svg>\n`;
    },
  };
  return p;
}

const figs = {};
const dash = `stroke-dasharray="6 4"`;

// --- Calculus 1 ---
figs["limit-hole"] = plot({ x0: -1, x1: 3, y0: -0.5, y1: 4.5, title: "f(x) = (x² − 1)/(x − 1)" })
  .grid(1).axes(1).fn((x) => x + 1).dot(1, 2, C.f, true).line(1, 0, 1, 2, C.r, dash).line(-1, 2, 1, 2, C.r, dash)
  .label(1.15, 1.6, "hole at (1, 2): f(1) undefined, but lim = 2", C.r).svg();

figs["continuity"] = plot({ x0: -2, x1: 4, y0: -0.5, y1: 4, title: "Removable discontinuity (x = 0) and jump (x = 2)" })
  .grid(1).axes(1)
  .fn((x) => 2 + 0.5 * x, -2, 1.999).dot(0, 2, C.f, true).dot(0, 1, C.f).dot(2, 3, C.f, true)
  .fn((x) => 1 + 0.4 * (x - 2), 2, 4).dot(2, 1, C.f)
  .label(-1.9, 3.4, "x = 0: lim = 2 but f(0) = 1", C.r).label(2.15, 2.6, "x = 2: left → 3, right → 1", C.r).svg();

figs["secant-tangent"] = (() => {
  const p = plot({ x0: -0.5, x1: 3, y0: -1, y1: 7, title: "Secants → tangent: f(x) = x² at x = 1" }).grid(1).axes(1);
  p.fn((x) => x * x);
  for (const [h, col] of [[1.5, "#c3cbe0"], [1, "#9fb0dd"], [0.5, "#6f8be0"]]) {
    const m = ((1 + h) ** 2 - 1) / h;
    p.line(-0.5, 1 + m * (-1.5), 3, 1 + m * 2, col, `stroke-width="1.5"`).dot(1 + h, (1 + h) ** 2, col);
  }
  p.line(-0.5, 1 + 2 * -1.5, 3, 1 + 2 * 2, C.r).dot(1, 1, C.r).label(2.1, 2.2, "tangent, slope 2", C.r);
  return p.svg();
})();

figs["derivative-graph"] = plot({ x0: -2.5, x1: 2.5, y0: -4, y1: 6, title: "f(x) = x³ − 3x (blue) and f′(x) = 3x² − 3 (orange)" })
  .grid(1).axes(1).fn((x) => x ** 3 - 3 * x).fn((x) => 3 * x * x - 3, -2.5, 2.5, C.g)
  .line(-1, -4, -1, 6, C.axis, `stroke-dasharray="3 4" stroke-width="1"`).line(1, -4, 1, 6, C.axis, `stroke-dasharray="3 4" stroke-width="1"`)
  .dot(-1, 2, C.f).dot(1, -2, C.f).dot(-1, 0, C.g).dot(1, 0, C.g)
  .label(-2.4, 3.2, "local max: f′(−1) = 0", C.f).label(1.15, -2.9, "local min: f′(1) = 0", C.f).svg();

figs["linear-approx"] = plot({ x0: 0, x1: 9, y0: 0, y1: 3.6, title: "Linearization of √x at a = 4" })
  .grid(1, 0.5).axes(1, 1).fn(Math.sqrt, 0, 9).fn((x) => 2 + (x - 4) / 4, 0, 9, C.r).dot(4, 2, C.r)
  .label(5.5, 3.3, "L(x) = 2 + (x − 4)/4", C.r).label(6.6, 2.25, "√x", C.f).svg();

figs["mvt"] = (() => {
  const f = (x) => 0.15 * x ** 3 - 0.9 * x * x + 1.4 * x + 1;
  const a = 0.3, b = 4.6, m = (f(b) - f(a)) / (b - a);
  // f'(c) = m: 0.45c² − 1.8c + 1.4 − m = 0
  const disc = 1.8 ** 2 - 4 * 0.45 * (1.4 - m);
  const cs = [(1.8 - Math.sqrt(disc)) / 0.9, (1.8 + Math.sqrt(disc)) / 0.9].filter((c) => c > a && c < b);
  const p = plot({ x0: 0, x1: 5, y0: 0, y1: 3.2, title: "Mean value theorem: some tangent is parallel to the secant" }).grid(1, 0.5).axes(1, 1);
  p.fn(f, 0, 5).line(a, f(a), b, f(b), C.r).dot(a, f(a), C.r).dot(b, f(b), C.r).label(a, f(a) - 0.25, "a").label(b, f(b) + 0.15, "b");
  for (const c of cs) p.line(c - 0.9, f(c) - 0.9 * m, c + 0.9, f(c) + 0.9 * m, C.h).dot(c, f(c), C.h).label(c, f(c) + 0.2, "c", C.h);
  return p.svg();
})();

figs["concavity"] = plot({ x0: -2, x1: 2, y0: -3, y1: 3, title: "f(x) = x³: concave down, inflection at 0, concave up" })
  .grid(1).axes(1).area(() => 3, () => -3, 0, 2, C.h, 0.08).area(() => 3, () => -3, -2, 0, C.r, 0.06).fn((x) => x ** 3).dot(0, 0, C.r)
  .label(0.3, 2.5, "f″ > 0 (cup up)", C.h).label(-1.9, 2.5, "f″ < 0 (cup down)", C.r).svg();

figs["optimization-box"] = plot({ x0: 0, x1: 5.5, y0: 0, y1: 130, title: "Open box from a 12×12 sheet: V(x) = x(12 − 2x)²" })
  .grid(1, 20).axes(1, 20).fn((x) => x * (12 - 2 * x) ** 2, 0, 5.5).dot(2, 128, C.r).line(2, 0, 2, 128, C.r, dash).label(2.15, 118, "max at x = 2, V = 128", C.r).svg();

figs["riemann-sum"] = (() => {
  const f = (x) => 0.5 * x * x + 0.5;
  const p = plot({ x0: 0, x1: 2.2, y0: 0, y1: 2.8, title: "Left Riemann sum, n = 6, for ∫₀² (x²/2 + 1/2) dx" }).grid(0.5, 0.5).axes(0.5, 0.5);
  const n = 6, dx = 2 / n;
  for (let i = 0; i < n; i++) p.rect(i * dx, (i + 1) * dx, 0, f(i * dx));
  return p.fn(f, 0, 2.2).label(0.1, 2.5, "rectangles underestimate (f increasing)", C.g).svg();
})();

figs["ftc-accumulation"] = (() => {
  const f = (t) => 1 + Math.sin(1.3 * t) * 0.6 + 0.15 * t;
  return plot({ x0: 0, x1: 5, y0: 0, y1: 2.4, title: "A(x) = ∫ₐˣ f(t) dt grows at rate f(x)" })
    .grid(1, 0.5).axes(1, 0.5).area(f, () => 0, 0.5, 3.2).fn(f, 0, 5).line(3.2, 0, 3.2, f(3.2), C.r).dot(3.2, f(3.2), C.r)
    .label(0.55, 0.3, "a").label(3.25, 0.3, "x").label(1.3, 0.6, "A(x)", C.f, "start", 16).label(3.3, f(3.2) + 0.12, "height f(x) = A′(x)", C.r).svg();
})();

// --- Calculus 2 ---
figs["area-between"] = plot({ x0: -0.2, x1: 1.4, y0: -0.2, y1: 1.4, title: "Area between y = x and y = x² on [0, 1] = 1/6" })
  .grid(0.25).axes(0.5).area((x) => x, (x) => x * x, 0, 1).fn((x) => x, -0.2, 1.4).fn((x) => x * x, -0.2, 1.2, C.g)
  .label(1.05, 1.25, "y = x", C.f).label(1.12, 1.0, "y = x²", C.g).svg();

figs["arc-length"] = (() => {
  const f = (x) => 0.4 * Math.sin(1.6 * x) + 0.15 * x * x + 0.5;
  const p = plot({ x0: 0, x1: 3.2, y0: 0, y1: 2.6, title: "Arc length ≈ Σ √(Δx² + Δy²) → ∫ √(1 + f′(x)²) dx" }).grid(0.5).axes(1, 0.5);
  p.fn(f, 0, 3.2, "#9fb0dd");
  const n = 5, a = 0.2, b = 3;
  for (let i = 0; i < n; i++) {
    const x = a + ((b - a) * i) / n, x2 = a + ((b - a) * (i + 1)) / n;
    p.line(x, f(x), x2, f(x2), C.r).dot(x, f(x), C.r);
  }
  return p.dot(b, f(b), C.r).svg();
})();

figs["improper-integral"] = plot({ x0: 0, x1: 8, y0: 0, y1: 1.3, title: "∫₁^∞ 1/x² dx = 1 (converges) but ∫₁^∞ 1/x dx diverges" })
  .grid(1, 0.25).axes(1, 0.25).area((x) => 1 / (x * x), () => 0, 1, 8).fn((x) => 1 / (x * x), 0.85, 8).fn((x) => 1 / x, 0.77, 8, C.g)
  .label(3, 0.42, "1/x", C.g).label(2.2, 0.12, "1/x²", C.f).svg();

figs["integral-test"] = (() => {
  const p = plot({ x0: 0, x1: 8, y0: 0, y1: 1.15, title: "Integral test: Σ 1/n ≥ ∫₁^∞ 1/x dx = ∞" }).grid(1, 0.25).axes(1, 0.25);
  for (let n = 1; n <= 7; n++) p.rect(n, n + 1, 0, 1 / n);
  return p.fn((x) => 1 / x, 0.9, 8).label(4.2, 0.55, "rectangle n has area 1/n", C.g).svg();
})();

figs["geometric-series"] = (() => {
  const p = plot({ x0: 0, x1: 11, y0: 0, y1: 1.15, title: "Partial sums of Σ (1/2)ⁿ, n ≥ 1, approach 1" }).grid(1, 0.25).axes(1, 0.25);
  let s = 0;
  for (let n = 1; n <= 10; n++) {
    s += 0.5 ** n;
    p.rect(n - 0.35, n + 0.35, 0, s, C.f, 0.3);
  }
  return p.line(0, 1, 11, 1, C.r, dash).label(0.3, 1.05, "limit = 1", C.r).svg();
})();

figs["alternating-series"] = (() => {
  const p = plot({ x0: 0, x1: 13, y0: 0.3, y1: 1.1, title: "Alternating harmonic series: partial sums squeeze to ln 2" }).grid(1, 0.1).axes(2, 0.1);
  let s = 0, prev = null;
  for (let n = 1; n <= 12; n++) {
    s += (n % 2 ? 1 : -1) / n;
    if (prev) p.line(prev[0], prev[1], n, s, "#9fb0dd", `stroke-width="1.2"`);
    p.dot(n, s, C.f);
    prev = [n, s];
  }
  return p.line(0, Math.LN2, 13, Math.LN2, C.r, dash).label(8.3, 0.75, "ln 2 ≈ 0.693", C.r).svg();
})();

figs["taylor-sin"] = (() => {
  const p = plot({ x0: -6.5, x1: 6.5, y0: -2.5, y1: 2.5, title: "Taylor polynomials of sin x at 0" }).grid(1).axes(2, 1);
  p.fn((x) => x, -6.5, 6.5, "#c3cbe0").fn((x) => x - x ** 3 / 6, -6.5, 6.5, C.h).fn((x) => x - x ** 3 / 6 + x ** 5 / 120, -6.5, 6.5, C.g)
    .fn((x) => x - x ** 3 / 6 + x ** 5 / 120 - x ** 7 / 5040 + x ** 9 / 362880, -6.5, 6.5, C.r).fn(Math.sin, -6.5, 6.5, C.f);
  return p.label(-6.3, 2.2, "T₁", "#9fa8c0").label(-6.3, 1.85, "T₃", C.h).label(-6.3, 1.5, "T₅", C.g).label(-6.3, 1.15, "T₉", C.r).label(-6.3, 0.8, "sin x", C.f).svg();
})();

figs["polar-curves"] = (() => {
  const p = plot({ x0: -2.6, x1: 2.6, y0: -1.7, y1: 1.7, w: 520, h: 340, title: "Polar: cardioid r = 1 + cos θ and rose r = cos 2θ" }).grid(0.5).axes(1);
  p.param((t) => (1 + Math.cos(t)) * Math.cos(t), (t) => (1 + Math.cos(t)) * Math.sin(t), 0, 2 * Math.PI, C.f);
  p.param((t) => Math.cos(2 * t) * Math.cos(t), (t) => Math.cos(2 * t) * Math.sin(t), 0, 2 * Math.PI, C.g);
  return p.svg();
})();

figs["cycloid"] = plot({ x0: -0.5, x1: 13, y0: -0.5, y1: 3, w: 560, h: 220, title: "Cycloid: x = t − sin t, y = 1 − cos t" })
  .grid(1).axes(Math.PI, 1, (v) => (Math.abs(v - Math.PI) < 1e-6 ? "π" : `${Math.round(v / Math.PI)}π`), (v) => v)
  .param((t) => t - Math.sin(t), (t) => 1 - Math.cos(t), 0, 4 * Math.PI).svg();

figs["slope-field"] = (() => {
  const p = plot({ x0: -2, x1: 2, y0: -2, y1: 2, w: 400, h: 400, title: "Slope field of y′ = y − x, with solutions" }).axes(1);
  for (let x = -1.8; x <= 1.81; x += 0.3)
    for (let y = -1.8; y <= 1.81; y += 0.3) {
      const m = y - x, L = 0.11 / Math.sqrt(1 + m * m);
      p.line(x - L, y - m * L, x + L, y + m * L, "#9aa1b2", `stroke-width="1.2"`);
    }
  // y = x + 1 + C e^x
  for (const c of [-0.6, 0, 0.4]) p.fn((x) => x + 1 + c * Math.exp(x), -2, 2, c === 0 ? C.r : C.f);
  return p.label(-1.9, -1.4, "y = x + 1 (C = 0)", C.r).svg();
})();

for (const [name, svg] of Object.entries(figs)) await writeFile(join(out, `${name}.svg`), svg);
console.log(`wrote ${Object.keys(figs).length} figures to content/media/calc/`);
