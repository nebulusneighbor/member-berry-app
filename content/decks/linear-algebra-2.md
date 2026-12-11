---
id: linear-algebra-2
title: Linear Algebra 2: Vector Spaces & Eigenvalues
subject: Linear Algebra
level: 2
start: paused
track: Linear Algebra · Level 2 · Structure and spectra
description: Abstract vector spaces, subspaces, basis and dimension, the four fundamental subspaces and rank–nullity, change of basis, orthogonality, projections and least squares, Gram–Schmidt and QR, eigenvalues and eigenvectors, diagonalization, and linear differential equations. Follows MIT 18.06 and Axler's Linear Algebra Done Right.
---

## Resources
- strang2 | [MIT 18.06SC Linear Algebra (Gilbert Strang)](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/) | MIT OpenCourseWare | course
- axler | [Axler: Linear Algebra Done Right (free open-access edition)](https://linear.axler.net/) | Sheldon Axler | book
- eola2 | [3Blue1Brown: Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra) | 3Blue1Brown | video
- hefferon2 | [Hefferon: Linear Algebra (free textbook)](https://hefferon.net/linearalgebra/) | Saint Michael's College | book

# Vector spaces {#vector-spaces}
group: spaces
tags: abstract
source: axler
requires: linear-algebra-1/span-independence

A **vector space** over a field (ℝ or ℂ) is a set with addition and scalar multiplication satisfying the axioms: closure, associativity, commutativity of addition, zero vector, additive inverses, distributivity, and 1v = v.

Beyond ℝⁿ: **polynomials** Pₙ (degree ≤ n), **m × n matrices**, **functions** f: ℝ → ℝ, solutions of a homogeneous linear ODE, sequences. Linear algebra applies to all of them, which is why it is so powerful (e.g. Fourier series treat functions as vectors).

?recall Give three examples of vector spaces that aren't ℝⁿ.
= Polynomials of degree ≤ n; m × n matrices; continuous functions on [0, 1]; solutions of y″ + y = 0.

?explain Is the set of polynomials of degree exactly 3 a vector space?
= No: it isn't closed under addition (x³ + (−x³ + x) = x, degree 1) and lacks the zero polynomial.

# Subspaces {#subspaces}
group: spaces
tags: abstract, subspaces
source: strang2
requires: vector-spaces

A **subspace** is a subset that is itself a vector space. Test: (1) contains **0**, (2) closed under addition, (3) closed under scalar multiplication.

Subspaces of ℝ³: {0}, lines through the origin, planes through the origin, ℝ³ itself. The span of any set is a subspace (the smallest containing it). Intersections of subspaces are subspaces; unions generally aren't.

?apply Is {(x, y, z) : x + y + z = 1} a subspace of ℝ³?
= No: it doesn't contain 0 (0 + 0 + 0 ≠ 1).

?apply Is {(x, y) : xy ≥ 0} (first and third quadrants) a subspace?
= No. It contains 0 and is closed under scaling, but not under addition: (2, 1) + (−1, −2) = (1, −1), which has xy < 0.

# Basis and dimension {#basis-dimension}
group: spaces
tags: basis, dimension
source: axler
requires: subspaces

A **basis** is a linearly independent spanning set: every vector is a **unique** combination of basis vectors (its **coordinates**). Every basis of a space has the same number of vectors: the **dimension**.

- dim ℝⁿ = n; dim Pₙ = n + 1 (basis 1, x, …, xⁿ); dim of m × n matrices = mn.
- In an n-dimensional space: any n independent vectors form a basis; any n spanning vectors form a basis; fewer than n can't span; more than n can't be independent.
- Any independent set extends to a basis; any spanning set shrinks to one.

?recall Why are coordinates with respect to a basis unique?
= If v had two representations, subtracting would give a nontrivial combination equal to 0, contradicting independence.

?apply What is the dimension of the space of 3 × 3 symmetric matrices?
= 6: the diagonal (3) plus the entries above it (3) determine the matrix.

# The four fundamental subspaces {#four-subspaces}
group: subspaces
tags: subspaces, rank
source: strang2
requires: basis-dimension, linear-algebra-1/solution-structure

For an m × n matrix A of **rank r** (number of pivots):

| Subspace | Lives in | Dimension |
|---|---|---|
| Column space C(A) | ℝᵐ | r |
| Null space N(A) | ℝⁿ | n − r |
| Row space C(Aᵀ) | ℝⁿ | r |
| Left null space N(Aᵀ) | ℝᵐ | m − r |

Bases: pivot **columns of A** for C(A); nonzero rows of RREF for the row space; special solutions for N(A).

Orthogonality: **N(A) ⟂ row space** (in ℝⁿ) and **N(Aᵀ) ⟂ C(A)** (in ℝᵐ); they are orthogonal complements.

?apply A is 5 × 7 with rank 3. Give the dimensions of the four subspaces.
= C(A): 3; row space: 3; N(A): 7 − 3 = 4; N(Aᵀ): 5 − 3 = 2.

?explain Why is the null space orthogonal to the row space?
= x in N(A) means every row of A dotted with x is 0, so x is perpendicular to each row and hence to all their combinations.

# Rank–nullity and existence/uniqueness {#rank-nullity}
group: subspaces
tags: rank, theory
source: axler
requires: four-subspaces

**Rank–nullity theorem**: for T: V → W, **dim V = dim null T + dim range T**. For matrices: n = (n − r) + r.

Consequences for Ax = b (A is m × n, rank r):
- r = m (full row rank): solvable for **every** b (onto).
- r = n (full column rank): at most one solution (one-to-one).
- r = m = n: exactly one solution (invertible).
- A map from a bigger space to a smaller one can't be one-to-one; from smaller to bigger can't be onto.

Rank of A = rank of Aᵀ (row rank = column rank).

?apply A 3 × 5 matrix has rank 3. Is Ax = b always solvable? Unique?
= Always solvable (rank = number of rows), but not unique: nullity is 2, so infinitely many solutions.

?explain Why can't a linear map from ℝ⁴ to ℝ³ be one-to-one?
= Rank ≤ 3, so by rank–nullity the null space has dimension ≥ 1; some nonzero vector maps to 0.

# Linear maps and change of basis {#change-of-basis}
group: maps
tags: change of basis
source: eola2
requires: basis-dimension, linear-algebra-1/transformations

A linear map has a matrix **relative to chosen bases**. If P's columns are a new basis written in standard coordinates, then a vector's coordinates convert by **v_std = P v_new** (and v_new = P⁻¹ v_std).

A transformation with matrix A in standard coordinates has matrix **B = P⁻¹AP** in the new basis. A and B are **similar**: same transformation, different viewpoint. Similar matrices share determinant, trace, rank, eigenvalues and characteristic polynomial.

Choosing a good basis (e.g. eigenvectors) can make a matrix diagonal: that's the goal of diagonalization.

?apply In basis b₁ = (1, 1), b₂ = (1, −1), what are the coordinates of (3, 1)?
= Solve c₁ + c₂ = 3, c₁ − c₂ = 1: c₁ = 2, c₂ = 1. So (2, 1).

?explain What does P⁻¹AP mean step by step?
= Take new-basis coordinates, convert to standard (P), apply the transformation (A), convert back to new-basis coordinates (P⁻¹).

# Orthogonal vectors and subspaces {#orthogonality}
group: orthogonality
tags: orthogonality
source: strang2
requires: four-subspaces, linear-algebra-1/dot-product-la

Vectors are **orthogonal** if v·w = 0. Subspaces V, W are orthogonal if every v ⟂ every w. The **orthogonal complement** V⊥ is all vectors perpendicular to V; dim V + dim V⊥ = n and (V⊥)⊥ = V.

An **orthonormal** set: mutually orthogonal unit vectors. Coordinates are just dot products: **v = Σ (v·qᵢ) qᵢ**.

A square matrix Q with orthonormal columns is **orthogonal**: **QᵀQ = I**, so Q⁻¹ = Qᵀ. It preserves lengths and angles (rotations, reflections); det Q = ±1.

?recall Why is inverting an orthogonal matrix easy?
= QᵀQ = I, so its inverse is just its transpose.

?apply Find a vector orthogonal to both (1, 0, 1) and (0, 1, 1).
= The cross product: (0·1 − 1·1, 1·0 − 1·1, 1·1 − 0·0) = (−1, −1, 1).

# Projections {#projections}
group: orthogonality
tags: projections
source: strang2
requires: orthogonality

**Projecting b onto a line** through a: p = (aᵀb / aᵀa) a; projection matrix P = aaᵀ/aᵀa.

**Onto the column space of A** (independent columns): find x̂ with the error e = b − Ax̂ perpendicular to C(A): **AᵀA x̂ = Aᵀb** (the **normal equations**). Then p = Ax̂ and **P = A(AᵀA)⁻¹Aᵀ**.

Projection matrices satisfy **P² = P** (projecting twice changes nothing) and **Pᵀ = P**. With orthonormal columns Q: P = QQᵀ.

?apply Project b = (1, 2, 3) onto the line through a = (1, 1, 1).
= aᵀb/aᵀa = 6/3 = 2, so p = (2, 2, 2); error (−1, 0, 1) is perpendicular to a.

?explain Why is P² = P for a projection?
= Once a vector is in the subspace, projecting it again leaves it unchanged.

# Least squares {#least-squares}
group: orthogonality
tags: least squares, applications
source: strang2
requires: projections

When Ax = b has no solution (more equations than unknowns, noisy data), choose x̂ minimizing **‖b − Ax‖²**. The answer is the projection: solve **AᵀAx̂ = Aᵀb**.

**Fitting a line** y = C + Dt to points (tᵢ, yᵢ): A has rows [1 tᵢ], b = (yᵢ). Same method fits parabolas, exponentials (after taking logs), and multiple regression. The residual e is orthogonal to the columns of A.

Numerically, QR or SVD is preferred over forming AᵀA (which squares the condition number).

?apply Fit y = C + Dt to (0, 6), (1, 0), (2, 0).
= AᵀA = [3 3; 3 5], Aᵀb = (6, 0). Solve: C = 5, D = −3. Best line y = 5 − 3t.

?recall What are the normal equations?
= AᵀAx̂ = Aᵀb; their solution minimizes ‖Ax − b‖.

# Gram–Schmidt and QR {#gram-schmidt}
group: orthogonality
tags: orthogonality, factorization
source: hefferon2
requires: projections

**Gram–Schmidt** turns independent vectors a₁, …, aₙ into orthonormal q₁, …, qₙ spanning the same spaces: subtract from each vector its projections onto the previous q's, then normalize.

- v₁ = a₁; v₂ = a₂ − (q₁·a₂)q₁; v₃ = a₃ − (q₁·a₃)q₁ − (q₂·a₃)q₂; qᵢ = vᵢ/‖vᵢ‖.

This gives **A = QR**: Q has orthonormal columns, R is upper triangular (R = QᵀA). Least squares becomes **Rx̂ = Qᵀb**, numerically stable. (Modified Gram–Schmidt or Householder reflections are used in practice.)

?apply Apply Gram–Schmidt to a₁ = (1, 1, 0), a₂ = (1, 0, 1).
= q₁ = (1, 1, 0)/√2. v₂ = (1, 0, 1) − (1/√2)q₁ = (1, 0, 1) − (½, ½, 0) = (½, −½, 1); q₂ = v₂/√(3/2) = (1, −1, 2)/√6.

?explain Why is R upper triangular in A = QR?
= Each aⱼ lies in the span of q₁…qⱼ (Gram–Schmidt only uses earlier vectors), so its coefficients on later q's are zero.

# Eigenvalues and eigenvectors {#eigen}
group: eigen
tags: eigenvalues
source: eola2
requires: linear-algebra-1/determinants, rank-nullity

An **eigenvector** v ≠ 0 of A keeps its direction: **Av = λv**; λ is its **eigenvalue** (stretch factor). Find λ from the **characteristic equation det(A − λI) = 0**; then each eigenvector from the null space of A − λI (its **eigenspace**).

Facts: **sum of eigenvalues = trace**; **product = determinant**. Triangular matrices have their diagonal as eigenvalues. A is singular ⇔ 0 is an eigenvalue. A² has eigenvalues λ², A⁻¹ has 1/λ (same eigenvectors). Real matrices can have **complex** eigenvalues (rotations: λ = cos θ ± i sin θ).

?apply Find the eigenvalues and eigenvectors of [2 1; 1 2].
= det = (2 − λ)² − 1 = 0 → λ = 1, 3. λ = 3: (1, 1). λ = 1: (1, −1).

?explain Why does a 2D rotation by 90° have no real eigenvectors?
= Every nonzero vector changes direction; the eigenvalues are ±i.

?apply A 3 × 3 matrix has eigenvalues 1, 2, 3. What are its determinant and trace?
= det = 6, trace = 6.

# Diagonalization {#diagonalization}
group: eigen
tags: eigenvalues, factorization
source: strang2
requires: eigen, change-of-basis

If A (n × n) has **n independent eigenvectors**, then **A = SΛS⁻¹** (S has eigenvectors as columns; Λ is diagonal with eigenvalues). In the eigenvector basis, A just scales each axis.

- **Distinct eigenvalues guarantee** independence and diagonalizability.
- A repeated eigenvalue might not have enough eigenvectors (**algebraic multiplicity** > **geometric multiplicity**): e.g. [1 1; 0 1] is **defective** (not diagonalizable).
- Powers become easy: **Aᵏ = SΛᵏS⁻¹**.

?apply Diagonalize A = [2 1; 1 2] and compute A¹⁰ in that form.
= S = [1 1; 1 −1], Λ = diag(3, 1). A¹⁰ = S diag(3¹⁰, 1) S⁻¹.

?explain Why is [1 1; 0 1] not diagonalizable?
= Its only eigenvalue is 1 (twice), but A − I has rank 1, so there is only one independent eigenvector.

# Difference equations and Markov chains {#markov}
group: eigen
tags: eigenvalues, applications
source: strang2
requires: diagonalization

**u_{k+1} = Au_k** gives u_k = Aᵏu₀. Write u₀ = Σcᵢvᵢ in eigenvectors: **u_k = Σ cᵢ λᵢᵏ vᵢ**. The largest |λ| dominates long-term behaviour: |λ| < 1 decays, > 1 grows.

**Fibonacci**: [F_{k+2}; F_{k+1}] = [1 1; 1 0][F_{k+1}; F_k]; eigenvalues (1 ± √5)/2, so F_k grows like φᵏ/√5 (φ ≈ 1.618).

**Markov matrices** (non-negative columns summing to 1) always have **λ = 1**, and the others have |λ| ≤ 1. For a positive Markov matrix, u_k → the **steady state** (the λ = 1 eigenvector, scaled to sum 1). Google's PageRank is this steady state.

?apply A Markov matrix [0.9 0.2; 0.1 0.8] models moving between two cities. Find the steady state.
= Solve (A − I)x = 0: −0.1x₁ + 0.2x₂ = 0 → x₁ = 2x₂; normalized (2/3, 1/3).

?explain Why does Fibonacci growth approach the golden ratio per step?
= The two eigenvalues are φ ≈ 1.618 and −0.618; the second's powers die out, so each term is about φ times the previous one.

# Linear differential equations and e^{At} {#matrix-exponential}
group: eigen
tags: eigenvalues, differential equations
source: strang2
requires: diagonalization, calculus-2/separable-odes

The system **du/dt = Au** has solutions **u(t) = Σ cᵢ e^{λᵢt} vᵢ** (when diagonalizable), i.e. **u(t) = e^{At}u(0)** with the **matrix exponential** e^{At} = I + At + (At)²/2! + … = S e^{Λt} S⁻¹.

**Stability**: all solutions decay to 0 iff **every eigenvalue has negative real part**. Complex eigenvalues a ± bi produce oscillation (e^{at} times sines and cosines); real part decides growth/decay.

A second-order ODE y″ + by′ + ky = 0 becomes a 2 × 2 system with u = (y, y′).

?apply Solve du/dt = [−1 0; 0 −3]u with u(0) = (1, 1).
= Decoupled: u = (e^{−t}, e^{−3t}). Stable (both eigenvalues negative).

?recall When is du/dt = Au stable?
= When all eigenvalues of A have negative real parts.

# Complex vectors, Hermitian matrices and the FFT {#complex-la}
group: eigen
tags: complex, applications
source: strang2
requires: eigen, orthogonality

In ℂⁿ, the inner product uses the **conjugate**: v·w = v̄ᵀw (so ‖v‖² = Σ|vᵢ|² is real). The conjugate transpose is **Aᴴ** (or A*).

- **Hermitian** (Aᴴ = A; the complex analogue of symmetric): real eigenvalues, orthogonal eigenvectors. Observables in quantum mechanics are Hermitian.
- **Unitary** (UᴴU = I; the complex orthogonal matrix): preserves lengths; eigenvalues have |λ| = 1.

The **Fourier matrix** Fₙ has entries ω^{jk} with ω = e^{2πi/n}; its columns are orthogonal. The **Fast Fourier Transform** multiplies by Fₙ in **O(n log n)** instead of O(n²), underpinning signal processing, audio/image compression and fast polynomial multiplication.

?recall Why do Hermitian matrices have real eigenvalues?
= If Av = λv, then v̄ᵀAv equals its own conjugate (since Aᴴ = A), so λ‖v‖² is real and λ is real.

?explain What does the FFT speed up and by how much?
= Computing the discrete Fourier transform (multiplying by Fₙ), from O(n²) to O(n log n) by recursively splitting into even and odd parts.
