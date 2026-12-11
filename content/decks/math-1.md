---
id: math-1
title: Mathematics 1: Algebra, Functions & Trigonometry
subject: Mathematics
level: 1
start: paused
track: Mathematics · Level 1 · Precalculus foundations
description: Everything calculus assumes — number systems, algebraic manipulation, equations and inequalities, functions and their transformations, polynomials and rational functions, exponentials and logarithms, trigonometry, complex numbers, sequences and series, and conic sections. Follows OpenStax Precalculus 2e.
---

## Resources
- osprecalc | [OpenStax Precalculus 2e](https://openstax.org/details/books/precalculus-2e) | Open textbook | book
- oscollegealg | [OpenStax College Algebra 2e](https://openstax.org/details/books/college-algebra-2e) | Open textbook | book
- khanprecalc | [Khan Academy: Precalculus](https://www.khanacademy.org/math/precalculus) | Khan Academy | course
- paulsalg | [Paul's Online Notes: Algebra & Trig Review](https://tutorial.math.lamar.edu/Extras/AlgebraTrigReview/AlgebraTrigIntro.aspx) | Lamar University | notes

# Number systems and arithmetic laws {#numbers}
group: algebra
tags: numbers
source: oscollegealg

ℕ (natural) ⊂ ℤ (integers) ⊂ ℚ (rationals: p/q, terminating or repeating decimals) ⊂ ℝ (reals, including **irrationals** like √2, π, e) ⊂ ℂ (complex).

Laws: commutative, associative, **distributive** a(b + c) = ab + ac. Order of operations (PEMDAS). Fractions: a/b + c/d = (ad + bc)/bd; dividing = multiplying by the reciprocal. **Absolute value** |x| = distance from 0.

Exponent rules: aᵐaⁿ = aᵐ⁺ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁻ⁿ = 1/aⁿ; a⁰ = 1; **a^{m/n} = ⁿ√(aᵐ)**. Scientific notation for very large/small numbers.

?apply Simplify (8x⁶)^{2/3}.
= 8^{2/3} x^{4} = 4x⁴.

?recall Is 0.272727… rational? Write it as a fraction.
= Yes (repeating). x = 0.2727…, 100x − x = 27 → x = 27/99 = 3/11.

# Polynomials and factoring {#factoring}
group: algebra
tags: polynomials
source: oscollegealg
requires: numbers

Key patterns:
- **Difference of squares** a² − b² = (a − b)(a + b).
- **Perfect squares** (a ± b)² = a² ± 2ab + b².
- **Sum/difference of cubes** a³ ± b³ = (a ± b)(a² ∓ ab + b²).
- Trinomials x² + bx + c: find two numbers with product c and sum b. For ax² + bx + c use the **ac method**.
- Always factor out the **GCF** first; try **grouping** for four terms.

Factoring solves equations (zero-product property) and simplifies rational expressions.

?apply Factor 2x² + 7x + 3.
= ac = 6; 6 and 1 sum to 7: 2x² + 6x + x + 3 = (2x + 1)(x + 3).

?apply Factor x³ − 27.
= (x − 3)(x² + 3x + 9).

# Linear equations, lines and inequalities {#linear}
group: algebra
tags: linear, graphs
source: osprecalc
requires: numbers

A line: **slope m = Δy/Δx**; forms y = mx + b (slope-intercept), y − y₁ = m(x − x₁) (point-slope), Ax + By = C (standard). **Parallel**: equal slopes; **perpendicular**: slopes are negative reciprocals (m₁m₂ = −1).

Linear inequalities: solve like equations but **flip the sign when multiplying or dividing by a negative**. Absolute value: |x − a| < r ⇔ a − r < x < a + r; |x − a| > r ⇔ x < a − r or x > a + r. Systems of two linear equations: substitution or elimination.

?apply Find the line through (1, 2) perpendicular to y = 3x − 5.
= Slope −1/3: y − 2 = −⅓(x − 1), i.e. y = −x/3 + 7/3.

?apply Solve |2x − 3| ≤ 5.
= −5 ≤ 2x − 3 ≤ 5 → −1 ≤ x ≤ 4.

# Quadratic equations {#quadratics}
group: algebra
tags: quadratics
source: oscollegealg
requires: factoring

Solve ax² + bx + c = 0 by factoring, **completing the square**, or the **quadratic formula x = (−b ± √(b² − 4ac)) / 2a**. The **discriminant** Δ = b² − 4ac: > 0 two real roots, = 0 one repeated, < 0 two complex conjugates.

Vertex form y = a(x − h)² + k: vertex (h, k), with h = −b/2a. Parabola opens up if a > 0. **Vieta's formulas**: sum of roots −b/a, product c/a.

?apply Solve x² − 6x + 2 = 0 by completing the square.
= (x − 3)² = 7 → x = 3 ± √7.

?apply Find the vertex of y = 2x² − 8x + 3.
= h = 8/4 = 2, k = 8 − 16 + 3 = −5: vertex (2, −5).

# Functions: domain, range and composition {#functions}
group: functions
tags: functions
source: osprecalc
requires: linear

A **function** assigns exactly one output to each input (vertical line test). **Domain**: allowed inputs (avoid dividing by 0, even roots of negatives, logs of non-positives). **Range**: outputs.

- **Composition** (f ∘ g)(x) = f(g(x)).
- **Inverse** f⁻¹ undoes f: f(f⁻¹(x)) = x; exists if f is **one-to-one** (horizontal line test). Graph is the reflection across y = x. Find it by swapping x and y and solving.
- **Even** f(−x) = f(x) (symmetric about y-axis); **odd** f(−x) = −f(x) (symmetric about origin).
- Piecewise functions; increasing/decreasing intervals; average rate of change (f(b) − f(a))/(b − a).

?apply Find the domain of f(x) = √(x − 2)/(x − 5).
= x ≥ 2 and x ≠ 5: [2, 5) ∪ (5, ∞).

?apply Find the inverse of f(x) = (2x + 1)/(x − 3).
= y(x − 3) = 2x + 1 → x(y − 2) = 3y + 1 → f⁻¹(x) = (3x + 1)/(x − 2).

# Transformations of graphs {#transformations}
group: functions
tags: functions, graphs
source: khanprecalc
requires: functions

From y = f(x):
- **f(x) + k**: shift up k. **f(x − h)**: shift **right** h (opposite of the sign).
- **a·f(x)**: vertical stretch by a (reflect over x-axis if a < 0).
- **f(bx)**: horizontal compression by b (reflect over y-axis if b < 0).
- Order: horizontal shifts/scales act on x inside; vertical on the output.

Know the parent graphs: x, x², x³, √x, |x|, 1/x, eˣ, ln x, sin x.

?apply Describe y = −2(x + 3)² + 1 relative to y = x².
= Shift left 3, stretch vertically by 2, reflect over the x-axis, shift up 1. Vertex (−3, 1), opens down.

?explain Why does f(x − 2) shift the graph right, not left?
= The output that f gave at x now appears at x + 2: you need a bigger input to reach the same value.

# Polynomial functions {#polynomial-functions}
group: functions
tags: polynomials
source: osprecalc
requires: quadratics, transformations

**End behaviour** set by the leading term: even degree both ends same direction; odd degree opposite. A degree-n polynomial has at most n real roots and n − 1 turning points.

- **Multiplicity**: odd → graph crosses the axis; even → touches and turns.
- **Remainder theorem**: p(a) = remainder of p ÷ (x − a). **Factor theorem**: (x − a) is a factor ⇔ p(a) = 0.
- **Rational root theorem**: rational roots are ±(factors of constant)/(factors of leading coefficient).
- **Synthetic division** divides by (x − a) quickly.
- **Fundamental theorem of algebra**: exactly n complex roots counted with multiplicity; complex roots of real polynomials come in conjugate pairs.

?apply Find all roots of x³ − 6x² + 11x − 6.
= Try x = 1: 1 − 6 + 11 − 6 = 0. Divide: x² − 5x + 6 = (x − 2)(x − 3). Roots 1, 2, 3.

?recall What does a root of multiplicity 2 look like on the graph?
= The graph touches the x-axis and turns back (doesn't cross).

# Rational functions {#rational-functions}
group: functions
tags: rational functions, asymptotes
source: osprecalc
requires: polynomial-functions

f(x) = p(x)/q(x). Reduce first; common factors give **holes**.
- **Vertical asymptotes** at remaining zeros of q.
- **Horizontal asymptote**: deg p < deg q → y = 0; equal → ratio of leading coefficients; deg p = deg q + 1 → **slant asymptote** (from polynomial division); larger → none.
- Solve rational inequalities with a **sign chart** using zeros of numerator and denominator.
- Partial fractions (reverse of adding fractions) are used heavily in integration.

?apply Find the asymptotes and holes of f(x) = (x² − 1)/(x² − x − 2).
= = (x − 1)(x + 1)/((x − 2)(x + 1)): hole at x = −1 (y = 2/3), vertical asymptote x = 2, horizontal y = 1.

?apply Solve (x − 3)/(x + 1) ≥ 0.
= Critical points −1, 3. Sign chart: x < −1 or x ≥ 3.

# Exponential functions {#exponentials}
group: exp-log
tags: exponentials
source: osprecalc
requires: transformations

f(x) = abˣ (b > 0, b ≠ 1): growth if b > 1, decay if 0 < b < 1. Horizontal asymptote y = 0.

- **Compound interest** A = P(1 + r/n)^{nt}; continuous: **A = Pe^{rt}**.
- **e ≈ 2.71828** = lim (1 + 1/n)ⁿ: the natural base.
- **Exponential growth/decay** N(t) = N₀e^{kt}; doubling time ln2/k; half-life ln2/|k|.
- Exponential growth eventually beats any polynomial.

?apply $1000 at 6% compounded continuously for 10 years?
= 1000e^{0.6} ≈ $1822.

?apply A population doubles every 25 years. Write N(t) and find k.
= N = N₀ 2^{t/25} = N₀e^{kt} with k = ln2/25 ≈ 0.0277 per year.

# Logarithms {#logarithms}
group: exp-log
tags: logarithms
source: oscollegealg
requires: exponentials

**log_b x = y ⇔ bʸ = x**. Logs are inverses of exponentials; domain x > 0. ln = log_e; log = log₁₀.

Laws: **log(xy) = log x + log y**; log(x/y) = log x − log y; **log(xᵖ) = p log x**; change of base **log_b x = ln x / ln b**. log_b 1 = 0, log_b b = 1.

Solving: exponential equations by taking logs; log equations by exponentiating (check domain!). Log scales: pH, decibels, Richter magnitude, octaves.

?apply Solve 3^{2x−1} = 20.
= (2x − 1) ln 3 = ln 20 → x = (ln20/ln3 + 1)/2 ≈ (2.727 + 1)/2 ≈ 1.86.

?apply Solve log₂(x) + log₂(x − 2) = 3.
= log₂(x(x − 2)) = 3 → x² − 2x − 8 = 0 → x = 4 or −2; only x = 4 is in the domain.

# Angles and the unit circle {#unit-circle}
group: trig
tags: trigonometry
source: osprecalc
requires: functions

**Radians**: angle = arc length / radius; 180° = π rad. Arc length s = rθ; sector area ½r²θ.

On the **unit circle**, the point at angle θ is **(cos θ, sin θ)**; tan θ = sin θ/cos θ. Key values:

| θ | 0 | π/6 | π/4 | π/3 | π/2 |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | √2/2 | √3/2 | 1 |
| cos | 1 | √3/2 | √2/2 | 1/2 | 0 |

Signs by quadrant: **All Students Take Calculus** (I: all positive; II: sin; III: tan; IV: cos). **Reference angles** reduce any angle to the first quadrant. Reciprocal functions: csc, sec, cot.

?apply Find sin(5π/6), cos(4π/3) and tan(7π/4).
= sin(5π/6) = 1/2; cos(4π/3) = −1/2; tan(7π/4) = −1.

?recall Convert 225° to radians.
= 225 × π/180 = 5π/4.

# Right-triangle trigonometry and laws of sines and cosines {#triangles}
group: trig
tags: trigonometry, geometry
source: khanprecalc
requires: unit-circle

Right triangle: **SOH CAH TOA**; Pythagorean theorem a² + b² = c². Special triangles 30-60-90 (1 : √3 : 2) and 45-45-90 (1 : 1 : √2).

Any triangle:
- **Law of sines**: a/sin A = b/sin B = c/sin C (beware the ambiguous SSA case).
- **Law of cosines**: c² = a² + b² − 2ab cos C (generalizes Pythagoras; use for SAS and SSS).
- Area = ½ab sin C; Heron's formula from three sides.

?apply A ladder 5 m long makes a 70° angle with the ground. How high does it reach?
= 5 sin 70° ≈ 4.70 m.

?apply Two sides 7 and 10 with included angle 60°. Find the third side.
= c² = 49 + 100 − 2(70)(0.5) = 79 → c ≈ 8.89.

# Graphs of trigonometric functions {#trig-graphs}
group: trig
tags: trigonometry, graphs
source: osprecalc
requires: unit-circle, transformations

y = A sin(B(x − C)) + D: **amplitude |A|**, **period 2π/B**, **phase shift C**, vertical shift D (midline). Cosine is sine shifted left by π/2. tan has period π and vertical asymptotes at odd multiples of π/2.

**Inverse trig functions** with restricted ranges: arcsin, arccos ([0, π]), arctan ((−π/2, π/2)). Sinusoids model tides, daylight hours, AC current, sound.

?apply Give amplitude, period and phase shift of y = 3 sin(2x − π).
= 3 sin(2(x − π/2)): amplitude 3, period π, shift right π/2.

?recall Why is the range of arcsin restricted to [−π/2, π/2]?
= Sine isn't one-to-one; restricting to an interval where it is (and covers all outputs from −1 to 1) makes the inverse a function.

# Trigonometric identities and equations {#trig-identities}
group: trig
tags: trigonometry, identities
source: paulsalg
requires: trig-graphs

- **Pythagorean**: sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = csc²θ.
- **Sum/difference**: sin(a ± b) = sin a cos b ± cos a sin b; cos(a ± b) = cos a cos b ∓ sin a sin b.
- **Double angle**: sin 2θ = 2 sin θ cos θ; cos 2θ = cos²θ − sin²θ = 1 − 2sin²θ = 2cos²θ − 1.
- **Power reduction / half angle**: sin²θ = (1 − cos 2θ)/2; cos²θ = (1 + cos 2θ)/2.
- Even/odd: cos(−θ) = cos θ, sin(−θ) = −sin θ.

Solve trig equations by isolating, using identities, and listing **all** solutions (add 2πn or πn).

?apply Solve 2 sin²x − sin x − 1 = 0 on [0, 2π).
= (2 sin x + 1)(sin x − 1) = 0 → sin x = 1 (x = π/2) or sin x = −½ (x = 7π/6, 11π/6).

?apply Find cos 15° exactly.
= cos(45° − 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4.

# Complex numbers and polar form {#complex}
group: advanced
tags: complex numbers
source: osprecalc
requires: trig-identities, quadratics

i² = −1; z = a + bi. Add componentwise; multiply with FOIL; divide by multiplying by the **conjugate** a − bi. |z| = √(a² + b²).

**Polar form**: z = r(cos θ + i sin θ) = **re^{iθ}** (Euler's formula). Multiplying multiplies moduli and **adds angles**. **De Moivre**: zⁿ = rⁿ(cos nθ + i sin nθ). The n-th **roots of unity** are e^{2πik/n}, equally spaced on the unit circle. **e^{iπ} + 1 = 0.**

?apply Compute (1 + i)⁸.
= 1 + i = √2 e^{iπ/4}; (√2)⁸ e^{2πi} = 16.

?apply Divide (3 + 4i)/(1 − 2i).
= Multiply by (1 + 2i)/(1 + 2i): (3 + 6i + 4i − 8)/5 = (−5 + 10i)/5 = −1 + 2i.

# Systems, matrices and partial fractions {#systems}
group: advanced
tags: systems
source: oscollegealg
requires: linear, rational-functions

Systems of equations in 2–3 variables: substitution, elimination, matrices (row reduction), determinants (Cramer's rule). **Nonlinear systems** (line and circle, two parabolas): substitute and solve; can have several intersections.

**Partial fraction decomposition**: write p(x)/q(x) (proper) as a sum of simpler fractions, one per factor of q: A/(x − a) for linear factors, (Ax + B)/(x² + bx + c) for irreducible quadratics, repeated factors get each power.

?apply Decompose 5x/((x − 1)(x + 4)).
= A/(x − 1) + B/(x + 4): 5x = A(x + 4) + B(x − 1). x = 1 → A = 1; x = −4 → B = 4.

?apply Solve y = x² and y = x + 2.
= x² − x − 2 = 0 → x = 2 or −1: points (2, 4) and (−1, 1).

# Sequences, series and the binomial theorem {#sequences-series}
group: advanced
tags: sequences, series
source: osprecalc
requires: exponentials

- **Arithmetic**: aₙ = a₁ + (n − 1)d; sum Sₙ = n(a₁ + aₙ)/2.
- **Geometric**: aₙ = a₁rⁿ⁻¹; Sₙ = a₁(1 − rⁿ)/(1 − r); infinite sum **a₁/(1 − r) if |r| < 1**.
- **Sigma notation** and induction.
- **Binomial theorem**: (a + b)ⁿ = Σ C(n, k) a^{n−k}bᵏ, with **C(n, k) = n!/(k!(n − k)!)** (Pascal's triangle).
- Counting basics: permutations P(n, k) = n!/(n − k)!, combinations C(n, k).

?apply Sum 3 + 6 + 12 + … + 3·2⁹.
= Geometric, 10 terms: 3(2¹⁰ − 1)/(2 − 1) = 3069.

?apply Find the coefficient of x³ in (2x − 1)⁵.
= C(5, 3)(2x)³(−1)² = 10 × 8 = 80.

?apply Convert 0.999… to a fraction using a geometric series.
= 9/10 + 9/100 + … = (9/10)/(1 − 1/10) = 1.

# Conic sections {#conics}
group: advanced
tags: conics, geometry
source: osprecalc
requires: quadratics, transformations

Slices of a cone:
- **Circle** (x − h)² + (y − k)² = r².
- **Parabola** (x − h)² = 4p(y − k): focus distance p from vertex; reflectors focus parallel rays.
- **Ellipse** (x − h)²/a² + (y − k)²/b² = 1: sum of distances to two foci constant (= 2a); c² = a² − b²; eccentricity e = c/a. Planetary orbits.
- **Hyperbola** x²/a² − y²/b² = 1: difference of distances constant; asymptotes y = ±(b/a)x; c² = a² + b².

Identify a general conic by completing the square (or by the discriminant B² − 4AC: < 0 ellipse, = 0 parabola, > 0 hyperbola).

?apply Find the centre and radius of x² + y² − 4x + 6y − 3 = 0.
= (x − 2)² + (y + 3)² = 16: centre (2, −3), radius 4.

?apply Find the foci of x²/25 + y²/9 = 1.
= c² = 25 − 9 = 16 → c = 4: foci (±4, 0).

# Vectors and parametric equations {#vectors-parametric}
group: advanced
tags: vectors, parametric
source: osprecalc
requires: triangles, trig-graphs

**Vectors** in the plane: magnitude and direction; components ⟨a, b⟩ = ‖v‖⟨cos θ, sin θ⟩; dot product u·v = ‖u‖‖v‖cos θ; used for forces, velocities, navigation.

**Parametric equations** x = f(t), y = g(t) trace curves with direction and timing (projectile x = v₀cos θ t, y = v₀ sin θ t − ½gt²; circle x = cos t, y = sin t). Eliminate the parameter to get a Cartesian equation.

**Polar coordinates** (r, θ): x = r cos θ, y = r sin θ, r² = x² + y². Curves like r = 1 + cos θ (cardioid) and r = cos 3θ (rose).

?apply Eliminate t: x = 2 + 3t, y = 1 − t.
= t = 1 − y → x = 2 + 3(1 − y) → x + 3y = 5.

?apply Convert r = 4 sin θ to Cartesian form.
= r² = 4r sin θ → x² + y² = 4y → x² + (y − 2)² = 4 (a circle).
