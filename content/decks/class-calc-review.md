---
id: class-calc-review
title: Calculus Review: Strategies, Rules and the Calculus Behind DSP and ML
subject: My Classes
level: 5
track: My classes · Calculus review · OpenStax Calculus Volumes 1–3 and MIT OCW 18.01/18.02
description: A fast review of the whole calculus sequence, organized as decision strategies rather than topics — which limit technique, which derivative rule, which integration method, which series test — plus the pieces your other classes lean on: Taylor approximations, Euler's formula, orthogonality of sinusoids, partial derivatives, gradients, the multivariable chain rule and the Gaussian integral. Use Mathematics 2 and 3 (Calculus 1 and 2) for the full treatment.
---

## Resources
- os1 | [OpenStax Calculus Volume 1](https://openstax.org/details/books/calculus-volume-1) | OpenStax | book
- os2 | [OpenStax Calculus Volume 2](https://openstax.org/details/books/calculus-volume-2) | OpenStax | book
- os3 | [OpenStax Calculus Volume 3 (multivariable)](https://openstax.org/details/books/calculus-volume-3) | OpenStax | book
- ocw1801 | [MIT OCW 18.01SC Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/) | MIT OpenCourseWare | course
- ocw1802 | [MIT OCW 18.02SC Multivariable Calculus](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/) | MIT OpenCourseWare | course
- pauls | [Paul's Online Math Notes: Calculus I–III](https://tutorial.math.lamar.edu/) | Lamar University | site

# Exponentials, logarithms and their rules {#exp-log}
group: precalc
tags: review, precalculus
source: os1

Calculus constantly uses: e^(a+b) = e^a·e^b; ln(ab) = ln a + ln b; ln(a^k) = k·ln a; a^x = e^(x·ln a); and ln and e^x are inverses. **Change of base**: log_b x = ln x / ln b. Exponentials beat any polynomial as x → ∞, and logs grow slower than any positive power. These identities turn products into sums, which is why log-likelihoods and decibels are logs.

?apply Rewrite 2^x so that you can differentiate it.
= 2^x = e^(x ln 2), so d/dx 2^x = ln 2 · 2^x.

?recall Order these by growth as x → ∞: x¹⁰⁰, ln x, eˣ, x!.
= ln x ≪ x¹⁰⁰ ≪ eˣ ≪ x!.

# A strategy for evaluating limits {#limit-strategy}
group: limits
tags: review, limits
source: os1
requires: exp-log

Try in order: (1) **substitute** directly; if the result is a number, you're done. (2) If you get 0/0, **simplify**: factor and cancel, rationalize with a conjugate, or use a trig identity. (3) For x → ∞ with rational functions, **divide by the highest power** in the denominator. (4) For 0/0 or ∞/∞ that won't simplify, use **L'Hôpital's rule**. (5) Use the **squeeze theorem** for oscillating terms. Forms like 1^∞, 0^0 and ∞^0: take the log first, then the limit.

?apply lim (x → 2) (x² − 4)/(x − 2)?
= 0/0 at first; factor: (x − 2)(x + 2)/(x − 2) = x + 2 → 4.

?apply lim (x → ∞) (3x² + 1)/(5x² − x)?
= Divide by x²: (3 + 1/x²)/(5 − 1/x) → 3/5.

?apply lim (x → ∞) (1 + 1/x)^x?
= Take ln: x·ln(1 + 1/x) → 1 (by L'Hôpital or ln(1+u) ≈ u), so the limit is e.

# Key limits to know by heart {#key-limits}
group: limits
tags: review, limits
source: os1
requires: limit-strategy

**sin x / x → 1** as x → 0 (the basis of the derivative of sine and of the sinc function); (1 − cos x)/x → 0; (eˣ − 1)/x → 1; ln(1 + x)/x → 1; (1 + a/n)^n → e^a. And as x → ∞: x^k·e^(−x) → 0 for any k, and ln x / x^p → 0 for any p > 0.

?recall What is lim (x → 0) sin(3x)/x?
= 3: write it as 3·sin(3x)/(3x) → 3·1.

?explain Why does sin x / x → 1 matter for derivatives?
= It's exactly the limit that appears when you differentiate sin x from the definition, giving d/dx sin x = cos x.

# Derivative rules at a glance {#derivative-rules}
group: derivatives
tags: review, derivatives
source: os1

**Power**: (xⁿ)' = n·xⁿ⁻¹. **Product**: (fg)' = f'g + fg'. **Quotient**: (f/g)' = (f'g − fg')/g². **Chain**: (f(g(x)))' = f'(g(x))·g'(x). Table: (eˣ)' = eˣ; (ln x)' = 1/x; (sin x)' = cos x; (cos x)' = −sin x; (tan x)' = sec² x; (arctan x)' = 1/(1 + x²); (aˣ)' = ln a · aˣ. **Implicit differentiation**: differentiate both sides, treating y as y(x), then solve for y'. **Logarithmic differentiation** handles products of powers and things like x^x.

?apply Differentiate e^(−x²).
= Chain rule: −2x·e^(−x²).

?apply Differentiate x^x.
= ln y = x ln x → y'/y = ln x + 1 → y' = x^x (ln x + 1).

?apply Differentiate the sigmoid σ(x) = 1/(1 + e^(−x)).
= σ'(x) = e^(−x)/(1 + e^(−x))² = σ(x)(1 − σ(x)).

# Using derivatives: tangent lines, optimization and the MVT {#derivative-uses}
group: derivatives
tags: review, applications
source: os1
requires: derivative-rules

Tangent line at a: y = f(a) + f'(a)(x − a), which is also the **linear approximation**. **Optimization**: find critical points (f' = 0 or undefined), check endpoints, classify with the first or second derivative test (f'' > 0 → local minimum). **Mean Value Theorem**: if f is continuous on [a, b] and differentiable inside, some c has f'(c) = (f(b) − f(a))/(b − a). **Newton's method** iterates xₙ₊₁ = xₙ − f(xₙ)/f'(xₙ) to find roots.

?apply Find the minimum of f(x) = x² − 6x + 10.
= f'(x) = 2x − 6 = 0 → x = 3; f'' = 2 > 0, so a minimum, f(3) = 1.

?apply Use linear approximation to estimate √4.1.
= f(x) = √x at a = 4: 2 + (1/(2·2))·0.1 = 2.025 (true value ≈ 2.0248).

# The Fundamental Theorem of Calculus {#ftc}
group: integrals
tags: review, integrals
source: os1
requires: derivative-rules

**Part 1**: d/dx ∫ₐˣ f(t) dt = f(x): integrating then differentiating gives back the integrand (with the chain rule for variable limits: d/dx ∫ₐ^g(x) f = f(g(x))·g'(x)). **Part 2**: ∫ₐᵇ f(x) dx = F(b) − F(a) for any antiderivative F. A definite integral is a limit of Riemann sums: a signed area (area below the axis counts negative). Average value of f on [a, b] = (1/(b − a))·∫ₐᵇ f.

?apply d/dx ∫₀^(x²) cos t dt?
= cos(x²)·2x.

?apply Average value of sin x on [0, π]?
= (1/π)·∫₀^π sin x dx = (1/π)·2 = 2/π ≈ 0.64.

# Choosing an integration technique {#integration-strategy}
group: integrals
tags: review, integrals
source: os2
requires: ftc

A decision order: (1) **simplify** or use a table/basic rule; (2) **u-substitution** when the integrand contains a function and (a multiple of) its derivative; (3) **integration by parts** ∫u dv = uv − ∫v du for products like polynomial × exponential/trig, or logs (choose u with **LIATE**: Logs, Inverse trig, Algebraic, Trig, Exponential); (4) **trig identities / substitution** for √(a² − x²), √(a² + x²), √(x² − a²); (5) **partial fractions** for rational functions after polynomial division. Improper integrals: take a limit.

?apply ∫ x·eˣ dx?
= Parts with u = x, dv = eˣdx: x·eˣ − eˣ + C.

?apply ∫ 2x·cos(x²) dx?
= u = x², du = 2x dx: sin(x²) + C.

?apply ∫ 1/(x² − 1) dx?
= Partial fractions: ½(1/(x − 1) − 1/(x + 1)) → ½·ln|(x − 1)/(x + 1)| + C.

# Improper integrals and p-integrals {#improper-integrals}
group: integrals
tags: review, integrals
source: os2
requires: integration-strategy

An improper integral (infinite limit or a blow-up of the integrand) is defined as a limit of proper integrals; it **converges** if the limit is finite. Benchmarks: ∫₁^∞ 1/x^p dx converges iff **p > 1**; ∫₀¹ 1/x^p dx converges iff **p < 1**; ∫₀^∞ e^(−ax) dx = 1/a for a > 0. Compare unknown integrals with these (comparison test). Probability densities must integrate to 1, which is why these matter in statistics.

?apply Does ∫₁^∞ 1/x² dx converge?
= Yes: [−1/x]₁^∞ = 0 − (−1) = 1.

?recall For which p does ∫₁^∞ x^(−p) dx converge?
= p > 1. (At p = 1 it's ln x → ∞.)

# Choosing a series convergence test {#series-strategy}
group: series
tags: review, series
source: os2
requires: improper-integrals

Check in order: (1) **divergence test**: if aₙ ↛ 0, it diverges; (2) **geometric** Σarⁿ converges iff |r| < 1, to a/(1 − r); (3) **p-series** Σ1/nᵖ converges iff p > 1; (4) **comparison / limit comparison** with a known series for rational-like terms; (5) **ratio test** for factorials and exponentials (L < 1 converges, L = 1 inconclusive); (6) **root test** for nth powers; (7) **alternating series test** when signs alternate and |aₙ| decreases to 0; (8) **integral test** when aₙ = f(n) with f positive and decreasing. Absolute convergence implies convergence.

?apply Does Σ n/2ⁿ converge?
= Ratio test: (n+1)/2ⁿ⁺¹ · 2ⁿ/n → ½ < 1, so it converges.

?apply Does Σ (−1)ⁿ/n converge? Absolutely?
= It converges by the alternating series test (to −ln 2), but not absolutely, since Σ1/n diverges.

?explain Why can't the divergence test prove convergence?
= aₙ → 0 is necessary but not sufficient: the harmonic series has terms → 0 and still diverges.

# Taylor series you should know {#taylor-series}
group: series
tags: review, series
source: os2
requires: series-strategy, derivative-rules

f(x) = Σ f⁽ⁿ⁾(a)/n! · (x − a)ⁿ. Know these Maclaurin series: **eˣ** = Σ xⁿ/n!; **sin x** = x − x³/3! + x⁵/5! − …; **cos x** = 1 − x²/2! + x⁴/4! − …; **1/(1 − x)** = Σ xⁿ (|x| < 1); **ln(1 + x)** = x − x²/2 + x³/3 − … (|x| ≤ 1, x ≠ −1); **(1 + x)^k** ≈ 1 + kx for small x. The Lagrange remainder bounds the error: |R_n| ≤ M·|x − a|ⁿ⁺¹/(n + 1)!.

?apply Approximate e^0.1 with a second-order Taylor polynomial.
= 1 + 0.1 + 0.01/2 = 1.105 (true value ≈ 1.10517).

?apply What is the Maclaurin series of e^(−x²)?
= Substitute −x² into eˣ: Σ (−1)ⁿ x²ⁿ/n! = 1 − x² + x⁴/2 − x⁶/6 + ….

?explain Why is sin x ≈ x for small x?
= The Maclaurin series is x − x³/6 + …; for small x, the cubic and higher terms are negligible.

# Complex numbers and Euler's formula {#euler-formula}
group: dsp-calculus
tags: review, complex
source: os2
requires: taylor-series

**Euler's formula**: e^(iθ) = cos θ + i·sin θ, which follows from matching the Taylor series of eˣ, cos and sin. So cos θ = (e^(iθ) + e^(−iθ))/2 and sin θ = (e^(iθ) − e^(−iθ))/(2i). A complex number z = r·e^(iθ) has magnitude r and phase θ; multiplying multiplies magnitudes and adds phases. This is the language of phasors, the Fourier transform and filter frequency responses.

?recall Write cos θ in terms of complex exponentials.
= cos θ = (e^(iθ) + e^(−iθ))/2.

?apply What is e^(iπ)?
= cos π + i·sin π = −1.

?explain Why does multiplying by e^(iωt) shift a signal's frequency?
= Multiplying complex exponentials adds their exponents: e^(iω₁t)·e^(iω₂t) = e^(i(ω₁+ω₂)t).

# Orthogonality of sinusoids {#orthogonality}
group: dsp-calculus
tags: review, fourier
source: ocw1801
requires: euler-formula, integration-strategy

Over a full period, ∫₀^(2π) sin(mx)·sin(nx) dx = 0 when m ≠ n (π when m = n ≥ 1), likewise for cosines, and ∫₀^(2π) sin(mx)·cos(nx) dx = 0 always. In complex form, ∫₀^(2π) e^(imx)·e^(−inx) dx = 2π if m = n and 0 otherwise. This **orthogonality** is why Fourier coefficients can be read off one at a time by an inner product: integrate the signal against each basis function.

?apply ∫₀^(2π) sin²(x) dx?
= Using sin² x = (1 − cos 2x)/2: π.

?explain Why does orthogonality make Fourier coefficients easy to compute?
= Integrating the signal against one basis sinusoid kills every other component (their integrals are 0), leaving just that coefficient.

# Partial derivatives and the gradient {#gradient}
group: multivariable
tags: review, multivariable
source: os3
requires: derivative-rules

A **partial derivative** ∂f/∂x differentiates with respect to x while holding the other variables fixed. The **gradient** ∇f = (∂f/∂x₁, …, ∂f/∂xₙ) points in the direction of steepest increase, its length is that rate, and it is perpendicular to level curves. The **directional derivative** in unit direction u is ∇f · u. **Gradient descent** steps against it: x ← x − η·∇f(x). Critical points have ∇f = 0; the **Hessian** (second partials) classifies them.

?apply ∇f for f(x, y) = x²y + 3y?
= (2xy, x² + 3).

?explain Why does gradient descent move in the direction −∇f?
= The gradient points where f increases fastest, so the negative gradient is the direction of steepest local decrease.

# The multivariable chain rule and backpropagation {#multivariable-chain-rule}
group: multivariable
tags: review, multivariable
source: os3
requires: gradient

If z = f(x, y) with x = x(t) and y = y(t), then dz/dt = (∂f/∂x)·(dx/dt) + (∂f/∂y)·(dy/dt): sum the effect of every path from t to z. For vector functions, **Jacobians** multiply. **Backpropagation** is this rule applied systematically through a computation graph, from the loss back to each parameter, reusing intermediate results (reverse-mode automatic differentiation).

?apply z = x²y with x = cos t, y = sin t. Find dz/dt.
= 2xy·(−sin t) + x²·cos t = −2 cos t sin² t + cos³ t.

?explain Why does backprop sum gradients when a variable feeds into several later nodes?
= The multivariable chain rule adds the contributions along every path from that variable to the loss.

# Double integrals and the Gaussian integral {#double-integrals}
group: multivariable
tags: review, multivariable
source: os3
requires: gradient, improper-integrals

A **double integral** ∬_R f dA adds f over a region; **Fubini** lets you integrate one variable at a time over rectangles. Change to **polar coordinates** with dA = r dr dθ for circular regions. The classic payoff is the **Gaussian integral**: square it, switch to polar, get ∫_(−∞)^∞ e^(−x²) dx = **√π**. That's where the normal density's 1/√(2πσ²) factor comes from.

?recall Why does dA become r dr dθ in polar coordinates?
= A small polar patch has radial side dr and arc side r·dθ, so its area is r dr dθ (the Jacobian is r).

?apply ∫_(−∞)^∞ e^(−x²/2) dx?
= Substitute x = √2·u: √2·√π = √(2π).
