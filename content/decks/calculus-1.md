---
id: calculus-1
title: Mathematics 2: Calculus 1
subject: Mathematics
level: 2
track: Mathematics · Single-variable calculus
description: Limits, derivatives and their applications, through the definite integral and the Fundamental Theorem — following OpenStax Calculus Vol. 1 and MIT 18.01.
---

## Resources
- os1 | [OpenStax Calculus Volume 1](https://openstax.org/details/books/calculus-volume-1) | Open textbook | book
- mit1801 | [MIT 18.01SC Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/) | MIT OpenCourseWare | course
- pauls1 | [Paul's Online Notes: Calculus I](https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx) | Lamar University | notes
- 3b1b | [3Blue1Brown: Essence of Calculus](https://www.3blue1brown.com/topics/calculus) | 3Blue1Brown | video

# Limits {#limits}
group: limits
tags: limits
source: os1

**lim_{x→a} f(x) = L** means f(x) can be made as close to L as we like by taking x close enough to a, **but not equal to a**. The value f(a) itself doesn't matter; it may not even exist.

Example: f(x) = (x² − 1)/(x − 1) is undefined at x = 1. For x ≠ 1 it equals x + 1, so the limit as x → 1 is **2**.

![The graph has a hole at (1, 2), yet the limit there is 2](media/calc/limit-hole.svg)

The precise version (**ε–δ**): for every ε > 0 there is a δ > 0 such that 0 < |x − a| < δ implies |f(x) − L| < ε.

?pretest What do you guess (x² − 1)/(x − 1) approaches as x → 1?
= 2. Factor: (x − 1)(x + 1)/(x − 1) = x + 1 for x ≠ 1, which tends to 2.

?recall Does lim_{x→a} f(x) depend on the value f(a)?
= No. A limit only looks at x near a, not at a itself. f(a) can be different or undefined.

?explain Explain the ε–δ definition in words.
= However tight a tolerance ε you demand around L, there is some window of width δ around a (excluding a) where every f(x) is within that tolerance.

# Computing limits {#limit-techniques}
group: limits
tags: limits, techniques
source: pauls1
requires: limits

If f is continuous at a, then **lim f(x) = f(a)**: just plug in. If substitution gives **0/0**, the expression needs work:

- **Factor and cancel**: (x² − 9)/(x − 3) = x + 3 → 6 as x → 3.
- **Multiply by the conjugate**: (√(x+4) − 2)/x = 1/(√(x+4) + 2) → 1/4 as x → 0.
- **Squeeze theorem**: if g ≤ f ≤ h near a and g, h → L, then f → L. Example: x² sin(1/x) → 0, because −x² ≤ x² sin(1/x) ≤ x².
- Key trig limit: **lim_{x→0} sin(x)/x = 1** (x in radians).

The **limit laws** say limits respect +, −, ×, ÷ (when the limit of the denominator isn't 0) and powers.

?recall What is lim_{x→0} sin(x)/x?
= 1 (with x in radians).

?apply Compute lim_{x→0} (√(x+9) − 3)/x.
= Multiply by the conjugate: x / (x(√(x+9) + 3)) = 1/(√(x+9) + 3) → 1/6.

?apply Use the squeeze theorem to find lim_{x→0} x·cos(1/x).
= −|x| ≤ x·cos(1/x) ≤ |x|, and both bounds → 0, so the limit is 0.

# One-sided limits, infinite limits and asymptotes {#limits-infinity}
group: limits
tags: limits, asymptotes
source: os1
requires: limits

- **One-sided limits**: lim_{x→a⁻} (from the left) and lim_{x→a⁺} (from the right). The two-sided limit exists **iff both exist and are equal**.
- **Infinite limits**: f(x) → ±∞ as x → a means a **vertical asymptote** at x = a. Example: 1/x² → ∞ as x → 0.
- **Limits at infinity**: lim_{x→∞} f(x) = L means a **horizontal asymptote** y = L.

For a rational function, compare the degrees of the top and bottom. If the top's degree is smaller, the limit is 0. If they're equal, it's the ratio of the leading coefficients. If the top's is bigger, there's no finite limit. Example: (3x² + 1)/(2x² − x) → 3/2.

?recall When does a two-sided limit exist?
= Exactly when both one-sided limits exist and are equal.

?apply Find lim_{x→∞} (5x³ − x)/(2x³ + 7).
= Equal degrees, so take the ratio of leading coefficients: 5/2.

?apply What happens to 1/x as x → 0⁻ and x → 0⁺?
= It goes to −∞ from the left and +∞ from the right, so the two-sided limit doesn't exist. There is a vertical asymptote at x = 0.

# Continuity and the Intermediate Value Theorem {#continuity}
tags: continuity
source: os1
requires: limits-infinity

f is **continuous at a** if three things hold: f(a) is defined, lim_{x→a} f(x) exists, and they are **equal**. Discontinuities come in three kinds:

- **Removable**: the limit exists but doesn't match f(a), or f(a) is undefined. A hole.
- **Jump**: the one-sided limits differ.
- **Infinite**: a vertical asymptote.

![A removable discontinuity and a jump](media/calc/continuity.svg)

**Intermediate Value Theorem**: if f is continuous on [a, b] and N is between f(a) and f(b), then f(c) = N for some c in (a, b). Main use: **existence of roots**. If f(a) < 0 < f(b), there is a zero in between, which bisection can then find.

?recall List the three conditions for continuity at x = a.
= f(a) is defined; lim_{x→a} f(x) exists; the limit equals f(a).

?apply Show that x³ + x − 1 = 0 has a root between 0 and 1.
= f(0) = −1 < 0 and f(1) = 1 > 0. f is a polynomial, so it is continuous, and by the IVT some c in (0, 1) has f(c) = 0.

?compare Removable versus jump discontinuity?
= Removable: the two-sided limit exists; only f(a) is missing or wrong, and redefining one point fixes it. Jump: the left and right limits differ, so no single value can fix it.

# The derivative as a limit {#derivative-definition}
group: derivative
tags: derivatives
source: os1
requires: limits

The **derivative** is the instantaneous rate of change, the slope of the tangent line:

**f′(a) = lim_{h→0} [f(a + h) − f(a)] / h**

Each difference quotient is the slope of a **secant** line. As h → 0 the secants turn into the **tangent**.

![Secant lines through (1, 1) approaching the tangent of slope 2 on y = x²](media/calc/secant-tangent.svg)

Example: for f(x) = x², [(x + h)² − x²]/h = 2x + h → **2x**. Differentiability implies continuity, but not the reverse: |x| is continuous at 0 but has a corner, so no derivative there.

?pretest Guess the slope of y = x² at x = 3.
= 6, because f′(x) = 2x.

?recall Write the limit definition of f′(a).
= f′(a) = lim_{h→0} (f(a + h) − f(a))/h.

?apply Use the definition to differentiate f(x) = 1/x.
= [1/(x+h) − 1/x]/h = [x − (x + h)]/(h·x(x+h)) = −1/(x(x+h)) → −1/x².

?compare Is every continuous function differentiable?
= No. |x| is continuous at 0 but has a corner there (the one-sided slopes are −1 and 1). Differentiable does imply continuous.

# Differentiation rules {#derivative-rules}
group: derivative
tags: derivatives, rules
source: pauls1
requires: derivative-definition

- **Power rule**: (xⁿ)′ = n·xⁿ⁻¹ for any real n.
- **Constant multiple and sum**: (c·f + g)′ = c·f′ + g′.
- **Product rule**: (f·g)′ = f′·g + f·g′.
- **Quotient rule**: (f/g)′ = (f′·g − f·g′)/g². ("Low d-high minus high d-low, over low squared".)

Example: (x²·sin x)′ = 2x·sin x + x²·cos x.

?recall State the product and quotient rules.
= (fg)′ = f′g + fg′. (f/g)′ = (f′g − fg′)/g².

?apply Differentiate (x² + 1)/(x − 1).
= [2x(x − 1) − (x² + 1)·1]/(x − 1)² = (x² − 2x − 1)/(x − 1)².

?apply Differentiate 4√x − 3/x².
= 4·(1/2)x^(−1/2) + 6x^(−3) = 2/√x + 6/x³.

# Derivatives of trig, exponential and log functions {#elementary-derivatives}
group: derivative
tags: derivatives
source: os1
requires: derivative-rules

- (sin x)′ = cos x
- (cos x)′ = −sin x
- (tan x)′ = sec² x
- (sec x)′ = sec x tan x
- (eˣ)′ = eˣ, and (aˣ)′ = aˣ·ln a
- (ln x)′ = 1/x for x > 0, and (ln|x|)′ = 1/x
- (arcsin x)′ = 1/√(1 − x²)
- (arctan x)′ = 1/(1 + x²)

eˣ is the unique function (up to a constant multiple) equal to its own derivative. That's why **e** is the natural base.

?recall What are the derivatives of tan x, ln x and arctan x?
= sec² x; 1/x; 1/(1 + x²).

?apply Differentiate eˣ·cos x.
= eˣ cos x − eˣ sin x = eˣ(cos x − sin x).

?apply Differentiate 2ˣ.
= 2ˣ·ln 2.

# Chain rule {#chain-rule}
group: derivative
tags: derivatives, rules
source: 3b1b
requires: elementary-derivatives

For a composition: **(f(g(x)))′ = f′(g(x))·g′(x)**. Rates multiply through each layer: if y depends on u and u depends on x, then **dy/dx = dy/du · du/dx**.

Example: (sin(x²))′ = cos(x²)·2x. Example: (e^(3x))′ = 3e^(3x). Example: (√(1 + x³))′ = 3x² / (2√(1 + x³)).

?recall State the chain rule in Leibniz notation.
= dy/dx = (dy/du)(du/dx).

?apply Differentiate (3x² − 5)⁷.
= 7(3x² − 5)⁶·6x = 42x(3x² − 5)⁶.

?apply Differentiate ln(cos x).
= (1/cos x)·(−sin x) = −tan x.

# Implicit differentiation {#implicit}
tags: derivatives, techniques
source: pauls1
requires: chain-rule

When y is defined implicitly, as in x² + y² = 25, differentiate **both sides with respect to x**, treating y as a function of x. Every y-term picks up a factor **dy/dx** by the chain rule. Then solve for dy/dx.

Example: 2x + 2y·y′ = 0, so **y′ = −x/y**. At (3, 4) the slope is −3/4.

The same trick gives derivatives of inverse functions. From y = arcsin x we get sin y = x, so cos y·y′ = 1, and y′ = 1/√(1 − x²).

?recall Why does differentiating y² give 2y·dy/dx?
= y is a function of x, so the chain rule applies: d/dx[y²] = 2y·(dy/dx).

?apply Find dy/dx for x³ + y³ = 6xy.
= 3x² + 3y²y′ = 6y + 6xy′, so y′(3y² − 6x) = 6y − 3x², and y′ = (2y − x²)/(y² − 2x).

# Related rates {#related-rates}
tags: applications
source: os1
requires: implicit

When several quantities change over time and are linked by an equation, **differentiate the equation with respect to t**. Recipe:

1. Draw a picture and name the variables.
2. Write the equation that links them.
3. Differentiate with respect to t.
4. Plug in the values at that instant, *after* differentiating.

Example: a 10 ft ladder slides down a wall. x² + y² = 100, so 2x·x′ + 2y·y′ = 0. If x = 6 and x′ = 1 ft/s, then y = 8 and y′ = −6/8 = **−0.75 ft/s**.

?recall Why must you plug in numbers only after differentiating?
= The quantities are changing. Substituting first would freeze a variable into a constant, and its derivative would wrongly become zero.

?apply A spherical balloon's radius grows at 2 cm/s. How fast is the volume growing when r = 5 cm?
= V = (4/3)πr³, so V′ = 4πr²·r′ = 4π·25·2 = 200π cm³/s.

# Linear approximation {#linearization}
tags: applications, approximation
source: mit1801
requires: derivative-definition

Near x = a, a differentiable function looks like its tangent line:

**f(x) ≈ L(x) = f(a) + f′(a)(x − a)**

Written with differentials: **dy = f′(x) dx**. The approximation is good when x is close to a. It overestimates if f is concave down there and underestimates if f is concave up.

![The tangent line L(x) hugs √x near x = 4](media/calc/linear-approx.svg)

Example: √4.1 ≈ 2 + (1/4)(0.1) = **2.025** (the true value is 2.02485…).

?apply Approximate ∛(8.3) with a linearization.
= f(x) = x^(1/3) at a = 8: f(8) = 2 and f′(8) = (1/3)·8^(−2/3) = 1/12. So ∛8.3 ≈ 2 + 0.3/12 = 2.025.

?recall Write the linearization of f at a.
= L(x) = f(a) + f′(a)(x − a).

?explain Why does the tangent-line estimate of √4.1 come out slightly too big?
= √x is concave down, so its tangent line lies above the curve.

# Critical points and the first derivative test {#first-derivative-test}
group: curve-sketching
tags: applications, graphing
source: os1
requires: derivative-rules

f is **increasing** where f′ > 0 and **decreasing** where f′ < 0. **Critical points** are where f′ = 0 or f′ doesn't exist. They are the only interior candidates for local extrema (Fermat's theorem).

**First derivative test**: if f′ changes from + to − at c, f has a **local max** there; from − to +, a **local min**; no sign change, no extremum (e.g. x³ at 0).

**Closed interval method**: the absolute max and min of a continuous f on [a, b] occur at critical points or at the endpoints. Evaluate f at all of them.

![f(x) = x³ − 3x and its derivative: f′ = 0 exactly at the turning points](media/calc/derivative-graph.svg)

?recall Define a critical point.
= An interior point c where f′(c) = 0 or f′(c) does not exist.

?apply Find the absolute extrema of f(x) = x³ − 3x on [0, 2].
= f′ = 3x² − 3 = 0 at x = 1. f(0) = 0, f(1) = −2, f(2) = 2. Absolute min −2 at x = 1; absolute max 2 at x = 2.

?compare Does f′(c) = 0 guarantee an extremum at c?
= No. f(x) = x³ has f′(0) = 0, but f′ doesn't change sign there, so there's no max or min.

# Concavity and the second derivative test {#concavity}
group: curve-sketching
tags: applications, graphing
source: os1
requires: first-derivative-test

**f″ > 0**: concave up (cup-shaped, slopes increasing). **f″ < 0**: concave down. An **inflection point** is where the concavity changes.

**Second derivative test** at a critical point c with f′(c) = 0: f″(c) > 0 means a local **min**; f″(c) < 0 means a local **max**; f″(c) = 0 means the test is inconclusive.

![x³: concave down for x < 0, inflection at 0, concave up for x > 0](media/calc/concavity.svg)

?pretest A car's velocity is increasing. Is its position graph concave up or down?
= Concave up. Position″ = acceleration > 0.

?recall State the second derivative test.
= If f′(c) = 0 and f″(c) > 0, local min; if f″(c) < 0, local max; if f″(c) = 0, the test is inconclusive.

?apply Find the inflection points of f(x) = x⁴ − 4x³.
= f″ = 12x² − 24x = 12x(x − 2), which changes sign at x = 0 and x = 2. Both are inflection points.

?compare Why is f″(c) = 0 not enough to call c an inflection point?
= Concavity must actually change. f(x) = x⁴ has f″(0) = 0 but is concave up on both sides.

# Mean Value Theorem {#mvt}
tags: theory
source: mit1801
requires: continuity, derivative-definition

If f is continuous on [a, b] and differentiable on (a, b), there is some c in (a, b) with

**f′(c) = [f(b) − f(a)] / (b − a)**

At some instant, the instantaneous rate equals the average rate. **Rolle's theorem** is the special case f(a) = f(b), which gives f′(c) = 0.

![Somewhere, a tangent is parallel to the secant from a to b](media/calc/mvt.svg)

Consequences: if f′ = 0 on an interval, f is constant there; if f′ = g′, then f and g differ by a constant. This is why antiderivatives are unique up to + C.

?pretest You drive 120 miles in 2 hours. Must your speedometer have read exactly 60 mph at some moment?
= Yes. By the MVT, your instantaneous speed equalled the average speed, 60 mph, at least once.

?recall State the Mean Value Theorem with its hypotheses.
= If f is continuous on [a, b] and differentiable on (a, b), then f′(c) = (f(b) − f(a))/(b − a) for some c in (a, b).

?apply Why do two antiderivatives of the same function differ by a constant?
= Their difference has derivative 0 everywhere, and by the MVT a function with zero derivative on an interval is constant.

# Optimization {#optimization}
tags: applications
source: os1
requires: first-derivative-test

Recipe:

1. Name the quantity to maximize or minimize.
2. Use constraints to write it as a function of **one** variable, with its domain.
3. Find the critical points.
4. Compare them with the endpoints, or use the first or second derivative test.
5. Answer the question that was asked, with units.

Example: cut squares of side x from the corners of a 12 × 12 sheet and fold it into an open box. V(x) = x(12 − 2x)² on [0, 6]. V′(x) = (12 − 2x)(12 − 6x) = 0 at x = 2 (x = 6 gives V = 0). Maximum volume **V(2) = 128**.

![V(x) = x(12 − 2x)², peaking at x = 2](media/calc/optimization-box.svg)

?apply Find two positive numbers with sum 20 and the largest possible product.
= P = x(20 − x), so P′ = 20 − 2x = 0 at x = 10. The numbers are 10 and 10, with product 100.

?apply A rectangle with perimeter 40 has the largest area when it is what shape?
= A = x(20 − x), which peaks at x = 10: a 10 × 10 square, area 100.

?recall Why do you check the endpoints in an optimization problem?
= On a closed interval the absolute extremum can occur at an endpoint, where f′ need not be 0.

# L'Hôpital's rule {#lhopital}
tags: limits, techniques
source: pauls1
requires: derivative-rules, limit-techniques

For an **indeterminate form 0/0 or ∞/∞**: lim f/g = lim f′/g′, provided the right-hand limit exists. Other indeterminate forms (0·∞, ∞ − ∞, 1^∞, 0⁰, ∞⁰) must first be rewritten as a quotient, often by taking ln.

Examples: lim_{x→0} (eˣ − 1)/x = lim eˣ/1 = **1**. lim_{x→∞} x/eˣ = lim 1/eˣ = **0**, so exponentials beat polynomials. lim_{x→0⁺} x ln x = lim ln x/(1/x) = lim (1/x)/(−1/x²) = lim −x = **0**.

?recall When may you apply L'Hôpital's rule?
= Only when the limit has the form 0/0 or ±∞/±∞. Differentiate the top and bottom separately; this is not the quotient rule.

?apply Evaluate lim_{x→0} (1 − cos x)/x².
= 0/0 → sin x/(2x) → still 0/0 → cos x/2 → 1/2.

?apply Evaluate lim_{x→∞} (1 + 1/x)^x.
= Let y = (1 + 1/x)^x, so ln y = x ln(1 + 1/x) = ln(1 + 1/x)/(1/x), a 0/0 form. Applying L'Hôpital gives 1/(1 + 1/x) → 1. So ln y → 1, and y → e.

# Antiderivatives {#antiderivatives}
tags: integrals
source: os1
requires: elementary-derivatives, mvt

F is an **antiderivative** of f if F′ = f. The **indefinite integral** ∫f(x) dx = F(x) + C collects all of them. By the MVT they differ only by a constant.

- ∫xⁿ dx = xⁿ⁺¹/(n+1) + C for n ≠ −1, and ∫(1/x) dx = ln|x| + C
- ∫eˣ dx = eˣ + C
- ∫cos x dx = sin x + C, and ∫sin x dx = −cos x + C
- ∫sec² x dx = tan x + C
- ∫1/(1 + x²) dx = arctan x + C

An initial condition such as F(0) = 3 fixes C, which matters for motion problems: a(t) → v(t) → s(t).

?recall What is ∫xⁿ dx, and what is the exception?
= xⁿ⁺¹/(n+1) + C for n ≠ −1. For n = −1 it's ln|x| + C.

?apply A ball is thrown up at 20 m/s from height 5 m with a = −9.8 m/s². Find s(t).
= v(t) = −9.8t + 20 and s(t) = −4.9t² + 20t + 5.

# Riemann sums and the definite integral {#riemann-sums}
group: integral
tags: integrals
source: os1
requires: antiderivatives

To find the area under f on [a, b], split it into n strips of width Δx = (b − a)/n and add up rectangles: **Σ f(xᵢ) Δx**. The sample point xᵢ in each strip can be its left end, right end or midpoint. As n → ∞, the sum tends to the **definite integral**:

**∫ₐᵇ f(x) dx = lim_{n→∞} Σ f(xᵢ) Δx**

It is the **signed** area: regions below the axis count negatively. Properties: it is linear, swapping the limits flips the sign, and integrals over adjacent intervals add (a to b plus b to c equals a to c).

![Left Riemann sum with 6 rectangles under an increasing function](media/calc/riemann-sum.svg)

?pretest For an increasing function, will left-endpoint rectangles over- or under-estimate the area?
= Underestimate. Each rectangle uses the lowest value on its strip.

?recall Write the definite integral as a limit of Riemann sums.
= ∫ₐᵇ f(x) dx = lim_{n→∞} Σᵢ₌₁ⁿ f(xᵢ) Δx, with Δx = (b − a)/n and xᵢ a sample point in the i-th strip.

?apply Estimate ∫₀² x² dx with a right Riemann sum and n = 2.
= Δx = 1, sample points 1 and 2: 1·(1 + 4) = 5. The true value is 8/3 ≈ 2.67, so it's an overestimate.

# Fundamental Theorem of Calculus {#ftc}
group: integral
tags: integrals, theory
source: 3b1b
requires: riemann-sums

The theorem ties derivatives and integrals together:

- **Part 1**: if A(x) = ∫ₐˣ f(t) dt, then **A′(x) = f(x)**. The accumulated area grows at a rate equal to the current height.
- **Part 2**: if F′ = f, then **∫ₐᵇ f(x) dx = F(b) − F(a)**.

![The area function A(x) grows at rate f(x)](media/calc/ftc-accumulation.svg)

Example: ∫₀² x² dx = [x³/3]₀² = 8/3. With the chain rule: d/dx ∫₀^(x²) cos t dt = cos(x²)·2x.

?pretest An area function A(x) adds up the area under f from a to x. How fast does A grow at x?
= At rate f(x). Widening by dx adds a thin strip of area about f(x)·dx.

?recall State both parts of the Fundamental Theorem of Calculus.
= (1) d/dx ∫ₐˣ f(t) dt = f(x). (2) ∫ₐᵇ f(x) dx = F(b) − F(a) for any antiderivative F of f.

?apply Compute d/dx ∫₁^(sin x) e^(t²) dt.
= e^(sin² x)·cos x (FTC part 1 plus the chain rule).

?apply Evaluate ∫₀^π sin x dx.
= [−cos x]₀^π = −(−1) − (−1) = 2.

# Substitution (u-sub) {#u-substitution}
group: integral
tags: integrals, techniques
source: pauls1
requires: ftc, chain-rule

u-substitution is the chain rule run backwards: **∫f(g(x))·g′(x) dx = ∫f(u) du** with u = g(x). Look for an inner function whose derivative also appears, up to a constant.

Example: ∫2x·cos(x²) dx. Let u = x², du = 2x dx, giving ∫cos u du = **sin(x²) + C**.

For definite integrals, **change the limits** to u-values (or switch back to x before evaluating). ∫₀¹ x·e^(x²) dx with u = x² becomes (1/2)∫₀¹ eᵘ du = (e − 1)/2.

?recall What rule does u-substitution reverse?
= The chain rule.

?apply Evaluate ∫ x²(x³ + 1)⁵ dx.
= u = x³ + 1, du = 3x² dx, so (1/3)∫u⁵ du = (x³ + 1)⁶/18 + C.

?apply Evaluate ∫ tan x dx.
= tan x = sin x/cos x. Let u = cos x, du = −sin x dx: −∫du/u = −ln|cos x| + C = ln|sec x| + C.

# Newton's method {#newtons-method}
tags: applications, approximation
source: os1
requires: linearization

To solve f(x) = 0, replace f by its tangent line at the current guess and jump to where that line crosses zero:

**xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)**

Near a simple root it converges **quadratically**: the number of correct digits roughly doubles each step. It can fail if f′(xₙ) ≈ 0 or the starting guess is far off, where it may cycle or diverge.

Example, √2 as the root of x² − 2: xₙ₊₁ = xₙ − (xₙ² − 2)/(2xₙ). Starting at 1: 1 → 1.5 → 1.41667 → 1.414216…

?recall Write the Newton's method update.
= xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ).

?apply Do one Newton step for f(x) = x³ − 2x − 5 from x₀ = 2.
= f(2) = −1 and f′(2) = 3·4 − 2 = 10, so x₁ = 2 + 1/10 = 2.1.

?compare Newton's method versus bisection?
= Newton converges much faster (quadratically) but needs f′ and can diverge. Bisection needs only a sign change, always converges, but gains just one bit per step.
