---
id: calculus-2
title: Mathematics 3: Calculus 2
subject: Mathematics
level: 3
track: Mathematics · Single-variable calculus
description: Applications of integration (with 3D solids of revolution), integration techniques, improper integrals, differential equations, sequences and series, Taylor series, parametric and polar curves — following OpenStax Calculus Vol. 2.
---

## Resources
- os2 | [OpenStax Calculus Volume 2](https://openstax.org/details/books/calculus-volume-2) | Open textbook | book
- mit1801 | [MIT 18.01SC Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/) | MIT OpenCourseWare | course
- pauls2 | [Paul's Online Notes: Calculus II](https://tutorial.math.lamar.edu/Classes/CalcII/CalcII.aspx) | Lamar University | notes
- 3b1b | [3Blue1Brown: Essence of Calculus (Taylor series)](https://www.3blue1brown.com/topics/calculus) | 3Blue1Brown | video

# Area between curves {#area-between}
group: integral-apps
tags: applications, integrals
source: os2
requires: calculus-1/ftc

If f(x) ≥ g(x) on [a, b], the area between them is **∫ₐᵇ (f(x) − g(x)) dx**, **top minus bottom**. Find a and b where the curves intersect. If the curves cross inside the interval, split it there, or integrate |f − g|. Sometimes it's easier to slice horizontally: ∫ (right − left) dy.

![Between y = x and y = x² on [0, 1]](media/calc/area-between.svg)

Example: ∫₀¹ (x − x²) dx = 1/2 − 1/3 = **1/6**.

?pretest Which is on top on [0, 1], y = x or y = x²?
= y = x. For 0 < x < 1, squaring makes a number smaller.

?apply Find the area between y = 4 − x² and y = 0.
= The intersections are x = ±2. ∫₋₂² (4 − x²) dx = [4x − x³/3]₋₂² = (8 − 8/3)·2 = 32/3.

?recall Write the formula for the area between curves.
= ∫ₐᵇ (top − bottom) dx, between the intersection points, splitting wherever the curves cross.

# Volumes: disks and washers {#disk-washer}
group: volume
tags: applications, integrals, volume
source: os2
requires: area-between

Rotating a region about the x-axis makes a solid whose cross-sections are disks. Each slice is a thin cylinder of volume **π·r²·dx**:

**V = ∫ₐᵇ π f(x)² dx** (disk method)

If the region has a hole, so it sits between an outer curve f and an inner curve g, the slices are **washers**:

**V = ∫ₐᵇ π (f(x)² − g(x)²) dx** (outer² − inner², *not* (outer − inner)²)

Drag the slider to move one slice through the solid:

::3d revolution f=sqrt(x) a=0 b=4 method=disk

Rotating y = √x on [0, 4] gives V = π∫₀⁴ x dx = **8π**.

::3d revolution f=x g=x^2 a=0 b=1 method=washer

Rotating the region between y = x and y = x² gives V = π∫₀¹ (x² − x⁴) dx = π(1/3 − 1/5) = **2π/15**.

?pretest A disk-shaped slice of radius r and thickness dx: what is its volume?
= π·r²·dx (a short cylinder).

?recall Write the washer-method formula.
= V = ∫ₐᵇ π (R(x)² − r(x)²) dx, with R the outer radius and r the inner radius.

?apply Find the volume when y = x² on [0, 1] is rotated about the x-axis.
= π∫₀¹ x⁴ dx = π/5.

?compare Why is the washer area π(R² − r²) and not π(R − r)²?
= A washer is a big disk minus a small disk: πR² − πr². (R − r)² would be the area of something else entirely.

# Volumes: cylindrical shells {#shells}
group: volume
tags: applications, integrals, volume
source: os2
requires: disk-washer

To rotate a region about the **y-axis** while still integrating in x, slice it into vertical strips. Each strip sweeps out a thin **cylindrical shell** with radius x, height f(x) and thickness dx. Unrolled, a shell is a slab of size 2πx × f(x) × dx:

**V = ∫ₐᵇ 2π x f(x) dx**

::3d revolution f=2x-x^2 a=0 b=2 method=shell

Rotating y = 2x − x² about the y-axis: V = 2π∫₀² x(2x − x²) dx = 2π(16/3 − 4) = **8π/3**. With washers you would have to solve y = 2x − x² for x, which is awkward. Shells avoid that.

?recall Write the shell-method formula for rotating about the y-axis.
= V = ∫ₐᵇ 2π·x·f(x) dx (circumference × height × thickness).

?compare When are shells easier than washers?
= When the axis of rotation is parallel to the slicing direction you'd naturally use, for example rotating y = f(x) about the y-axis, where washers would require solving for x in terms of y.

?apply Use shells to find the volume when the region under y = x² on [0, 2] is rotated about the y-axis.
= 2π∫₀² x·x² dx = 2π·[x⁴/4]₀² = 2π·4 = 8π.

# Arc length {#arc-length}
group: integral-apps
tags: applications, integrals
source: os2
requires: area-between

Approximate the curve by short straight segments. Each has length √(Δx² + Δy²) = √(1 + (Δy/Δx)²)·Δx. In the limit:

**L = ∫ₐᵇ √(1 + f′(x)²) dx**

![Chords approximating a curve; the limit is the arc length](media/calc/arc-length.svg)

Example: y = (2/3)x^(3/2) on [0, 3] has f′ = √x, so L = ∫₀³ √(1 + x) dx = (2/3)(1 + x)^(3/2) evaluated from 0 to 3, which is (2/3)(8 − 1) = **14/3**.

?recall Write the arc length formula for y = f(x).
= L = ∫ₐᵇ √(1 + (f′(x))²) dx.

?explain Where does the square root in the arc length formula come from?
= From Pythagoras: a tiny piece of curve has length √(dx² + dy²) = √(1 + (dy/dx)²) dx.

# Integration by parts {#integration-by-parts}
group: techniques
tags: integrals, techniques
source: pauls2
requires: calculus-1/u-substitution

This is the product rule run backwards: **∫u dv = uv − ∫v du**.

Choose u to be something that gets simpler when differentiated. The **LIATE** order is a guide: Logs, Inverse trig, Algebraic, Trig, Exponential.

- ∫x eˣ dx: u = x, dv = eˣ dx → x eˣ − ∫eˣ dx = **eˣ(x − 1) + C**.
- ∫ln x dx: u = ln x, dv = dx → **x ln x − x + C**.
- ∫eˣ sin x dx: apply parts twice until the original integral reappears, then solve for it: **eˣ(sin x − cos x)/2 + C**.

?recall State the integration by parts formula.
= ∫u dv = uv − ∫v du.

?apply Evaluate ∫x cos x dx.
= u = x, dv = cos x dx: x sin x − ∫sin x dx = x sin x + cos x + C.

?apply Evaluate ∫arctan x dx.
= u = arctan x, dv = dx: x arctan x − ∫x/(1 + x²) dx = x arctan x − (1/2)ln(1 + x²) + C.

# Trigonometric integrals {#trig-integrals}
group: techniques
tags: integrals, techniques, trig
source: pauls2
requires: integration-by-parts

For **∫sinᵐx cosⁿx dx**:

- If one power is **odd**, save one factor of it for du and convert the rest with sin² + cos² = 1. Example: ∫sin³x dx = ∫(1 − cos²x) sin x dx = **−cos x + cos³x/3 + C**.
- If both powers are **even**, use the half-angle identities sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2. Example: ∫sin²x dx = **x/2 − sin(2x)/4 + C**.

Powers of tan and sec work the same way, using sec² = 1 + tan² and the facts (tan x)′ = sec²x and (sec x)′ = sec x tan x.

?apply Evaluate ∫cos²x dx.
= ∫(1 + cos 2x)/2 dx = x/2 + sin(2x)/4 + C.

?apply Evaluate ∫sin²x cos x dx.
= u = sin x: ∫u² du = sin³x/3 + C.

?recall Which identities handle even powers of sine and cosine?
= The half-angle identities: sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2.

# Trigonometric substitution {#trig-substitution}
group: techniques
tags: integrals, techniques, trig
source: os2
requires: trig-integrals

Radicals of quadratics turn into trig functions:

- √(a² − x²): let **x = a sin θ**, so the radical becomes a cos θ.
- √(a² + x²): let **x = a tan θ**, so the radical becomes a sec θ.
- √(x² − a²): let **x = a sec θ**, so the radical becomes a tan θ.

Integrate in θ, then convert back to x using a right triangle.

Example: ∫₋₁¹ √(1 − x²) dx with x = sin θ becomes ∫₋π/₂^π/₂ cos²θ dθ = **π/2**, the area of a half unit disk, as it should be.

?recall Which substitution handles √(a² + x²)?
= x = a tan θ, because 1 + tan²θ = sec²θ.

?apply Evaluate ∫ dx/√(4 − x²).
= x = 2 sin θ, dx = 2cos θ dθ: ∫dθ = θ + C = arcsin(x/2) + C.

# Partial fractions {#partial-fractions}
group: techniques
tags: integrals, techniques
source: pauls2
requires: calculus-1/u-substitution

To integrate a rational function P(x)/Q(x):

1. If deg P ≥ deg Q, first do polynomial **long division**.
2. Factor Q.
3. Write the fraction as a sum of simple pieces: **A/(x − r)** for each linear factor, A/(x − r) + B/(x − r)² + … for repeated factors, and (Ax + B)/(x² + bx + c) for irreducible quadratics.
4. Solve for the constants, by plugging in roots or matching coefficients.

Example: (3x + 5)/((x + 1)(x + 2)) = 2/(x + 1) + 1/(x + 2), so the integral is **2 ln|x + 1| + ln|x + 2| + C**.

?apply Decompose 1/(x² − 1) and integrate.
= 1/((x − 1)(x + 1)) = (1/2)/(x − 1) − (1/2)/(x + 1). The integral is (1/2)ln|(x − 1)/(x + 1)| + C.

?recall What must you do first if the numerator's degree is at least the denominator's?
= Polynomial long division, leaving a proper fraction to decompose.

# Improper integrals {#improper-integrals}
tags: integrals
source: os2
requires: calculus-1/ftc

An integral is **improper** if a limit is infinite or the integrand blows up inside the interval. Define it as a limit: ∫₁^∞ f dx = lim_{t→∞} ∫₁ᵗ f dx. It **converges** if that limit is finite.

**p-integrals**:

- ∫₁^∞ dx/xᵖ converges **iff p > 1** (to 1/(p − 1)).
- ∫₀¹ dx/xᵖ converges **iff p < 1**.

![1/x² has finite area out to infinity; 1/x does not](media/calc/improper-integral.svg)

**Comparison**: if 0 ≤ f ≤ g and ∫g converges, so does ∫f. If ∫f diverges, so does ∫g.

?pretest Does the area under 1/x from 1 to infinity come out finite?
= No. ∫₁ᵗ dx/x = ln t → ∞, so the area is infinite.

?apply Evaluate ∫₀¹ dx/√x.
= lim_{s→0⁺} [2√x]ₛ¹ = 2 − 0 = 2. It converges, because p = 1/2 < 1.

?recall For which p does ∫₁^∞ 1/xᵖ dx converge?
= p > 1.

# Differential equations and slope fields {#slope-fields}
group: odes
tags: differential-equations
source: os2
requires: calculus-1/antiderivatives

A **differential equation** relates a function to its derivatives; a **solution** is a function that satisfies it. For **y′ = F(x, y)**, a **slope field** draws a short segment of slope F(x, y) at grid points. Solution curves follow the segments, and an initial condition y(x₀) = y₀ picks out one curve.

![Slope field of y′ = y − x with several solutions y = x + 1 + Ceˣ](media/calc/slope-field.svg)

**Euler's method** steps along the field: yₙ₊₁ = yₙ + F(xₙ, yₙ)·h.

?recall What does a slope field show?
= At each point (x, y), a short line segment with the slope y′ = F(x, y) that a solution through that point must have.

?apply Do one Euler step for y′ = x + y, y(0) = 1, with h = 0.1.
= y₁ = 1 + (0 + 1)(0.1) = 1.1.

?apply Verify that y = x + 1 + Ceˣ solves y′ = y − x.
= y′ = 1 + Ceˣ, and y − x = 1 + Ceˣ. They match.

# Separable equations and exponential models {#separable-odes}
group: odes
tags: differential-equations, modelling
source: os2
requires: slope-fields

If **dy/dx = g(x)·h(y)**, separate the variables and integrate: **∫dy/h(y) = ∫g(x) dx**.

- **Exponential growth or decay**: y′ = ky gives y = y₀e^(kt).
- **Newton's law of cooling**: T′ = −k(T − Tₐ) gives T = Tₐ + (T₀ − Tₐ)e^(−kt).
- **Logistic growth**: P′ = rP(1 − P/K) is S-shaped and levels off at the carrying capacity K.

Example: dy/dx = xy with y(0) = 2. Then ln|y| = x²/2 + C, so **y = 2e^(x²/2)**.

?recall How do you solve dy/dx = g(x)h(y)?
= Separate: ∫dy/h(y) = ∫g(x) dx. Integrate both sides, then use the initial condition to find C.

?apply A culture doubles every 3 hours. Write P(t).
= P(t) = P₀·2^(t/3) = P₀e^((ln 2/3)t).

?compare Exponential versus logistic growth?
= Exponential (P′ = rP) grows without bound. Logistic (P′ = rP(1 − P/K)) grows almost exponentially at first, then slows and approaches the carrying capacity K.

# Sequences {#sequences}
group: series-basics
tags: sequences
source: os2
requires: calculus-1/limits-infinity

A sequence (aₙ) **converges** to L if aₙ → L as n → ∞. Limit laws, the squeeze theorem and L'Hôpital's rule (applied to the matching function f(x)) all carry over.

**Monotone convergence theorem**: a sequence that is monotone and bounded converges.

Useful limits:

- (1 + 1/n)ⁿ → e
- n^(1/n) → 1
- rⁿ → 0 if |r| < 1
- ln n ≪ nᵖ ≪ bⁿ ≪ n! ≪ nⁿ (each grows much more slowly than the next)

?recall State the monotone convergence theorem.
= Every bounded, monotone sequence converges.

?apply Find lim n²/eⁿ.
= 0. Exponentials outgrow polynomials (apply L'Hôpital twice to x²/eˣ).

?compare What is the difference between a sequence and a series?
= A sequence is a list a₁, a₂, …. A series is the sum a₁ + a₂ + …, defined as the limit of its partial sums.

# Series and the geometric series {#geometric-series}
group: series-basics
tags: series
source: os2
requires: sequences

A series Σaₙ **converges** if its **partial sums** Sₙ = a₁ + … + aₙ approach a finite limit.

**Geometric series**: Σₙ₌₀^∞ a·rⁿ = **a/(1 − r)** when |r| < 1, and it diverges otherwise.

**Divergence test**: if aₙ does not → 0, the series diverges. The converse is **false**: 1/n → 0, but the harmonic series Σ1/n diverges.

![Partial sums of 1/2 + 1/4 + 1/8 + … approach 1](media/calc/geometric-series.svg)

Example: 0.999… = 9/10 + 9/100 + … = (9/10)/(1 − 1/10) = **1**.

?pretest Does 1/2 + 1/4 + 1/8 + … add up to something finite?
= Yes, to 1. Each term covers half the remaining gap to 1.

?recall When does a geometric series converge, and to what?
= When |r| < 1. Σₙ₌₀^∞ arⁿ = a/(1 − r).

?apply Sum Σₙ₌₁^∞ 3·(2/5)ⁿ.
= First term 3·(2/5) = 6/5, ratio 2/5: (6/5)/(3/5) = 2.

?compare If aₙ → 0, must Σaₙ converge?
= No. The harmonic series Σ1/n diverges even though 1/n → 0. The divergence test can only show divergence.

# Integral test and p-series {#integral-test}
group: series-tests
tags: series, tests
source: os2
requires: geometric-series, improper-integrals

If f is positive, continuous and decreasing with f(n) = aₙ, then **Σaₙ and ∫₁^∞ f(x) dx converge or diverge together**. Each term is a rectangle of width 1 that sits above or below the curve.

![Rectangles of area 1/n sit above 1/x, so Σ1/n ≥ ∫₁^∞ dx/x = ∞](media/calc/integral-test.svg)

**p-series**: Σ1/nᵖ converges **iff p > 1**. For example, Σ1/n² = π²/6, but the harmonic series (p = 1) diverges.

?recall For which p does Σ1/nᵖ converge?
= p > 1.

?apply Does Σ 1/(n ln n) (n ≥ 2) converge?
= No. ∫₂^∞ dx/(x ln x) = lim ln(ln x) = ∞, so it diverges by the integral test.

# Comparison tests {#comparison-tests}
group: series-tests
tags: series, tests
source: pauls2
requires: integral-test

For series with **positive terms**:

- **Direct comparison**: if 0 ≤ aₙ ≤ bₙ and Σbₙ converges, then Σaₙ converges. If Σaₙ diverges, then Σbₙ diverges.
- **Limit comparison**: if lim aₙ/bₙ = c with 0 < c < ∞, the two series behave the same.

Compare with something whose behavior you know, usually a p-series or a geometric series, found by keeping the dominant terms. Example: Σ(n + 1)/(n³ + 2) behaves like Σn/n³ = Σ1/n², so it converges.

?apply Does Σ 1/(2n − 1) converge?
= No. Limit-compare with 1/n: the ratio → 1/2, and Σ1/n diverges.

?apply Does Σ 1/(n² + 1) converge?
= Yes. 1/(n² + 1) < 1/n², and Σ1/n² converges.

?compare Direct comparison versus limit comparison: when is the limit version handier?
= When the inequality goes the wrong way or is messy to prove. Example: 1/(n² − 1) > 1/n², but limit comparison with 1/n² still works.

# Ratio and root tests {#ratio-test}
group: series-tests
tags: series, tests
source: os2
requires: geometric-series

**Ratio test**: let L = lim |aₙ₊₁/aₙ|. If **L < 1** the series converges absolutely; if **L > 1** it diverges; if **L = 1** the test says nothing.

**Root test**: the same, using L = lim |aₙ|^(1/n).

These are best for **factorials and exponentials**. They always fail (L = 1) on p-series and other rational functions of n.

Example: Σ2ⁿ/n! has ratio 2/(n + 1) → 0, so it converges (to e² − 1).

?recall State the ratio test.
= L = lim|aₙ₊₁/aₙ|. L < 1: absolutely convergent. L > 1: divergent. L = 1: inconclusive.

?apply Does Σ n!/nⁿ converge?
= The ratio is (n/(n + 1))ⁿ → 1/e < 1, so it converges.

?apply What does the ratio test say about Σ1/n²?
= Nothing. L = 1 (inconclusive), even though the series converges. Use the p-series test instead.

# Alternating series {#alternating-series}
group: series-tests
tags: series, tests
source: os2
requires: geometric-series

**Alternating series test**: if bₙ > 0 is **decreasing** and **bₙ → 0**, then Σ(−1)ⁿ⁺¹bₙ converges.

The partial sums zigzag above and below the limit S, so the **error is at most the first omitted term**: |S − Sₙ| ≤ bₙ₊₁.

![1 − 1/2 + 1/3 − … zigzags in on ln 2](media/calc/alternating-series.svg)

?recall What are the two conditions of the alternating series test?
= The terms bₙ decrease and tend to 0.

?apply How many terms of 1 − 1/2 + 1/3 − … guarantee an error below 0.01?
= You need bₙ₊₁ = 1/(n + 1) < 0.01, so n ≥ 100 terms.

# Absolute and conditional convergence {#absolute-convergence}
group: series-tests
tags: series
source: pauls2
requires: alternating-series, integral-test

Σaₙ is **absolutely convergent** if Σ|aₙ| converges, and that implies Σaₙ converges. It is **conditionally convergent** if Σaₙ converges but Σ|aₙ| does not.

The alternating harmonic series 1 − 1/2 + 1/3 − … is conditionally convergent. Its absolute version is the harmonic series.

**Riemann rearrangement theorem**: a conditionally convergent series can be reordered to sum to **any** real number, or to diverge. Absolutely convergent series have the same sum in every order.

?recall Define absolute and conditional convergence.
= Absolute: Σ|aₙ| converges. Conditional: Σaₙ converges but Σ|aₙ| diverges.

?apply Classify Σ (−1)ⁿ/n².
= Absolutely convergent, because Σ1/n² converges.

?apply Classify Σ (−1)ⁿ/√n.
= Conditionally convergent. It converges by the alternating series test, but Σ1/√n diverges (p = 1/2).

# Power series {#power-series}
group: power-series
tags: series, power-series
source: os2
requires: ratio-test, absolute-convergence

A **power series** Σcₙ(x − a)ⁿ converges on an interval centered at a, with **radius R**. Inside |x − a| < R it converges absolutely; outside it diverges. Find R with the ratio test, then **check both endpoints separately**.

Within the radius you can **differentiate and integrate term by term**. Starting from 1/(1 − x) = Σxⁿ (|x| < 1):

- substituting −x and integrating gives ln(1 + x) = x − x²/2 + x³/3 − …
- substituting −x² and integrating gives arctan x = x − x³/3 + x⁵/5 − …

?apply Find the interval of convergence of Σ xⁿ/n.
= Ratio test: |x| < 1, so R = 1. At x = 1 it's harmonic and diverges; at x = −1 it's alternating harmonic and converges. Interval: [−1, 1).

?recall How do you find a power series' radius of convergence?
= Apply the ratio (or root) test to |cₙ(x − a)ⁿ| and solve L < 1 for |x − a|. Then test the endpoints separately.

?apply Find a power series for 1/(1 + x²).
= Substitute −x² into 1/(1 − u): Σ(−1)ⁿx²ⁿ = 1 − x² + x⁴ − …, for |x| < 1.

# Taylor and Maclaurin series {#taylor-series}
group: power-series
tags: series, power-series, approximation
source: 3b1b
requires: power-series

The power series that matches every derivative of f at a is

**f(x) = Σ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ**

At a = 0 it's called a **Maclaurin series**. The ones to know:

- eˣ = Σ xⁿ/n! = 1 + x + x²/2! + x³/3! + …
- sin x = x − x³/3! + x⁵/5! − …
- cos x = 1 − x²/2! + x⁴/4! − …
- 1/(1 − x) = 1 + x + x² + … (|x| < 1)

The first three converge for every x. Truncating gives the **Taylor polynomial** Tₙ, which gets more accurate as you add terms.

![Taylor polynomials T₁, T₃, T₅, T₉ hugging sin x over a widening range](media/calc/taylor-sin.svg)

?pretest Guess the first two nonzero terms of the series for sin x near 0.
= x − x³/6. Near 0, sin x ≈ x, and the cubic term corrects the curve-back.

?recall Write the Maclaurin series of eˣ, sin x and cos x.
= eˣ = Σxⁿ/n!. sin x = Σ(−1)ⁿx²ⁿ⁺¹/(2n+1)!. cos x = Σ(−1)ⁿx²ⁿ/(2n)!.

?apply Use series to find lim_{x→0} (sin x − x)/x³.
= sin x − x = −x³/6 + x⁵/120 − …, so the ratio → −1/6.

?apply Write the Maclaurin series of e^(−x²).
= Substitute −x² into eᵘ: Σ(−1)ⁿx²ⁿ/n! = 1 − x² + x⁴/2 − x⁶/6 + …

# Taylor's remainder and error bounds {#taylor-error}
group: power-series
tags: series, approximation
source: pauls2
requires: taylor-series

**Lagrange remainder**: f(x) − Tₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n+1)! · (x − a)ⁿ⁺¹ for some c between a and x. So if |f⁽ⁿ⁺¹⁾| ≤ M on that interval,

**|Rₙ(x)| ≤ M·|x − a|ⁿ⁺¹/(n + 1)!**

Example: e ≈ T₃(1) = 1 + 1 + 1/2 + 1/6 ≈ 2.6667. The bound is e^c/4! ≤ 3/24 = 0.125; the actual error is ≈ 0.052. For alternating series such as sin x, you can also use the "first omitted term" bound.

?recall State the Taylor remainder bound.
= |Rₙ(x)| ≤ M|x − a|ⁿ⁺¹/(n + 1)!, where M bounds |f⁽ⁿ⁺¹⁾| between a and x.

?apply Bound the error of sin(0.1) ≈ 0.1 − 0.1³/6.
= The next nonzero term is x⁵/5!, so the error is ≤ 0.1⁵/120 ≈ 8.3 × 10⁻⁸.

# Parametric curves {#parametric}
group: curves
tags: parametric, curves
source: os2
requires: arc-length, calculus-1/chain-rule

A **parametric curve** gives both coordinates in terms of a parameter t: (x(t), y(t)).

- Slope: **dy/dx = (dy/dt)/(dx/dt)**.
- Arc length: **∫ √(x′(t)² + y′(t)²) dt**.
- Area under the curve: ∫ y dx = ∫ y(t)·x′(t) dt.

The **cycloid** is the path of a point on a rolling wheel of radius 1: x = t − sin t, y = 1 − cos t. One arch has length **8** and encloses area **3π**.

![The cycloid traced by a point on a rolling wheel](media/calc/cycloid.svg)

?recall How do you get dy/dx for a parametric curve?
= dy/dx = (dy/dt)/(dx/dt), wherever dx/dt ≠ 0.

?apply Find the slope of x = t², y = t³ at t = 1.
= dy/dx = 3t²/(2t) = 3t/2, which is 3/2 at t = 1.

?apply Find the arc length of x = cos t, y = sin t for 0 ≤ t ≤ 2π.
= √(sin²t + cos²t) = 1, so the length is ∫₀^(2π) dt = 2π (the circumference of the unit circle).

# Polar coordinates {#polar}
group: curves
tags: polar, curves
source: os2
requires: parametric

A point is located by its distance **r** from the origin and its angle **θ**. Converting: x = r cos θ, y = r sin θ, r² = x² + y², tan θ = y/x.

The **area** swept by r = f(θ) is made of thin wedges of area ½r² dθ:

**A = ½ ∫ r² dθ**

![The cardioid r = 1 + cos θ and the four-petal rose r = cos 2θ](media/calc/polar-curves.svg)

Examples: the cardioid r = 1 + cos θ has area ½∫₀^(2π) (1 + cos θ)² dθ = **3π/2**. The rose r = cos 2θ has 4 petals with total area **π/2**.

?recall Write the polar area formula.
= A = ½∫ₐᵇ r² dθ.

?apply Convert r = 2 sin θ to Cartesian form.
= Multiply by r: r² = 2r sin θ, so x² + y² = 2y, which is the circle x² + (y − 1)² = 1.

?apply Find the area inside r = 2 (one full turn).
= ½∫₀^(2π) 4 dθ = 4π, which matches π·2².
