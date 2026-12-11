---
id: math-3
title: Mathematics 4: Multivariable Calculus & Differential Equations
subject: Mathematics
level: 4
start: paused
track: Mathematics · Level 4 · Calculus 3 and ODEs
description: Calculus in several variables — vectors and space curves, partial derivatives, gradients, optimization and Lagrange multipliers, multiple integrals, vector fields, line and surface integrals and the theorems of Green, Stokes and Gauss — then ordinary differential equations through Laplace transforms, systems and an introduction to PDEs. Follows OpenStax Calculus Vol. 3, MIT 18.02 and 18.03.
---

## Resources
- oscalc3 | [OpenStax Calculus Volume 3](https://openstax.org/details/books/calculus-volume-3) | Open textbook | book
- mit1802 | [MIT 18.02SC Multivariable Calculus](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/) | MIT OpenCourseWare | course
- mit1803 | [MIT 18.03SC Differential Equations](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/) | MIT OpenCourseWare | course
- paulscalc3 | [Paul's Online Notes: Calculus III and Differential Equations](https://tutorial.math.lamar.edu/) | Lamar University | notes
- 3b1bde | [3Blue1Brown: Differential equations](https://www.3blue1brown.com/topics/differential-equations) | 3Blue1Brown | video

# Vectors, lines and planes in space {#space}
group: geometry
tags: vectors, 3D
source: oscalc3
requires: calculus-1/limits

In ℝ³: dot product a·b = |a||b|cos θ (projections, work); **cross product a × b** ⟂ both, |a × b| = area of the parallelogram (torque, normals).

- **Line** through P with direction v: r(t) = P + tv.
- **Plane** through P with normal n: n·(r − P) = 0, i.e. ax + by + cz = d with n = ⟨a, b, c⟩.
- Distance from point Q to a plane: |n·(Q − P)|/|n|.
- **Quadric surfaces**: ellipsoids, paraboloids, hyperboloids, cones, cylinders.

?apply Find the plane through (1, 0, 0), (0, 1, 0), (0, 0, 1).
= Normal = (−1, 1, 0) × (−1, 0, 1) = (1, 1, 1): x + y + z = 1.

?recall How do you get a vector normal to a plane containing vectors u and v?
= Take their cross product u × v.

# Vector-valued functions and motion {#space-curves}
group: geometry
tags: curves, motion
source: mit1802
requires: space, calculus-2/parametric

r(t) = ⟨x(t), y(t), z(t)⟩ traces a curve. **Velocity** v = r′(t) (tangent), speed |v|, **acceleration** a = r″(t). Arc length L = ∫|r′(t)| dt.

**Unit tangent** T = r′/|r′|; **curvature** κ = |dT/ds| = |r′ × r″|/|r′|³ (a circle of radius R has κ = 1/R). Acceleration splits into **tangential** (change of speed) and **normal** κ|v|² (change of direction) components.

?apply Find the speed of r(t) = ⟨cos t, sin t, t⟩ (a helix) and its arc length for one turn.
= r′ = ⟨−sin t, cos t, 1⟩, speed √2; one turn (0 to 2π): 2π√2.

?recall What is the curvature of a circle of radius R?
= 1/R.

# Partial derivatives {#partials}
group: differential
tags: partial derivatives
source: oscalc3
requires: space, calculus-1/chain-rule

For f(x, y): **∂f/∂x** treats y as a constant (slope in the x-direction). Notation fₓ, f_y; second partials fₓₓ, fₓᵧ. **Clairaut**: fₓᵧ = fᵧₓ when continuous.

Limits in several variables must agree along **every** path (check two paths to disprove). **Level curves** f(x, y) = c form contour maps.

**Tangent plane** at (a, b): z = f(a, b) + fₓ(a, b)(x − a) + fᵧ(a, b)(y − b); the basis of **linear approximation** and differentials df = fₓdx + fᵧdy.

?apply f(x, y) = x²y³ + sin(xy). Find fₓ and fᵧ.
= fₓ = 2xy³ + y cos(xy); fᵧ = 3x²y² + x cos(xy).

?apply Show lim_{(x,y)→(0,0)} xy/(x² + y²) doesn't exist.
= Along y = 0 it is 0; along y = x it is 1/2. Different values, so no limit.

# Chain rule and implicit differentiation {#multivariable-chain}
group: differential
tags: chain rule
source: mit1802
requires: partials

If z = f(x, y) with x = x(t), y = y(t): **dz/dt = fₓ dx/dt + fᵧ dy/dt**. With two parameters, each partial follows a tree diagram: ∂z/∂s = fₓ ∂x/∂s + fᵧ ∂y/∂s. In matrix form: the Jacobian of a composition is the product of Jacobians.

**Implicit**: if F(x, y) = 0 defines y(x), then **dy/dx = −Fₓ/Fᵧ**; for F(x, y, z) = 0, ∂z/∂x = −Fₓ/F_z.

?apply z = x² + y², x = cos t, y = sin t. Find dz/dt.
= 2x(−sin t) + 2y(cos t) = 0 (z = 1 always, consistent).

?apply Find dy/dx for x³ + y³ = 6xy.
= F = x³ + y³ − 6xy: dy/dx = −(3x² − 6y)/(3y² − 6x) = (2y − x²)/(y² − 2x).

# Gradient and directional derivatives {#gradient}
group: differential
tags: gradient
source: oscalc3
requires: multivariable-chain

**∇f = ⟨fₓ, fᵧ, f_z⟩**. The **directional derivative** in unit direction u: **D_uf = ∇f·u**.

- ∇f points in the direction of **steepest ascent**, with rate |∇f|; −∇f is steepest descent (gradient descent in ML).
- ∇f is **perpendicular to level curves/surfaces**: tangent plane to F(x, y, z) = c has normal ∇F.

?apply f = x² + 3xy at (1, 2): find the gradient and the rate of change toward (3, 5).
= ∇f = (2x + 3y, 3x) = (8, 3). Direction (2, 3)/√13: D = (16 + 9)/√13 = 25/√13 ≈ 6.9.

?apply Tangent plane to x² + y² + z² = 9 at (2, 2, 1)?
= Normal ∇F = (4, 4, 2): 4(x − 2) + 4(y − 2) + 2(z − 1) = 0, i.e. 2x + 2y + z = 9.

# Optimization: critical points and the second-derivative test {#optimization-mv}
group: differential
tags: optimization
source: paulscalc3
requires: gradient

Critical points where **∇f = 0** (or undefined). **Second-derivative test**: D = fₓₓfᵧᵧ − fₓᵧ² at the point:
- D > 0, fₓₓ > 0: local **minimum**; D > 0, fₓₓ < 0: local **maximum**;
- D < 0: **saddle point**; D = 0: inconclusive.

(D is the determinant of the **Hessian**; in general, the Hessian's eigenvalues decide.)

On a closed bounded region, absolute extrema exist (extreme value theorem): check interior critical points **and** the boundary.

?apply Classify the critical points of f = x³ − 3x + y².
= ∇f = (3x² − 3, 2y) = 0 → (±1, 0). fₓₓ = 6x, fᵧᵧ = 2, fₓᵧ = 0. At (1, 0): D = 12 > 0, min. At (−1, 0): D = −12, saddle.

?explain What does a saddle point look like?
= The function curves up in one direction and down in another (like a mountain pass), so it's neither max nor min.

# Lagrange multipliers {#lagrange}
group: differential
tags: optimization, constraints
source: mit1802
requires: optimization-mv

To optimize f subject to g = c: at the optimum the level curve of f is **tangent** to the constraint, so **∇f = λ∇g**, together with g = c. Two constraints: ∇f = λ∇g + µ∇h. λ measures how much the optimum changes per unit change in c (shadow price).

?apply Maximize f = xy on x + y = 10.
= (y, x) = λ(1, 1) → x = y = 5; max 25.

?apply Find the point on x + 2y + 2z = 9 closest to the origin.
= Minimize x² + y² + z²: (2x, 2y, 2z) = λ(1, 2, 2) → (x, y, z) = t(1, 2, 2); 9t = 9 → (1, 2, 2), distance 3.

# Double integrals {#double-integrals}
group: integration
tags: integration
source: oscalc3
requires: partials, calculus-1/ftc

∬_R f dA = volume under z = f over R. Compute as **iterated integrals**; **Fubini**: order can be swapped on rectangles (and with care on general regions: redraw the region and its bounds).

- Type I region: a ≤ x ≤ b, g₁(x) ≤ y ≤ g₂(x).
- **Polar coordinates**: **dA = r dr dθ** (don't forget the r). Ideal for circles, rings, sectors.
- Applications: area (f = 1), mass with density, centre of mass, moments of inertia, probability with joint densities.

?apply Evaluate ∫₀¹ ∫₀ˣ 2y dy dx.
= Inner: x². Outer: ∫₀¹ x² dx = 1/3.

?apply Use polar coordinates for ∬ e^{−(x²+y²)} dA over the whole plane.
= ∫₀^{2π} ∫₀^∞ e^{−r²} r dr dθ = 2π × ½ = π (so ∫ e^{−x²} dx = √π).

# Triple integrals and change of variables {#triple-integrals}
group: integration
tags: integration, coordinates
source: mit1802
requires: double-integrals

∭ f dV in rectangular, **cylindrical** (dV = r dz dr dθ) or **spherical** coordinates (x = ρ sin φ cos θ, y = ρ sin φ sin θ, z = ρ cos φ; **dV = ρ² sin φ dρ dφ dθ**).

General **change of variables**: dA = |∂(x, y)/∂(u, v)| du dv, the absolute value of the **Jacobian determinant**: how the map scales area locally.

?apply Volume of a sphere of radius R in spherical coordinates.
= ∫₀^{2π}∫₀^π∫₀^R ρ² sin φ dρ dφ dθ = (R³/3)(2)(2π) = 4πR³/3.

?recall What is the Jacobian for polar coordinates, and why?
= r: a small polar rectangle has sides dr and r dθ, so its area is r dr dθ.

# Vector fields, line integrals and conservative fields {#line-integrals}
group: vector-calculus
tags: vector fields
source: oscalc3
requires: gradient, space-curves

A **vector field** F assigns a vector to each point (wind, force, flow). **Line integral (work)**: **∫_C F·dr = ∫ F(r(t))·r′(t) dt**.

**Conservative fields**: F = ∇f (f is a **potential**). Then **∫_C F·dr = f(end) − f(start)** (fundamental theorem for line integrals), independent of path; zero around closed loops. Test in 2D (simply connected domain): **∂P/∂y = ∂Q/∂x**; in 3D: **curl F = 0**. Gravity and electrostatic forces are conservative; friction isn't.

?apply F = ⟨2xy, x²⟩. Is it conservative? Find ∫ F·dr from (0, 0) to (1, 2).
= ∂(2xy)/∂y = 2x = ∂(x²)/∂x, so yes; f = x²y; answer f(1, 2) − f(0, 0) = 2.

?explain Why is the work done by a conservative force around a closed loop zero?
= It equals the potential difference between endpoints, which are the same point.

# Divergence and curl {#div-curl}
group: vector-calculus
tags: vector fields
source: mit1802
requires: line-integrals

With ∇ = ⟨∂/∂x, ∂/∂y, ∂/∂z⟩:
- **Divergence** div F = ∇·F: net outflow per unit volume (sources > 0, sinks < 0). Incompressible flow: div F = 0.
- **Curl** curl F = ∇ × F: local rotation (axis and twice the angular speed of a tiny paddle wheel). Irrotational: curl F = 0.
- Identities: **curl(∇f) = 0**; **div(curl F) = 0**. **Laplacian** ∇²f = div(∇f) (heat, waves, electrostatics).

?apply Compute div and curl of F = ⟨−y, x, 0⟩.
= div = 0; curl = ⟨0, 0, 2⟩ (rigid rotation about the z-axis).

?recall Why is curl of a gradient always zero?
= Mixed partials are equal (Clairaut), so every component (∂²f/∂y∂z − ∂²f/∂z∂y, …) cancels.

# Green's, Stokes' and the divergence theorem {#big-theorems}
group: vector-calculus
tags: vector calculus, theorems
source: oscalc3
requires: div-curl, triple-integrals

All say: **the integral of a derivative over a region = the integral of the function over its boundary** (generalizing the FTC).

- **Green's theorem** (plane): ∮_C P dx + Q dy = ∬_D (∂Q/∂x − ∂P/∂y) dA, C counterclockwise. Area = ½∮(x dy − y dx).
- **Stokes' theorem**: ∮_C F·dr = ∬_S (curl F)·dS (circulation around the edge = total curl through any surface it bounds).
- **Divergence (Gauss) theorem**: ∯_S F·dS = ∭_E div F dV (flux out of a closed surface = total divergence inside).

These turn into Maxwell's equations in integral/differential form, conservation laws, and fluid mechanics.

?apply Use Green's theorem to find ∮ (−y dx + x dy) around the unit circle.
= ∬(1 − (−1)) dA = 2 × π = 2π.

?apply Find the outward flux of F = ⟨x, y, z⟩ through the sphere of radius 2.
= div F = 3; flux = 3 × (4/3)π(8) = 32π.

# First-order ODEs {#first-order-odes}
group: odes
tags: differential equations
source: mit1803
requires: calculus-2/separable-odes

- **Separable**: dy/dx = g(x)h(y) → ∫dy/h = ∫g dx.
- **Linear**: y′ + p(x)y = q(x). Multiply by the **integrating factor µ = e^{∫p dx}**: (µy)′ = µq.
- **Exact**: M dx + N dy = 0 with M_y = N_x; solution F(x, y) = C where F_x = M, F_y = N.
- **Autonomous** y′ = f(y): equilibria where f(y) = 0; stability from the sign of f′ (phase line). Logistic growth.
- **Existence and uniqueness** (Picard): if f and ∂f/∂y are continuous near the initial point, there is a unique local solution.
- Numerical: **Euler's method** y_{n+1} = yₙ + h f(xₙ, yₙ).

?apply Solve y′ + 2y = 4, y(0) = 0.
= µ = e^{2x}: (e^{2x}y)′ = 4e^{2x} → e^{2x}y = 2e^{2x} + C; C = −2. y = 2 − 2e^{−2x}.

?recall What does the phase line of y′ = y(1 − y) tell you about the equilibria?
= y = 0 is unstable (solutions move away), y = 1 is stable (solutions approach it).

# Second-order linear ODEs {#second-order}
group: odes
tags: differential equations
source: mit1803
requires: first-order-odes, math-1/complex

ay″ + by′ + cy = 0: try y = e^{rt} → **characteristic equation ar² + br + c = 0**.
- Two real roots: y = C₁e^{r₁t} + C₂e^{r₂t}.
- Repeated root: y = (C₁ + C₂t)e^{rt}.
- Complex roots α ± βi: **y = e^{αt}(C₁ cos βt + C₂ sin βt)**.

Spring–mass–damper my″ + by′ + ky = 0: **overdamped**, **critically damped**, **underdamped** (oscillates with decaying amplitude).

Nonhomogeneous: y = y_h + y_p, with y_p by **undetermined coefficients** (guess the forcing's form; multiply by t if it duplicates y_h) or **variation of parameters**. Forcing at the natural frequency gives **resonance** (amplitude grows like t).

?apply Solve y″ + 4y = 0, y(0) = 1, y′(0) = 0.
= r = ±2i: y = C₁cos 2t + C₂ sin 2t; y = cos 2t.

?apply Find a particular solution of y″ − y = e^{2t}.
= Try Ae^{2t}: 4A − A = 1 → A = 1/3, y_p = e^{2t}/3.

# Laplace transforms {#laplace}
group: odes
tags: differential equations, transforms
source: paulscalc3
requires: second-order

**L{f}(s) = ∫₀^∞ e^{−st} f(t) dt** turns linear ODEs with initial conditions into algebra.

Key pairs: L{1} = 1/s; L{eᵃᵗ} = 1/(s − a); L{tⁿ} = n!/sⁿ⁺¹; L{sin bt} = b/(s² + b²); L{cos bt} = s/(s² + b²).
Rules: **L{y′} = sY − y(0)**; **L{y″} = s²Y − sy(0) − y′(0)**; shifting L{eᵃᵗf} = F(s − a); **step functions** u(t − c) model switches; the **Dirac delta** δ(t − c) models impulses (L = e^{−cs}); convolution ↔ products.

Solve: transform, solve for Y(s), partial fractions, invert.

?apply Solve y′ + y = 0, y(0) = 3 with Laplace transforms.
= sY − 3 + Y = 0 → Y = 3/(s + 1) → y = 3e^{−t}.

?explain Why are Laplace transforms useful for circuits with switches?
= Discontinuous inputs (step functions, impulses) transform to simple exponentials in s, so piecewise problems become one algebraic equation.

# Systems of ODEs and phase portraits {#ode-systems}
group: odes
tags: differential equations, systems
source: mit1803
requires: second-order, linear-algebra-2/eigen

x′ = Ax: solutions x = Σcᵢe^{λᵢt}vᵢ from eigenvalues/eigenvectors of A. The **phase portrait** around the origin is classified by eigenvalues:
- real, same sign: **node** (stable if negative);
- real, opposite signs: **saddle** (unstable);
- complex with Re < 0 / > 0 / = 0: **spiral sink** / **spiral source** / **centre**.

Using trace T and determinant D: D < 0 saddle; D > 0 and T < 0 stable; T² < 4D spirals.

**Nonlinear systems**: linearize at equilibria with the **Jacobian** (Lotka–Volterra predator–prey, pendulum, SIR epidemic model). Limit cycles and chaos (Lorenz system) arise in nonlinear and 3D systems.

?apply Classify the origin for x′ = [−2 1; 1 −2] x.
= Eigenvalues −1 and −3: both negative real, a stable node.

?recall What equilibrium type arises from complex eigenvalues with zero real part?
= A centre: closed orbits around the equilibrium (neutrally stable).

# Fourier series and partial differential equations {#pdes}
group: pdes
tags: PDEs, Fourier
source: mit1803
requires: laplace

A periodic function f on [−L, L] can be written as **f(x) = a₀/2 + Σ (aₙ cos(nπx/L) + bₙ sin(nπx/L))** with aₙ = (1/L)∫f cos(nπx/L)dx, bₙ = (1/L)∫f sin(nπx/L)dx (orthogonality). Converges to the average at jumps (Gibbs overshoot nearby).

Classic PDEs, solved by **separation of variables** u = X(x)T(t) plus Fourier series:
- **Heat equation** uₜ = k uₓₓ: modes decay like e^{−k(nπ/L)²t}; high frequencies smooth out first.
- **Wave equation** uₜₜ = c²uₓₓ: standing waves; d'Alembert solution f(x − ct) + g(x + ct).
- **Laplace's equation** ∇²u = 0: steady states (potential, equilibrium temperature); harmonic functions obey the mean value property.

?recall Write the heat equation and say what happens to sharp features over time.
= uₜ = k uₓₓ. High-frequency Fourier modes decay fastest, so sharp features smooth out.

?apply Why does separation of variables give only certain frequencies for a string fixed at both ends?
= X(0) = X(L) = 0 forces X = sin(nπx/L), so only wavenumbers nπ/L (harmonics) are allowed.
