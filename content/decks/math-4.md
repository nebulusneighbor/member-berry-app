---
id: math-4
title: Mathematics 5: Probability & Statistics
subject: Mathematics
level: 5
start: paused
track: Mathematics · Level 5 · Probability theory and statistical inference
description: From counting and probability rules through random variables, the key distributions, expectation and variance, joint distributions, limit theorems, estimation, confidence intervals, hypothesis testing, regression, Bayesian inference and study design. Follows Harvard Stat 110, OpenStax Introductory Statistics and MIT 18.05.
---

## Resources
- stat110b | [Harvard Stat 110: Probability (Joe Blitzstein)](https://stat110.hsites.harvard.edu/) | Harvard | course
- mit1805 | [MIT 18.05 Introduction to Probability and Statistics](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/) | MIT OpenCourseWare | course
- osstats | [OpenStax Introductory Statistics 2e](https://openstax.org/details/books/introductory-statistics-2e) | Open textbook | book
- seeingtheory | [Seeing Theory (visual probability)](https://seeing-theory.brown.edu/) | Brown University | notes
- islr | [An Introduction to Statistical Learning (free PDF)](https://www.statlearning.com/) | James, Witten, Hastie, Tibshirani | book

# Counting {#counting}
group: probability
tags: combinatorics
source: stat110b

- **Multiplication rule**: k steps with n₁, …, n_k choices → n₁⋯n_k outcomes.
- **Permutations** (order matters): n!; choosing k in order: n!/(n − k)!.
- **Combinations** (order doesn't): **C(n, k) = n!/(k!(n − k)!)**.
- Arrangements with repeats (MISSISSIPPI): 11!/(1!4!4!2!).
- **Stars and bars**: ways to put k identical items into n boxes: C(n + k − 1, k).
- **Inclusion–exclusion**: |A ∪ B| = |A| + |B| − |A ∩ B|.

?apply How many 5-card poker hands are there? How many are a full house?
= C(52, 5) = 2,598,960. Full house: 13 × C(4, 3) × 12 × C(4, 2) = 3744.

?apply How many ways to distribute 10 identical cookies among 4 children?
= C(13, 3) = 286.

# Probability axioms and conditional probability {#probability-rules}
group: probability
tags: probability
source: mit1805
requires: counting

Axioms: P(A) ≥ 0, P(S) = 1, P(A ∪ B) = P(A) + P(B) for disjoint events. Consequences: P(Aᶜ) = 1 − P(A); P(A ∪ B) = P(A) + P(B) − P(A ∩ B).

**Conditional probability**: **P(A | B) = P(A ∩ B)/P(B)**. **Multiplication rule** P(A ∩ B) = P(A | B)P(B). **Law of total probability**: P(A) = Σ P(A | Bᵢ)P(Bᵢ) over a partition. **Independence**: P(A ∩ B) = P(A)P(B) (not the same as disjoint!).

?apply Two dice are rolled. Given the sum is 8, what's the probability both show 4?
= Sum 8 has 5 outcomes (2-6, 3-5, 4-4, 5-3, 6-2); P = 1/5.

?explain Can two disjoint events with positive probabilities be independent?
= No: if A happens, B can't, so P(A ∩ B) = 0 ≠ P(A)P(B) > 0.

?apply What's the probability that at least two of 23 people share a birthday?
= 1 − (365 × 364 × … × 343)/365²³ ≈ 0.507.

# Bayes' theorem {#bayes}
group: probability
tags: probability, Bayes
source: stat110b
requires: probability-rules

**P(A | B) = P(B | A) P(A) / P(B)**, with P(B) from total probability. Prior → likelihood → posterior.

Diagnostic testing: **sensitivity** = P(+ | disease); **specificity** = P(− | no disease); **positive predictive value** = P(disease | +), which depends heavily on **prevalence** (base rate). Ignoring the base rate is the **base-rate fallacy**. Natural frequencies (imagine 10,000 people) make it intuitive.

?apply A disease has prevalence 1%. A test is 99% sensitive and 95% specific. If you test positive, what's the chance you have it?
= Per 10,000: 100 sick → 99 positive; 9,900 healthy → 495 false positives. PPV = 99/594 ≈ 16.7%.

?explain Why does the same test give a much higher PPV in a high-risk clinic?
= Higher prevalence means true positives make up a larger share of all positives relative to false positives.

# Random variables and distributions {#random-variables}
group: random-variables
tags: random variables
source: mit1805
requires: probability-rules

A **random variable** maps outcomes to numbers. **Discrete**: probability mass function p(x) = P(X = x). **Continuous**: probability density f(x), with P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx (P(X = x) = 0 for any single value). **CDF** F(x) = P(X ≤ x), non-decreasing from 0 to 1; f = F′.

**Quantiles**: the median m has F(m) = 1/2. Transformations: for Y = g(X) with g monotone, f_Y(y) = f_X(g⁻¹(y))|dg⁻¹/dy|.

?apply X has density f(x) = 2x on [0, 1]. Find P(X ≤ 1/2) and the median.
= F(x) = x². P(X ≤ ½) = 1/4. Median: m² = ½ → m = 1/√2 ≈ 0.707.

?recall What's the probability a continuous random variable equals exactly 3?
= Zero: probabilities are areas under the density, and a single point has no width.

# Expectation and variance {#expectation}
group: random-variables
tags: expectation, variance
source: stat110b
requires: random-variables

**E[X] = Σ x p(x)** or ∫ x f(x) dx: the long-run average. **Linearity**: **E[aX + bY] = aE[X] + bE[Y]** always, even for dependent variables (indicator-variable trick). **LOTUS**: E[g(X)] = Σ g(x)p(x).

**Var(X) = E[(X − µ)²] = E[X²] − (E[X])²**; SD = √Var. Var(aX + b) = a²Var(X). For **independent** X, Y: Var(X + Y) = Var X + Var Y. In general add 2Cov(X, Y).

**Covariance** Cov(X, Y) = E[XY] − E[X]E[Y]; **correlation** ρ = Cov/(σ_Xσ_Y) ∈ [−1, 1] measures **linear** association (independence ⇒ ρ = 0, not conversely).

?apply Expected number of fixed points when n letters are put randomly in n envelopes?
= Indicators: each letter is in its envelope with probability 1/n, so E = n × 1/n = 1.

?apply X has E[X] = 3, Var(X) = 4. Find E[2X − 1] and Var(2X − 1).
= E = 5; Var = 4 × 4 = 16.

# Discrete distributions {#discrete-distributions}
group: distributions
tags: distributions
source: stat110b
requires: expectation

| Distribution | Models | Mean | Variance |
|---|---|---|---|
| **Bernoulli(p)** | one success/failure | p | p(1 − p) |
| **Binomial(n, p)** | successes in n independent trials: C(n,k)pᵏ(1−p)ⁿ⁻ᵏ | np | np(1 − p) |
| **Geometric(p)** | trials until first success | 1/p | (1 − p)/p² |
| **Poisson(λ)** | counts of rare events in a fixed window: e^{−λ}λᵏ/k! | λ | λ |
| **Hypergeometric** | successes in n draws without replacement (K successes among N) | nK/N | n(K/N)(1 − K/N)(N − n)/(N − 1) |
| **Negative binomial** | trials until r successes | r/p | r(1 − p)/p² |

Poisson approximates Binomial when n is large and p small (λ = np). Geometric is **memoryless**.

?apply A call centre gets 4 calls per minute on average. Probability of no calls in a given minute?
= Poisson(4): e^{−4} ≈ 0.018.

?apply A fair coin is flipped 10 times. Probability of exactly 7 heads?
= C(10, 7)/2¹⁰ = 120/1024 ≈ 0.117.

# Continuous distributions {#continuous-distributions}
group: distributions
tags: distributions
source: mit1805
requires: discrete-distributions

- **Uniform(a, b)**: mean (a + b)/2, variance (b − a)²/12.
- **Exponential(λ)**: f = λe^{−λx}, mean 1/λ; **memoryless**; waiting time between Poisson events.
- **Normal N(µ, σ²)**: bell curve; **standardize Z = (X − µ)/σ**. **68–95–99.7 rule**. Sums of independent normals are normal.
- **Gamma**, **Beta** (on [0, 1]; conjugate prior for proportions), **chi-square**, **t**, **F** (sampling distributions), **log-normal** (multiplicative processes).

?apply Heights are N(170, 10²) cm. What fraction exceed 190 cm?
= Z = 2: P(Z > 2) ≈ 0.023 (2.3%).

?explain What does memorylessness of the exponential mean?
= P(X > s + t | X > s) = P(X > t): having waited s already doesn't change the distribution of the remaining wait.

# Joint distributions and conditional expectation {#joint}
group: random-variables
tags: joint distributions
source: stat110b
requires: expectation, continuous-distributions

Joint pmf/pdf f(x, y); **marginals** by summing/integrating out the other variable; **conditional** f(y | x) = f(x, y)/f_X(x). Independent ⇔ f(x, y) = f_X(x)f_Y(y).

**Conditional expectation** E[Y | X] is itself a random variable. **Law of total expectation (Adam's law)**: E[Y] = E[E[Y | X]]. **Law of total variance (Eve's law)**: Var(Y) = E[Var(Y | X)] + Var(E[Y | X]).

**Multivariate normal**: defined by mean vector and covariance matrix; uncorrelated components are independent; linear combinations stay normal.

?apply A die is rolled; then a coin is flipped that many times. Expected number of heads?
= E[E[H | N]] = E[N/2] = 3.5/2 = 1.75.

?recall State Eve's law in words.
= Total variance = average within-group variance + variance of the group means.

# Inequalities and limit theorems {#limit-theorems}
group: limits
tags: limit theorems
source: mit1805
requires: joint

- **Markov**: P(X ≥ a) ≤ E[X]/a for X ≥ 0. **Chebyshev**: P(|X − µ| ≥ kσ) ≤ 1/k².
- **Law of large numbers**: the sample mean X̄ₙ → µ as n → ∞. (Doesn't mean outcomes "balance out" in the short run: the **gambler's fallacy**.)
- **Central limit theorem**: for iid variables with finite variance, **X̄ₙ is approximately N(µ, σ²/n)** for large n, whatever the original distribution. The **standard error** σ/√n shrinks like 1/√n: four times the data halves the uncertainty.

?apply Average of 100 rolls of a fair die: approximate distribution?
= Mean 3.5, SD of one roll ≈ 1.708, so X̄ ≈ N(3.5, 0.1708²); 95% of averages within about 3.5 ± 0.34.

?explain Why does the CLT make the normal distribution so common?
= Many quantities are sums or averages of many small independent effects, and the CLT says such sums tend to be normal regardless of the components' distributions.

# Descriptive statistics and data visualization {#descriptive}
group: statistics
tags: descriptive statistics
source: osstats
requires: expectation

- **Centre**: mean (sensitive to outliers), median (robust), mode.
- **Spread**: range, **IQR** (Q3 − Q1; robust), **sample variance s² = Σ(xᵢ − x̄)²/(n − 1)** (n − 1 makes it unbiased), SD.
- **Shape**: skew (mean pulled toward the long tail), modality.
- Outliers: beyond 1.5 × IQR from the quartiles (box plots). z-scores.
- Plots: histogram, box plot, scatter plot (with correlation r), Q–Q plot (checks normality).
- **Simpson's paradox**: a trend in every subgroup can reverse when groups are combined (confounding by group size).

?apply Data: 2, 3, 3, 5, 100. Which better describes the centre, mean or median?
= Median (3); the mean (22.6) is pulled far up by the outlier.

?explain Give an example of Simpson's paradox.
= A treatment can have higher success rates in both mild and severe cases yet a lower overall rate, if it was mostly given to severe cases.

# Sampling and study design {#study-design}
group: statistics
tags: study design
source: osstats
requires: descriptive

- **Population vs sample**; **parameter vs statistic**.
- **Random sampling** (simple, stratified, cluster) avoids **selection bias**; convenience and voluntary-response samples are biased. Also beware non-response and leading questions.
- **Observational studies** show **association**; **confounders** can create spurious links. **Randomized controlled experiments** (random assignment, control group, **blinding**/double-blinding, placebo, replication) can establish **causation**.
- **Correlation ≠ causation**: consider reverse causation and confounding.
- Other designs: cohort (prospective), case–control (retrospective; odds ratios), cross-sectional, matched pairs, blocking.

?explain Why does random assignment allow causal conclusions?
= It balances confounders (measured and unmeasured) between groups on average, so outcome differences can be attributed to the treatment.

?apply A study finds coffee drinkers have more lung cancer. What confounder should you suspect?
= Smoking: smokers drink more coffee and smoking causes lung cancer.

# Point estimation {#estimation}
group: inference
tags: estimation
source: mit1805
requires: limit-theorems

An **estimator** θ̂ is a statistic used to estimate a parameter. Properties: **bias** E[θ̂] − θ, **variance**, **mean squared error = bias² + variance** (the bias–variance trade-off), **consistency** (θ̂ → θ as n grows).

- **Method of moments**: match sample moments to theoretical ones.
- **Maximum likelihood (MLE)**: choose θ maximizing L(θ) = Π f(xᵢ | θ) (usually maximize the log-likelihood). Coin with k heads in n flips: p̂ = k/n. Normal: µ̂ = x̄, σ̂² = Σ(xᵢ − x̄)²/n (slightly biased). MLEs are consistent and asymptotically normal and efficient.

?apply Find the MLE of λ for Poisson observations x₁, …, xₙ.
= log L = Σ(xᵢ log λ − λ − log xᵢ!); derivative Σxᵢ/λ − n = 0 → λ̂ = x̄.

?explain Why can a biased estimator sometimes be preferred?
= If its variance is much smaller, its mean squared error (bias² + variance) can be lower than an unbiased estimator's.

# Confidence intervals {#confidence-intervals}
group: inference
tags: confidence intervals
source: osstats
requires: estimation, continuous-distributions

A **95% confidence interval** is produced by a procedure that captures the true parameter in 95% of repeated samples. It is **not** "95% probability the parameter is in this particular interval" (in the frequentist view).

- Mean, σ known: x̄ ± z* σ/√n (z* = 1.96 for 95%).
- Mean, σ unknown: **x̄ ± t* s/√n** with n − 1 degrees of freedom (t has heavier tails; → normal as n grows).
- Proportion: **p̂ ± z*√(p̂(1 − p̂)/n)**.
- Width shrinks with √n; to halve the margin of error, quadruple n. Higher confidence → wider.
- **Bootstrap**: resample the data with replacement to approximate sampling distributions without formulas.

?apply A poll of 1000 finds 52% support. Give a 95% CI.
= SE = √(0.52 × 0.48/1000) ≈ 0.0158; margin ≈ 0.031: 48.9% to 55.1%.

?explain What does "95% confidence" actually mean?
= If we repeated the sampling many times, 95% of intervals built this way would contain the true value.

# Hypothesis testing {#hypothesis-testing}
group: inference
tags: hypothesis testing
source: mit1805
requires: confidence-intervals

Set **H₀** (no effect) and **H₁**. The **p-value** = probability, **assuming H₀ is true**, of data at least as extreme as observed. Reject H₀ if p < α (often 0.05).

- **Type I error** (false positive) rate = α; **Type II error** (false negative) rate = β; **power** = 1 − β, raised by larger n, larger effects, less noise.
- A p-value is **not** P(H₀ true) and says nothing about effect size; "not significant" ≠ "no effect". Report effect sizes and CIs.
- **Multiple comparisons** inflate false positives: Bonferroni, false discovery rate. **p-hacking** and publication bias distort literatures; preregistration helps.
- Duality: a 95% CI excludes values that a two-sided test at α = 0.05 would reject.

?recall Define the p-value precisely.
= The probability, computed assuming the null hypothesis is true, of getting a test statistic at least as extreme as the one observed.

?apply 20 independent tests are run at α = 0.05 with all nulls true. Expected false positives?
= 20 × 0.05 = 1 (and P(at least one) = 1 − 0.95²⁰ ≈ 64%).

# Common tests: t, chi-square, ANOVA and nonparametric {#common-tests}
group: inference
tags: tests
source: osstats
requires: hypothesis-testing

- **One-sample / paired t-test**: mean vs a value, or mean of differences (before/after).
- **Two-sample t-test** (Welch's for unequal variances): compare two group means.
- **Chi-square goodness of fit** and **test of independence** (contingency tables): Σ(O − E)²/E.
- **ANOVA** (F-test): compare 3+ group means with one test (then post-hoc comparisons).
- **Tests for proportions** (z-tests), **Fisher's exact test** (small counts).
- **Nonparametric**: Wilcoxon signed-rank, Mann–Whitney U, Kruskal–Wallis: fewer assumptions, rank-based.
- Assumptions to check: independence, approximate normality (or large n), equal variances (for some tests).

?apply Blood pressure is measured in the same 20 patients before and after a drug. Which test?
= A paired t-test on the differences (or Wilcoxon signed-rank if they're far from normal).

?apply You want to know whether smoking status is associated with disease (yes/no) in a 2 × 2 table of counts. Which test?
= Chi-square test of independence (Fisher's exact if expected counts are small).

# Linear regression {#regression}
group: modelling
tags: regression
source: islr
requires: common-tests, linear-algebra-2/least-squares

**Simple linear regression** y = β₀ + β₁x + ε, fit by least squares: **β̂₁ = r s_y/s_x**, the line passes through (x̄, ȳ). **R²** = fraction of variance explained (= r² for one predictor).

**Multiple regression**: β̂ = (XᵀX)⁻¹Xᵀy; each coefficient is the effect of a predictor **holding others fixed**. Inference: t-tests on coefficients, CIs, prediction intervals (wider than CIs for the mean).

Assumptions (LINE): **L**inearity, **I**ndependence, **N**ormal errors, **E**qual variance. Check with residual plots. Pitfalls: extrapolation, **multicollinearity**, influential points, **overfitting** (use cross-validation, regularization). **Logistic regression** models binary outcomes via log-odds.

?apply r = 0.8, s_x = 5, s_y = 10, x̄ = 20, ȳ = 50. Find the regression line.
= β̂₁ = 0.8 × 10/5 = 1.6; β̂₀ = 50 − 1.6 × 20 = 18. ŷ = 18 + 1.6x.

?explain What does R² = 0.64 mean?
= 64% of the variance in y is explained by the linear model; 36% remains in the residuals.

# Bayesian inference {#bayesian}
group: modelling
tags: Bayesian
source: stat110b
requires: bayes, estimation

Treat parameters as random: **posterior ∝ likelihood × prior**. Summaries: posterior mean, MAP estimate, **credible interval** (a 95% credible interval does contain θ with 95% posterior probability).

**Conjugate priors** give closed forms: **Beta(a, b) prior + k successes in n trials → Beta(a + k, b + n − k)** posterior; normal–normal; gamma–Poisson. With much data the likelihood dominates the prior.

Model comparison: **Bayes factors**. Computation for complex models: **Markov chain Monte Carlo** (Metropolis–Hastings, Gibbs, Hamiltonian MC), variational inference. Hierarchical models "borrow strength" across groups (partial pooling).

?apply Prior Beta(1, 1) (uniform) for a coin's p. You see 7 heads in 10 flips. Posterior and its mean?
= Beta(8, 4); mean 8/12 ≈ 0.667.

?compare Credible interval versus confidence interval?
= Credible: given the data and prior, θ lies in it with 95% probability. Confidence: the procedure covers the fixed θ in 95% of repeated samples.

# Stochastic processes {#stochastic}
group: modelling
tags: Markov chains, processes
source: stat110b
requires: discrete-distributions, linear-algebra-2/markov

- **Markov chains**: the next state depends only on the current one (transition matrix P). Long-run behaviour: **stationary distribution** π with πP = π; irreducible aperiodic chains converge to it. Used in MCMC, PageRank, queueing, genetics.
- **Random walks**: symmetric 1D walk returns to the origin with probability 1 (recurrent); gambler's ruin probabilities.
- **Poisson process**: events at rate λ; counts in disjoint intervals are independent Poisson; gaps are Exponential(λ).
- **Brownian motion**: continuous random walk with independent normal increments; foundation of diffusion and financial models.

?apply A gambler with $10 bets $1 at fair odds until reaching $20 or $0. Probability of reaching $20?
= For a fair game, P = start/target = 10/20 = 1/2.

?recall How are the gaps between events in a Poisson process distributed?
= Independently Exponential with rate λ (mean 1/λ).
