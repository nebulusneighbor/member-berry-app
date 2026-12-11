---
id: statistics-2
title: Statistics 2: Experimental Design & Analysis
subject: Statistics
level: 2
start: paused
track: Statistics · Level 2 · Design of experiments
description: How to design experiments that answer questions efficiently and how to analyse each design correctly — randomization, replication and blocking; completely randomized, randomized block and Latin square designs; factorial and fractional factorial experiments; nested and split-plot designs; within-subject and crossover designs; ANCOVA and pre–post data; mixed-effects models; pseudoreplication; response surfaces; sequential and adaptive designs; and preregistered analysis plans. Each design comes with a worked example and its model.
---

## Resources
- psu503 | [Penn State STAT 503: Design of Experiments](https://online.stat.psu.edu/stat503/) | Penn State Eberly College of Science | course
- nistdoe | [NIST/SEMATECH e-Handbook: Process Improvement (DOE)](https://www.itl.nist.gov/div898/handbook/pri/pri.htm) | NIST | book
- biostathandbook2 | [Handbook of Biological Statistics (John McDonald)](https://www.biostathandbook.com/) | University of Delaware | book
- lme4book | [Bates et al., Fitting Linear Mixed-Effects Models Using lme4](https://doi.org/10.18637/jss.v067.i01) | Journal of Statistical Software | paper
- osf | [OSF Preregistration](https://www.cos.io/initiatives/prereg) | Center for Open Science | tool
- jasp2 | [JASP: free point-and-click statistics](https://jasp-stats.org/) | University of Amsterdam | tool

# Principles of experimental design {#doe-principles}
group: principles
tags: design
source: psu503
requires: statistics-1/power, math-4/study-design

An **experiment** deliberately assigns **treatments** to **experimental units** and measures responses. Fisher's principles:
1. **Randomization**: assign treatments by chance, so unknown confounders balance on average and tests are valid.
2. **Replication**: several independent units per treatment, to estimate experimental error. (Measuring one unit many times is **not** replication.)
3. **Local control/blocking**: group similar units and compare treatments within groups to remove known nuisance variation.

Plus: **controls** (placebo, sham, vehicle, standard treatment), **blinding** of participants, experimenters and assessors, **standardized protocols**, predefined primary outcome.

Vocabulary: **factor** (what you vary), **levels**, **treatment** (a factor-level combination), **experimental unit** (what is randomized: a mouse, a plot, a cage, a classroom), **observational unit** (what is measured), **response**, **nuisance factor**.

?recall State Fisher's three principles of experimental design.
= Randomization, replication and blocking (local control).

?apply Six mice per cage, three cages per diet; diet is given per cage. What is the experimental unit and n per diet?
= The cage (diet is assigned to cages), so n = 3 per diet, not 18.

# Completely randomized design {#crd}
group: basic-designs
tags: design, ANOVA
source: psu503
requires: doe-principles, statistics-1/comparing-means

**Design**: units are randomly assigned to treatments with no restrictions. Simple and flexible; best when units are **homogeneous**.

**Model**: yᵢⱼ = μ + τᵢ + εᵢⱼ (treatment effect τᵢ, error εᵢⱼ ~ N(0, σ²)). **Analysis**: one-way ANOVA (Welch if variances differ) or a two-sample t-test for two groups, then planned contrasts/post hoc comparisons; Kruskal–Wallis if assumptions fail.

**Worked example**: 24 tomato plants randomly assigned to 4 fertilizers (6 each); response = yield. ANOVA table: SS_treatment (df 3), SS_error (df 20), F = MS_treatment/MS_error. If F is significant, Tukey compares fertilizer pairs; report mean differences with CIs and η².

Balanced designs (equal n) are most powerful and robust to unequal variances.

?apply A completely randomized design has 5 treatments with 8 units each. What are the treatment and error degrees of freedom?
= Treatment df = 5 − 1 = 4; error df = 40 − 5 = 35.

?explain When is a completely randomized design a poor choice?
= When units vary a lot in a known way (e.g. field fertility gradients, different batches, ages); blocking on that factor would remove much of the error variance.

# Randomized complete block design {#rcbd}
group: basic-designs
tags: blocking
source: psu503
requires: crd

**Design**: group units into **blocks** of similar units (field strips, litters, days, batches, participants' sites); **every treatment appears once in every block**, randomized within the block.

**Model**: yᵢⱼ = μ + τᵢ + βⱼ + εᵢⱼ (no treatment × block interaction assumed). **Analysis**: two-way ANOVA without interaction (block as a factor), or a **mixed model with random blocks**. The paired t-test is the special case of 2 treatments; the **Friedman test** is the nonparametric version.

**Worked example**: compare 3 wheat varieties across 5 fields with different soils. Each field (block) is split into 3 plots, varieties randomized to plots. Blocking removes soil differences from the error term, so the variety comparison is more precise.

"**Block what you can, randomize what you cannot.**" If blocks don't differ, you lose a few error degrees of freedom; if they do, you gain a lot of power.

?explain Why does blocking increase power?
= Variation between blocks is separated out of the error term, so treatment differences are compared against smaller residual variability.

?recall What test is the nonparametric analogue of an RCBD analysis?
= The Friedman test.

# Latin square and incomplete block designs {#latin-square}
group: basic-designs
tags: blocking
source: nistdoe
requires: rcbd

**Latin square**: controls **two** nuisance factors (rows and columns) with t treatments arranged so each appears once in each row and each column (t × t units). **Model**: y = μ + row + column + treatment + ε. **Example**: testing 4 tyre brands on 4 cars (rows) at 4 wheel positions (columns). Assumes no interactions; few error df for small squares, so replicate squares.

**Balanced incomplete block designs (BIBD)**: when blocks are too small to hold every treatment (a taster can only judge 3 of 7 wines), each pair of treatments appears together equally often. Analyse with adjusted (intra-block) treatment means or a mixed model.

**Crossover trials** are Latin-square-like: participants are blocks, periods are the second blocking factor (see the crossover concept).

?apply You test 5 teaching methods; 5 teachers each teach one class per weekday for a week, and you worry about teacher and day effects. What design fits?
= A 5 × 5 Latin square (rows = teachers, columns = days), each method once per teacher and once per day.

?recall When would you use a balanced incomplete block design?
= When natural block size is smaller than the number of treatments, so not every treatment can appear in every block.

# Factorial designs and interactions {#factorial}
group: factorial
tags: factorial, interactions
source: psu503
requires: rcbd

**Factorial designs** study several factors at once, with all combinations of levels (a 2 × 3 design has 6 treatment cells). Advantages: test **interactions**, and each observation informs every main effect (more efficient than one-factor-at-a-time experiments).

**Model** (two factors): y = μ + αᵢ + βⱼ + (αβ)ᵢⱼ + ε. **Analysis**: factorial ANOVA. Interpret the **interaction first**: if present, main effects may mislead; describe **simple effects** (effect of A at each level of B) and plot cell means (non-parallel lines = interaction).

**Worked example (2 × 2)**: drug (yes/no) × exercise (yes/no) on blood pressure. Means: control 150, drug only 140, exercise only 142, both 125. Drug effect without exercise = −10, with exercise = −17: interaction contrast = −7 (synergy). Test with the interaction term.

Unbalanced factorials need care with sums of squares (Type II vs III); report which. With many factors, use **2ᵏ designs** and effect estimates.

?apply In the 2 × 2 example (150, 140, 142, 125), compute the main effect of drug (averaged over exercise).
= Average with drug (140 + 125)/2 = 132.5; without (150 + 142)/2 = 146; main effect = −13.5 mmHg.

?explain Why is one-factor-at-a-time experimentation inefficient?
= It needs more runs for the same precision and cannot detect interactions, because other factors are held fixed at one level while each factor is varied.

# Fractional factorial and screening designs {#fractional-factorial}
group: factorial
tags: screening, industrial
source: nistdoe
requires: factorial

When many factors might matter (process engineering, assay optimization), a full 2ᵏ design is too large (2⁷ = 128 runs). A **fractional factorial 2ᵏ⁻ᵖ** runs a carefully chosen fraction (2⁷⁻³ = 16 runs), assuming high-order interactions are negligible (**sparsity of effects**).

Cost: **aliasing (confounding)** — some effects can't be separated. **Resolution** summarizes this: **III** (main effects aliased with two-factor interactions; screening only), **IV** (main effects clear; two-factor interactions aliased with each other), **V** (main effects and two-factor interactions estimable). **Plackett–Burman** designs screen many factors in multiples of 4 runs.

Analysis: estimate effects; with no replication, use **half-normal plots** (or Lenth's method) to spot large effects; follow up with confirmatory runs or a fold-over design to de-alias. Add **centre points** to detect curvature.

?recall What does a Resolution IV design guarantee?
= Main effects are not aliased with each other or with two-factor interactions, though two-factor interactions are aliased with one another.

?explain Why can a fractional factorial screen many factors with few runs?
= Effect sparsity: usually only a few main effects and low-order interactions matter, so aliasing them with assumed-negligible higher-order interactions costs little.

# Nested and split-plot designs {#split-plot}
group: complex
tags: nested, split-plot
source: psu503
requires: factorial

**Nested (hierarchical) designs**: units within units (cells within mice within treatment; students within classes within schools). The variance at each level matters; the treatment must be tested against variation **at the level it was randomized**. **Analysis**: nested ANOVA or a mixed model with random effects for each level.

**Split-plot designs**: one factor is hard to change and applied to large **whole plots**; another factor is applied to **subplots** within them. Two randomizations → **two error terms**. **Example**: oven temperature (hard to change; whole plot = oven run) × cake recipe (subplot = cakes in each run). Temperature is tested against run-to-run variation (few df, less precise); recipe and the interaction against within-run variation (more precise).

Analysing a split-plot as if fully randomized gives **wrongly small p-values** for the whole-plot factor. Many lab and field experiments are secretly split-plot (incubators, greenhouse benches, batches).

?explain In a split-plot experiment, why is the whole-plot factor estimated less precisely?
= It is randomized to fewer, larger units, so it is compared against the larger between-whole-plot variability with fewer degrees of freedom.

?apply Two incubators are set to different temperatures, and 10 dishes in each receive one of two media. What's the problem with testing temperature using the 20 dishes as units?
= Temperature was applied to incubators (n = 1 per level), so temperature is completely confounded with incubator; there's no replication for temperature at all. You need multiple incubators (or runs) per temperature.

# Pseudoreplication {#pseudoreplication}
group: complex
tags: pitfalls
source: biostathandbook2
requires: split-plot

**Pseudoreplication** (Hurlbert, 1984): treating non-independent observations as independent replicates of the treatment, inflating n and producing false positives. Common forms:
- Many cells/neurons from few animals treated as n = cells.
- Repeated measurements of the same individual over time as separate subjects.
- One tank/cage/incubator per treatment, many organisms inside.
- Technical replicates (same sample measured thrice) counted as biological replicates.

Fixes: identify the **experimental unit** (what was independently randomized); **average** within units, or use **mixed-effects models** with random effects for the clustering; design with more independent units. The **intra-class correlation (ICC)** quantifies clustering; the effective sample size shrinks with the design effect 1 + (m − 1)·ICC.

?apply 300 neurons recorded from 3 knockout and 3 wild-type mice. What is n for the genotype comparison?
= n = 3 mice per genotype (the experimental unit); neurons are subsamples, best handled with a mixed model or by averaging per mouse.

?recall Distinguish technical from biological replicates.
= Technical replicates are repeat measurements of the same biological sample (measurement error); biological replicates are independent samples/units (biological variation), which carry the inference.

# Within-subject and repeated-measures designs {#repeated-measures}
group: within
tags: repeated measures
source: jasp2
requires: rcbd, pseudoreplication

Each participant experiences **all conditions** (or is measured repeatedly over time). Advantages: removes between-person variability (power with fewer people). Risks: **order effects** (practice, fatigue), **carryover**, demand characteristics.

Design: **counterbalance** condition order (full counterbalancing, Latin-square orders), randomize, use washouts.

Analysis:
- **Repeated-measures ANOVA**: assumes **sphericity** (equal variances of all pairwise differences); check Mauchly's test and apply **Greenhouse–Geisser** or Huynh–Feldt corrections; requires complete data.
- **Linear mixed-effects models** (preferred): handle missing data under MAR, unequal timing, continuous time, random slopes.
- Mixed (split-plot) designs: between-subject factor (group) × within-subject factor (time); the **group × time interaction** is usually the key test.
- Nonparametric: Friedman test.

**Worked example**: 20 people do a memory task in silence, music and noise (counterbalanced orders). Repeated-measures ANOVA with GG correction; then pairwise comparisons with Holm correction; report partial η² and mean differences with CIs.

?recall What is sphericity, and what do you do if it's violated?
= Equal variances of the differences between all pairs of within-subject conditions; if violated, use the Greenhouse–Geisser (or Huynh–Feldt) correction or a mixed model / multivariate approach.

?explain In a two-group pre/post/follow-up trial, which effect tests whether the treatment worked?
= The group × time interaction: whether change over time differs between groups.

# Crossover trials {#crossover}
group: within
tags: crossover, clinical trials
source: psu503
requires: repeated-measures

**AB/BA crossover**: each participant receives both treatments in random order, separated by a **washout**. Suits **stable, chronic** conditions and treatments with **short-lived, reversible** effects (e.g. antihypertensives, analgesics for chronic pain, bioequivalence studies). Not for curative treatments or conditions that change over time.

**Analysis**: compare treatments **within subjects** (paired) while accounting for **period effects**: mixed model y = μ + treatment + period + subject (random) + ε; or a t-test on period differences between sequence groups. Test/argue for no **carryover** (mainly by design: adequate washout; the carryover test has low power).

**Example**: 24 people with migraine take drug A or placebo for 8 weeks, wash out 4 weeks, then switch. Needs far fewer participants than a parallel trial for the same power.

**N-of-1 trials** are repeated crossovers within one patient, to choose that person's best treatment.

?explain Why is a crossover design unsuitable for testing a cure for an acute infection?
= The condition resolves (so the second period starts from a different state) and the effect is permanent, so periods aren't comparable and carryover is unavoidable.

?recall Name the two nuisance effects that crossover analyses must consider.
= Period effects (outcomes differ between periods regardless of treatment) and carryover effects (the first treatment's effects persist into the second period).

# ANCOVA and analysing pre–post data {#ancova}
group: within
tags: ANCOVA
source: psu503
requires: repeated-measures, statistics-1/multiple-regression

**ANCOVA** adds a continuous **covariate** (often the **baseline** value) to ANOVA: y_post = μ + treatment + β·y_baseline + ε. Benefits: removes variance explained by the covariate (more power), adjusts for chance imbalance.

For **randomized pre–post designs**, compare options:
- Post-score only: unbiased but noisy.
- **Change scores** (post − pre): unbiased in randomized trials but less efficient when the pre–post correlation is < 0.5.
- **ANCOVA (post adjusted for pre)**: unbiased and **most powerful**; the recommended default for RCTs.

Assumptions: covariate measured **before** treatment (never adjust for something the treatment can affect), linear relation, **homogeneous slopes** (test treatment × covariate interaction). In **non-randomized** comparisons, ANCOVA can't fully remove confounding and change scores vs ANCOVA can disagree (**Lord's paradox**).

?recall Which analysis of a randomized pre–post trial is generally most efficient?
= ANCOVA on the post-treatment outcome with baseline as a covariate.

?explain Why must ANCOVA covariates be measured before randomization/treatment?
= If the covariate is affected by treatment, adjusting for it removes part of the treatment effect and can introduce bias.

# Linear mixed-effects models {#mixed-models}
group: models
tags: mixed models
source: lme4book
requires: split-plot, repeated-measures

**Mixed models** combine **fixed effects** (treatments, time, covariates — estimated parameters of interest) with **random effects** (subjects, schools, batches — sources of correlated variation, assumed drawn from a distribution).
- **Random intercepts**: each subject has their own baseline.
- **Random slopes**: each subject has their own rate of change over time (or response to condition).
- **Crossed random effects**: participants × stimuli (items) in psychology/linguistics experiments: both must be random to generalize to new items.

In R (lme4): `lmer(score ~ group * time + (1 + time | subject), data)`. Generalized linear mixed models (`glmer`) handle binary/count outcomes; **GEE** gives population-averaged effects with robust SEs.

Advantages: correct inference with clustering, unbalanced and missing data (MAR), continuous time. Practical points: use REML for variance components, likelihood-ratio or Kenward–Roger/Satterthwaite tests for fixed effects; start with the "maximal" random structure justified by the design and simplify if it doesn't converge; check residuals and random-effect distributions.

?compare Fixed versus random effects?
= Fixed effects are specific levels of interest whose effects you estimate (treatment A vs B). Random effects represent sampled units from a larger population (subjects, schools) whose variability you model so inference generalizes beyond them.

?apply Participants rate 40 faces in two conditions. Why include random effects for both participants and faces?
= Both are samples you want to generalize beyond; ignoring item variability treats the 40 faces as the whole population and inflates Type I error.

# Response surface methods and optimization {#response-surface}
group: factorial
tags: optimization, industrial
source: nistdoe
requires: fractional-factorial, statistics-1/multiple-regression

After screening identifies important factors, **response surface methodology** finds the settings that optimize a response (yield, purity, assay signal).
1. **Steepest ascent**: from a first-order (linear) model, move along the gradient until improvement stops.
2. Near the optimum, fit a **second-order model** (with squared terms and interactions) using **central composite** designs (factorial points + centre points + axial "star" points) or **Box–Behnken** designs.
3. Find the **stationary point** (maximum, minimum or saddle) and examine contour plots; confirm with validation runs.

Related: **mixture designs** (components summing to 100%, e.g. formulations), **robust parameter design** (Taguchi: settings insensitive to noise factors), **Bayesian optimization** for expensive experiments (and machine-learning hyperparameter tuning).

?recall What does a central composite design add to a 2ᵏ factorial, and why?
= Centre points (estimate pure error and detect curvature) and axial/star points (allow estimation of quadratic terms) for a second-order model.

?explain Why can't a two-level factorial design find a maximum inside the experimental region?
= With only two levels per factor it can fit only linear effects (and interactions), not curvature, so it cannot locate an interior peak.

# Randomization methods and allocation concealment {#randomization}
group: principles
tags: randomization, clinical trials
source: psu503
requires: doe-principles

- **Simple randomization** (coin flip): unbiased but can give imbalanced group sizes in small studies.
- **Block (permuted-block) randomization**: balance within blocks of, e.g., 4 or 6 (vary block size so allocation can't be guessed).
- **Stratified randomization**: separate block schedules within strata of strong prognostic factors (site, disease severity).
- **Minimization**: allocate each new participant to the arm that minimizes imbalance across several factors (with a random element).
- **Cluster randomization**: allocate groups (schools, clinics) — needs cluster-aware analysis.

**Allocation concealment** (central web randomization, sealed opaque envelopes) prevents recruiters from knowing the next assignment, avoiding selection bias; it's distinct from **blinding**. Analyse stratification factors as covariates. Record the seed and procedure for reproducibility.

?compare Allocation concealment versus blinding?
= Allocation concealment hides the upcoming assignment until a participant is enrolled (prevents selection bias). Blinding hides the assigned treatment after allocation from participants, clinicians or assessors (prevents performance and detection bias).

?explain Why use varying block sizes in permuted-block randomization?
= With a fixed, known block size, staff could predict the last assignments in each block, undermining concealment.

# Sequential, adaptive and platform designs {#adaptive}
group: advanced
tags: clinical trials, sequential
source: psu503
requires: randomization, statistics-1/multiple-comparisons

**Group sequential designs**: pre-planned **interim analyses** with **stopping boundaries** (O'Brien–Fleming: very strict early, near nominal at the end; Pocock: constant) or α-spending functions keep the overall Type I error at α. Stop early for efficacy, harm, or futility (conditional power). An independent **data monitoring committee** reviews unblinded interim data. Trials stopped early for benefit tend to **overestimate** effects.

**Adaptive designs**: pre-specified modifications based on accumulating data: sample-size re-estimation, dropping arms, **response-adaptive randomization**, enrichment of responsive subgroups, seamless phase II/III. **Platform trials** (RECOVERY, I-SPY 2) test many treatments against a shared control with arms added and dropped over time; often Bayesian decision rules.

**Peeking** at data repeatedly without such adjustment ("optional stopping") inflates false positives dramatically, as do unplanned changes.

?explain Why do interim analyses need adjusted significance thresholds?
= Each look is another chance for a false positive; without stricter boundaries or α spending, the overall Type I error rate exceeds the nominal α.

?recall What is a platform trial?
= A master-protocol trial testing multiple interventions against a common control, with arms entering or leaving according to pre-specified rules (e.g. RECOVERY for COVID-19).

# Preregistration and statistical analysis plans {#preregistration}
group: advanced
tags: open science, reproducibility
source: osf
requires: adaptive, statistics-1/reporting

**Preregistration**: time-stamped plan of hypotheses, design, sample size (with power justification), outcomes, exclusion rules and analyses, made **before** data collection/analysis (OSF, AsPredicted, ClinicalTrials.gov for trials). It separates **confirmatory** from **exploratory** analysis and limits researcher degrees of freedom ("garden of forking paths"). Deviations are allowed but must be reported transparently.

**Registered Reports**: journals review the design before results exist and commit to publish regardless of outcome (curbs publication bias).

A **statistical analysis plan (SAP)** for a trial specifies: estimand (population, treatment, outcome, intercurrent events, summary measure), primary model and covariates, handling of missing data, sensitivity analyses, subgroups, multiplicity, interim analyses.

Complement with **open data and code**, **multiverse/specification-curve analyses** (show robustness across reasonable analytic choices) and **replication**.

?explain What problem does preregistration address?
= Flexible, data-dependent analysis choices (p-hacking, HARKing, outcome switching) that inflate false-positive rates and make exploratory findings look confirmatory.

?recall What are the components of an estimand (ICH E9(R1))?
= The population, the treatment conditions, the outcome variable, the handling of intercurrent events, and the population-level summary measure.
