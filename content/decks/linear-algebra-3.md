---
id: linear-algebra-3
title: Linear Algebra 3: Spectral Theory & Applications
subject: Linear Algebra
level: 3
start: paused
track: Linear Algebra · Level 3 · Advanced theory and applied linear algebra
description: The spectral theorem, positive definite matrices, the singular value decomposition, PCA and low-rank approximation, pseudoinverses, norms and conditioning, Jordan form, inner product spaces, numerical methods, and linear algebra in machine learning and graphs. Follows MIT 18.065, Axler and Trefethen & Bau.
---

## Resources
- mit18065 | [MIT 18.065 Matrix Methods in Data Analysis, Signal Processing, and Machine Learning](https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/) | MIT OpenCourseWare | course
- axler3 | [Axler: Linear Algebra Done Right](https://linear.axler.net/) | Sheldon Axler | book
- strang3 | [MIT 18.06SC Linear Algebra](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/) | MIT OpenCourseWare | course
- mml | [Mathematics for Machine Learning (Deisenroth, Faisal, Ong)](https://mml-book.github.io/) | Cambridge University Press (free PDF) | book
- fastla | [fast.ai Computational Linear Algebra](https://github.com/fastai/numerical-linear-algebra) | fast.ai | course

# Symmetric matrices and the spectral theorem {#spectral-theorem}
group: spectral
tags: symmetric, eigenvalues
source: strang3
requires: linear-algebra-2/diagonalization, linear-algebra-2/orthogonality

**Spectral theorem**: every real **symmetric** matrix S has **real eigenvalues** and **orthonormal eigenvectors**, so **S = QΛQᵀ** (Q orthogonal). Equivalently S = Σ λᵢ qᵢqᵢᵀ: a sum of rank-one projections weighted by eigenvalues.

Why: Sx = λx, x̄ᵀSx is real → λ real; eigenvectors for different λ are orthogonal since λ₁x·y = Sx·y = x·Sy = λ₂x·y. Repeated eigenvalues still have a full set of eigenvectors.

Complex version: Hermitian (and more generally **normal**, AAᴴ = AᴴA) matrices are unitarily diagonalizable.

?recall State the spectral theorem for real symmetric matrices.
= S = QΛQᵀ: real eigenvalues and an orthonormal basis of eigenvectors.

?explain Why are eigenvectors of a symmetric matrix for distinct eigenvalues orthogonal?
= λ₁(x·y) = (Sx)·y = x·(Sy) = λ₂(x·y); with λ₁ ≠ λ₂ this forces x·y = 0.

# Positive definite matrices {#positive-definite}
group: spectral
tags: symmetric, optimization
source: mit18065
requires: spectral-theorem

A symmetric S is **positive definite** if **xᵀSx > 0 for all x ≠ 0**. Equivalent tests:
- all **eigenvalues > 0**;
- all **pivots > 0**;
- all leading **principal minors > 0** (Sylvester);
- **S = AᵀA** for some A with independent columns (Cholesky: S = LLᵀ).

**Semidefinite**: ≥ 0 (covariance matrices, Gram matrices AᵀA). xᵀSx = 1 is an **ellipsoid** with axes along eigenvectors, lengths 1/√λ.

In optimization, a critical point is a **minimum** when the **Hessian** is positive definite: the second-derivative test in many variables. Convex quadratic functions have PD Hessians.

?apply Is [2 −1; −1 2] positive definite?
= Yes: leading minors 2 > 0 and 4 − 1 = 3 > 0 (eigenvalues 1 and 3).

?explain Why is AᵀA always positive semidefinite?
= xᵀAᵀAx = ‖Ax‖² ≥ 0; it's definite when A's columns are independent (Ax = 0 only for x = 0).

# Quadratic forms and the Rayleigh quotient {#quadratic-forms}
group: spectral
tags: symmetric, optimization
source: strang3
requires: positive-definite

A **quadratic form** q(x) = xᵀSx. Rotating to eigenvector coordinates (**principal axes**) removes cross terms: q = λ₁y₁² + … + λₙyₙ², classifying conic sections and quadric surfaces.

**Rayleigh quotient** R(x) = xᵀSx / xᵀx lies between λ_min and λ_max, reaching them at the corresponding eigenvectors. So **λ_max = max over unit x of xᵀSx**. The **Courant–Fischer min-max theorem** characterizes every eigenvalue this way.

?apply Classify the curve 5x² + 4xy + 2y² = 1.
= S = [5 2; 2 2], eigenvalues 6 and 1 (both positive): an ellipse with semi-axes 1/√6 and 1.

?recall What is the maximum of xᵀSx over unit vectors x?
= The largest eigenvalue of S, achieved at its eigenvector.

# The singular value decomposition {#svd}
group: svd
tags: SVD, factorization
source: mit18065
requires: spectral-theorem, linear-algebra-2/four-subspaces

**Every** m × n matrix factors as **A = UΣVᵀ**: U (m × m) and V (n × n) orthogonal, Σ diagonal with **singular values σ₁ ≥ σ₂ ≥ … ≥ 0**.

- **σᵢ² are the eigenvalues of AᵀA** (and AAᵀ); V's columns are eigenvectors of AᵀA, U's of AAᵀ. **Avᵢ = σᵢuᵢ**.
- Geometrically: rotate (Vᵀ), stretch along axes (Σ), rotate (U). The unit sphere becomes an ellipsoid with semi-axes σᵢ.
- Number of nonzero σ = **rank**. The first r columns of V and U give orthonormal bases of the row space and column space; the rest give the null spaces.
- **‖A‖₂ = σ₁**; condition number σ₁/σₙ.

?recall How are singular values related to eigenvalues?
= σᵢ = √(eigenvalues of AᵀA). For symmetric positive semidefinite A they equal its eigenvalues.

?explain Why does every matrix have an SVD while not every matrix is diagonalizable?
= AᵀA is always symmetric positive semidefinite, so the spectral theorem supplies orthonormal V; U is then built from Avᵢ/σᵢ, using two different bases instead of one.

# Low-rank approximation and PCA {#pca}
group: svd
tags: SVD, data
source: mml
requires: svd

**Eckart–Young**: the best rank-k approximation of A (in 2-norm and Frobenius norm) is **A_k = σ₁u₁v₁ᵀ + … + σ_ku_kv_kᵀ**, keeping the k largest singular values. Error ‖A − A_k‖₂ = σ_{k+1}.

**Principal component analysis (PCA)**: centre the data matrix X (rows = samples), then the right singular vectors are the **principal directions** of maximum variance; σᵢ²/(n − 1) are the variances along them (eigenvalues of the covariance matrix). Project onto the top k components to reduce dimension while keeping the most variance.

Uses: image compression, denoising, recommender systems (latent factors), latent semantic analysis, eigenfaces.

?apply A 1000 × 1000 image is approximated with rank 50. How many numbers are stored, compared with the original?
= 50 × (1000 + 1000 + 1) ≈ 100,050 numbers versus 1,000,000 (about 10%).

?explain Why must data be centred before PCA?
= PCA finds directions of maximum variance about the mean; without centring, the first component mostly points toward the mean rather than along the spread.

# The pseudoinverse {#pseudoinverse}
group: svd
tags: SVD, least squares
source: mit18065
requires: svd, linear-algebra-2/least-squares

The **Moore–Penrose pseudoinverse** A⁺ = VΣ⁺Uᵀ, where Σ⁺ inverts the nonzero σᵢ and leaves zeros. It works for any shape or rank.

**x⁺ = A⁺b** is the **minimum-norm least-squares solution**: it minimizes ‖Ax − b‖, and among all minimizers has the smallest ‖x‖ (lies in the row space). If A has independent columns, A⁺ = (AᵀA)⁻¹Aᵀ; if invertible, A⁺ = A⁻¹.

**Truncated SVD / ridge regression**: dropping or damping tiny σᵢ regularizes ill-posed problems (x = Σ σᵢ/(σᵢ² + λ) (uᵢᵀb) vᵢ for ridge).

?recall What does A⁺b give when Ax = b has infinitely many solutions?
= The solution with the smallest norm (the one in the row space).

?explain Why does regularization help when A has tiny singular values?
= Dividing by tiny σᵢ hugely amplifies noise in b; damping or dropping those terms trades a little bias for much lower variance.

# Norms and conditioning {#conditioning}
group: numerical
tags: numerical, norms
source: fastla
requires: svd

**Vector norms**: ‖x‖₁ = Σ|xᵢ|, ‖x‖₂ (Euclidean), ‖x‖_∞ = max|xᵢ|. **Matrix norms**: induced 2-norm ‖A‖₂ = σ₁; **Frobenius** ‖A‖_F = √(Σaᵢⱼ²) = √(Σσᵢ²).

**Condition number κ(A) = ‖A‖‖A⁻¹‖ = σ_max/σ_min** (2-norm). Relative error in x can be up to κ × relative error in b. Rule of thumb: you lose about **log₁₀κ digits** of accuracy. Ill-conditioned examples: Hilbert matrices, nearly dependent columns, AᵀA (κ squared).

**Backward stability**: a good algorithm gives the exact answer to a slightly perturbed problem; accuracy then depends on conditioning. Partial pivoting makes Gaussian elimination stable in practice.

?apply A system has κ = 10⁸ and data accurate to 16 digits. Roughly how many correct digits can you expect?
= About 16 − 8 = 8.

?explain Why is solving least squares via AᵀA numerically risky?
= κ(AᵀA) = κ(A)², doubling the digits lost; QR or SVD avoids squaring the condition number.

# Iterative and eigenvalue algorithms {#numerical-eigen}
group: numerical
tags: numerical, algorithms
source: fastla
requires: conditioning, linear-algebra-2/gram-schmidt

- **Power iteration**: repeatedly multiply by A and normalize; converges to the dominant eigenvector at rate |λ₂/λ₁|. PageRank uses it. **Inverse iteration** (multiply by (A − µI)⁻¹) finds the eigenvalue nearest µ; **Rayleigh quotient iteration** converges cubically for symmetric matrices.
- **QR algorithm**: A₀ = A; factor A_k = Q_kR_k, set A_{k+1} = R_kQ_k (similar to A). Converges to triangular (Schur) form revealing eigenvalues; made practical by Hessenberg reduction and shifts. The standard dense eigenvalue method.
- **Iterative solvers** for large sparse Ax = b: Jacobi, Gauss–Seidel, **conjugate gradient** (symmetric positive definite; at most n steps in exact arithmetic, fast when eigenvalues cluster), GMRES. **Krylov subspaces** span{b, Ab, A²b, …}; preconditioning speeds convergence.

?recall What determines how fast power iteration converges?
= The ratio |λ₂/λ₁| of the second-largest to largest eigenvalue magnitude; closer to 1 means slower.

?explain Why are A_k in the QR algorithm all similar to A?
= A_{k+1} = R_kQ_k = Q_kᵀ(Q_kR_k)Q_k = Q_kᵀA_kQ_k, an orthogonal similarity, so eigenvalues are preserved.

# Inner product spaces {#inner-product-spaces}
group: abstract
tags: abstract, orthogonality
source: axler3
requires: linear-algebra-2/orthogonality, linear-algebra-2/vector-spaces

An **inner product** ⟨u, v⟩ is linear in one slot, (conjugate-)symmetric, and positive definite. It gives length, angle and orthogonality to abstract spaces.

Example: functions on [−π, π] with ⟨f, g⟩ = ∫ f(x)g(x) dx. Then {1, cos nx, sin nx} is an orthogonal set, and **Fourier series** are orthogonal projections onto it: coefficients aₙ = ⟨f, cos nx⟩/⟨cos nx, cos nx⟩. **Orthogonal polynomials** (Legendre, Chebyshev) come from Gram–Schmidt on 1, x, x², ….

**Riesz representation**: every linear functional is ⟨·, v⟩ for some v. **Adjoint** T* satisfies ⟨Tu, v⟩ = ⟨u, T*v⟩; **self-adjoint** operators (T* = T) have real eigenvalues and orthonormal eigenbases (the spectral theorem in abstract form; in infinite dimensions, the mathematics of quantum mechanics).

?apply With ⟨f, g⟩ = ∫₋₁¹ fg dx, are 1 and x orthogonal? x and x²?
= ∫x dx = 0 and ∫x³ dx = 0 over [−1, 1], so yes in both cases (odd integrands).

?explain How is a Fourier series an orthogonal projection?
= The sines and cosines form an orthogonal basis; each coefficient is the projection of f onto one basis function, and truncating gives the best approximation in the span.

# Jordan canonical form {#jordan}
group: abstract
tags: abstract, canonical forms
source: axler3
requires: linear-algebra-2/diagonalization

Not every matrix is diagonalizable, but over ℂ every matrix is similar to a **Jordan form**: block diagonal with **Jordan blocks** Jₖ(λ) (λ on the diagonal, 1s on the superdiagonal). One block per independent eigenvector; block sizes come from **generalized eigenvectors** (null spaces of (A − λI)ᵏ).

- Diagonalizable ⇔ all blocks are 1 × 1.
- The **minimal polynomial** has (x − λ)ᵏ for the largest block size k; A is diagonalizable ⇔ the minimal polynomial has no repeated roots.
- **Cayley–Hamilton**: every matrix satisfies its own characteristic polynomial: p(A) = 0.
- e^{Jt} produces terms like t e^{λt}: the source of resonance-like growth in defective ODE systems.

?apply Verify Cayley–Hamilton for A = [1 2; 3 4].
= p(λ) = λ² − 5λ − 2. A² = [7 10; 15 22]; A² − 5A − 2I = [7−5−2, 10−10; 15−15, 22−20−2] = 0.

?recall When is a matrix diagonalizable in terms of its minimal polynomial?
= When the minimal polynomial factors into distinct linear factors (no repeated roots).

# Linear algebra of graphs {#graphs}
group: applications
tags: graphs, applications
source: mit18065
requires: positive-definite, linear-algebra-2/four-subspaces

- **Adjacency matrix** A: (Aᵏ)ᵢⱼ counts walks of length k from i to j.
- **Incidence matrix** (edges × nodes): its null space is constant vectors on each connected component; Kirchhoff's laws are its four subspaces (currents, potentials, loops).
- **Graph Laplacian L = D − A** (D = degrees): symmetric positive semidefinite; xᵀLx = Σ_{edges}(xᵢ − xⱼ)². **Number of zero eigenvalues = number of connected components**. The second-smallest eigenvalue (**algebraic connectivity**) and its eigenvector (**Fiedler vector**) drive **spectral clustering** and graph partitioning.
- PageRank: the dominant eigenvector of a modified Markov matrix of the web graph.

?recall What does the multiplicity of eigenvalue 0 of a graph Laplacian tell you?
= The number of connected components.

?apply In a triangle graph, how many walks of length 2 go from a vertex back to itself?
= 2 (out along either edge and straight back), the diagonal of A².

# Linear algebra in machine learning {#ml-linear-algebra}
group: applications
tags: machine learning, applications
source: mml
requires: pca, pseudoinverse

- **Linear regression**: least squares (normal equations, QR, or SVD); **ridge** adds λI to AᵀA.
- **Neural networks**: each layer is y = σ(Wx + b): a matrix multiply then a nonlinearity. Training uses gradients computed by the chain rule with Jacobians (backpropagation is matrix calculus).
- **Attention** (transformers): softmax(QKᵀ/√d)V, products of learned projections of the input.
- **Low-rank adaptation (LoRA)**: fine-tune with ΔW = BA of small rank r.
- **Embeddings**: words, images and users as vectors; similarity by **cosine** (normalized dot product).
- **Kernel methods**: implicit inner products in high-dimensional feature spaces (Gram matrices are PSD).
- **Gradient descent** convergence depends on the Hessian's condition number; momentum and preconditioning (Adam) help.

?explain Why does LoRA reduce the cost of fine-tuning?
= Instead of updating a d × d weight matrix (d² parameters), it learns two thin matrices of rank r (about 2dr parameters), assuming the needed change is approximately low-rank.

?recall What linear algebra operation is at the heart of attention?
= Matrix products: queries times keys transposed (similarity scores), softmax-normalized, then multiplied by values.

# Tensors and multilinear algebra {#tensors}
group: applications
tags: tensors, advanced
source: mit18065
requires: svd

A **tensor** is a multi-dimensional array (order 3+: e.g. a video is height × width × time; a batch of RGB images is 4D) or, abstractly, a multilinear map. Operations: **contraction** (generalized matrix multiply, Einstein summation), **outer/tensor (Kronecker) product** (dim multiplies: dim(V ⊗ W) = dim V · dim W).

Decompositions generalize SVD: **CP** (sum of rank-one outer products; tensor rank is NP-hard to compute) and **Tucker/HOSVD** (core tensor times factor matrices). Used for compressing neural nets, chemometrics, and in physics as the language of stress, the metric in general relativity, and multi-qubit quantum states (whose dimension grows as 2ⁿ).

?recall What is the dimension of the tensor product of a 3-dimensional and a 4-dimensional space?
= 12 (dimensions multiply).

?explain Why does simulating n qubits classically get hard so fast?
= The joint state lives in a tensor product of n two-dimensional spaces, which has dimension 2ⁿ.
