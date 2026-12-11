---
id: linear-algebra-1
title: Linear Algebra 1: Vectors, Matrices & Systems
subject: Linear Algebra
level: 1
start: paused
track: Linear Algebra · Level 1 · Computational foundations
description: Vectors and their geometry, linear combinations and span, systems of linear equations, Gaussian elimination, matrix operations, inverses, LU factorization and determinants. Follows MIT 18.06 (Strang), 3Blue1Brown's Essence of Linear Algebra and Hefferon's free text.
---

## Resources
- strang | [MIT 18.06SC Linear Algebra (Gilbert Strang)](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/) | MIT OpenCourseWare | course
- eola | [3Blue1Brown: Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra) | 3Blue1Brown | video
- hefferon | [Hefferon: Linear Algebra (free textbook)](https://hefferon.net/linearalgebra/) | Saint Michael's College | book
- khanla | [Khan Academy: Linear algebra](https://www.khanacademy.org/math/linear-algebra) | Khan Academy | course

# Vectors and linear combinations {#vectors}
group: vectors
tags: vectors
source: eola

A vector in ℝⁿ is an ordered list of n numbers: an arrow from the origin, or a point. Two operations: **addition** (componentwise; tip-to-tail) and **scalar multiplication** (stretch/flip).

A **linear combination** of v₁, …, v_k is c₁v₁ + … + c_kv_k. The central question of linear algebra: **which vectors can be written as combinations of given ones, and how?**

Example: (5, 1) = 2(1, 1) + 3(1, −1/3)? Check: 2 + 3 = 5 and 2 − 1 = 1. Yes.

?pretest Can every vector in the plane be written as a(1, 2) + b(2, 4)?
= No: (2, 4) = 2(1, 2), so all combinations lie on one line through the origin.

?recall What is a linear combination?
= A sum of scalar multiples of vectors: c₁v₁ + c₂v₂ + … + c_kv_k.

# Dot product, length and angle {#dot-product-la}
group: vectors
tags: vectors, geometry
source: strang
requires: vectors

**v·w = v₁w₁ + … + vₙwₙ**. Length ‖v‖ = √(v·v). Unit vector u = v/‖v‖.

**cos θ = v·w / (‖v‖‖w‖)**. So **v·w = 0 ⇔ perpendicular (orthogonal)**. Positive dot product: angle < 90°; negative: > 90°.

Two key inequalities: **Cauchy–Schwarz** |v·w| ≤ ‖v‖‖w‖ and the **triangle inequality** ‖v + w‖ ≤ ‖v‖ + ‖w‖.

**Projection** of w onto v: proj_v w = (v·w / v·v) v.

?apply Find the angle between (1, 0, 1) and (0, 1, 1).
= Dot = 1, lengths √2 and √2, cos θ = 1/2, θ = 60°.

?apply Project w = (3, 4) onto v = (1, 0).
= (v·w / v·v) v = (3/1)(1, 0) = (3, 0).

# Span and linear independence {#span-independence}
group: vectors
tags: vectors, span
source: eola
requires: vectors

The **span** of a set is all its linear combinations. In ℝ³: one non-zero vector spans a line, two non-parallel vectors a plane, three "independent" vectors all of ℝ³.

Vectors are **linearly independent** if the only combination giving **0** is the trivial one (all cᵢ = 0). Otherwise **dependent**: at least one is a combination of the others (redundant).

Facts: more than n vectors in ℝⁿ are always dependent; any set containing **0** is dependent; two vectors are dependent iff parallel.

?recall Define linear independence.
= c₁v₁ + … + c_kv_k = 0 only when every cᵢ = 0; no vector in the set is a combination of the others.

?apply Are (1, 2, 3), (4, 5, 6), (7, 8, 9) independent?
= No: (7, 8, 9) = 2(4, 5, 6) − (1, 2, 3), so they're dependent (they span only a plane).

?explain Why must four vectors in ℝ³ be dependent?
= ℝ³ has dimension 3, so at most three vectors can be independent; a fourth must lie in the span of the others.

# Systems of linear equations {#linear-systems}
group: systems
tags: systems
source: strang
requires: span-independence

A system of m equations in n unknowns is **Ax = b**. Two pictures:
- **Row picture**: each equation is a line/plane/hyperplane; solutions are their intersection.
- **Column picture**: b is a linear combination of A's columns with weights x. **Ax = b is solvable ⇔ b is in the span of the columns** (the column space).

Every system has **no solution, exactly one, or infinitely many** (never exactly two). It is **consistent** if at least one exists. **Homogeneous** systems Ax = 0 always have x = 0.

?explain Why can't a linear system have exactly two solutions?
= If x and y both solve it, so does every point x + t(y − x) on the line through them, giving infinitely many.

?apply Write x + 2y = 5, 3x + 4y = 6 in column form.
= x(1, 3) + y(2, 4) = (5, 6): which combination of the columns gives b?

# Gaussian elimination and row echelon form {#elimination}
group: systems
tags: systems, algorithms
source: hefferon
requires: linear-systems

**Row operations** (don't change the solution set): swap rows, multiply a row by a non-zero scalar, add a multiple of one row to another.

Eliminate below each **pivot** to reach **row echelon form** (staircase), then back-substitute. **Reduced row echelon form (RREF)**: pivots are 1 with zeros above and below; it is unique.

Reading the result: a row [0 … 0 | c] with c ≠ 0 means **inconsistent**. **Pivot variables** are determined; **free variables** (non-pivot columns) give infinitely many solutions.

Cost: ~n³/3 multiplications for n × n.

?apply Solve x + y + z = 6, 2y + 5z = −4, 2x + 5y − z = 27.
= Elimination gives x = 5, y = 3, z = −2.

?recall In RREF, what does a column without a pivot tell you?
= Its variable is free: it can take any value, and the system (if consistent) has infinitely many solutions.

# Solution sets: particular + homogeneous {#solution-structure}
group: systems
tags: systems, null space
source: strang
requires: elimination

Every solution of Ax = b has the form **x = x_p + x_h**: one **particular** solution plus any solution of **Ax = 0**. The homogeneous solutions form the **null space**.

Find them by RREF: set each free variable to 1 (others 0) in turn to get null space basis vectors ("special solutions"); set free variables to 0 to get x_p.

Geometrically, the solution set of a consistent system is the null space **shifted** by x_p (a line or plane not through the origin).

?apply The RREF of [A | b] is [1 2 0 | 3; 0 0 1 | 4]. Give the general solution.
= x₂ free: x₁ = 3 − 2x₂, x₃ = 4. So x = (3, 0, 4) + t(−2, 1, 0).

?explain Why is the solution set of Ax = b not a subspace when b ≠ 0?
= It doesn't contain the zero vector (A0 = 0 ≠ b); it's a translated copy of the null space.

# Matrix operations {#matrix-operations}
group: matrices
tags: matrices
source: khanla
requires: linear-systems

- Addition and scalar multiplication: entrywise (same shape).
- **Product AB** (A is m × n, B is n × p → m × p): entry (i, j) = row i of A · column j of B. Each column of AB is A times a column of B.
- Properties: associative (AB)C = A(BC), distributive, but **not commutative**: AB ≠ BA in general. AB = 0 doesn't imply A = 0 or B = 0.
- **Identity** I: AI = IA = A.
- **Transpose**: (Aᵀ)ᵢⱼ = Aⱼᵢ; **(AB)ᵀ = BᵀAᵀ**. Symmetric if Aᵀ = A.

?apply Compute [1 2; 3 4][0 1; 1 0].
= [2 1; 4 3] (it swaps the columns).

?apply Show with A = [0 1; 0 0] that AB ≠ BA for B = [0 0; 1 0].
= AB = [1 0; 0 0] while BA = [0 0; 0 1].

# Matrices as linear transformations {#transformations}
group: matrices
tags: matrices, geometry
source: eola
requires: matrix-operations

A matrix is a **linear transformation**: T(v + w) = T(v) + T(w) and T(cv) = cT(v). Gridlines stay parallel and evenly spaced; the origin is fixed.

**The columns of A are where the basis vectors land**: T(e₁) is column 1, etc. So any linear map ℝⁿ → ℝᵐ is multiplication by an m × n matrix.

2D examples: rotation by θ [cos θ −sin θ; sin θ cos θ]; reflection across the x-axis [1 0; 0 −1]; projection onto x-axis [1 0; 0 0]; shear [1 k; 0 1]; scaling diag(a, b).

**Matrix multiplication = composition**: AB means "apply B, then A".

?apply Find the matrix of 90° counterclockwise rotation in the plane.
= e₁ → (0, 1), e₂ → (−1, 0): [0 −1; 1 0].

?explain Why does matrix multiplication have the row-times-column rule?
= It is defined so that (AB)v = A(Bv): the product represents doing B then A, and computing where B's columns land under A gives exactly that rule.

# Inverse matrices {#inverses}
group: matrices
tags: matrices, inverses
source: strang
requires: transformations, elimination

A square A is **invertible** if some A⁻¹ satisfies AA⁻¹ = A⁻¹A = I. Then Ax = b has the unique solution x = A⁻¹b.

- 2 × 2: [a b; c d]⁻¹ = (1/(ad − bc)) [d −b; −c a], provided ad − bc ≠ 0.
- In general: row-reduce **[A | I] → [I | A⁻¹]** (Gauss–Jordan).
- **(AB)⁻¹ = B⁻¹A⁻¹**; (Aᵀ)⁻¹ = (A⁻¹)ᵀ.

In practice, solve Ax = b by elimination rather than computing A⁻¹ (faster and more accurate).

?apply Invert [2 1; 5 3].
= det = 6 − 5 = 1; inverse = [3 −1; −5 2].

?explain Why is (AB)⁻¹ = B⁻¹A⁻¹ in reverse order?
= To undo "B then A" you undo A first, then B (like taking off shoes then socks).

# The invertible matrix theorem {#invertible-matrix-theorem}
group: matrices
tags: matrices, theory
source: hefferon
requires: inverses, solution-structure

For square n × n A, these are **all equivalent**:
- A is invertible.
- Ax = b has a unique solution for every b.
- Ax = 0 has only x = 0 (null space is {0}).
- RREF of A is I; A has n pivots.
- Columns are linearly independent; columns span ℝⁿ.
- **det A ≠ 0**.
- 0 is not an eigenvalue.
- rank A = n.

Failing one means failing all: a **singular** matrix squashes space into a lower dimension, losing information.

?recall Give four conditions equivalent to a square matrix being invertible.
= Any four: unique solution of Ax = b for all b; null space only {0}; n pivots; independent columns; columns span ℝⁿ; det ≠ 0; 0 not an eigenvalue; rank n.

?apply A 3 × 3 matrix has a column equal to the sum of the other two. Is it invertible?
= No: its columns are dependent, so it is singular (det = 0).

# LU factorization {#lu}
group: matrices
tags: factorization, algorithms
source: strang
requires: inverses

Elimination without row swaps factors **A = LU**: U is the upper-triangular result, and **L** is lower triangular with 1s on the diagonal and the **multipliers** used below. With row swaps, **PA = LU** (P a permutation).

Why bother: to solve Ax = b for many right-hand sides, factor once (~n³/3), then for each b solve **Lc = b** (forward substitution) and **Ux = c** (back substitution), each only ~n².

**Permutation matrices** reorder rows; P⁻¹ = Pᵀ.

?apply Factor [2 1; 6 8] as LU.
= Subtract 3 × row 1 from row 2: U = [2 1; 0 5], L = [1 0; 3 1].

?explain Why is LU useful when solving many systems with the same A?
= The expensive elimination is done once; each new b needs only two cheap triangular solves.

# Determinants {#determinants}
group: determinants
tags: determinants
source: eola
requires: transformations, inverses

The **determinant** is the factor by which A scales **area/volume**, with sign indicating **orientation** (negative = flipped). det = 0 means space is squashed flat (singular).

- 2 × 2: ad − bc. 3 × 3: cofactor expansion along any row/column, or Sarrus' rule.
- **Triangular**: product of the diagonal.
- Row operations: swap → sign flips; multiply a row by c → det × c; add multiple of a row → unchanged. So det A = ± product of pivots.
- **det(AB) = det A · det B**; det Aᵀ = det A; det A⁻¹ = 1/det A; det(cA) = cⁿ det A.

?apply Compute det [2 0 1; 1 3 2; 1 1 1].
= Expand along row 1: 2(3 − 2) − 0 + 1(1 − 3) = 2 − 2 = 0. Singular.

?explain What does det A = −2 mean geometrically for a 2 × 2 matrix?
= Areas are doubled, and orientation is reversed (the plane is flipped).

?apply If A is 3 × 3 with det A = 4, what is det(2A)?
= 2³ × 4 = 32.

# Cramer's rule, cofactors and volume {#cramer}
group: determinants
tags: determinants, formulas
source: strang
requires: determinants

- **Cofactor** Cᵢⱼ = (−1)^{i+j} times the minor (determinant with row i and column j deleted).
- **A⁻¹ = (1/det A) · adj A**, where adj A = Cᵀ (the transpose of the cofactor matrix).
- **Cramer's rule**: for invertible A, **xᵢ = det(Aᵢ)/det(A)** where Aᵢ has column i replaced by b. Elegant for theory, too slow for computation.
- **Volume**: |det| of the matrix with edge vectors as columns gives the volume of the parallelepiped (in 2D, area of the parallelogram; a triangle is half). The cross product's components are cofactors.

?apply Use Cramer's rule to solve 2x + y = 5, x + 3y = 10.
= det A = 5. x = det[5 1; 10 3]/5 = 5/5 = 1. y = det[2 5; 1 10]/5 = 15/5 = 3.

?apply Find the area of the triangle with vertices (0,0), (4,1), (1,3).
= ½|det[4 1; 1 3]| = ½|12 − 1| = 5.5.

# Applications: networks, balancing and curve fitting {#la-applications}
group: applications
tags: applications
source: khanla
requires: elimination, inverses

Linear systems are everywhere:
- **Network flow / circuits**: conservation at each node (Kirchhoff) gives linear equations.
- **Balancing chemical equations**: atom conservation gives a homogeneous system whose null space vector gives coefficients.
- **Polynomial interpolation**: a degree n − 1 polynomial through n points solves a Vandermonde system.
- **Markov chains**: state vectors evolve by x_{k+1} = Px_k; steady state solves Px = x.
- **Computer graphics**: transformations as matrices; translations via **homogeneous coordinates** (an extra 1 component).
- **Input–output economics** (Leontief): x = Cx + d → x = (I − C)⁻¹d.

?apply Find the parabola y = a + bx + cx² through (0, 1), (1, 2), (2, 5).
= a = 1; a + b + c = 2; a + 2b + 4c = 5 → b + c = 1, 2b + 4c = 4 → c = 1, b = 0. y = 1 + x².

?explain Why are homogeneous coordinates used in computer graphics?
= Translation isn't linear in ℝ³, but adding a fourth coordinate fixed at 1 makes rotation, scaling and translation all 4 × 4 matrix multiplications that compose by multiplying.
