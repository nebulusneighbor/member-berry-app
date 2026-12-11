---
id: physiology-2
title: Physiology 2: Heart, Lungs & Kidneys
subject: Physiology
level: 2
start: paused
track: Physiology · Level 2 · Cardiovascular, respiratory and renal physiology
description: The organ systems tested most heavily in premedical and medical exams — cardiac electrophysiology and the ECG, the cardiac cycle, cardiac output and its determinants, hemodynamics and blood pressure regulation, pulmonary mechanics, gas exchange and transport, control of breathing, glomerular filtration, tubular transport, water and sodium balance, and potassium handling.
---

## Resources
- osap2 | [OpenStax Anatomy & Physiology 2e](https://openstax.org/details/books/anatomy-and-physiology-2e) | Open textbook | book
- cvphys | [CV Physiology (Richard Klabunde)](https://cvphysiology.com/) | Klabunde | notes
- lifeinfast | [Life in the Fast Lane: ECG Library](https://litfl.com/ecg-library/) | LITFL | notes
- statpearls2 | [StatPearls (NCBI Bookshelf)](https://www.ncbi.nlm.nih.gov/books/NBK430685/) | NCBI | notes
- khanmed2 | [Khan Academy: Health & Medicine](https://www.khanacademy.org/science/health-and-medicine) | Khan Academy | course

# Cardiac electrophysiology {#cardiac-ap}
group: cardio
tags: heart, electrophysiology
source: cvphys
requires: physiology-1/smooth-cardiac

**Ventricular myocytes** (fast response): phase 0 rapid Na⁺ influx; phase 1 brief K⁺ efflux; **phase 2 plateau** (L-type Ca²⁺ in balanced by K⁺ out); phase 3 repolarization (K⁺); phase 4 stable resting potential (~−90 mV).

**Pacemaker cells** (SA and AV nodes; slow response): no stable resting potential. Phase 4 **spontaneous depolarization** via the **funny current (I_f, Na⁺)** and T-type Ca²⁺; phase 0 is carried by **L-type Ca²⁺** (slow upstroke). Sympathetic (β₁, cAMP) steepens phase 4 → faster rate; vagal ACh (M₂) opens K⁺ channels and flattens it → slower.

**Conduction**: SA node (60–100/min) → atria → **AV node** (slowest; ~0.1 s delay lets ventricles fill) → bundle of His → bundle branches → **Purkinje fibres** (fastest). Latent pacemakers take over if the SA node fails (AV junction 40–60/min, ventricles 20–40/min).

?recall Which ion carries the upstroke in SA nodal cells versus ventricular myocytes?
= SA node: Ca²⁺ (L-type channels). Ventricular myocytes: Na⁺ (fast channels).

?explain Why is the delay at the AV node important?
= It gives the atria time to finish contracting and filling the ventricles before ventricular contraction, and limits ventricular rate during fast atrial rhythms.

# The electrocardiogram {#ecg}
group: cardio
tags: heart, ECG
source: lifeinfast
requires: cardiac-ap

Waves: **P** = atrial depolarization; **QRS** = ventricular depolarization (atrial repolarization hidden); **T** = ventricular repolarization.
Normal intervals: **PR 0.12–0.20 s**; **QRS < 0.12 s**; **QTc** < ~0.44 s (men) / 0.46 s (women). Rate: 300 / (big boxes between R waves) at 25 mm/s.

12 leads: limb leads (I, II, III, aVR, aVL, aVF) view the frontal plane; precordial V1–V6 the horizontal. Territories: **inferior II, III, aVF** (right coronary artery usually); **lateral I, aVL, V5–V6** (circumflex); **anterior/septal V1–V4** (LAD).

Patterns: **ST elevation** (acute transmural infarction), ST depression (ischemia), **peaked T** (hyperkalemia), prolonged QT (drugs, hypokalemia, hypocalcemia; risk of torsades), delta wave (Wolff–Parkinson–White).

?apply The R–R interval spans 4 large boxes. What is the heart rate?
= 300/4 = 75 beats/min.

?apply ST elevation in II, III and aVF suggests an infarct where, and which artery?
= Inferior wall; usually the right coronary artery.

?recall What do the P wave, QRS complex and T wave represent?
= Atrial depolarization; ventricular depolarization; ventricular repolarization.

# Arrhythmias and heart block {#arrhythmias}
group: cardio
tags: heart, ECG, clinical
source: lifeinfast
requires: ecg

- **Sinus tachycardia/bradycardia**: normal P before every QRS.
- **Atrial fibrillation**: no P waves, **irregularly irregular** QRS; stroke risk (anticoagulate per CHA₂DS₂-VASc), rate or rhythm control.
- **Atrial flutter**: sawtooth flutter waves (~300/min), often 2:1 block → ventricular rate ~150.
- **SVT** (AV nodal re-entry): narrow-complex regular tachycardia; vagal manoeuvres, adenosine.
- **Ventricular tachycardia**: wide-complex; **ventricular fibrillation**: chaotic, no output → **defibrillate**.
- **Heart block**: 1st degree (PR > 0.20 s, every P conducted); 2nd degree **Mobitz I/Wenckebach** (PR lengthens until a beat drops; usually benign, AV node); **Mobitz II** (sudden dropped beats with constant PR; infranodal, may progress, often needs a pacemaker); **3rd degree** (complete AV dissociation; pacemaker).

?compare Mobitz I versus Mobitz II second-degree block?
= Mobitz I: PR progressively lengthens before a dropped QRS (AV node, usually benign). Mobitz II: PR constant with sudden dropped QRS (His–Purkinje, higher risk of complete block).

?apply An ECG shows no discernible P waves and an irregularly irregular narrow-complex rhythm at 130/min. Diagnosis and a key risk?
= Atrial fibrillation with rapid ventricular response; risk of stroke from left atrial appendage thrombus.

# The cardiac cycle {#cardiac-cycle}
group: cardio
tags: heart, hemodynamics
source: cvphys
requires: ecg

Phases (left heart):
1. **Isovolumetric contraction**: ventricle contracts with all valves closed (after **S1** = mitral and tricuspid closure).
2. **Ejection**: when LV pressure > aortic pressure (~80 mmHg), the aortic valve opens.
3. **Isovolumetric relaxation**: aortic valve closes (**S2**; A2 before P2, split widens on inspiration).
4. **Filling**: mitral valve opens; rapid passive filling, then **atrial kick** (~20%; lost in atrial fibrillation).

Volumes: **EDV ~120 mL**, **ESV ~50 mL**, **stroke volume = EDV − ESV ~70 mL**, **ejection fraction = SV/EDV ~55–70%**. The **pressure–volume loop** area is stroke work. **S3** (early diastole) suggests volume overload/heart failure (normal in the young); **S4** (atrial kick into a stiff ventricle) suggests hypertrophy.

Murmurs: **aortic stenosis** (crescendo–decrescendo systolic at the right upper sternal border, radiates to carotids), **mitral regurgitation** (holosystolic at the apex, radiates to axilla), **aortic regurgitation** (early diastolic decrescendo), **mitral stenosis** (opening snap, diastolic rumble).

?apply EDV is 140 mL and ESV 60 mL. Find SV and EF.
= SV = 80 mL; EF = 80/140 ≈ 57%.

?recall What causes the first and second heart sounds?
= S1: closure of the mitral and tricuspid valves. S2: closure of the aortic and pulmonic valves.

# Cardiac output and its determinants {#cardiac-output}
group: cardio
tags: heart, hemodynamics
source: cvphys
requires: cardiac-cycle, physiology-1/ans

**Cardiac output CO = HR × SV** (~5 L/min at rest; up to 25+ in athletes). SV depends on:
- **Preload** (end-diastolic stretch): the **Frank–Starling mechanism**: more filling → more forceful contraction (matches the two ventricles' outputs).
- **Afterload** (wall stress during ejection; ~aortic pressure): higher afterload → lower SV.
- **Contractility (inotropy)**: force at a given preload; ↑ by sympathetic stimulation, digoxin, dobutamine; ↓ by ischemia, β-blockers, heart failure.

**Fick principle**: CO = O₂ consumption / (arterial − venous O₂ content). **Venous return** equals CO in steady state; set by mean systemic filling pressure minus right atrial pressure.

**Heart failure**: **reduced EF** (systolic; weak contraction) vs **preserved EF** (diastolic; stiff ventricle). Compensations (sympathetic, RAAS, ADH) initially help, then worsen it; treatments block them (ACE inhibitors/ARNI, β-blockers, aldosterone antagonists, SGLT2 inhibitors) and relieve congestion (diuretics).

?explain State the Frank–Starling law and why it matters.
= Within limits, increased ventricular filling (preload) increases stroke volume. It automatically matches left and right ventricular outputs and adjusts output to venous return.

?apply O₂ consumption is 250 mL/min; arterial O₂ content 200 mL/L and mixed venous 150 mL/L. What is cardiac output?
= CO = 250 / (200 − 150) = 5 L/min.

# Hemodynamics and the vasculature {#hemodynamics}
group: vascular
tags: hemodynamics, vessels
source: statpearls2
requires: cardiac-output, physics-1/fluid-dynamics

**Flow Q = ΔP / R** (Ohm's law for the circulation). So **mean arterial pressure ≈ CO × TPR** (total peripheral resistance). **MAP ≈ DBP + ⅓(SBP − DBP)**; pulse pressure = SBP − DBP (widens with stiff arteries, aortic regurgitation).

**Poiseuille**: R = 8ηL/(πr⁴): radius dominates, so **arterioles** (resistance vessels) control flow distribution. Resistances in series add; in parallel (organs) the total is lower than any one.

Vessels: elastic arteries (**windkessel**, smooth flow), arterioles (resistance), capillaries (exchange; huge total area, slowest flow), **veins** (capacitance: hold ~65% of blood volume). Velocity ∝ 1/total cross-sectional area. Turbulence (bruits, murmurs) at high velocity or narrowing.

**Local control**: autoregulation (myogenic and metabolic: adenosine, CO₂, H⁺, K⁺ dilate), **hypoxic vasodilation** in systemic vessels but **hypoxic vasoconstriction in the lung**; endothelial NO and endothelin.

?apply BP 120/80 mmHg. Estimate MAP.
= 80 + (40/3) ≈ 93 mmHg.

?explain Why do arterioles, not capillaries, set peripheral resistance even though capillaries are narrower?
= Capillaries are arranged in vast parallel networks, so their combined resistance is low; arterioles are fewer in parallel and can actively change their radius, which affects resistance to the fourth power.

# Blood pressure regulation {#bp-regulation}
group: vascular
tags: blood pressure, reflexes
source: cvphys
requires: hemodynamics

**Short term: baroreceptor reflex**. Stretch receptors in the **carotid sinus** (CN IX) and **aortic arch** (CN X) → medulla (nucleus tractus solitarius). A fall in pressure → less firing → **↑ sympathetic** (HR, contractility, vasoconstriction, venoconstriction) and **↓ vagal** tone. (Standing up: blood pools in legs → transient drop → reflex corrects; failure causes **orthostatic hypotension**.)

**Long term: kidneys and blood volume.**
- **Renin–angiotensin–aldosterone system**: ↓ renal perfusion (or ↑ sympathetic β₁, ↓ NaCl at macula densa) → **renin** → angiotensinogen → angiotensin I → (**ACE**, lungs) **angiotensin II** → vasoconstriction, **aldosterone** (Na⁺ retention), ADH, thirst, efferent arteriole constriction.
- **ADH** (vasopressin): water retention, vasoconstriction (V1).
- **Natriuretic peptides** (ANP, BNP) from stretched heart: natriuresis, vasodilation (BNP is a heart failure marker).
- **Pressure natriuresis**.

Hypertension treatments map onto these: ACE inhibitors, ARBs, thiazides, calcium channel blockers, β-blockers.

?apply A person stands up quickly. Describe the reflex response.
= Venous pooling lowers venous return, CO and BP; reduced baroreceptor firing triggers increased sympathetic and decreased vagal output, raising heart rate, contractility and vascular resistance to restore pressure.

?recall Name four actions of angiotensin II.
= Arteriolar vasoconstriction; stimulates aldosterone release; stimulates ADH and thirst; constricts the efferent arteriole (maintaining GFR); increases proximal Na⁺ reabsorption.

# Coronary circulation, ischemia and shock {#coronary-shock}
group: vascular
tags: coronary, shock, clinical
source: statpearls2
requires: bp-regulation

The heart extracts ~70–75% of O₂ even at rest, so increased demand must be met by **increased coronary flow** (metabolic vasodilation, adenosine). Left ventricular perfusion occurs mainly in **diastole** (systole compresses vessels), so tachycardia reduces supply while raising demand.

**Myocardial infarction**: plaque rupture → thrombus → occlusion; markers: **troponin** (rises within hours). Supply–demand mismatch causes angina.

**Shock** = inadequate tissue perfusion:
| Type | Cause | CO | SVR | Skin |
|---|---|---|---|---|
| Hypovolemic | blood/fluid loss | ↓ | ↑ | cold, clammy |
| Cardiogenic | pump failure (MI) | ↓ | ↑ | cold; pulmonary edema |
| Obstructive | tamponade, tension pneumothorax, massive PE | ↓ | ↑ | cold; distended neck veins |
| Distributive | sepsis, anaphylaxis, neurogenic | ↑ or normal (early) | ↓ | warm (early) |

Neurogenic shock (spinal injury) shows **bradycardia** with hypotension (loss of sympathetic tone).

?explain Why is tachycardia especially harmful in coronary artery disease?
= It increases O₂ demand while shortening diastole, the period when the left ventricle is perfused, so supply falls as demand rises.

?apply A febrile patient is hypotensive with warm, flushed skin and bounding pulses. Which shock type?
= Distributive (septic) shock: low systemic vascular resistance with normal or high cardiac output early on.

# Lung mechanics {#lung-mechanics}
group: respiratory
tags: lungs, mechanics
source: osap2
requires: physics-1/fluid-statics

Inspiration: diaphragm contracts → thoracic volume ↑ → **intrapleural pressure** more negative (~−5 to −8 cmH₂O) → alveolar pressure falls below atmospheric → air flows in (Boyle's law). Expiration at rest is **passive** (elastic recoil).

- **Compliance** = ΔV/ΔP: ↑ in emphysema (loss of elastic tissue), ↓ in fibrosis, edema.
- **Surfactant** (type II pneumocytes) lowers surface tension, preventing alveolar collapse (Laplace P = 2T/r) and reducing work of breathing; deficient in premature infants (**neonatal RDS**).
- **Airway resistance** is highest in medium bronchi; bronchoconstriction (asthma) raises it.
- **Pneumothorax**: air in the pleural space abolishes negative pressure; the lung collapses.

**Volumes**: tidal volume ~500 mL; vital capacity ~4.8 L; residual volume ~1.2 L (can't be measured by spirometry); FRC = ERV + RV (equilibrium point). **Obstructive** disease (asthma, COPD): **FEV₁/FVC < 0.7**, high RV/TLC. **Restrictive** (fibrosis, chest wall): all volumes ↓, ratio normal or high.

?compare Obstructive versus restrictive lung disease on spirometry?
= Obstructive: FEV₁/FVC reduced (<0.7), air trapping (high RV, TLC). Restrictive: low TLC and FVC with normal or raised FEV₁/FVC.

?explain Why do premature infants develop respiratory distress syndrome?
= Their type II cells haven't made enough surfactant; high alveolar surface tension causes collapse and stiff lungs.

# Ventilation, dead space and V/Q matching {#ventilation}
group: respiratory
tags: lungs, ventilation
source: statpearls2
requires: lung-mechanics

**Minute ventilation** = V_T × RR. **Alveolar ventilation** = (V_T − V_D) × RR, where dead space V_D (~150 mL anatomic) doesn't exchange gas. Shallow rapid breathing wastes more ventilation on dead space.

**Alveolar ventilation sets PaCO₂**: PaCO₂ ∝ CO₂ production / alveolar ventilation. **Alveolar gas equation**: **P_AO₂ = FiO₂(P_atm − P_H₂O) − PaCO₂/0.8** ≈ 150 − PaCO₂/0.8 on room air at sea level (~100 mmHg). **A–a gradient** = P_AO₂ − PaO₂ (normal ~5–15, rising with age).

**V/Q matching**: gravity makes both ventilation and perfusion greatest at the base, but perfusion more so: apex V/Q high (~3), base low (~0.6). Extremes: **shunt** (V/Q = 0: perfusion without ventilation, e.g. pneumonia, atelectasis; **doesn't correct with O₂**) and **dead space** (V/Q = ∞: ventilation without perfusion, e.g. **pulmonary embolism**). **Hypoxic pulmonary vasoconstriction** diverts blood from poorly ventilated areas.

?apply PaCO₂ 40 mmHg, PaO₂ 90 mmHg, room air. Calculate the A–a gradient.
= P_AO₂ ≈ 150 − 40/0.8 = 100; gradient = 100 − 90 = 10 mmHg (normal).

?explain Why does supplemental oxygen help V/Q mismatch but not true shunt?
= In low-V/Q units extra O₂ raises alveolar PO₂ and saturation; in shunt, blood passes alveoli receiving no gas, so it stays deoxygenated whatever the inspired O₂.

# Gas exchange and oxygen transport {#gas-transport}
group: respiratory
tags: gases, hemoglobin
source: osap2
requires: ventilation, chemistry-1/gases

Diffusion across the alveolar membrane (Fick's law) is normally fast; it can become limiting with thickened membranes (fibrosis) or exercise.

**O₂ content** = (1.34 × Hb × SaO₂) + (0.003 × PaO₂): almost all O₂ is carried bound to **hemoglobin**. The **oxyhemoglobin dissociation curve** is sigmoidal (cooperative binding): ~98% saturated at PaO₂ 100, **~75% at 40 (venous)**, **50% at P50 ≈ 27 mmHg**; steep below ~60 mmHg.

**Right shift** (lower affinity, more unloading in tissues): ↑ **CO₂, H⁺ (Bohr effect), temperature, 2,3-BPG**, exercise. **Left shift**: opposite, plus **fetal hemoglobin** and **carbon monoxide**.

**Carbon monoxide** binds Hb ~240× more tightly than O₂: reduced O₂ content and left shift, with a normal PaO₂ and misleadingly normal pulse oximetry. Treat with 100% O₂ (or hyperbaric). **Cyanide** blocks O₂ use in mitochondria.

?recall Name four factors that shift the O₂–Hb curve right.
= Increased CO₂, increased H⁺ (lower pH), increased temperature, increased 2,3-BPG.

?explain Why is pulse oximetry misleading in carbon monoxide poisoning?
= Standard oximeters can't distinguish carboxyhemoglobin from oxyhemoglobin, so saturation reads falsely normal even though O₂ content is low.

?apply Hb 15 g/dL, SaO₂ 98%, PaO₂ 100. What is arterial O₂ content?
= 1.34 × 15 × 0.98 + 0.003 × 100 ≈ 19.7 + 0.3 = 20 mL O₂/dL.

# CO₂ transport and control of breathing {#breathing-control}
group: respiratory
tags: CO₂, chemoreceptors
source: statpearls2
requires: gas-transport, chemistry-2/buffers

CO₂ travels mostly as **bicarbonate** (~70%; carbonic anhydrase in RBCs, with the **chloride shift**), some bound to Hb (carbamino), some dissolved. The **Haldane effect**: deoxygenated Hb carries more CO₂.

**Control**: the medullary respiratory centres set rhythm (pre-Bötzinger complex); pons modulates.
- **Central chemoreceptors** (medulla) respond to **CSF pH**, i.e. **PaCO₂**: the main minute-to-minute driver.
- **Peripheral chemoreceptors** (carotid and aortic bodies) respond to **low PaO₂ (< ~60 mmHg)**, high PaCO₂ and low pH (metabolic acidosis → Kussmaul breathing).
- Lung stretch receptors (Hering–Breuer), irritant and J receptors.

Chronic CO₂ retention (some COPD patients) blunts central sensitivity, so high-flow O₂ can worsen hypercapnia (via V/Q changes and the Haldane effect); titrate O₂ to target saturations ~88–92%.

**High altitude**: low PO₂ → hyperventilation (→ respiratory alkalosis) → kidneys excrete HCO₃⁻ over days; ↑ EPO and red cells, ↑ 2,3-BPG; pulmonary vasoconstriction (risk of HAPE).

?recall What is the main stimulus for breathing in a healthy person?
= Arterial PCO₂, sensed via CSF pH by central chemoreceptors.

?explain Why is oxygen titrated carefully in some COPD patients?
= Excess O₂ can raise PaCO₂ by worsening V/Q matching (releasing hypoxic vasoconstriction) and through the Haldane effect, causing hypercapnic respiratory failure.

# Glomerular filtration {#gfr}
group: renal
tags: kidney, filtration
source: osap2
requires: physiology-1/transport, bp-regulation

The kidneys receive ~20–25% of cardiac output (**RBF ~1.1 L/min**, RPF ~600 mL/min). Each nephron: glomerulus → proximal tubule → loop of Henle → distal tubule → collecting duct.

**GFR ~120 mL/min (~180 L/day)**; **filtration fraction = GFR/RPF ≈ 20%**. Starling forces across glomerular capillaries: high glomerular hydrostatic pressure drives filtration. The filtration barrier (fenestrated endothelium, negatively charged basement membrane, **podocyte** slit diaphragms) blocks cells and most proteins (albumin) → proteinuria if damaged.

**Arteriole control**: afferent constriction → ↓ GFR and RPF. **Efferent constriction** (angiotensin II) → ↑ GFR, ↓ RPF (maintains GFR in low flow; why ACE inhibitors can drop GFR in renal artery stenosis). Prostaglandins dilate the afferent (NSAIDs can precipitate kidney injury). **Autoregulation** (myogenic + **tubuloglomerular feedback** via the macula densa) keeps GFR stable from MAP ~80–180.

**Clearance** C = UV/P. **Inulin** clearance = GFR; **creatinine** clearance approximates it (clinical eGFR); **PAH** clearance ≈ RPF.

?apply Urine creatinine 120 mg/dL, urine flow 1 mL/min, plasma creatinine 1 mg/dL. Creatinine clearance?
= C = UV/P = 120 × 1 / 1 = 120 mL/min.

?explain Why can an ACE inhibitor cause acute kidney injury in bilateral renal artery stenosis?
= GFR in that setting depends on angiotensin II constricting the efferent arteriole; blocking it drops glomerular pressure and filtration.

# Tubular transport {#tubules}
group: renal
tags: kidney, transport
source: statpearls2
requires: gfr

- **Proximal tubule**: reabsorbs ~**65–70%** of filtered Na⁺ and water (isosmotic), **all glucose** (SGLT2; spills into urine above ~180–200 mg/dL plasma, the transport maximum) and amino acids, ~80% of HCO₃⁻ (carbonic anhydrase), phosphate (PTH inhibits). Secretes organic acids/bases (drugs, PAH).
- **Thick ascending limb**: **Na⁺–K⁺–2Cl⁻ cotransporter** (blocked by **loop diuretics**: furosemide); impermeable to water → dilutes tubular fluid; drives the countercurrent multiplier; Ca²⁺ and Mg²⁺ reabsorption.
- **Distal convoluted tubule**: **Na⁺–Cl⁻ cotransporter** (blocked by **thiazides**); Ca²⁺ reabsorption (PTH).
- **Collecting duct**: **principal cells** reabsorb Na⁺ via **ENaC** and secrete K⁺ (**aldosterone**; blocked by spironolactone, amiloride); water via **aquaporin-2** (**ADH**). **Intercalated cells** secrete H⁺ (α) or HCO₃⁻ (β).

SGLT2 inhibitors (empagliflozin) lower glucose and protect heart and kidneys.

?recall Where do loop diuretics and thiazides act, and on which transporter?
= Loops: thick ascending limb, Na⁺–K⁺–2Cl⁻ cotransporter. Thiazides: distal convoluted tubule, Na⁺–Cl⁻ cotransporter.

?explain Why does glucose appear in the urine in uncontrolled diabetes?
= Filtered glucose exceeds the proximal tubule's SGLT transport maximum, so the excess isn't reabsorbed.

# Urine concentration and water balance {#water-balance}
group: renal
tags: kidney, ADH, sodium
source: osap2
requires: tubules

The **countercurrent multiplier** (loop of Henle) builds a medullary osmotic gradient up to ~1200 mOsm/kg; **urea recycling** adds to it; the **vasa recta** (countercurrent exchange) preserve it. **ADH** inserts aquaporin-2 in the collecting duct so water leaves into the hypertonic medulla: concentrated urine. Without ADH, dilute urine (as low as ~50 mOsm/kg).

**ADH release** is triggered by ↑ plasma osmolality (osmoreceptors, very sensitive) and ↓ blood volume/pressure (less sensitive but powerful). **Water balance determines plasma [Na⁺]**; **sodium balance determines ECF volume**.

Disorders: **diabetes insipidus** (central: no ADH; nephrogenic: kidney unresponsive, e.g. lithium) → large volumes of dilute urine, hypernatremia risk. **SIADH** (lung cancer, CNS disease, drugs) → concentrated urine, **euvolemic hyponatremia**; treat with fluid restriction. Correct chronic hyponatremia slowly (too-rapid correction → **osmotic demyelination**).

?compare Central versus nephrogenic diabetes insipidus: how do you tell them apart?
= Give desmopressin (synthetic ADH): central DI concentrates urine in response; nephrogenic doesn't.

?explain Why must chronic hyponatremia be corrected slowly?
= Brain cells adapt by losing osmolytes; rapidly raising plasma Na⁺ pulls water out of them, which can cause osmotic demyelination (central pontine myelinolysis).

# Potassium, calcium and phosphate handling {#electrolytes}
group: renal
tags: kidney, electrolytes
source: statpearls2
requires: water-balance, physiology-1/rmp

**Potassium**: 98% intracellular. **Internal shifts**: **insulin** and **β₂-agonists** drive K⁺ into cells (treat hyperkalemia); **acidosis**, cell lysis, hyperosmolality and insulin deficiency move K⁺ out. **Renal excretion** happens mainly by secretion in the collecting duct, increased by **aldosterone**, high distal flow and Na⁺ delivery (why loop and thiazide diuretics cause hypokalemia), alkalosis.

**Calcium**: ~40% protein-bound (mainly albumin; correct total Ca for low albumin), ionized Ca is active. **PTH** (released when ionized Ca²⁺ falls): ↑ bone resorption, ↑ distal Ca²⁺ reabsorption, ↓ phosphate reabsorption, ↑ **1α-hydroxylase** → **calcitriol** (active vitamin D; ↑ gut absorption of Ca and phosphate). **Calcitonin** has minor effects in humans. **FGF23** (from bone) promotes phosphate excretion.

Hypocalcemia → neuromuscular irritability (tetany, Chvostek and Trousseau signs, prolonged QT). Hypercalcemia (hyperparathyroidism, malignancy) → "stones, bones, groans, moans".

?apply Name three treatments that rapidly shift K⁺ into cells.
= Insulin (with glucose), β₂-agonists (salbutamol), and sodium bicarbonate (if acidotic).

?explain Why does chronic kidney disease cause secondary hyperparathyroidism?
= Failing kidneys retain phosphate and make less calcitriol, lowering Ca²⁺ absorption; low Ca²⁺, high phosphate and FGF23 changes drive increased PTH secretion.
