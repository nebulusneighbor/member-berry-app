// Tiny, safe math-expression compiler for deck-authored functions such as
// "sqrt(x)", "x^2 + 1", "sin(pi*x)/x". No eval: a recursive-descent parser builds
// a closure tree. Used by the 3D "revolution" viewer and figure scripts.

export type Fn = (x: number) => number;

const FUNCS: Record<string, (v: number) => number> = {
  sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp,
  ln: Math.log, log: Math.log, abs: Math.abs, asin: Math.asin, acos: Math.acos, atan: Math.atan,
};
const CONSTS: Record<string, number> = { pi: Math.PI, e: Math.E };

export class ExprError extends Error {}

export function compile(src: string): Fn {
  const toks = src.match(/\d*\.?\d+(?:e[+-]?\d+)?|[a-z]+|[-+*/^()]|\S/gi) ?? [];
  let i = 0;
  const peek = () => toks[i];
  const take = (t?: string) => {
    const v = toks[i++];
    if (t !== undefined && v !== t) throw new ExprError(`expected "${t}" in "${src}"`);
    return v;
  };

  // expr := term (('+'|'-') term)*
  const expr = (): Fn => {
    let l = term();
    while (peek() === "+" || peek() === "-") {
      const op = take(), a = l, b = term();
      l = op === "+" ? (x) => a(x) + b(x) : (x) => a(x) - b(x);
    }
    return l;
  };
  // term := unary (('*'|'/'|implicit) unary)*
  const term = (): Fn => {
    let l = unary();
    for (;;) {
      const t = peek();
      if (t === "*" || t === "/") {
        take();
        const a = l, b = unary();
        l = t === "*" ? (x) => a(x) * b(x) : (x) => a(x) / b(x);
      } else if (t !== undefined && (t === "(" || /^[a-z\d.]/i.test(t))) {
        const a = l, b = unary(); // implicit multiplication: 2x, 2(x+1), x sin(x)
        l = (x) => a(x) * b(x);
      } else return l;
    }
  };
  // unary := '-' unary | power
  const unary = (): Fn => {
    if (peek() === "-") {
      take();
      const a = unary();
      return (x) => -a(x);
    }
    if (peek() === "+") take();
    return power();
  };
  // power := atom ('^' unary)?   (right-associative)
  const power = (): Fn => {
    const base = atom();
    if (peek() !== "^") return base;
    take();
    const ex = unary();
    return (x) => Math.pow(base(x), ex(x));
  };
  const atom = (): Fn => {
    const t = take();
    if (t === undefined) throw new ExprError(`unexpected end of "${src}"`);
    if (t === "(") {
      const e = expr();
      take(")");
      return e;
    }
    if (/^\d*\.?\d/.test(t)) {
      const v = Number(t);
      return () => v;
    }
    const name = t.toLowerCase();
    if (name === "x") return (x) => x;
    if (name in CONSTS) {
      const v = CONSTS[name];
      return () => v;
    }
    if (name in FUNCS) {
      const f = FUNCS[name];
      take("(");
      const a = expr();
      take(")");
      return (x) => f(a(x));
    }
    throw new ExprError(`unknown symbol "${t}" in "${src}"`);
  };

  const f = expr();
  if (i < toks.length) throw new ExprError(`unexpected "${toks[i]}" in "${src}"`);
  return f;
}
