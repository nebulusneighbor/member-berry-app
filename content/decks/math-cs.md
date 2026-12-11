---
id: math-cs
title: Math for Computer Science
subject: Computer Science
level: 2
track: OSSU · Core math + Advanced math
description: Proofs, number theory, counting, probability, calculus and linear algebra — MIT 6.042J, MIT 18.01, 3Blue1Brown/MIT 18.06 and Harvard Stat 110.
---

## Resources
- mcs | [MIT 6.042J Mathematics for Computer Science](https://openlearninglibrary.mit.edu/courses/course-v1:OCW+6.042J+2T2019/about) | OSSU · Core math | course
- mcs-ocw | [MIT 6.042J (OCW, Fall 2010) with lectures](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/) | OSSU · Core math | course
- calc | [MIT 18.01SC Single Variable Calculus](https://ocw.mit.edu/courses/mathematics/18-01sc-single-variable-calculus-fall-2010/index.htm) | OSSU · Core math | course
- essence-la | [3Blue1Brown: Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) | OSSU · Advanced math | video
- la1806 | [MIT 18.06SC Linear Algebra](https://ocw.mit.edu/courses/mathematics/18-06sc-linear-algebra-fall-2011/) | OSSU · Advanced math | course
- stat110 | [Harvard Stat 110: Probability](https://stat110.hsites.harvard.edu/) | OSSU · Advanced math | course

# Proof by contradiction {#contradiction}
group: proof
tags: proofs
source: mcs

To prove P, assume **not P** and derive something false (a contradiction), so P must be true. Classic example: √2 is irrational. Suppose √2 = a/b in lowest terms. Then a² = 2b², so a is even. Write a = 2k; then 2k² = b², so b is even too, contradicting "lowest terms".

?pretest How would you prove there are infinitely many primes?
= By contradiction (Euclid): suppose p₁…pₙ are all the primes. Then p₁⋯pₙ + 1 isn't divisible by any of them, so it has a prime factor not on the list — contradiction.

?recall What is the structure of a proof by contradiction?
= Assume the negation of the claim, reason validly to a false statement, and conclude the claim must be true.

# Mathematical induction {#induction}
group: proof
tags: proofs
source: mcs

To prove P(n) for all n ≥ 0: prove the **base case** P(0), then prove the **inductive step** P(n) ⇒ P(n+1) for every n. Example: 0 + 1 + … + n = n(n+1)/2. The base case holds. Assuming it for n, adding n+1 gives n(n+1)/2 + (n+1) = (n+1)(n+2)/2.

?pretest Prove 1 + 2 + … + n = n(n+1)/2 — which two things must you show?
= The base case (n = 1: 1 = 1·2/2), and that if it holds for n, it holds for n+1.

?recall What are the two parts of an induction proof, and what does the step assume?
= The base case, and the inductive step, which assumes P(n) (the inductive hypothesis) and proves P(n+1).

?apply Prove by induction that 2ⁿ > n for all n ≥ 1.
= Base: 2¹ = 2 > 1. Step: if 2ⁿ > n, then 2ⁿ⁺¹ = 2·2ⁿ > 2n ≥ n + 1 for n ≥ 1.

# Strong induction {#strong-induction}
group: proof
tags: proofs
source: mcs
requires: induction

**Strong induction** lets the step assume P(0), P(1), …, P(n) — **all** smaller cases — to prove P(n+1). It is logically equivalent to ordinary induction, but more convenient when n+1 breaks into pieces of arbitrary smaller size. Example: every integer ≥ 2 is a product of primes. If n+1 isn't prime, n+1 = a·b with 2 ≤ a, b ≤ n, and both factors are products of primes by hypothesis.

?recall How does strong induction differ from ordinary induction?
= The inductive step may assume the claim for all values up to n, not just n itself.

?compare When is strong induction the natural choice over ordinary induction?
= When the n+1 case reduces to smaller cases other than just n, e.g. splitting into factors, or recursive algorithms that halve the input.

# Pigeonhole principle {#pigeonhole}
tags: counting, proofs
source: mcs

If more than k items are put into k boxes, some box contains at least 2 items. Generalized: n items in k boxes means some box has at least ⌈n/k⌉ items. It's the basis of many existence proofs and lower bounds, e.g. any hash function from a larger set to a smaller one must have collisions.

?pretest In a group of 367 people, must two share a birthday?
= Yes. There are at most 366 possible birthdays, so by pigeonhole two people must coincide.

?recall State the generalized pigeonhole principle.
= Placing n objects into k boxes forces at least one box to contain ⌈n/k⌉ or more objects.

?apply Why must any compression scheme fail to shrink some input?
= There are 2ⁿ strings of length n but fewer than 2ⁿ shorter strings. By pigeonhole, two inputs would map to the same output, so lossless compression can't shrink every input.

# Equivalence relations {#equivalence-relations}
tags: sets, relations
source: mcs

A relation R on a set is an **equivalence relation** if it is **reflexive** (a R a), **symmetric** (a R b ⇒ b R a) and **transitive** (a R b and b R c ⇒ a R c). Equivalence relations **partition** the set into disjoint **equivalence classes**. Example: congruence mod n partitions the integers into n residue classes.

?recall What three properties define an equivalence relation?
= Reflexive, symmetric, transitive.

?apply Is "is a friend of" an equivalence relation?
= Usually not. It may be symmetric, but it isn't transitive (your friend's friend isn't necessarily your friend) or necessarily reflexive.

# GCD and Euclid's algorithm {#euclid}
group: number-theory
tags: number-theory, algorithms
source: mcs

Euclid's algorithm computes gcd(a, b) using **gcd(a, b) = gcd(b, a mod b)**, with gcd(a, 0) = a. It takes O(log min(a, b)) steps, because the remainders shrink at least as fast as the Fibonacci numbers grow. The extended version also finds integers s, t with **s·a + t·b = gcd(a, b)** (Bézout's identity).

?pretest Compute gcd(252, 105).
= gcd(252,105) → gcd(105, 42) → gcd(42, 21) → gcd(21, 0) = 21.

?recall Why does gcd(a, b) = gcd(b, a mod b)?
= a mod b = a − qb, so any common divisor of a and b also divides a mod b, and vice versa. The two pairs have the same set of common divisors.

# Modular inverses {#modular-inverse}
group: number-theory
tags: number-theory, cryptography
source: mcs
requires: euclid

A **modular inverse** of a mod n is an x with a·x ≡ 1 (mod n). It exists **iff gcd(a, n) = 1**. Extended Euclid finds it: if s·a + t·n = 1, then s·a ≡ 1 (mod n). When n is prime, every non-zero a has an inverse, and Fermat's little theorem gives a^(p−1) ≡ 1 (mod p). Modular inverses are essential for RSA, where the private exponent d is the inverse of e mod φ(n).

?pretest Does 4 have a multiplicative inverse mod 10?
= No. gcd(4, 10) = 2 ≠ 1, so 4x mod 10 is always even and can never equal 1.

?recall When does a have an inverse mod n, and how do you compute it?
= Exactly when gcd(a, n) = 1. Use extended Euclid to find s·a + t·n = 1; then s mod n is the inverse.

?apply Find the inverse of 3 mod 7.
= 5, because 3·5 = 15 ≡ 1 (mod 7).

# Permutations and combinations {#counting}
group: counting
tags: counting, combinatorics
source: mcs

- Ordered selections of k items from n distinct items: **n!/(n−k)!** (permutations).
- Unordered selections: **C(n, k) = n!/(k!(n−k)!)** (combinations): divide out the k! orderings of each chosen set.
- Sequences of length k over n symbols, with repetition allowed: **nᵏ**.

Useful principles: the product rule, the sum rule, and the division rule (divide when every outcome is counted the same number of times).

?pretest How many 5-card poker hands are there from a 52-card deck?
= C(52, 5) = 2,598,960. Order doesn't matter in a hand.

?recall Why is C(n, k) = n!/(k!(n−k)!)?
= There are n!/(n−k)! ordered selections, and each unordered set of k is counted k! times (once per ordering), so divide by k!.

?apply How many 8-character passwords use lowercase letters only, with repetition?
= 26⁸ ≈ 2.1 × 10¹¹.

# Inclusion–exclusion {#inclusion-exclusion}
group: counting
tags: counting
source: mcs
requires: counting

To count a union, add the set sizes and correct for overlaps: |A ∪ B| = |A| + |B| − |A ∩ B|. For three sets: |A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|. In general, the signs alternate by the size of the intersection.

?pretest How many integers from 1 to 100 are divisible by 2 or 3?
= 50 + 33 − 16 = 67 (subtract the multiples of 6, which were counted twice).

?recall State inclusion–exclusion for two sets and explain the minus term.
= |A ∪ B| = |A| + |B| − |A ∩ B|. Elements in both sets were counted twice, so remove them once.

# Conditional probability and Bayes' rule {#bayes}
group: probability
tags: probability
source: stat110

P(A | B) = P(A ∩ B) / P(B). **Bayes' rule** flips the conditioning: P(A | B) = P(B | A)·P(A) / P(B), where P(B) = P(B | A)P(A) + P(B | ¬A)P(¬A) by the law of total probability. A classic trap is ignoring the **base rate** P(A).

?pretest A disease affects 1% of people. A test catches 99% of cases but also flags 5% of healthy people. If you test positive, roughly how likely are you to have it?
= About 17%. P = 0.99·0.01 / (0.99·0.01 + 0.05·0.99) ≈ 0.0099/0.0594 ≈ 0.167. The low base rate dominates.

?recall Write Bayes' rule and the law of total probability for the denominator.
= P(A|B) = P(B|A)P(A)/P(B), with P(B) = P(B|A)P(A) + P(B|¬A)P(¬A).

?compare P(A | B) vs P(B | A) — why does mixing them up matter?
= They can differ hugely (the prosecutor's fallacy). P(positive | disease) can be 99% while P(disease | positive) is about 17%, depending on base rates.

# Independence {#independence}
group: probability
tags: probability
source: stat110
requires: bayes

Events A and B are **independent** if P(A ∩ B) = P(A)·P(B), or equivalently P(A | B) = P(A): knowing B tells you nothing about A. **Pairwise** independence of three events does *not* imply **mutual** independence. Independence is also different from being **disjoint**: disjoint events with non-zero probability are strongly *dependent*, since if one happens the other can't.

?pretest If A and B can't both happen (disjoint) and each has positive probability, are they independent?
= No. P(A ∩ B) = 0 ≠ P(A)P(B) > 0. Knowing A happened tells you B didn't.

?recall Give two equivalent definitions of independence of A and B.
= P(A ∩ B) = P(A)P(B), or (when P(B) > 0) P(A | B) = P(A).

# Linearity of expectation {#linearity-expectation}
group: probability
tags: probability, randomized
source: stat110
requires: independence

**E[X + Y] = E[X] + E[Y] always**, even when X and Y are dependent. Combined with **indicator variables** (Iₐ = 1 if event a happens, otherwise 0, so E[Iₐ] = P(a)), it makes hard expectations easy: write a count as a sum of indicators and add up their probabilities. This is how randomized quicksort's comparison count is analyzed.

?pretest n people throw their hats in a pile and each picks one at random. What's the expected number who get their own hat back?
= 1. Each person gets their own hat with probability 1/n, and linearity sums n × 1/n = 1, despite heavy dependence.

?recall Does linearity of expectation require independence?
= No. E[X + Y] = E[X] + E[Y] holds for any random variables. (Multiplication, E[XY] = E[X]E[Y], does need independence.)

?apply Expected number of heads-heads (HH) adjacent pairs in n fair coin flips?
= Use an indicator for each of the n−1 adjacent pairs, each with probability 1/4. Expected value = (n−1)/4.

# Variance {#variance}
group: probability
tags: probability, statistics
source: stat110
requires: linearity-expectation

Var(X) = E[(X − E[X])²] = E[X²] − (E[X])². The standard deviation is √Var, in the same units as X. Scaling: Var(aX + b) = a²Var(X). For **independent** X and Y, Var(X + Y) = Var(X) + Var(Y). So the mean of n i.i.d. samples has variance σ²/n, and its standard deviation shrinks like 1/√n.

?recall How does the variance of a sample mean of n i.i.d. variables scale?
= Var(X̄) = σ²/n, so the standard deviation falls as 1/√n.

?apply Var(3X + 5) if Var(X) = 2?
= 9 · 2 = 18. Adding a constant doesn't change variance.

# The derivative {#derivative}
group: calculus
tags: calculus
source: calc

The derivative f′(x) = lim_{h→0} (f(x+h) − f(x))/h is the instantaneous rate of change: the slope of the tangent line. Linear approximation: f(x + h) ≈ f(x) + f′(x)·h for small h. Rules worth knowing cold: power (xⁿ)′ = n·xⁿ⁻¹, (eˣ)′ = eˣ, (ln x)′ = 1/x, plus the product and quotient rules.

?recall Write the limit definition of the derivative.
= f′(x) = lim_{h→0} [f(x+h) − f(x)] / h.

?apply Use linear approximation to estimate √(4.1).
= f(x) = √x, f′(x) = 1/(2√x). √4.1 ≈ 2 + 0.1·(1/4) = 2.025 (actual ≈ 2.0248).

# The chain rule {#chain-rule}
group: calculus
tags: calculus, ml-math
source: calc
requires: derivative

For a composition y = f(g(x)): **dy/dx = f′(g(x))·g′(x)**, or in Leibniz form, dy/dx = (dy/du)(du/dx) with u = g(x). Rates multiply along a chain of dependencies. Backpropagation is the chain rule applied systematically through a computation graph, reusing intermediate products.

?pretest What is d/dx of sin(x²)?
= cos(x²)·2x — differentiate the outer function at the inner one, times the inner derivative.

?recall State the chain rule.
= (f∘g)′(x) = f′(g(x))·g′(x). In Leibniz form: dy/dx = dy/du · du/dx.

?apply d/dx of e^(3x+1)?
= 3·e^(3x+1).

# Matrices as linear transformations {#matrix-transform}
group: linear-algebra
tags: linear-algebra
source: essence-la

A matrix is a **linear map**: its columns show where the basis vectors land. Applying A to v means taking the combination of A's columns weighted by v's entries. **Matrix multiplication is composition**: AB means "apply B, then A". That's why it's generally not commutative. The **determinant** is the factor by which the map scales area or volume. det = 0 means the map squashes space into a lower dimension, so it isn't invertible.

?pretest A 2×2 matrix has columns (1, 0) and (1, 1). What does it do to the unit square?
= It shears it: î stays put and ĵ moves to (1, 1). The area is unchanged (determinant 1).

?recall What do a matrix's columns tell you, and what does AB mean geometrically?
= The columns are the images of the basis vectors. AB is the transformation "first B, then A".

?explain Why does det(A) = 0 mean A has no inverse?
= The map collapses space onto a lower-dimensional subspace, so different inputs land on the same output and the map can't be undone.

# Dot product {#dot-product}
group: linear-algebra
tags: linear-algebra, ml-math
source: essence-la

a·b = Σ aᵢbᵢ = |a||b|cos θ. It's positive when vectors point the same way, zero when orthogonal, and negative when opposed. a·b/|b| is the length of a's projection onto b. **Cosine similarity** a·b/(|a||b|) compares directions regardless of length. It's used throughout embeddings and retrieval, and attention scores are dot products between query and key vectors.

?recall Give the algebraic and geometric definitions of the dot product.
= Σ aᵢbᵢ, and |a||b|cos θ.

?apply Two unit embedding vectors have dot product 0.95. What does that say?
= They point in nearly the same direction (cos θ = 0.95, θ ≈ 18°), so they're highly similar.

# Eigenvectors and eigenvalues {#eigenvectors}
group: linear-algebra
tags: linear-algebra
source: la1806
requires: matrix-transform

An **eigenvector** v of A is a non-zero vector that A only scales: **Av = λv**, where λ is its eigenvalue. Eigenvalues are the roots of det(A − λI) = 0. In an eigenvector basis, A acts diagonally, so powers are easy: Aᵏ = PDᵏP⁻¹. Applications: Markov chains (stationary distribution = eigenvector with λ = 1), PageRank, PCA (eigenvectors of the covariance matrix), and stability analysis.

?pretest A 2D rotation by 90° — does it have any real eigenvectors?
= No. Every non-zero vector changes direction. Its eigenvalues are complex (±i).

?recall Define eigenvector and eigenvalue, and how you find eigenvalues.
= Av = λv with v ≠ 0. Solve the characteristic equation det(A − λI) = 0.

?explain Why do eigenvectors make computing Aᵏ easy?
= If A = PDP⁻¹ with D diagonal, then Aᵏ = PDᵏP⁻¹, and Dᵏ just raises each eigenvalue to the k-th power.

# The gradient {#gradient}
group: calculus
tags: calculus, ml-math
source: calc
requires: chain-rule, dot-product

For f: ℝⁿ → ℝ, the **gradient** ∇f is the vector of partial derivatives (∂f/∂x₁, …, ∂f/∂xₙ). It points in the direction of **steepest increase**, and its length is the rate of increase in that direction. The directional derivative along a unit vector u is ∇f·u. Moving against the gradient decreases f fastest locally, which is the basis of gradient descent.

?recall What direction does the gradient point, and why does that matter for optimization?
= The direction of steepest ascent. Stepping along −∇f decreases the function fastest locally, which is gradient descent.

?apply Compute ∇f for f(x, y) = x² + 3xy.
= (2x + 3y, 3x).
