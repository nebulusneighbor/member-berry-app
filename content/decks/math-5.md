---
id: math-5
title: Mathematics 6: Proof & Higher Mathematics
subject: Mathematics
level: 6
start: paused
track: Mathematics · Level 6 · Proof-based and upper-division mathematics
description: An overview of the mathematics beyond calculus — logic and proof, sets and functions, cardinality, number theory, graph theory, groups, rings and fields, real analysis, metric spaces and topology, complex analysis, numerical analysis, and the foundations of mathematics. Follows Hammack's Book of Proof, Judson's Abstract Algebra and open analysis texts.
---

## Resources
- bookofproof | [Hammack: Book of Proof (free)](https://www.people.vcu.edu/~rhammack/BookOfProof/) | Virginia Commonwealth University | book
- judson | [Judson: Abstract Algebra: Theory and Applications (free)](https://abstract.ups.edu/) | University of Puget Sound | book
- lebl | [Lebl: Basic Analysis (free)](https://www.jirka.org/ra/) | Oklahoma State University | book
- mit18100 | [MIT 18.100A Real Analysis](https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/) | MIT OpenCourseWare | course
- mit18703 | [MIT 18.703 Modern Algebra](https://ocw.mit.edu/courses/18-703-modern-algebra-spring-2013/) | MIT OpenCourseWare | course
- trudeau | [MIT 6.042J Mathematics for Computer Science (2015)](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/) | MIT OpenCourseWare | course

# Logic and quantifiers {#logic}
group: foundations
tags: logic
source: bookofproof

Statements combine with ¬, ∧, ∨, → (implication), ↔. **P → Q is false only when P is true and Q false**. Its **contrapositive** ¬Q → ¬P is equivalent; the **converse** Q → P is not.

**De Morgan**: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q; ¬(P ∨ Q) ≡ ¬P ∧ ¬Q.

**Quantifiers**: ∀ (for all), ∃ (there exists). Negation swaps them: **¬∀x P(x) ≡ ∃x ¬P(x)**. Order matters: ∀x ∃y (y > x) is true in ℤ; ∃y ∀x (y > x) is false.

?apply Negate: "Every student passed some exam."
= ∃ a student who failed every exam (¬∀s ∃e passed(s, e) ≡ ∃s ∀e ¬passed(s, e)).

?recall Is "if it rains, the ground is wet" equivalent to "if the ground is wet, it rained"?
= No, that's the converse. The equivalent statement is the contrapositive: if the ground isn't wet, it didn't rain.

# Proof techniques {#proofs}
group: foundations
tags: proofs
source: bookofproof
requires: logic

- **Direct**: assume P, derive Q.
- **Contrapositive**: prove ¬Q → ¬P (e.g. if n² is even then n is even).
- **Contradiction**: assume the statement false, derive an impossibility (√2 irrational; infinitely many primes).
- **Induction** (and strong induction): base case + inductive step.
- **Cases**, **construction** (exhibit an example for ∃), **counterexample** (disprove ∀), **pigeonhole**, **bijection/combinatorial** (count one set two ways).
- **If and only if**: prove both directions.

Writing: state what you assume and what you'll show; each step justified.

?apply Prove: if n² is odd, then n is odd.
= Contrapositive: if n is even, n = 2k, so n² = 4k² = 2(2k²) is even.

?apply Prove that among any 5 integers, two have the same remainder mod 4.
= Pigeonhole: 5 integers, only 4 possible remainders (0–3).

# Sets, relations and functions {#sets-functions}
group: foundations
tags: sets, functions
source: bookofproof
requires: logic

Sets: ∪, ∩, complement, difference, **power set** P(A) (2ⁿ subsets), **Cartesian product** A × B.

**Relations**: reflexive, symmetric, transitive → **equivalence relation**, which partitions a set into **equivalence classes** (congruence mod n). Antisymmetric + reflexive + transitive → **partial order** (⊆, divisibility).

**Functions** f: A → B: **injective** (one-to-one: f(a) = f(b) ⇒ a = b), **surjective** (onto: every b is hit), **bijective** (both; invertible). Composition of injections is injective, etc. Images and preimages.

?apply Is f: ℤ → ℤ, f(n) = 2n injective? surjective?
= Injective (2a = 2b ⇒ a = b) but not surjective (odd numbers are missed).

?recall What three properties make an equivalence relation?
= Reflexive, symmetric and transitive.

# Cardinality and infinity {#cardinality}
group: foundations
tags: sets, infinity
source: bookofproof
requires: sets-functions

Two sets have the **same cardinality** if there's a bijection between them. **Countable**: bijection with ℕ (or finite).

- ℤ and ℚ are countable (list them cleverly; ℚ via a diagonal zigzag).
- **ℝ is uncountable**: **Cantor's diagonal argument** builds a number differing from the n-th listed number in the n-th digit.
- **Cantor's theorem**: |P(A)| > |A| for every set, so there are infinitely many sizes of infinity.
- The **continuum hypothesis** (no size strictly between |ℕ| and |ℝ|) is independent of the standard axioms (ZFC).

?explain Outline Cantor's diagonal argument.
= Suppose all reals in (0, 1) are listed. Build x whose n-th decimal digit differs from the n-th digit of the n-th number. Then x differs from every listed number, so the list is incomplete.

?apply Is the set of all finite binary strings countable?
= Yes: list them by length (empty, 0, 1, 00, 01, …); each length has finitely many.

# Number theory {#number-theory}
group: discrete
tags: number theory
source: trudeau
requires: proofs

- **Divisibility**, **gcd** via the Euclidean algorithm; **Bézout**: gcd(a, b) = ax + by for some integers.
- **Fundamental theorem of arithmetic**: unique prime factorization.
- **Modular arithmetic**: a ≡ b (mod n). a has an inverse mod n ⇔ gcd(a, n) = 1.
- **Fermat's little theorem**: aᵖ⁻¹ ≡ 1 (mod p) for prime p ∤ a. **Euler**: a^{φ(n)} ≡ 1 (mod n) when gcd(a, n) = 1.
- **Chinese remainder theorem**: congruences with coprime moduli have a unique solution mod the product.
- **RSA**: public n = pq, e; private d ≡ e⁻¹ mod φ(n); security relies on factoring being hard.

?apply Compute 3¹⁰⁰ mod 7.
= Fermat: 3⁶ ≡ 1. 100 = 6 × 16 + 4, so 3¹⁰⁰ ≡ 3⁴ = 81 ≡ 4 (mod 7).

?apply Solve x ≡ 2 (mod 3), x ≡ 3 (mod 5).
= Candidates 3, 8, 13: 8 ≡ 2 mod 3. x ≡ 8 (mod 15).

# Graph theory {#graph-theory}
group: discrete
tags: graphs
source: trudeau
requires: proofs

A graph G = (V, E). **Handshake lemma**: Σ deg(v) = 2|E| (so the number of odd-degree vertices is even).

- **Trees**: connected, acyclic, |E| = |V| − 1; unique path between any two vertices.
- **Euler circuit** (every edge once) exists ⇔ connected and all degrees even. **Hamiltonian cycle** (every vertex once): no simple test (NP-complete).
- **Planar graphs**: **Euler's formula V − E + F = 2**; K₅ and K₃,₃ aren't planar (Kuratowski). **Four colour theorem**.
- **Bipartite** ⇔ no odd cycles. Matchings (Hall's theorem), shortest paths, minimum spanning trees, network flows (max-flow = min-cut).

?apply A connected planar graph has 10 vertices and 15 edges. How many faces?
= F = 2 − V + E = 2 − 10 + 15 = 7.

?recall When does a connected graph have an Euler circuit?
= When every vertex has even degree.

# Groups {#groups}
group: algebra
tags: abstract algebra, groups
source: judson
requires: sets-functions, number-theory

A **group** is a set with an operation that is **associative**, has an **identity**, and **inverses** (closure assumed). **Abelian** if commutative.

Examples: (ℤ, +), ℤₙ under addition mod n, nonzero reals under ×, **symmetric group Sₙ** (permutations; n! elements), **dihedral group** D_n (symmetries of an n-gon; 2n elements), invertible matrices GLₙ, rotations SO(3).

**Subgroups**; **order** of an element (smallest k with gᵏ = e); **cyclic groups** generated by one element (every cyclic group is ℤ or ℤₙ). **Lagrange's theorem**: the order of a subgroup divides the order of the group (so element orders divide |G|; groups of prime order are cyclic).

?recall State Lagrange's theorem and one consequence.
= For finite G and subgroup H, |H| divides |G|. Consequences: every element's order divides |G|; a group of prime order is cyclic; Fermat's little theorem.

?apply Is the set of odd integers under addition a group?
= No: it isn't closed (odd + odd = even) and contains no identity 0.

# Homomorphisms, quotients and symmetry {#homomorphisms}
group: algebra
tags: abstract algebra
source: mit18703
requires: groups

A **homomorphism** φ: G → H preserves the operation: φ(ab) = φ(a)φ(b) (e.g. det: GLₙ → ℝ*, exp: (ℝ, +) → (ℝ⁺, ×)). An **isomorphism** is a bijective homomorphism: the groups are "the same".

The **kernel** is a **normal subgroup** (gNg⁻¹ = N); **cosets** of a normal subgroup form a **quotient group** G/N (ℤ/nℤ ≅ ℤₙ). **First isomorphism theorem**: G/ker φ ≅ im φ.

**Group actions** formalize symmetry (orbit–stabilizer: |G| = |orbit| × |stabilizer|; Burnside's lemma counts distinct colourings). Classification results: finite abelian groups are products of cyclic groups; finite simple groups are completely classified.

?apply Use orbit–stabilizer to count rotational symmetries of a cube.
= Rotations act on the 6 faces transitively; each face's stabilizer is 4 rotations about its axis: 6 × 4 = 24.

?recall What does the first isomorphism theorem say?
= For a homomorphism φ: G → H, the quotient G/ker φ is isomorphic to the image of φ.

# Rings and fields {#rings-fields}
group: algebra
tags: abstract algebra, rings
source: judson
requires: groups

A **ring** has + (abelian group) and × (associative, distributive): ℤ, polynomials R[x], n × n matrices, ℤₙ. An **integral domain** has no zero divisors. A **field** is a commutative ring where every nonzero element has a multiplicative inverse: ℚ, ℝ, ℂ, **ℤ_p (p prime)**, finite fields GF(pⁿ) (error-correcting codes, cryptography).

**Ideals** play the role of normal subgroups; R/I is a quotient ring. ℤ is a **principal ideal domain**; F[x] has a division algorithm and unique factorization. **Field extensions**: ℚ(√2) = {a + b√2}; ℂ = ℝ[x]/(x² + 1).

**Galois theory** connects field extensions to groups and explains why there's **no general formula in radicals for polynomials of degree 5+** (Abel–Ruffini), and why angle trisection and cube doubling with ruler and compass are impossible.

?apply Is ℤ₆ a field? Why or why not?
= No: 2 × 3 = 0 in ℤ₆ (zero divisors), so 2 has no inverse. ℤₙ is a field exactly when n is prime.

?recall What does Galois theory prove about quintic equations?
= There's no general formula using radicals for the roots of polynomials of degree 5 or higher, because the relevant symmetry group (S₅) isn't solvable.

# The real numbers and completeness {#completeness}
group: analysis
tags: real analysis
source: lebl
requires: proofs, cardinality

ℝ is a **complete ordered field**. The **least upper bound (completeness) axiom**: every non-empty set bounded above has a **supremum** in ℝ. ℚ lacks this ({q : q² < 2} has no rational sup).

Consequences: the **Archimedean property** (for any x there's n > x), density of ℚ in ℝ, **monotone convergence theorem** (bounded monotone sequences converge), nested interval property, **Bolzano–Weierstrass** (every bounded sequence has a convergent subsequence).

?explain Why does ℚ fail to be complete?
= Some bounded sets of rationals have no rational least upper bound, e.g. rationals with q² < 2 have supremum √2, which is irrational.

?recall State the monotone convergence theorem.
= A monotone sequence of real numbers converges if and only if it is bounded.

# Sequences and limits, rigorously {#epsilon-limits}
group: analysis
tags: real analysis
source: mit18100
requires: completeness, calculus-1/limits

**aₙ → L** means: **for every ε > 0 there is N such that n > N ⇒ |aₙ − L| < ε**. Limits are unique; convergent sequences are bounded.

**Cauchy sequences** (terms eventually arbitrarily close to each other) converge in ℝ, a reformulation of completeness. Limit laws, squeeze theorem, subsequences, lim sup and lim inf.

Series: Σaₙ converges if partial sums converge. Absolute convergence ⇒ convergence; **rearranging a conditionally convergent series can give any sum** (Riemann rearrangement theorem).

?apply Prove 1/n → 0 using ε–N.
= Given ε > 0, choose N > 1/ε (Archimedean property). Then n > N gives 1/n < 1/N < ε.

?explain Why is the Cauchy criterion useful?
= It lets you prove convergence without knowing the limit, using only how terms relate to each other.

# Continuity, differentiability and integrability {#analysis-theorems}
group: analysis
tags: real analysis
source: lebl
requires: epsilon-limits

- **ε–δ continuity**: ∀ε ∃δ: |x − a| < δ ⇒ |f(x) − f(a)| < ε. **Uniform continuity**: one δ works for all a (continuous functions on closed bounded intervals are uniformly continuous).
- On [a, b], continuous functions attain max and min (**extreme value theorem**) and all intermediate values (**IVT**), both consequences of completeness.
- **Mean value theorem** underlies Taylor's theorem with remainder and L'Hôpital.
- **Riemann integrability**: upper and lower sums converge together; continuous functions are integrable; FTC rigorously. **Lebesgue integration** handles limits better (dominated convergence).
- **Uniform convergence** of functions preserves continuity and allows swapping limits and integrals; pointwise convergence doesn't (xⁿ on [0, 1]).
- A continuous, nowhere-differentiable function exists (Weierstrass).

?apply Is f(x) = 1/x uniformly continuous on (0, 1)?
= No: near 0 it gets arbitrarily steep, so no single δ works for a given ε everywhere.

?explain Why does pointwise convergence of continuous functions not guarantee a continuous limit?
= fₙ(x) = xⁿ on [0, 1] are continuous but converge to 0 on [0, 1) and 1 at x = 1, a discontinuous limit; convergence isn't uniform near 1.

# Metric spaces and topology {#topology}
group: analysis
tags: topology
source: lebl
requires: analysis-theorems

A **metric space** has a distance d satisfying positivity, symmetry and the triangle inequality (ℝⁿ, function spaces with sup distance). **Open sets** (each point has a ball inside), closed sets (contain their limit points).

**Topology** keeps only the open sets: continuity means preimages of open sets are open. Key properties preserved by homeomorphisms (continuous bijections with continuous inverses):
- **Compactness** (every open cover has a finite subcover; in ℝⁿ ⇔ closed and bounded, Heine–Borel). Continuous images of compact sets are compact.
- **Connectedness**.
- Invariants like the **Euler characteristic** and the **fundamental group** distinguish spaces: a coffee mug ≅ a doughnut (torus) ≠ a sphere.

Fixed-point theorems: **Banach** (contractions on complete spaces; Newton's method, ODE existence), **Brouwer** (every continuous map from a disk to itself has a fixed point).

?recall What does Heine–Borel say?
= A subset of ℝⁿ is compact if and only if it is closed and bounded.

?explain Why do topologists say a coffee mug is a doughnut?
= One can be continuously deformed into the other (both have one hole), so they're homeomorphic.

# Complex analysis {#complex-analysis}
group: analysis
tags: complex analysis
source: mit18100
requires: analysis-theorems, math-1/complex

A complex function is **holomorphic** (complex differentiable) if it satisfies the **Cauchy–Riemann equations** uₓ = v_y, u_y = −vₓ. This is far stronger than real differentiability: holomorphic functions are infinitely differentiable and equal their Taylor series (**analytic**).

- **Cauchy's theorem**: ∮ f dz = 0 around closed curves in a simply connected domain where f is holomorphic.
- **Cauchy's integral formula**: values inside are determined by boundary values.
- **Liouville**: bounded entire functions are constant → the **fundamental theorem of algebra**.
- **Residue theorem**: ∮ f dz = 2πi Σ residues; evaluates hard real integrals.
- **Conformal maps** preserve angles (fluid flow, map projections). The **Riemann zeta function** and the Riemann hypothesis live here.

?apply Compute ∮_{|z|=1} dz/z.
= 2πi (residue 1 at z = 0).

?recall How does Liouville's theorem prove the fundamental theorem of algebra?
= If a non-constant polynomial p had no root, 1/p would be entire and bounded, hence constant by Liouville, a contradiction.

# Numerical analysis {#numerical-analysis}
group: applied
tags: numerical methods
source: mit18100
requires: analysis-theorems

- **Floating point**: about 16 significant digits in double precision; rounding errors; **catastrophic cancellation** when subtracting nearly equal numbers; machine epsilon ≈ 2.2 × 10⁻¹⁶.
- **Root finding**: bisection (guaranteed, linear), **Newton's method** (quadratic convergence near a simple root, may diverge), secant.
- **Interpolation**: polynomial (Runge's phenomenon with equally spaced points; use Chebyshev points), splines.
- **Quadrature**: trapezoid (error O(h²)), **Simpson's** (O(h⁴)), Gaussian quadrature.
- **ODE solvers**: Euler (first order), **Runge–Kutta 4**; stiffness requires implicit methods.
- Convergence order, stability and conditioning determine whether results can be trusted.

?explain Why can computing (1 − cos x)/x² for tiny x give garbage, and how do you fix it?
= cos x ≈ 1 so the subtraction cancels most significant digits. Use the identity 1 − cos x = 2 sin²(x/2) instead.

?recall What is the convergence order of Newton's method, and what can go wrong?
= Quadratic near a simple root (digits roughly double each step), but it can diverge or cycle from a poor starting point or where f′ ≈ 0.

# Foundations: axioms, incompleteness and computability {#foundations}
group: foundations
tags: logic, foundations
source: bookofproof
requires: cardinality, logic

- **ZFC** set theory (Zermelo–Fraenkel with the Axiom of Choice) is the standard foundation. The **axiom of choice** is equivalent to Zorn's lemma and the well-ordering theorem; it implies counterintuitive results (Banach–Tarski).
- **Russell's paradox** (the set of all sets not containing themselves) showed naive set theory is inconsistent.
- **Gödel's incompleteness theorems**: any consistent, effectively axiomatized system containing arithmetic has **true but unprovable statements**, and can't prove its own consistency.
- **Turing**: the **halting problem** is undecidable: no algorithm decides for every program whether it halts.
- Independent statements: the continuum hypothesis, the parallel postulate (relative to the other axioms of geometry, giving non-Euclidean geometries).

?recall What does Gödel's first incompleteness theorem say?
= Any consistent formal system strong enough for basic arithmetic, with a computable set of axioms, contains true statements it cannot prove.

?explain State Russell's paradox.
= Let R = {x : x ∉ x}. If R ∈ R then R ∉ R, and if R ∉ R then R ∈ R: a contradiction, so such a set can't exist.
