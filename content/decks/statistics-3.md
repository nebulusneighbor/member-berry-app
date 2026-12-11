---
id: statistics-3
title: Statistics 3: Study Designs & Their Methods
subject: Statistics
level: 3
start: paused
track: Statistics · Level 3 · Matching designs to analyses
description: Every major research design paired with the analysis it calls for, with a worked example each — causal reasoning with DAGs; parallel, non-inferiority and cluster randomized trials; cohort studies and survival analysis; case–control studies; cross-sectional surveys and complex sampling; diagnostic accuracy and agreement studies; propensity scores; difference-in-differences, interrupted time series, regression discontinuity and instrumental variables; longitudinal studies; prediction models; genetic association; single-case designs; and systematic reviews with meta-analysis.
---

## Resources
- whatif | [Hernán & Robins, Causal Inference: What If (free book)](https://miguelhernan.org/whatifbook) | Harvard T.H. Chan School of Public Health | book
- theeffect | [Huntington-Klein, The Effect: An Introduction to Research Design and Causality](https://theeffectbook.net/) | Nick Huntington-Klein | book
- cochrane | [Cochrane Handbook for Systematic Reviews of Interventions](https://training.cochrane.org/handbook) | Cochrane | book
- equator | [EQUATOR Network reporting guidelines](https://www.equator-network.org/) | EQUATOR Network | notes
- mixtape | [Cunningham, Causal Inference: The Mixtape](https://mixtape.scunning.com/) | Scott Cunningham | book
- psu510 | [Penn State STAT 507: Epidemiological Research Methods](https://online.stat.psu.edu/stat507/) | Penn State Eberly College of Science | course

# Matching the question to the design {#design-map}
group: overview
tags: study design
source: equator
requires: statistics-1/choosing-tests, statistics-2/doe-principles

| Question | Typical design | Core analysis |
|---|---|---|
| Does an intervention cause an effect? | **randomized controlled trial** | ITT comparison; ANCOVA, risk difference/ratio, Cox |
| Is a new treatment not worse? | **non-inferiority trial** | CI vs pre-set margin |
| Group-level intervention (schools, clinics) | **cluster RCT**, stepped wedge | mixed models / GEE |
| What happens to exposed vs unexposed over time? | **cohort study** | risk/rate ratios, Poisson, **Kaplan–Meier, Cox** |
| What caused a rare disease? | **case–control study** | **odds ratio**, (conditional) logistic regression |
| How common is X now? | **cross-sectional survey** | prevalence with **survey weights** |
| How accurate is a test? | **diagnostic accuracy study** | sensitivity, specificity, **ROC/AUC** |
| Do raters/devices agree? | **reliability/agreement study** | **ICC, kappa, Bland–Altman** |
| Effect of a policy without randomization | **quasi-experiment** | **DiD, ITS, RD, IV** |
| Predict an individual's risk | **prediction model study** | penalized regression; discrimination, calibration |
| What does all the evidence say? | **systematic review** | **meta-analysis** (random effects) |
| Effect in one person | **N-of-1 / single-case design** | visual analysis, randomization tests |

Evidence quality also depends on execution (bias, precision, consistency, directness), as GRADE formalizes.

?apply Researchers want to know whether night-shift work causes breast cancer, a rare outcome needing decades of follow-up. Which design is efficient, and what measure results?
= A case–control study (possibly nested in a cohort), giving odds ratios via logistic regression.

?apply A health department wants to estimate the current prevalence of hypertension among adults in a city.
= A cross-sectional survey with probability sampling, estimating prevalence with survey weights and design-based CIs.

# Causal inference foundations: potential outcomes and DAGs {#causal-foundations}
group: overview
tags: causal inference
source: whatif
requires: design-map, statistics-1/multiple-regression

**Potential outcomes**: each individual has an outcome under treatment Y¹ and under control Y⁰; the causal effect Y¹ − Y⁰ is never observed for the same person (the **fundamental problem of causal inference**). We estimate **average** effects (ATE; ATT for the treated). Identification requires: **exchangeability** (no unmeasured confounding), **positivity** (everyone could get either treatment), **consistency** (well-defined treatment), no interference. **Randomization** delivers exchangeability by design.

**Directed acyclic graphs (DAGs)** encode assumptions:
- **Confounder** (common cause of exposure and outcome): adjust for it.
- **Mediator** (on the path): don't adjust when estimating the total effect.
- **Collider** (common effect of two variables): adjusting (or selecting on it) **opens** a spurious path — **collider bias** / selection bias (e.g. hospital-based samples, "obesity paradox").
- Use the **backdoor criterion** to find a sufficient adjustment set (DAGitty helps).

Target trial emulation: design an observational analysis to mimic the randomized trial you would ideally run (eligibility, time zero, treatment strategies), avoiding **immortal time bias**.

?explain What is collider bias? Give an example.
= Conditioning on a common effect of two variables creates an association between them. E.g. among hospitalized patients, two independent diseases appear negatively associated because either can cause admission (Berkson's bias).

?recall What three assumptions identify causal effects from observational data?
= Exchangeability (no unmeasured confounding given covariates), positivity, and consistency (plus no interference).

# Parallel-group randomized controlled trials {#rct}
group: experimental
tags: RCT, clinical trials
source: equator
requires: causal-foundations, statistics-2/ancova, statistics-2/randomization

**Design**: eligible participants randomized (concealed) to intervention or control, ideally blinded, followed for a pre-specified **primary outcome**.

**Analysis**:
- **Intention-to-treat (ITT)**: analyse everyone as randomized — preserves randomization; estimates the effect of **assigning** treatment. **Per-protocol** (only adherers) may be biased; **CACE**/instrumental-variable methods estimate the effect of actually receiving treatment.
- Continuous outcome: **ANCOVA** adjusting for baseline and stratification factors. Binary: **risk difference and risk ratio** (plus NNT), logistic regression with covariates. Time-to-event: **Kaplan–Meier, log-rank, Cox** hazard ratio. Counts: Poisson/negative binomial rate ratio.
- **Missing data**: prevent; then multiple imputation under MAR with sensitivity analyses (e.g. tipping-point).
- Pre-specified subgroups with interaction tests only.
- Report with **CONSORT** (flow diagram).

**Worked example**: 400 patients with depression randomized to a new therapy or usual care; primary outcome PHQ-9 at 12 weeks. ANCOVA adjusted for baseline PHQ-9: mean difference −2.1 points (95% CI −3.2 to −1.0), compared with the minimal important difference of ~5 points: statistically significant but smaller than clinically important.

?compare Intention-to-treat versus per-protocol analysis?
= ITT analyses participants by assigned group regardless of adherence, preserving randomization (estimates effect of the treatment policy). Per-protocol analyses only adherent participants, which can reintroduce confounding because adherence isn't random.

?apply In a two-arm trial, 12% vs 8% have a stroke. Compute RR, ARR and NNT.
= RR = 8/12 = 0.67; ARR = 4 percentage points; NNT = 1/0.04 = 25.

# Non-inferiority and equivalence trials {#non-inferiority}
group: experimental
tags: clinical trials, equivalence
source: psu510
requires: rct, statistics-1/p-values

**Non-inferiority**: shows a new treatment (cheaper, safer, easier) is **not worse than** the standard by more than a pre-specified **margin Δ** (justified clinically and from historical placebo-controlled evidence). **Conclude non-inferiority if the entire 95% CI** (often one-sided 97.5%) for (new − standard) lies above −Δ. **Equivalence**: the CI lies within ±Δ (**TOST**: two one-sided tests). **Bioequivalence**: the 90% CI for the ratio of exposure (AUC, Cmax) lies within 0.80–1.25.

Pitfalls: ITT can bias toward non-inferiority (sloppy trials make arms look similar), so also report per-protocol; **biocreep** (successive non-inferior drugs drifting worse); assay sensitivity.

**Worked example**: margin Δ = −10 percentage points for cure rate. New 84%, standard 86%: difference −2% (95% CI −8% to +4%). The lower limit −8% > −10% → non-inferior.

?apply Non-inferiority margin −5%; observed difference −1% with 95% CI −7% to +5%. Conclusion?
= Non-inferiority is not shown: the lower confidence limit (−7%) crosses the margin (−5%). The result is inconclusive.

?explain Why might an intention-to-treat analysis be anti-conservative in a non-inferiority trial?
= Non-adherence and crossover make the arms more similar, pushing the difference toward zero, which favours concluding non-inferiority.

# Cluster randomized and stepped-wedge trials {#cluster-trials}
group: experimental
tags: cluster trials
source: equator
requires: rct, statistics-2/mixed-models

Randomize **groups** (schools, wards, villages, GP practices) when the intervention works at group level or to avoid **contamination**.

Consequences: outcomes within a cluster are correlated (**ICC** ρ, often 0.01–0.1); required sample size is inflated by the **design effect 1 + (m − 1)ρ** (m = cluster size). Few clusters is a common, serious weakness; the number of clusters matters more than their size.

**Analysis**: individual-level **mixed models** (random cluster intercepts) or **GEE** with robust SEs (needs ≥ ~30–40 clusters, else small-sample corrections); or cluster-level summaries compared by t-test. Ignoring clustering produces falsely small p-values.

**Stepped-wedge**: all clusters start in control and cross to intervention at randomized times; analyse with mixed models including **time (period) effects**, because the intervention is confounded with calendar time.

**Worked example**: 40 schools randomized to an anti-bullying programme, 100 pupils each, ICC 0.05: design effect = 1 + 99 × 0.05 = 5.95, so 4,000 pupils carry the information of ~670 independent pupils.

?apply Cluster size 20 and ICC 0.02. What is the design effect?
= 1 + 19 × 0.02 = 1.38.

?explain Why must a stepped-wedge analysis adjust for time?
= More clusters receive the intervention later, so intervention exposure is correlated with calendar time; secular trends would otherwise be mistaken for intervention effects.

# Cohort studies {#cohort}
group: observational
tags: cohort, epidemiology
source: psu510
requires: causal-foundations, statistics-1/glm

**Design**: follow people classified by **exposure** (smokers vs non-smokers) forward in time and compare **incidence** of outcomes. **Prospective** (exposure measured now, followed forward) or **retrospective/historical** (using existing records). Strengths: temporality, multiple outcomes, absolute risks. Weaknesses: confounding, loss to follow-up, cost and time for rare outcomes.

**Measures**: **cumulative incidence** (risk) and **risk ratio**; **incidence rate** (events per person-years) and **rate ratio**; risk difference; **attributable fraction**.

**Analysis**:
- Fixed follow-up, binary outcome: risk ratios (log-binomial/modified Poisson regression).
- Varying follow-up: **Poisson regression with person-time offset**, or **survival analysis** (Kaplan–Meier, Cox).
- Confounding control: multivariable regression, stratification (Mantel–Haenszel), **propensity scores**; sensitivity analysis for unmeasured confounding (**E-value**).
- Report with **STROBE**.

**Worked example**: 10,000 smokers followed for 52,000 person-years, 104 lung cancers; 20,000 non-smokers, 110,000 person-years, 22 cancers. Rates 200 vs 20 per 100,000 PY → **rate ratio 10**.

?apply In a cohort, 30/1,000 exposed and 10/1,000 unexposed develop disease. Compute the risk ratio and risk difference.
= RR = 0.03/0.01 = 3; RD = 0.02 (20 extra cases per 1,000 exposed).

?recall What does an E-value express?
= The minimum strength of association an unmeasured confounder would need with both exposure and outcome (on the risk-ratio scale) to fully explain away the observed association.

# Survival (time-to-event) analysis {#survival}
group: observational
tags: survival analysis
source: psu510
requires: cohort

Time-to-event data have **censoring** (follow-up ends before the event: study end, loss, withdrawal) — those people contribute information up to censoring. Assumes **non-informative censoring**.

- **Kaplan–Meier** estimator: survival curve S(t) multiplying conditional survival at each event time; report **median survival** and **numbers at risk**.
- **Log-rank test**: compares whole survival curves between groups.
- **Cox proportional hazards regression**: h(t) = h₀(t)·exp(β₁X₁ + …); **hazard ratio** = exp(β), adjusted for covariates; baseline hazard unspecified. Check **proportional hazards** (Schoenfeld residuals, log–log plots); if violated, use time-varying coefficients, stratification, or **restricted mean survival time** (RMST).
- **Competing risks** (e.g. death from other causes prevents the event): cumulative incidence functions (Aalen–Johansen), Fine–Gray subdistribution hazards; Kaplan–Meier overestimates risk here.
- **Time-varying exposures**: treat as time-dependent covariates to avoid **immortal time bias**.

**Worked example**: chemotherapy trial; Cox model HR 0.72 (95% CI 0.60–0.86): at any time, treated patients have 28% lower hazard of death; median survival 14.2 vs 11.0 months.

?explain Why can't you simply compare the proportion who died in each group when follow-up times differ?
= Censored participants were followed for different lengths of time; ignoring time and censoring biases risk estimates. Survival methods use each person's information up to censoring.

?recall What is the proportional hazards assumption?
= The ratio of hazards between groups is constant over time (the hazard functions are proportional).

# Case–control studies {#case-control}
group: observational
tags: case-control, epidemiology
source: psu510
requires: cohort

**Design**: select people **with** the outcome (**cases**) and **without** it (**controls**) from the same source population, then compare past **exposure**. Efficient for **rare diseases** and long latency; can study many exposures. Weaknesses: **recall bias**, **selection bias** (controls must represent the population that produced the cases), can't directly estimate incidence.

**Measure**: the **odds ratio** (odds of exposure in cases ÷ odds in controls), which equals the exposure-outcome OR and approximates the risk ratio for rare outcomes (and estimates the rate ratio with incidence-density sampling of controls).

**Analysis**: 2 × 2 table OR with CI (log scale), Mantel–Haenszel across strata, **unconditional logistic regression** for frequency-matched or unmatched designs, **conditional logistic regression** for **individually matched** sets (or **McNemar** for matched pairs). Don't match on mediators or factors you want to study; overmatching loses efficiency.

**Worked example**: 200 cases of mesothelioma, 400 controls; asbestos exposure 120/200 vs 40/400. OR = (120/80)/(40/360) = 1.5/0.111 = **13.5**.

?apply Cases: 60 exposed, 40 unexposed. Controls: 30 exposed, 70 unexposed. Compute the odds ratio.
= OR = (60 × 70)/(40 × 30) = 4200/1200 = 3.5.

?recall Which analysis suits an individually matched case–control study?
= Conditional logistic regression (or McNemar's test for 1:1 pairs with a single binary exposure).

# Cross-sectional studies and complex surveys {#cross-sectional}
group: observational
tags: surveys, prevalence
source: psu510
requires: design-map, statistics-1/estimation-practice

**Cross-sectional**: measure exposure and outcome at one time point. Estimates **prevalence** and associations; can't establish temporality (reverse causation). **Ecological studies** use group-level data; inferring individual relationships from them risks the **ecological fallacy**.

**Survey sampling** designs: **stratified** (improves precision; sample within regions), **cluster/multistage** (sample villages, then households: cheaper but increases variance), **unequal selection probabilities** (oversampling minorities). National surveys (NHANES, DHS) combine all three.

**Analysis must respect the design**: **sampling weights** (inverse selection probability, adjusted for non-response and post-stratification), strata and primary sampling units for variance (Taylor linearization or replicate weights); R `survey`, Stata `svy`. Ignoring the design biases estimates (weights) and understates uncertainty (clustering). Associations: prevalence ratios (Poisson with robust SE) or ORs (survey-weighted logistic).

**Worked example**: a two-stage survey of 2,000 adults in 100 villages finds 24% weighted hypertension prevalence (95% CI 21–27%); a naive simple-random-sample CI would be too narrow.

?explain What is the ecological fallacy?
= Assuming a relationship observed between group-level averages holds for individuals; e.g. countries with more fat intake have more breast cancer doesn't prove individuals eating more fat do.

?recall Why are sampling weights used in survey analysis?
= To correct for unequal probabilities of selection and non-response, making estimates representative of the target population.

# Diagnostic accuracy studies {#diagnostic-accuracy}
group: measurement
tags: diagnostic tests, ROC
source: equator
requires: design-map, medicine-1/ebm

**Design**: a consecutive or random sample of patients **in whom the test would be used** receives both the **index test** and the **reference standard**, interpreted blind to each other. Biases: **spectrum bias** (only very sick cases vs healthy controls inflates accuracy), **verification/work-up bias** (only positives get the reference test), incorporation bias. Report with **STARD**; assess with QUADAS-2.

**Analysis**: 2 × 2 table → **sensitivity**, **specificity** (with Wilson CIs), **predictive values** (depend on prevalence), **likelihood ratios**. For a continuous test, the **ROC curve** plots sensitivity vs 1 − specificity across thresholds; **AUC** = probability a random diseased person scores higher than a random non-diseased one (0.5 useless, 1 perfect). Choose cut-offs by clinical consequences (Youden index as a simple default). Compare tests on the same patients with paired methods (DeLong for AUCs, McNemar for sensitivities). **Decision curve analysis** shows net benefit.

**Worked example**: 1,000 patients, 100 diseased. Test positive in 90 of diseased and 90 of non-diseased. Sensitivity 90%, specificity 90%, PPV = 90/180 = 50%, NPV = 810/820 = 98.8%, LR+ = 9.

?apply Sensitivity 80%, specificity 95%, prevalence 10% in 1,000 people. Compute the PPV.
= TP = 80, FP = 0.05 × 900 = 45; PPV = 80/125 = 64%.

?explain Why does a case–control style diagnostic study overestimate accuracy?
= Comparing clearly diseased cases with healthy controls omits the difficult, borderline patients seen in practice (spectrum bias), so sensitivity and specificity look better.

# Reliability and agreement studies {#agreement}
group: measurement
tags: reliability, agreement
source: psu510
requires: diagnostic-accuracy, statistics-1/correlation-regression

**Questions**: do two raters, devices or occasions give the same result?
- **Continuous**: **intraclass correlation coefficient (ICC)** — choose the model (one-way/two-way, random/mixed), type (consistency vs **absolute agreement**) and single vs average measures; **Bland–Altman** plot: differences vs means, mean bias and **95% limits of agreement** (bias ± 1.96 SD of differences), judged against a clinically acceptable difference. Also standard error of measurement and minimal detectable change.
- **Categorical**: **Cohen's kappa** (agreement beyond chance; weighted kappa for ordinal; Fleiss' kappa for > 2 raters); interpret alongside raw agreement (kappa paradoxes with skewed prevalence).
- **Internal consistency** of a scale: Cronbach's α or McDonald's ω.

**Worked example**: a new home BP monitor vs clinic sphygmomanometer in 100 people: mean difference +3 mmHg, SD of differences 6 → limits of agreement −8.8 to +14.8 mmHg; too wide for clinical interchangeability despite r = 0.92.

?apply Mean difference 2 units, SD of differences 4. Calculate the 95% limits of agreement.
= 2 ± 1.96 × 4 = 2 ± 7.84 → −5.8 to 9.8 units.

?recall What does Cohen's kappa correct for that simple percentage agreement doesn't?
= Agreement expected by chance alone, given each rater's marginal frequencies.

# Propensity scores and confounding adjustment {#propensity}
group: causal
tags: propensity scores
source: whatif
requires: cohort, causal-foundations

The **propensity score** e(X) = P(treatment | covariates). Conditional on it, measured covariates are balanced between treated and untreated (like a randomized trial **for measured confounders only**).

Uses:
- **Matching** (nearest neighbour with caliper; estimates ATT).
- **Inverse probability of treatment weighting (IPTW)**: weights 1/e for treated, 1/(1−e) for controls → pseudo-population (ATE); stabilize and trim extreme weights.
- **Stratification** on PS quintiles, or covariate adjustment.
- **Doubly robust** estimators (AIPW, TMLE) combine an outcome model and a PS model; consistent if either is correct.

Check **balance** (standardized mean differences < 0.1) and **overlap/positivity** (PS distributions). Choose covariates by DAG, not by predicting treatment as well as possible (don't include instruments). Remaining threat: **unmeasured confounding** (sensitivity analyses, negative controls).

**Worked example**: observational data on statin users vs non-users and dementia; IPTW with age, sex, cardiovascular disease, education and BMI; after weighting SMDs < 0.05; weighted Cox HR 0.92 (0.81–1.05); E-value reported.

?explain What can propensity scores not fix?
= Confounding by unmeasured variables; they only balance the covariates included in the model.

?recall What diagnostic shows whether propensity-score matching worked?
= Covariate balance after matching/weighting, usually standardized mean differences (< 0.1), plus overlap of propensity score distributions.

# Difference-in-differences and interrupted time series {#quasi-experiments}
group: causal
tags: quasi-experiments, policy evaluation
source: mixtape
requires: propensity

**Difference-in-differences (DiD)**: compare the **change** over time in a treated group with the change in an untreated comparison group. Effect = (Treated_after − Treated_before) − (Control_after − Control_before). Key assumption: **parallel trends** (without treatment, both would have changed equally) — check pre-period trends (event-study plots). Regression: y = β₀ + β₁·treated + β₂·post + **β₃·treated × post** + ε (β₃ = DiD estimate), cluster SEs by group. Staggered adoption needs modern estimators (Callaway–Sant'Anna, etc.).

**Worked example**: a city introduces a sugar tax; soda sales drop from 100 to 80 units, while a comparison city goes from 100 to 95. DiD = (−20) − (−5) = **−15 units**.

**Interrupted time series (ITS)**: many observations before and after an intervention in one population; **segmented regression** estimates the **level change** and **slope change** at the interruption, accounting for pre-existing trend, **autocorrelation** (ARIMA, Newey–West SEs) and **seasonality**. Threats: co-interventions at the same time; a control series strengthens it (comparative ITS).

?apply Hospital A's infection rate goes from 10 to 6 per 1,000 after a hand-hygiene programme; comparable hospital B goes from 10 to 9. What is the DiD estimate?
= (6 − 10) − (9 − 10) = −4 − (−1) = −3 per 1,000.

?recall What two quantities does segmented regression in an ITS estimate?
= The immediate change in level at the intervention and the change in slope (trend) after it.

# Regression discontinuity and instrumental variables {#rd-iv}
group: causal
tags: regression discontinuity, instrumental variables
source: theeffect
requires: quasi-experiments

**Regression discontinuity (RD)**: treatment assigned by a **cutoff** on a continuous **running variable** (scholarship if test score ≥ 80; statin if risk ≥ 10%; elderly benefits at age 65). Compare outcomes just above vs just below the cutoff: units there are nearly identical, as if randomized. Estimate with **local linear regression** within a bandwidth; check for **manipulation** of the running variable (density test, McCrary) and covariate continuity. **Fuzzy RD**: the cutoff changes the probability of treatment → IV-style estimate. Effect is local to the cutoff.

**Instrumental variables (IV)**: an **instrument** Z that (1) affects treatment (**relevance**; check first-stage F > 10), (2) affects the outcome only through treatment (**exclusion restriction**), (3) shares no confounders with the outcome (**independence**). Estimate with **two-stage least squares**; gives a **local average treatment effect** for compliers. Examples: distance to a specialist hospital, physician prescribing preference, randomization itself (for adherence), lottery draft numbers. **Mendelian randomization** uses genetic variants as instruments for exposures (LDL cholesterol → heart disease); threatened by **pleiotropy** (MR-Egger, weighted median).

?apply Students scoring ≥ 80 get a scholarship. How would you estimate its effect on graduation?
= Regression discontinuity: compare graduation rates for students just above and just below 80 (local regression around the cutoff), checking for score manipulation.

?recall State the three core assumptions of an instrumental variable.
= Relevance (associated with the treatment), exclusion restriction (affects the outcome only through treatment), and independence (no shared confounders with the outcome).

# Longitudinal observational studies {#longitudinal}
group: observational
tags: longitudinal, panel data
source: whatif
requires: cohort, statistics-2/mixed-models

Repeated measures over time on the same people (cohorts, panels, growth studies).

**Analysis options**:
- **Linear mixed models / growth curve models**: individual trajectories (random intercepts and slopes); handle unbalanced timing and MAR missingness.
- **GEE**: population-averaged effects with a working correlation structure and robust SEs (valid under MCAR).
- **Fixed-effects (within-person) panel models**: compare each person to themselves, removing all **time-invariant** confounding (measured or not).
- **Time-varying confounding** affected by prior exposure (e.g. CD4 count affects HIV treatment and is affected by it): standard regression is biased; use **g-methods** — inverse probability weighted **marginal structural models**, g-formula, g-estimation.
- **Latent growth curve / growth mixture** models (SEM) for latent trajectories; cross-lagged panel models (with caution).

Attrition is the main threat: analyse dropout patterns, multiple imputation, sensitivity analyses (MNAR).

?compare Mixed models versus GEE?
= Mixed models estimate subject-specific effects with random effects and are valid under MAR; GEE estimates population-averaged effects using a working correlation and robust SEs, requiring MCAR (unless weighted). For linear models the fixed effects coincide; for logistic they differ.

?explain Why does ordinary regression fail with time-varying confounders affected by past treatment?
= Adjusting for them blocks part of the treatment effect (they are mediators of earlier treatment) and can open collider paths, while not adjusting leaves confounding; g-methods resolve this.

# Clinical prediction model studies {#prediction-models}
group: measurement
tags: prediction, machine learning
source: equator
requires: diagnostic-accuracy, statistics-1/glm

**Goal**: predict an individual's risk (diagnostic: has disease now; prognostic: will have it later), not estimate causal effects.

**Development**: sufficient sample size (events per parameter, Riley criteria), avoid dichotomizing continuous predictors, handle missing data (multiple imputation), model nonlinearity (splines), **penalized regression** (ridge, lasso, elastic net) or machine learning (random forests, gradient boosting) with care.

**Validation**:
- **Discrimination**: C-statistic/AUC.
- **Calibration**: do predicted risks match observed risks? (calibration plot, slope, calibration-in-the-large). A model can discriminate well yet be badly calibrated.
- **Internal validation** (bootstrap or cross-validation to estimate optimism), **external validation** in new settings/time periods, **clinical utility** (decision curves, net benefit).
- Report with **TRIPOD** (TRIPOD+AI); assess risk of bias with PROBAST.

Examples: Framingham/QRISK (cardiovascular risk), CHA₂DS₂-VASc, Wells score, APACHE.

?compare Discrimination versus calibration?
= Discrimination is how well a model ranks people (higher predicted risk for those who have the event; AUC). Calibration is whether predicted probabilities match observed event rates.

?explain Why must a prediction model be externally validated?
= Models are optimistic in their development data (overfitting) and populations differ (case mix, prevalence, care), so performance often drops elsewhere.

# Genetic association studies {#genetic-association}
group: observational
tags: genetics, GWAS
source: psu510
requires: statistics-1/multiple-comparisons, biology-3/quantitative, biology-3/genomics

**Genome-wide association studies (GWAS)**: test ~10⁶ variants (SNPs) for association with a trait in large case–control or population samples, usually with logistic (binary) or linear (quantitative) regression per SNP under an additive model.

Key methods:
- **Genome-wide significance**: **p < 5 × 10⁻⁸** (Bonferroni for ~1 million independent tests).
- **Population stratification** (ancestry differences confounding allele–trait associations): adjust for **principal components** of genotypes or use **linear mixed models**; check genomic inflation (λ) and Q–Q plots.
- **Manhattan plots** display –log₁₀(p) by chromosome position.
- **Replication** in independent samples; fine-mapping for causal variants (linkage disequilibrium).
- **Polygenic risk scores**: weighted sums of many variants; portability is reduced across ancestries.
- **Heritability**: twin studies, SNP-based heritability (missing heritability).

?recall Why is the genome-wide significance threshold 5 × 10⁻⁸?
= It is roughly a Bonferroni correction of α = 0.05 for about a million independent common-variant tests across the genome.

?explain How can population stratification create false associations?
= If allele frequencies and trait prevalence both differ between ancestry groups in the sample, any allele more common in the higher-prevalence group appears associated even without a causal link.

# Single-case and N-of-1 designs {#single-case}
group: experimental
tags: single-case designs
source: theeffect
requires: statistics-2/crossover

When samples are tiny or interest is in **one individual** (rare diseases, rehabilitation, behaviour therapy, personalized medicine).

Designs:
- **AB / ABAB (reversal)**: baseline (A), intervention (B), withdraw, reintroduce: repeated changes with phase switches demonstrate control.
- **Multiple-baseline**: start the intervention at staggered times across people, settings or behaviours (when withdrawal is unethical or impossible).
- **Alternating treatments**: rapidly alternate conditions.
- **N-of-1 randomized trials**: repeated randomized crossovers within one patient.

Analysis: **visual analysis** (level, trend, variability, immediacy, overlap) supplemented by **randomization tests** (valid when phase start points or treatment orders were randomized), non-overlap indices (Tau-U), multilevel models for aggregating cases, Bayesian models for N-of-1 series. Account for **autocorrelation**. Report with SCRIBE/CENT.

?explain Why does a multiple-baseline design support causal claims without withdrawing treatment?
= Change occurs in each person or behaviour only when the intervention starts there, at staggered times, making coincidental external causes unlikely.

?recall What makes a randomization test valid in a single-case design?
= Randomizing something in the design (e.g. the intervention start point or order of conditions); the test compares the observed effect with all possible random assignments.

# Systematic reviews and meta-analysis {#meta-analysis}
group: synthesis
tags: meta-analysis, evidence synthesis
source: cochrane
requires: rct, cohort, statistics-1/effect-sizes

**Systematic review**: pre-registered protocol (PROSPERO), explicit question (PICO), comprehensive search, duplicate screening and extraction, **risk-of-bias** assessment (RoB 2 for RCTs, ROBINS-I for non-randomized), **GRADE** certainty rating; report with **PRISMA**.

**Meta-analysis**: pool effect sizes (log RR/OR/HR, mean differences, SMDs) weighting by inverse variance.
- **Fixed (common) effect**: assumes one true effect.
- **Random effects**: true effects vary across studies (τ²); estimates the mean of their distribution; REML or Paule–Mandel with **Hartung–Knapp** adjustment preferred to DerSimonian–Laird; report a **prediction interval** (where a new study's effect might fall).
- **Heterogeneity**: Cochran's Q, **I²** (% variability due to heterogeneity rather than chance), τ²; explore with **subgroup analysis** and **meta-regression** (study-level, observational, ecological-fallacy prone).
- **Small-study effects / publication bias**: **funnel plots**, Egger's test, trim-and-fill, selection models; best remedy is trial registries and unpublished data.
- **Network meta-analysis**: compares multiple treatments using direct and indirect evidence (assumes transitivity/consistency). **Individual participant data** meta-analysis is the gold standard.

Shown in a **forest plot** (each study's estimate and CI, pooled diamond).

?compare Fixed-effect versus random-effects meta-analysis?
= Fixed-effect assumes all studies estimate one common true effect (weights by within-study variance only). Random-effects assumes true effects vary between studies and estimates their average, adding between-study variance τ² to the weights (wider CIs, smaller studies relatively more weight).

?recall What does I² measure?
= The percentage of total variability in effect estimates due to between-study heterogeneity rather than sampling error.

?apply A funnel plot is asymmetric with missing small studies showing no effect. What might this indicate?
= Small-study effects, possibly publication bias (small negative studies unpublished), though heterogeneity or poor quality of small studies can also cause asymmetry.

# Putting it together: design-to-method practice {#design-practice}
group: synthesis
tags: practice
source: theeffect
requires: meta-analysis, rd-iv, longitudinal, agreement, survival, case-control, cluster-trials, cross-sectional, single-case, prediction-models

Work through each scenario: identify the **design**, the **unit of analysis**, the **outcome type**, the **dependence structure**, and the **main threat** to validity, then choose the method.

Checklist:
1. What was randomized or sampled, and at what level?
2. Outcome type: continuous, binary, count, ordinal, time-to-event?
3. Independent, paired, clustered or repeated?
4. Causal question or prediction/description?
5. If causal and observational: which confounders (DAG), and which design-based strategy (PS, DiD, RD, IV)?
6. Multiplicity, missing data, pre-registration, reporting guideline.

?apply Mice from 6 litters receive drug or vehicle within each litter; tumour volume is measured weekly for 5 weeks.
= Randomized block design with repeated measures: linear mixed model with treatment × time fixed effects and random effects for litter and mouse (random slopes over time); mouse is the experimental unit.

?apply 30 hospitals adopt an electronic sepsis alert in a staggered rollout over 18 months, at randomized start times; outcome is in-hospital mortality per patient.
= Stepped-wedge cluster randomized trial: generalized linear mixed model (logistic) with fixed effects for intervention and period, random hospital effects.

?apply Patients with lung cancer are followed from diagnosis until death or study end, comparing those with and without an EGFR mutation, adjusting for stage and age.
= Cohort survival analysis: Kaplan–Meier curves with log-rank test, Cox regression (adjusted HR), checking proportional hazards.

?apply Two radiologists independently grade 200 X-rays as normal, mild or severe pneumonia. How do you quantify agreement?
= Weighted Cohen's kappa (ordinal categories), reported with raw percentage agreement.

?apply A national programme lowered the alcohol purchase age threshold in one state but not neighbours; monthly hospital admissions are available for 5 years before and 3 after.
= Comparative interrupted time series or difference-in-differences with neighbouring states as controls, checking pre-trends and modelling autocorrelation and seasonality.

?apply Twenty RCTs of exercise for depression report post-intervention scores on different scales. How do you combine them?
= Random-effects meta-analysis of standardized mean differences (Hedges' g), with heterogeneity (I², τ², prediction interval), risk-of-bias assessment, funnel plot and GRADE.
