---
id: statistics-1
title: Statistics 1: Applied Statistics & Choosing the Right Test
subject: Statistics
level: 1
start: paused
track: Statistics · Level 1 · Applied data analysis
description: The working statistician's toolkit — types of variables, exploring and cleaning data, distributions and assumptions, estimation with confidence intervals, what p-values do and don't mean, effect sizes, power and sample size, and a decision map from research question and data type to the right test (t-tests, ANOVA, chi-square, nonparametric tests, correlation, regression, logistic regression), each with a worked example. Builds on Mathematics 5.
---

## Resources
- openintro | [OpenIntro Statistics (free textbook)](https://www.openintro.org/book/os/) | OpenIntro | book
- biostathandbook | [Handbook of Biological Statistics (John McDonald)](https://www.biostathandbook.com/) | University of Delaware | book
- psu500 | [Penn State STAT 500: Applied Statistics](https://online.stat.psu.edu/stat500/) | Penn State Eberly College of Science | course
- jasp | [JASP: free point-and-click statistics](https://jasp-stats.org/) | University of Amsterdam | tool
- asa | [ASA Statement on p-values (Wasserstein & Lazar, 2016)](https://doi.org/10.1080/00031305.2016.1154108) | American Statistical Association | paper

# Variables and levels of measurement {#variables}
group: foundations
tags: data types
source: openintro
requires: math-4/descriptive

Choosing a method starts with **what kind of variables** you have and **which is the outcome**.
- **Categorical**: **nominal** (blood type, treatment group) or **ordinal** (pain: none/mild/moderate/severe; Likert items). **Binary** is a special case (survived yes/no).
- **Numerical**: **discrete counts** (number of seizures) or **continuous** (blood pressure, reaction time); interval (no true zero: °C) vs ratio (true zero: weight).
- Special outcomes: **time-to-event** (survival, with censoring), **proportions**, **rates** (events per person-time), **repeated measures** on the same unit.

Roles: **outcome/dependent/response** variable vs **predictor/independent/explanatory** variables; **covariates**, **confounders**, **mediators**, **moderators** (effect modifiers). The **unit of analysis** (patient, classroom, mouse, cell) must match the unit that was randomized or sampled.

?apply A study records each patient's treatment arm, age, sex, pain on a 0–10 scale and whether they were readmitted. Classify each variable.
= Treatment arm: nominal; age: continuous (ratio); sex: binary nominal; pain 0–10: ordinal (often treated as numerical); readmitted: binary.

?compare Mediator versus moderator?
= A mediator lies on the causal path (treatment → mediator → outcome) and explains how an effect works. A moderator changes the strength or direction of an effect (an interaction), explaining for whom or when it works.

# Exploring data before testing {#eda}
group: foundations
tags: exploratory analysis
source: openintro
requires: variables

**Always look at the data first.** Anscombe's quartet (and the "datasaurus dozen") have identical means, variances and correlations but completely different shapes.

Steps: check **coding errors** and impossible values; examine **missing data** (how much, and why: missing completely at random, at random, not at random — complete-case analysis is only unbiased under strong assumptions; prefer **multiple imputation**); summarize with **mean/SD** for symmetric data and **median/IQR** for skewed data; plot with **histograms**, **box plots**, **scatterplots**, **dot/strip plots** showing individual points (bar charts of means hide the data).

**Outliers**: investigate rather than delete; report analyses with and without them; consider robust methods. Transformations (log for right-skewed positive data like concentrations, incomes) can make relationships linear and variance stable.

?explain What does Anscombe's quartet teach?
= Very different datasets can share the same summary statistics and regression line, so you must plot data before trusting numerical summaries.

?apply Hospital stay lengths are strongly right-skewed. How should you summarize them?
= With the median and interquartile range (and a histogram or box plot), or analyse on a log scale.

# Distributions, assumptions and diagnostics {#assumptions}
group: foundations
tags: assumptions
source: biostathandbook
requires: eda, math-4/continuous-distributions, math-4/limit-theorems

Parametric tests rest on assumptions; know which matter:
- **Independence** of observations: the most important and least forgiving. Violated by repeated measures, clustering (patients within hospitals), time series. Fix by design-appropriate methods (paired tests, mixed models, GEE).
- **Normality**: of the **residuals** (or of each group), not of the raw outcome overall. Thanks to the **central limit theorem**, means are approximately normal for moderate samples, so t-tests and ANOVA are robust unless samples are small and data badly skewed. Check with **Q–Q plots** rather than relying on Shapiro–Wilk (which flags trivial departures in large samples and misses big ones in small samples).
- **Equal variances** (homoscedasticity): Welch's t-test and Welch's ANOVA don't need it, so use them by default. Check residuals-vs-fitted plots for funnels.
- **Linearity** (regression): residual plots, add terms or transform.

When assumptions fail: transform, use **robust** or **nonparametric** methods, **bootstrap** confidence intervals, or a model that matches the data (Poisson/negative binomial for counts, logistic for binary, survival models for times).

?explain Why does the normality assumption matter less with larger samples?
= By the central limit theorem, sampling distributions of means (and regression coefficients) approach normality as n grows, even if the raw data aren't normal.

?recall Which assumption is most damaging to violate, and how do you usually fix it?
= Independence; account for the dependence structure with paired or repeated-measures analyses, mixed-effects models or GEE (or analyse at the cluster level).

# Estimation and confidence intervals in practice {#estimation-practice}
group: inference
tags: confidence intervals
source: openintro
requires: assumptions, math-4/confidence-intervals

Report the **effect estimate with its 95% confidence interval**, not just a p-value. A 95% CI is produced by a procedure that captures the true value in 95% of repeated samples; its **width** shows **precision**.

General form: **estimate ± critical value × standard error**.
- Mean: x̄ ± t* · s/√n.
- Difference in means (independent): (x̄₁ − x̄₂) ± t* · √(s₁²/n₁ + s₂²/n₂).
- Proportion: p̂ ± 1.96 √(p̂(1−p̂)/n) (use Wilson intervals for small n or extreme p).
- Ratios (odds ratio, risk ratio, hazard ratio): compute on the **log scale**, then exponentiate, so intervals are asymmetric.

Interpretation: if a CI for a difference excludes 0 (or a ratio's CI excludes 1), the result is significant at the matching α. Whether the interval includes **clinically/practically important** values matters more than whether it crosses zero.

?apply A sample of 25 has mean 120 and SD 10. Compute the 95% CI (t* ≈ 2.06).
= SE = 10/5 = 2; 120 ± 2.06 × 2 = 120 ± 4.1 → (115.9, 124.1).

?explain A trial reports a risk ratio of 0.80 (95% CI 0.62–1.03). What can you conclude?
= Not statistically significant at 5% (the CI includes 1), but the data are compatible with anything from a 38% reduction to a 3% increase in risk; the study is inconclusive rather than showing "no effect".

# p-values, errors and what significance means {#p-values}
group: inference
tags: hypothesis testing
source: asa
requires: estimation-practice, math-4/hypothesis-testing

A **p-value** is the probability, **assuming the null hypothesis and all model assumptions are true**, of data at least as extreme as observed. It is **not** the probability that the null is true, nor the probability the result is due to chance, nor a measure of effect size or importance.

Errors: **Type I** (false positive; rate α, often 0.05), **Type II** (false negative; rate β). **Power** = 1 − β. Key points from the ASA statement:
- p < 0.05 is an arbitrary convention; don't treat 0.049 and 0.051 differently.
- Statistical significance ≠ practical importance (huge samples make tiny effects "significant").
- **Absence of evidence is not evidence of absence**: a non-significant result from a small study is uninformative. Use CIs or **equivalence tests (TOST)** to claim "no meaningful difference".
- **p-hacking** (trying many analyses, stopping when p < 0.05) and **HARKing** inflate false positives. **Preregistration** and analysis plans guard against them.
- In fields where true effects are rare and studies small, many "significant" findings are false (low positive predictive value).

?recall Give the correct definition of a p-value.
= The probability, if the null hypothesis and the model's assumptions were true, of obtaining a test statistic at least as extreme as the one observed.

?explain Why can't you conclude "the drug has no effect" from p = 0.40 in a small study?
= Failure to reject the null may reflect low power; the confidence interval likely includes meaningful benefits. Demonstrating no meaningful effect needs an adequately powered equivalence or non-inferiority analysis.

# Effect sizes {#effect-sizes}
group: inference
tags: effect size
source: psu500
requires: p-values

Effect sizes describe **how big** an effect is, in units people can interpret.
- **Raw differences** (mmHg, points, days): usually best when units are meaningful.
- **Standardized mean difference**: **Cohen's d** = (mean₁ − mean₂)/pooled SD (Hedges' g corrects small-sample bias). Rough conventions 0.2 small, 0.5 medium, 0.8 large; context matters more.
- **Variance explained**: **r**, **R²**, **η²/partial η²**, **ω²** (less biased) for ANOVA.
- **Binary outcomes**: **risk difference** (absolute), **risk ratio**, **odds ratio** (approximates RR when outcomes are rare), **number needed to treat**.
- **Time-to-event**: **hazard ratio**, median survival difference.
- **Nonparametric**: rank-biserial correlation, Cliff's delta, common-language effect size (probability that a random treated person beats a random control).

Always give the CI of the effect size. Effect sizes are the inputs for **power analysis** and **meta-analysis**.

?apply Group A mean 78, group B mean 72, pooled SD 12. Cohen's d?
= d = (78 − 72)/12 = 0.5 (a medium standardized effect).

?explain Why can odds ratios exaggerate effects compared with risk ratios?
= When the outcome is common, the OR is further from 1 than the RR; they're close only when outcomes are rare (< ~10%).

# Power and sample size {#power}
group: inference
tags: power, sample size
source: psu500
requires: effect-sizes

**Power** is the probability a study detects an effect of a given size. It depends on: **effect size** (bigger → more power), **sample size**, **variability** (SD), **α**, one- vs two-sided tests, and the design (pairing, blocking and covariates reduce noise; clustering increases required n by the **design effect = 1 + (m − 1) ICC**).

Approximate n per group for two means (two-sided α = 0.05, 80% power): **n ≈ 16 / d²** (d = Cohen's d). d = 0.5 → ~64 per group; d = 0.2 → ~400 per group.

Good practice: choose the effect size from the **smallest effect of interest** (not an optimistic guess or a past small study's inflated estimate), plan for drop-out, compute with software (G*Power, R pwr/simr, JASP), and simulate for complex designs. **Post-hoc ("observed") power** computed from the observed effect adds nothing beyond the p-value. Underpowered studies both miss real effects and, when "significant", **overestimate** them (winner's curse; Type M and S errors).

?apply How many participants per group are needed to detect d = 0.4 with 80% power at α = 0.05 (two-sided)?
= n ≈ 16 / 0.16 = 100 per group (before allowing for drop-out).

?explain Why do significant results from underpowered studies tend to overestimate effects?
= Only estimates that happen to be large (by chance) cross the significance threshold, so the published significant estimates are biased upward.

# Choosing a test: the decision map {#choosing-tests}
group: methods
tags: test selection
source: biostathandbook
requires: power, math-4/common-tests

Ask: (1) What is the **outcome type**? (2) What is the **predictor** (groups, how many, numeric)? (3) Are observations **independent or paired/repeated**? (4) Are **assumptions** reasonable?

| Outcome | Predictor / design | Parametric | Nonparametric / alternative |
|---|---|---|---|
| Continuous | 1 group vs a value | one-sample t | Wilcoxon signed-rank |
| Continuous | 2 independent groups | **Welch t-test** | **Mann–Whitney U** (Wilcoxon rank-sum) |
| Continuous | 2 paired measurements | **paired t-test** | **Wilcoxon signed-rank** |
| Continuous | ≥ 3 independent groups | one-way ANOVA (Welch) + post hoc | **Kruskal–Wallis** + Dunn |
| Continuous | ≥ 3 repeated measures | repeated-measures ANOVA / mixed model | **Friedman** |
| Continuous | 2+ factors | factorial ANOVA | aligned rank transform |
| Continuous | numeric predictor | Pearson r / linear regression | **Spearman ρ** / Kendall τ |
| Binary | 2+ independent groups | **chi-square test** | **Fisher's exact** (small expected counts) |
| Binary | paired (before/after) | — | **McNemar's test** |
| Binary | several predictors | **logistic regression** | — |
| Count/rate | groups or predictors | **Poisson / negative binomial regression** | — |
| Ordinal | groups or predictors | **ordinal (proportional-odds) regression** | Mann–Whitney / Kruskal–Wallis |
| Time-to-event | groups | **log-rank test**, Kaplan–Meier | — |
| Time-to-event | several predictors | **Cox regression** | — |

Most tests are special cases of **(generalized) linear models**; thinking in models makes adding covariates and interactions natural.

?apply Reaction times of the same 20 participants measured with and without caffeine, data roughly normal. Which test?
= Paired t-test (Wilcoxon signed-rank if differences are badly non-normal).

?apply Comparing proportions of smokers in three regions with large samples. Which test?
= Chi-square test of independence (3 × 2 table).

?apply Comparing pain scores (ordinal 0–10, skewed) between two independent groups.
= Mann–Whitney U test (or ordinal logistic regression).

# Comparing means: t-tests and ANOVA in practice {#comparing-means}
group: methods
tags: t-test, ANOVA
source: openintro
requires: choosing-tests

**Worked example — independent groups**: a new teaching method (n = 30, mean 74, SD 10) vs standard (n = 30, mean 68, SD 11). Welch t = 6/√(100/30 + 121/30) = 6/2.71 ≈ 2.21, df ≈ 57, p ≈ 0.03; d ≈ 0.57; report "mean difference 6 points (95% CI 0.6 to 11.4)".

**Paired designs** analyse the **differences** within each unit, removing between-subject variability: often much more powerful.

**One-way ANOVA** tests whether ≥ 3 group means are all equal: F = between-group variance / within-group variance. A significant F says "some difference exists"; **post hoc** comparisons find where while controlling the family-wise error rate:
- **Tukey HSD** (all pairwise), **Games–Howell** (unequal variances), **Dunnett** (each vs a control), **planned contrasts** (specific hypotheses, more power).

Don't run many separate t-tests instead of ANOVA: with 5 groups there are 10 pairs and the chance of ≥ 1 false positive rises to ~40%.

?explain Why is a paired design usually more powerful than an independent-groups design?
= Each subject serves as their own control, so stable between-person differences cancel out and the variance of the differences is smaller.

?recall After a significant one-way ANOVA comparing four diets to a control diet, which post hoc procedure fits best?
= Dunnett's test (each treatment versus a single control).

# Categorical data analysis {#categorical}
group: methods
tags: chi-square, categorical
source: biostathandbook
requires: choosing-tests

**Chi-square test of independence**: χ² = Σ (O − E)² / E, with E = row total × column total / grand total; df = (r − 1)(c − 1). Requires expected counts ≳ 5 in most cells; otherwise use **Fisher's exact test**. **Goodness-of-fit** chi-square compares observed counts to a theoretical distribution (e.g. Mendelian 3:1).

**Worked example**: 200 patients; recovery 60/100 on drug, 45/100 on placebo. Risk difference 0.15, risk ratio 1.33, odds ratio (60/40)/(45/55) = 1.83; χ² ≈ 4.5, p ≈ 0.03.

Related: **McNemar** (paired binary: same people before/after), **Cochran–Mantel–Haenszel** (2 × 2 tables across strata, controlling a confounder), **chi-square for trend** (ordered categories), **Cohen's kappa** (agreement between raters beyond chance). Report effect sizes (risk difference, RR, OR, Cramér's V) not just χ².

?apply Calculate the expected count for "drug & recovered" if 105 of 200 recovered overall and 100 got the drug.
= E = 100 × 105 / 200 = 52.5.

?recall When should Fisher's exact test replace the chi-square test?
= When expected cell counts are small (commonly any expected count < 5), typically in small samples.

# Correlation and simple regression {#correlation-regression}
group: methods
tags: correlation, regression
source: psu500
requires: choosing-tests, math-4/regression

**Pearson r** measures **linear** association (−1 to 1); sensitive to outliers and restricted range. **Spearman ρ** works on ranks (monotonic relationships, ordinal data, outliers). Correlation ≠ agreement: to compare two measurement methods use **Bland–Altman** limits of agreement or ICC, not r.

**Simple linear regression**: Y = β₀ + β₁X + ε. β₁ is the expected change in Y per unit X. **R²** = proportion of variance explained (= r² for one predictor). Check: linearity, independence, constant variance, normal residuals, **influential points** (leverage, Cook's distance). **Don't extrapolate** beyond the observed X range.

**Regression to the mean**: extreme measurements tend to be followed by less extreme ones; it fakes treatment effects in uncontrolled before–after studies of people selected for extreme values.

?explain Why is a high correlation between two blood-pressure devices not enough to show they agree?
= Correlation measures association, not agreement; one device could read 10 mmHg higher consistently and still correlate perfectly. Bland–Altman analysis quantifies bias and limits of agreement.

?apply A regression of weight (kg) on height (cm) gives slope 0.9. Interpret.
= On average, each additional centimetre of height is associated with 0.9 kg more weight (within the observed height range; association, not necessarily causation).

# Multiple regression and model building {#multiple-regression}
group: models
tags: regression
source: psu500
requires: correlation-regression

**Multiple regression** estimates each predictor's effect **adjusted for** the others: Y = β₀ + β₁X₁ + … + β_kX_k + ε. Categorical predictors enter as **dummy variables** (reference category). **Interactions** (X₁ × X₂) let one predictor's effect depend on another (effect modification). **Nonlinear** terms: polynomials or splines.

Pitfalls:
- **Multicollinearity** (correlated predictors) → unstable, large SEs (check VIF).
- **Overfitting**: roughly ≥ 10–20 observations (or events, for logistic) per parameter; validate with **cross-validation** or bootstrapping.
- **Stepwise selection** and choosing variables by p-values produce biased estimates and overly narrow CIs. For **causal** questions, choose covariates by subject-matter reasoning (**DAGs**): adjust for confounders, **not** mediators or colliders. For **prediction**, use penalized regression (ridge, lasso) and validate externally.
- **Table 2 fallacy**: covariate coefficients in a model built for one exposure aren't themselves causal effects.

?explain Why shouldn't you adjust for a mediator when estimating a total causal effect?
= Adjusting for a variable on the causal pathway removes the part of the effect that flows through it, biasing the estimate toward the direct effect only.

?compare Regression for explanation versus prediction?
= Explanation (causal) chooses covariates by causal reasoning to estimate one effect without bias. Prediction chooses whatever predictors minimize out-of-sample error, judged by validation, regardless of causal meaning.

# Generalized linear models: logistic, Poisson and beyond {#glm}
group: models
tags: logistic regression, GLM
source: openintro
requires: multiple-regression

**GLMs** extend regression to non-normal outcomes via a **link function**:
- **Logistic regression** (binary outcome): log(p/(1−p)) = β₀ + β₁X₁ + …; **exp(β) = odds ratio** per unit X. Evaluate discrimination (**AUC/C-statistic**) and calibration (calibration plot). Needs ~10+ events per predictor.
- **Poisson regression** (counts/rates, with log person-time **offset**): exp(β) = **rate ratio**. Check **overdispersion** (variance > mean) → **negative binomial** or quasi-Poisson; excess zeros → zero-inflated/hurdle models.
- **Ordinal logistic** (proportional odds) for ordered categories; **multinomial** for unordered categories.
- Log-binomial or modified Poisson (robust SE) estimate **risk ratios** directly for common binary outcomes.

**Worked example**: logistic regression of 30-day mortality on age and sepsis: OR for sepsis 3.2 (95% CI 2.1–4.9) adjusted for age — patients with sepsis had ~3 times the odds of death.

?apply In logistic regression, the coefficient for smoking is 0.69. What is the odds ratio?
= exp(0.69) ≈ 2.0: smokers have about twice the odds of the outcome, other predictors held constant.

?recall What does an offset do in Poisson regression?
= It includes log exposure time (or population) with a fixed coefficient of 1, so the model analyses rates (counts per unit exposure) instead of raw counts.

# Multiple comparisons and false discoveries {#multiple-comparisons}
group: inference
tags: multiple testing
source: biostathandbook
requires: p-values

With m independent tests at α = 0.05, P(≥ 1 false positive) = 1 − 0.95^m (≈ 64% for m = 20).
- **Family-wise error rate** control: **Bonferroni** (α/m; simple, conservative), **Holm** (step-down; uniformly more powerful than Bonferroni), Tukey/Dunnett for ANOVA comparisons.
- **False discovery rate** control: **Benjamini–Hochberg** (sort p-values; find the largest k with p₍ₖ₎ ≤ (k/m)q): appropriate for screening many hypotheses (genomics, imaging) where some false positives are tolerable.
- Pre-specify **one primary outcome**; treat secondary and subgroup analyses as exploratory. Subgroup claims need a formal **interaction test**, not "significant in men, not in women".

?apply Five tests give p = 0.001, 0.01, 0.02, 0.04, 0.30. Which survive Bonferroni at α = 0.05?
= Threshold 0.05/5 = 0.01: p = 0.001 and 0.01 survive (0.01 equals the threshold, borderline; conventionally ≤ is accepted).

?explain Why is "the drug worked in women (p = 0.03) but not men (p = 0.20)" not evidence of a sex difference?
= The difference between significant and non-significant isn't itself significant; you must test the interaction (treatment × sex) directly, ideally pre-specified.

# Nonparametric methods, resampling and Bayesian alternatives {#nonparametric}
group: methods
tags: nonparametric, bootstrap, Bayesian
source: jasp
requires: choosing-tests, math-4/bayesian

**Rank-based tests** (Mann–Whitney, Wilcoxon, Kruskal–Wallis, Friedman, Spearman) make fewer distributional assumptions; they test whether one group tends to have larger values (stochastic dominance), not strictly medians. Slightly less power than t-tests when data are normal, often more when data are heavy-tailed.

**Resampling**:
- **Bootstrap**: resample the data with replacement thousands of times to get the sampling distribution of any statistic (CI for a median, a ratio, an AUC).
- **Permutation tests**: shuffle group labels to build the null distribution exactly; valid under exchangeability; natural for randomized experiments.

**Bayesian analysis**: posterior ∝ likelihood × prior; reports the probability of hypotheses given the data, credible intervals, and **Bayes factors** (BF₁₀ = how much more likely the data are under H₁ than H₀; BF₁₀ = 1/3 is moderate evidence **for the null**, something p-values can't provide). Choose priors transparently and run sensitivity analyses. JASP offers Bayesian versions of t-tests, ANOVA, correlation and regression side by side with classical ones.

?explain What can a Bayes factor express that a p-value cannot?
= Evidence in favour of the null hypothesis relative to the alternative (e.g. BF₀₁ = 5 means the data are five times more likely under the null), not merely failure to reject it.

?apply You want a 95% CI for the median difference in hospital costs between two groups. What method?
= A bootstrap confidence interval (resample patients within groups with replacement many times and take the percentiles of the median difference), or the Hodges–Lehmann estimate with its CI.

# Reporting statistics well {#reporting}
group: practice
tags: reporting, reproducibility
source: asa
requires: effect-sizes, multiple-comparisons

A good results section reports: **descriptive statistics** per group (n, mean/SD or median/IQR), the **effect estimate with 95% CI**, the **test and exact p-value** (e.g. "Welch t(57.3) = 2.21, p = .031"), the handling of **missing data** and outliers, **assumption checks**, and which analyses were **pre-specified vs exploratory**. Show data (dot plots with means and CIs, Kaplan–Meier curves with numbers at risk).

Reproducibility: share analysis code and (where ethical) data; use scripts, not manual spreadsheet edits; version control; report software and versions. Follow reporting guidelines from the **EQUATOR Network** (CONSORT for trials, STROBE for observational studies, PRISMA for systematic reviews, STARD for diagnostic studies, ARRIVE for animal research).

?recall What five things should a results statement for a group comparison include?
= Group sizes and descriptives, the effect estimate (difference or ratio), its 95% confidence interval, the test statistic with degrees of freedom, and the exact p-value (plus assumption/missing-data handling).

?recall Name the reporting guidelines for randomized trials, observational studies and systematic reviews.
= CONSORT (trials), STROBE (observational studies), PRISMA (systematic reviews and meta-analyses).
