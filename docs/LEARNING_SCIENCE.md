# The learning science behind Member Berry

Every feature maps to a finding from peer-reviewed research. When a feature is a
heuristic rather than a direct finding, this page says so.

| Principle | Evidence | Where in the code |
|---|---|---|
| **Spaced practice** beats massed practice | Cepeda et al. 2006 (Psych Bull); Latimier et al. 2021 meta-analysis, g = 0.74 for spaced vs massed retrieval | `scheduler.ts` |
| **Optimal gap scales with how long you need to remember** (~20% of the retention interval at a week, ~5% at a year) | Cepeda et al. 2008, *Psych Science* | `memory.ts → deadlineGapRatio`, deck deadlines |
| **Expanding vs uniform schedules barely differ** | Latimier et al. 2021 (g ≈ 0.03) | The schedule comes from the model, not a fixed expanding ladder |
| **Retrieval practice** beats restudy | Roediger & Karpicke 2006; Adesope et al. 2017; Yang et al. 2021 (g ≈ 0.50, 48k students) | Every review asks you to recall before revealing |
| **Successive relearning**: retrieve to criterion, then repeat across spaced sessions | Rawson & Dunlosky 2011, 2022 | `learning` phase: 3 clean days, gaps capped at 1/3/7 days |
| **Feedback after errors** | Testing benefits reverse when retrieval success is low and no feedback is given | The answer is always shown; misses re-queue within the session |
| **Pretesting / errorful generation** | Kornell et al. 2009; Richland et al. 2009; Pan & Carpenter 2023 review | `?pretest` prompts before each lesson |
| **Desirable difficulty**: effortful but successful retrieval strengthens memory more | Bjork & Bjork's New Theory of Disuse (storage vs retrieval strength) | Stability grows more when predicted recall at review time was lower |
| **Interleaving** confusable categories | Brunmair & Richter 2019 (g = 0.42, highly variable; helps most for similar categories) | `session.ts → interleave`, concept `group`, `?compare` prompts |
| **Varied prompts aid transfer** | Pan & Rickard 2018 meta-analysis on transfer of test-enhanced learning | Prompt variants rotate (`chooseVariant`) |
| **Worked examples for novices** (expertise reversal) | Kalyuga et al. 2003 | Lessons lead with explanations and examples; adaptive fading is on the roadmap |
| **Personalized scheduling** beats one-size-fits-all | Lindsey et al. 2014 (+16.5% vs massed, +10% vs generic spacing); Settles & Meeder 2016 (HLR); Tabibian et al. 2019 (PNAS); Ye et al. 2022 (KDD, FSRS lineage) | `MemoryModel` interface plus the review log, ready for fitting |
| **Learners misjudge their own learning** (fluency illusions) | Kornell & Bjork 2008; Carpenter, Pan & Butler 2022 | Calibration table compares predicted vs actual recall; grades come from attempted recall |
| **Sleep consolidates memory** | Diekelmann & Born 2010; reviews since | Learning sessions are spread across days, so sleep falls between them |

## Memory model (current)

- Forgetting curve: `R(t) = (1 + t / (9·S))^-1`, where S is the stability in days
  (R = 0.9 when t = S). This is the curve shape used by FSRS.
- On success: `S' = S · (1 + growth · (11 − D)/10 · S^-0.2 · (e^{1.5(1−R)} − 1) · gradeMult)`.
- On a lapse: `S' = 0.3 · S^0.9`, followed by a 10-minute relearning step.
- Difficulty D (1–10) moves with each grade and reverts toward 5.

**These parameters are hand-set heuristics, not fitted values.** The `ReviewEvent`
log stores the predicted recall, elapsed time and outcome for every review, so the
model can later be fitted to your own data, or replaced with FSRS or half-life
regression behind the same interface.

## Caveat

Yan, Sana & Carvalho (2024) caution that none of spacing, interleaving or retrieval
practice improves learning in every case. Treat the calibration table and your own
delayed-test results as the real check.
