---
id: medicine-3
title: Medicine 3: Acute Care & Specialties
subject: Medicine
level: 3
start: paused
track: Medicine · Level 3 · Emergency medicine, surgery and the specialties
description: Thinking like a clinician under pressure — the ABCDE approach, shock, fluids, DKA and HHS, electrolyte emergencies, anaphylaxis, poisoning, the acute abdomen, trauma, perioperative care, obstetrics, paediatrics, geriatrics, psychiatry emergencies, eye and skin emergencies, palliative care and clinical reasoning. For study only; not medical advice.
---

## Resources
- statpearls6 | [StatPearls (NCBI Bookshelf)](https://www.ncbi.nlm.nih.gov/books/NBK430685/) | NCBI | notes
- merck3 | [Merck Manual Professional Edition](https://www.merckmanuals.com/professional) | Merck & Co. | book
- resus | [Resuscitation Council UK: the ABCDE approach](https://www.resus.org.uk/library/abcde-approach) | Resuscitation Council UK | notes
- nice3 | [NICE Clinical Knowledge Summaries](https://cks.nice.org.uk/) | National Institute for Health and Care Excellence | notes
- litfl | [Life in the Fast Lane (emergency & critical care)](https://litfl.com/) | LITFL | notes
- who3 | [WHO fact sheets](https://www.who.int/news-room/fact-sheets) | World Health Organization | notes

# The ABCDE approach {#abcde}
group: acute
tags: emergencies
source: resus
requires: medicine-1/exam

A systematic approach to any acutely unwell patient: **treat life threats as you find them**, then reassess.
- **A — Airway**: talking = patent. Look for obstruction (stridor, gurgling, see-saw breathing). Head tilt–chin lift / jaw thrust, suction, adjuncts, call anaesthetics.
- **B — Breathing**: RR, SpO₂, chest movement, percussion, auscultation; give oxygen; treat tension pneumothorax, bronchospasm, pulmonary edema.
- **C — Circulation**: HR, BP, capillary refill (> 2 s abnormal), skin, urine output, JVP; IV access, bloods (incl. lactate, cultures, group and screen), fluid bolus, ECG; stop bleeding.
- **D — Disability**: ACVPU/GCS, pupils, **glucose** ("don't ever forget glucose"), drug chart.
- **E — Exposure**: full examination with dignity and warmth: rashes, bleeding, swelling, temperature.

Call for help early; communicate with **SBAR** (Situation, Background, Assessment, Recommendation).

?recall What do A, B, C, D and E stand for, and what's the rule about problems you find?
= Airway, Breathing, Circulation, Disability, Exposure; treat each life-threatening problem as you find it before moving on, and reassess after every intervention.

?apply During D you find glucose 2.1 mmol/L in a drowsy patient. What do you do?
= Treat hypoglycaemia immediately: IV glucose (e.g. 10% dextrose) or IM glucagon, recheck, and find the cause.

# Shock {#shock}
group: acute
tags: emergencies, critical care
source: litfl
requires: abcde, physiology-2/coronary-shock

Shock = inadequate tissue perfusion. Signs: tachycardia, hypotension (late in the young), cool mottled skin (except distributive), prolonged capillary refill, oliguria, confusion, **raised lactate**.

| Type | Cause | Cardiac output | Vascular resistance | Key treatment |
|---|---|---|---|---|
| **Hypovolaemic** | bleeding, vomiting, burns | ↓ | ↑ | stop bleeding, fluids/blood |
| **Cardiogenic** | MI, arrhythmia, valve failure | ↓ | ↑ | revascularize, inotropes |
| **Obstructive** | tension pneumothorax, tamponade, massive PE | ↓ | ↑ | relieve obstruction |
| **Distributive** | sepsis, anaphylaxis, neurogenic | ↑ or normal | ↓ | fluids, vasopressors, treat cause |

**Haemorrhagic shock classes** (approximate blood loss): I < 15% (minimal signs), II 15–30% (tachycardia, narrow pulse pressure), III 30–40% (hypotension, confusion), IV > 40% (life-threatening). Young fit patients compensate until sudden collapse; β-blockers mask tachycardia. **Neurogenic shock** (spinal cord injury above T6): hypotension with **bradycardia** and warm peripheries.

?compare Cardiogenic versus septic shock haemodynamics?
= Cardiogenic: low cardiac output, high systemic vascular resistance, cold and clammy, often raised JVP and pulmonary edema. Septic (distributive): low vascular resistance, often normal or high output early, warm peripheries.

?apply Hypotension with distended neck veins, muffled heart sounds and a recent chest stab wound. Diagnosis and treatment?
= Cardiac tamponade (Beck's triad): urgent pericardiocentesis or surgical decompression (thoracotomy).

# Fluids and fluid therapy {#fluids}
group: acute
tags: fluids
source: nice3
requires: shock, physiology-1/fluid-compartments

**Crystalloids**: balanced solutions (**Hartmann's/lactated Ringer's**, Plasma-Lyte) or 0.9% saline (large volumes → **hyperchloraemic acidosis**). 5% dextrose is free water once glucose is metabolized: it distributes across all compartments, so it's useless for resuscitation. Colloids (albumin) for selected cases; blood products for haemorrhage.

The **5 Rs**: **Resuscitation** (e.g. 500 mL bolus over < 15 min, reassess, up to ~2 L), **Routine maintenance** (~25–30 mL/kg/day water, ~1 mmol/kg/day Na⁺, K⁺ and Cl⁻, 50–100 g/day glucose), **Replacement** of ongoing losses, **Redistribution**, **Reassessment**.

Dangers: overload (pulmonary edema, especially with heart failure or renal failure), **hyponatraemia** from hypotonic fluids (especially in children and post-op), and rapid sodium correction (**osmotic demyelination**). Massive transfusion: balanced ratios of red cells, plasma and platelets, plus tranexamic acid in trauma.

?explain Why is 5% dextrose not used to resuscitate a hypotensive patient?
= Once the glucose is metabolized it's free water that spreads through all body compartments; only a small fraction stays in the blood vessels.

?apply Estimate maintenance water for a 70 kg adult per day.
= About 25–30 mL/kg/day: roughly 1.75–2.1 L.

# Diabetic emergencies: DKA and HHS {#dka}
group: endocrine-emergencies
tags: diabetes, emergencies
source: statpearls6
requires: fluids, physiology-3/acid-base, medicine-2/diabetes-management

**Diabetic ketoacidosis** (mostly type 1; can be first presentation; also SGLT2 inhibitors → euglycaemic DKA): absolute insulin deficiency → lipolysis → **ketones** → **high anion gap metabolic acidosis**; hyperglycaemia → osmotic diuresis → dehydration. Diagnosis: **ketones > 3 mmol/L** (or ++ urine), **glucose > 11 mmol/L** (or known diabetes), **pH < 7.3 or HCO₃⁻ < 15**. Symptoms: polyuria, thirst, vomiting, abdominal pain, **Kussmaul breathing**, acetone breath, drowsiness. Triggers: infection, missed insulin, MI.

Treatment: **fluids first** (0.9% saline), **fixed-rate IV insulin** (0.1 units/kg/h), continue long-acting insulin, **potassium replacement** (total body K⁺ is depleted although serum K⁺ may look normal or high; insulin drives K⁺ into cells), add dextrose when glucose falls, monitor ketones, glucose, K⁺, pH hourly-ish, find the trigger. Complication in children: **cerebral oedema**.

**Hyperosmolar hyperglycaemic state** (type 2, elderly): very high glucose (often > 30 mmol/L), osmolality > 320, profound dehydration, little ketosis; slower onset; higher mortality; thrombosis risk. Fluids are the mainstay; insulin is introduced cautiously.

?explain Why must potassium be monitored and replaced during DKA treatment, even if serum K⁺ starts high?
= Acidosis and insulin deficiency shift K⁺ out of cells while urine losses deplete total body potassium; insulin and correction of acidosis move K⁺ back into cells, causing dangerous hypokalaemia.

?compare DKA versus HHS?
= DKA: type 1 mainly, rapid onset, significant ketosis and acidosis, glucose moderately high. HHS: type 2 elderly, onset over days, extreme glucose and osmolality, severe dehydration, minimal ketosis, higher mortality and thrombosis risk.

# Electrolyte emergencies {#electrolytes-emergency}
group: endocrine-emergencies
tags: electrolytes, emergencies
source: litfl
requires: dka, physiology-2/electrolytes

**Hyperkalaemia** (K⁺ > 6.5 or ECG changes: **peaked T waves**, flat P, wide QRS, sine wave → VF/asystole). Causes: renal failure, ACE inhibitors/ARBs/spironolactone, DKA, rhabdomyolysis, haemolysed sample (pseudohyperkalaemia). Treatment: **IV calcium** (stabilizes the myocardium, no change in K⁺), **insulin + glucose** and **nebulized salbutamol** (shift K⁺ into cells), then **remove** K⁺ (binders, diuretics, **dialysis**).

**Hyponatraemia**: assess volume status and serum osmolality (hypovolaemic: losses, diuretics; euvolaemic: **SIADH**, hypothyroidism, adrenal insufficiency; hypervolaemic: heart failure, cirrhosis, nephrotic). Severe symptomatic (seizures, coma): hypertonic saline bolus. Correct chronic hyponatraemia **slowly (≤ 8–10 mmol/L per 24 h)** to avoid **osmotic demyelination syndrome**.

**Hypercalcaemia** ("bones, stones, groans, moans"): mostly **primary hyperparathyroidism** (outpatients) or **malignancy** (inpatients; PTHrP, bone metastases, myeloma). Treat severe with IV fluids then **bisphosphonates**. **Hypocalcaemia**: tetany, Chvostek and Trousseau signs, long QT (post-thyroidectomy, vitamin D deficiency, hypomagnesaemia).

?recall Give the three steps of treating hyperkalaemia with ECG changes.
= Stabilize the myocardium (IV calcium gluconate/chloride), shift K⁺ into cells (insulin with glucose, salbutamol), remove K⁺ from the body (binders, diuretics, dialysis).

?explain Why must chronic hyponatraemia be corrected slowly?
= Brain cells have adapted by losing osmolytes; rapid rises in sodium shrink them and can cause osmotic demyelination (especially in the pons), with permanent disability.

# Anaphylaxis {#anaphylaxis}
group: acute
tags: allergy, emergencies
source: resus
requires: abcde, medicine-1/hypersensitivity

A severe, life-threatening systemic hypersensitivity reaction: rapid onset of **airway** (swelling, stridor, hoarseness), **breathing** (wheeze, dyspnoea) and/or **circulation** problems (hypotension, collapse), usually with skin/mucosal changes (urticaria, flushing, angioedema; absent in up to ~20%). Triggers: foods (peanut, tree nuts, shellfish), drugs (antibiotics, NSAIDs, neuromuscular blockers), insect stings, latex.

Treatment:
1. Remove the trigger; call for help; lie flat (raise legs) or sit up if breathing is hard; don't stand them up suddenly.
2. **IM adrenaline (epinephrine) 1:1000 into the anterolateral thigh**: adult **0.5 mg**, child 6–12 y 0.3 mg, 6 months–6 y 0.15 mg; **repeat every 5 minutes** if no improvement.
3. High-flow oxygen, IV fluid bolus; refractory → adrenaline infusion.
4. Antihistamines and steroids are **not** first-line (they don't treat airway or circulation compromise).
5. Observe (biphasic reactions), measure **mast cell tryptase**, refer to allergy, prescribe **two adrenaline auto-injectors** with training.

?recall What is the first-line treatment for anaphylaxis, with adult dose and route?
= Intramuscular adrenaline 0.5 mg (0.5 mL of 1:1000) into the anterolateral thigh, repeated after 5 minutes if needed.

?explain Why should antihistamines not delay adrenaline in anaphylaxis?
= Antihistamines only help skin symptoms slowly; they don't reverse airway swelling, bronchospasm or shock, which adrenaline (α and β effects) does within minutes.

# Poisoning and overdose {#toxicology}
group: acute
tags: toxicology, emergencies
source: litfl
requires: abcde, medicine-1/pharmacokinetics

Approach: ABCDE, glucose, ECG (QRS, QT), paracetamol and salicylate levels in all intentional overdoses, consider **toxidromes**:
- **Opioid**: pinpoint pupils, respiratory depression, coma → **naloxone** (short-acting; may need repeat doses or infusion).
- **Sympathomimetic** (cocaine, amphetamines): agitation, tachycardia, hypertension, hyperthermia, dilated pupils, sweating → benzodiazepines, cooling.
- **Anticholinergic** ("hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter"): dilated pupils, dry skin, urinary retention.
- **Cholinergic** (organophosphates): SLUDGE, bradycardia, bronchorrhoea → **atropine**, pralidoxime.
- **Serotonin syndrome**: clonus, hyperreflexia, agitation, hyperthermia.

Specific: **paracetamol** (acetaminophen) — early symptoms minimal, liver failure at 2–4 days; **N-acetylcysteine** guided by a timed level (nomogram); **TCAs** (wide QRS, arrhythmias, seizures → **sodium bicarbonate**); **benzodiazepines** (supportive; flumazenil rarely); **iron**, **lithium**, **digoxin** (Fab fragments), **carbon monoxide** (headache, falsely normal SpO₂ → 100% oxygen), **salicylates** (tinnitus, respiratory alkalosis then metabolic acidosis), **toxic alcohols** (methanol, ethylene glycol → fomepizole). Activated charcoal within ~1 h for selected ingestions. Always assess **suicide risk** and safeguarding.

?apply A man is unresponsive with RR 6/min and pinpoint pupils. What do you give?
= Naloxone (titrated IV/IM/intranasal) while supporting ventilation; watch for re-sedation because naloxone wears off before many opioids.

?explain Why might a patient with paracetamol overdose look well at first?
= Toxicity comes from a metabolite (NAPQI) that destroys liver cells over 1–3 days; early symptoms are mild, so treatment relies on timed blood levels, not appearance.

# The acute abdomen {#acute-abdomen}
group: surgery
tags: surgery
source: statpearls6
requires: abcde, medicine-2/pancreatitis

Location guides the differential:
- **RUQ**: biliary (cholecystitis, cholangitis), hepatitis. **Epigastric**: peptic ulcer/perforation, pancreatitis, **MI**, AAA. **LUQ**: splenic.
- **RIF**: **appendicitis** (periumbilical pain migrating to the right iliac fossa, anorexia, fever, McBurney's point tenderness, Rovsing's sign), ectopic pregnancy, ovarian torsion/cyst, mesenteric adenitis, Crohn's.
- **LIF**: **diverticulitis** (older adults), colitis.
- **Diffuse**: **bowel obstruction** (colicky pain, vomiting, distension, absolute constipation; adhesions in small bowel, hernias, cancer/volvulus in large bowel), **perforation** (peritonitis: rigidity, guarding; free air under the diaphragm on erect CXR), **mesenteric ischaemia** ("pain out of proportion to examination", AF, high lactate), **ruptured AAA** (pain to the back, shock, pulsatile mass).

Always do a **pregnancy test** in people who could be pregnant (ectopic pregnancy is life-threatening). Investigations: bloods (lipase, lactate, LFTs), urinalysis, imaging (ultrasound, CT). Resuscitate, analgesia (doesn't mask signs), NBM, senior surgical review.

?apply Pain began around the umbilicus and moved to the right lower abdomen, with fever and loss of appetite. Likely diagnosis?
= Acute appendicitis.

?explain Why does every person of reproductive potential with abdominal pain need a pregnancy test?
= A ruptured ectopic pregnancy can mimic many abdominal conditions and cause fatal haemorrhage; a positive test changes the diagnosis and urgency entirely.

# Major trauma {#trauma}
group: surgery
tags: trauma, emergencies
source: statpearls6
requires: shock, neuroscience-3/tbi

**Primary survey (ATLS, cABCDE)**:
- **⟨C⟩ catastrophic haemorrhage**: direct pressure, **tourniquets**, haemostatic dressings.
- **A with cervical spine protection** (manual in-line stabilization).
- **B**: look for the immediately lethal chest injuries: **tension pneumothorax** (needle/finger decompression), **open pneumothorax** (three-sided dressing/chest drain), **massive haemothorax**, flail chest, **cardiac tamponade**.
- **C**: two large-bore IVs, **permissive hypotension** (until bleeding is controlled, except head injury), **tranexamic acid within 3 h**, blood products, find the bleeding: "**on the floor and four more**" (chest, abdomen, pelvis — **pelvic binder**, long bones).
- **D**: GCS, pupils, glucose. **E**: expose, log-roll, prevent **hypothermia**.

The **lethal triad**: **hypothermia, acidosis, coagulopathy**: damage-control resuscitation and surgery aim to prevent it. Then the secondary survey (head-to-toe, AMPLE history: Allergies, Medications, Past history, Last meal, Events), CT trauma imaging, tertiary survey for missed injuries.

?recall Where can a patient lose life-threatening amounts of blood ("on the floor and four more")?
= Externally (the floor), and into the chest, abdomen, pelvis and long bones (thighs).

?recall What is the lethal triad in trauma?
= Hypothermia, acidosis and coagulopathy, which reinforce each other.

# Perioperative medicine {#perioperative}
group: surgery
tags: surgery, anaesthesia
source: nice3
requires: medicine-1/pharmacodynamics, medicine-1/thrombosis

Before surgery: assess fitness (ASA grade, cardiac and respiratory risk, frailty), **fasting** (typically no food for 6 h, clear fluids up to 2 h), medicines (hold anticoagulants per timing and bridging plans; hold metformin and SGLT2 inhibitors around major surgery; continue β-blockers; steroid cover for adrenal suppression), consent, **VTE risk** assessment, the **WHO surgical safety checklist** (sign in, time out, sign out).

After surgery: pain (multimodal: paracetamol, NSAIDs, regional blocks, opioids sparingly), **PONV**, fluids and early oral intake, early mobilization, **VTE prophylaxis** (LMWH, stockings), **incentive spirometry**.

Post-op fever by time ("**5 Ws**"): **Wind** (day 1–2: atelectasis/pneumonia), **Water** (day 3–5: UTI), **Wound** (day 5–7: infection), **Walking** (day 5+: DVT/PE), **Wonder drugs** (drug reactions, any time). Also anastomotic leak (days 5–7), delirium, AKI. **Malignant hyperthermia** (volatile anaesthetics/suxamethonium, RYR1): rising CO₂, rigidity, fever → **dantrolene**.

?recall Give the "5 Ws" of postoperative fever.
= Wind (lungs), Water (urinary), Wound (surgical site), Walking (VTE), Wonder drugs (drug fever).

?apply During general anaesthesia end-tidal CO₂ rises sharply with masseter rigidity and fever. What is it and what is the antidote?
= Malignant hyperthermia; stop triggering agents and give dantrolene.

# Obstetrics essentials {#obstetrics}
group: specialties
tags: obstetrics
source: who3
requires: physiology-3/pregnancy

Antenatal care: dating scan, screening (anaemia, blood group and antibodies, infections, Down syndrome screening, glucose tolerance where indicated), **folic acid** pre-conception to 12 weeks (400 µg; 5 mg if high risk), avoid alcohol and smoking, low-dose **aspirin** for pre-eclampsia risk.

Emergencies:
- **Ectopic pregnancy**: amenorrhoea + abdominal pain ± vaginal bleeding ± shoulder-tip pain; positive hCG with no intrauterine pregnancy on ultrasound. Rupture is life-threatening.
- **Pre-eclampsia** (after 20 weeks): hypertension + proteinuria or organ dysfunction (headache, visual disturbance, RUQ pain, HELLP — haemolysis, elevated liver enzymes, low platelets). **Eclampsia** (seizures) → **magnesium sulfate**; antihypertensives (labetalol, nifedipine); **delivery** is the cure.
- **Antepartum haemorrhage**: **placental abruption** (painful, tense uterus) vs **placenta praevia** (painless bright red bleeding; never do a digital vaginal exam until praevia is excluded).
- **Postpartum haemorrhage** (> 500 mL): the **4 Ts** — **Tone** (atony; most common: uterine massage, oxytocin, ergometrine, carboprost, misoprostol), **Trauma**, **Tissue** (retained placenta), **Thrombin** (coagulopathy). Tranexamic acid.
- **Gestational diabetes**, maternal sepsis, VTE (highest postpartum).

?recall What are the "4 Ts" of postpartum haemorrhage?
= Tone (uterine atony), Trauma (tears), Tissue (retained products), Thrombin (coagulopathy).

?apply A pregnant woman at 34 weeks has BP 168/112, headache and then has a seizure. What drug treats the seizure?
= Magnesium sulfate (eclampsia), plus BP control and planning delivery.

# Paediatrics essentials {#paediatrics}
group: specialties
tags: paediatrics
source: who3
requires: abcde, biology-1/organ-systems

**Children are not small adults**: higher RR and HR, smaller airways, larger head and tongue, proportionally larger body surface area (heat and fluid loss), compensate for shock until abrupt decompensation (hypotension is a **late** sign).

Normal values (approximate): **RR** newborn 30–60, toddler 24–40, school age 18–30; **HR** infant 110–160, toddler 95–140, school age 80–120. Weight estimate (1–10 years): (age + 4) × 2 kg. Drugs and fluids are **weight-based**.

Development milestones: social smile ~6 weeks; sits unsupported ~6–8 months; walks ~12 months (refer if not walking by 18 months); first words ~12 months, two-word phrases ~2 years. Growth charts track percentiles.

Common and important: **bronchiolitis** (RSV, infants: supportive), **croup** (barking cough, stridor: oral dexamethasone), **febrile illness** — use **traffic-light** systems; any fever in an infant < 3 months needs urgent assessment; non-blanching rash → think **meningococcal sepsis**. **Gastroenteritis** dehydration (oral rehydration solution), **intussusception** (episodic inconsolable crying, drawing up legs, "redcurrant jelly" stool), **pyloric stenosis** (projectile non-bilious vomiting at 2–8 weeks; **bilious vomiting** in a neonate = malrotation/volvulus until proven otherwise — surgical emergency). **Vaccination** schedules prevent most historic childhood killers. **Safeguarding**: injuries inconsistent with history or developmental stage.

?apply Estimate the weight of a 5-year-old.
= (5 + 4) × 2 = 18 kg.

?explain Why is green (bilious) vomiting in a newborn an emergency?
= It suggests obstruction beyond the ampulla, classically malrotation with volvulus, which can strangle the entire midgut within hours.

# Older people and geriatric syndromes {#geriatrics}
group: specialties
tags: geriatrics
source: nice3
requires: medicine-1/pharmacodynamics, neuroscience-3/dementia

**Frailty**: reduced physiological reserve, so minor stressors cause major decline. Assess with the Clinical Frailty Scale; plan care with a **Comprehensive Geriatric Assessment**.

Geriatric syndromes:
- **Delirium**: acute, fluctuating confusion with **inattention**; hyperactive, **hypoactive** (often missed) or mixed. Causes ("PINCH ME"): Pain, Infection, Nutrition, Constipation, Hydration, Medication, Environment (plus urinary retention, hypoxia, metabolic). Screen with **4AT**. Treat the cause, reorient, glasses and hearing aids, sleep, mobilize; avoid sedatives where possible.
- **Falls**: multifactorial (gait and balance, vision, postural hypotension, medications, environment); strength and balance training; check for fractures and **osteoporosis**.
- **Polypharmacy**: deprescribing (STOPP/START, Beers criteria); **anticholinergic burden**, sedatives and antihypertensives raise falls and delirium risk.
- **Incontinence**, pressure ulcers, malnutrition, sarcopenia.

?compare Delirium versus dementia?
= Delirium: acute onset, fluctuating, impaired attention and consciousness, usually reversible with the cause. Dementia: insidious, progressive, attention relatively preserved early, consciousness clear.

?recall Name four common precipitants of delirium.
= Infection, medications (anticholinergics, opioids, sedatives), dehydration, pain, constipation, urinary retention, hypoxia, electrolyte disturbance, alcohol withdrawal, environment change.

# Psychiatric emergencies {#psych-emergencies}
group: specialties
tags: psychiatry, emergencies
source: nice3
requires: neuroscience-3/mood, neuroscience-3/schizophrenia

- **Suicide risk assessment**: ask directly about thoughts, plans, intent, means, preparatory acts, past attempts; protective factors; risk factors (male, older, previous attempts, psychiatric illness, substance misuse, chronic pain, isolation, recent loss). Focus on a safety plan and needs, not scores. Means restriction saves lives.
- **Acute psychosis/agitation**: exclude organic causes (delirium, drugs, hypoglycaemia, head injury); de-escalate verbally; rapid tranquillization only if necessary (oral first: lorazepam, antipsychotic).
- **Alcohol withdrawal**: tremor, sweating, anxiety at 6–24 h; seizures at 12–48 h; **delirium tremens** at 48–72 h (confusion, hallucinations, autonomic instability; can be fatal) → **benzodiazepines** (e.g. chlordiazepoxide). **Wernicke's encephalopathy** (confusion, ataxia, ophthalmoplegia; thiamine deficiency) → **IV thiamine before glucose**.
- **Neuroleptic malignant syndrome** (antipsychotics; rigidity, fever, high CK, slow onset) vs **serotonin syndrome** (serotonergic drugs; clonus, hyperreflexia, rapid onset).
- **Lithium toxicity**: tremor, ataxia, confusion, vomiting (dehydration, NSAIDs, ACE inhibitors, diuretics raise levels).

?recall What is the classic triad of Wernicke's encephalopathy, and the treatment?
= Confusion, ataxia and ophthalmoplegia (nystagmus); urgent IV thiamine (before glucose).

?compare Neuroleptic malignant syndrome versus serotonin syndrome?
= NMS: after antipsychotics, develops over days, "lead-pipe" rigidity, bradyreflexia, high CK. Serotonin syndrome: after serotonergic drugs, develops over hours, clonus and hyperreflexia, agitation, diarrhoea.

# Eye, ear and skin red flags {#senses-skin}
group: specialties
tags: ophthalmology, dermatology
source: merck3
requires: medicine-2/rheumatology

**Red eye**: conjunctivitis (gritty, discharge, vision normal) is common; refer urgently if **reduced vision, severe pain, photophobia, or abnormal pupil**: **acute angle-closure glaucoma** (painful red eye, haloes, fixed mid-dilated pupil, vomiting, hard eye — emergency), **keratitis** (contact lenses), **anterior uveitis** (HLA-B27 associations). **Sudden painless vision loss**: central retinal artery occlusion (cherry-red spot), retinal detachment (flashes, floaters, curtain), giant cell arteritis, vitreous haemorrhage. **Chemical eye injury**: irrigate immediately and copiously.

**Ears/throat**: sudden sensorineural hearing loss (urgent ENT; steroids), stridor and drooling (epiglottitis — don't examine the throat), peritonsillar abscess (quinsy).

**Skin**: **melanoma** warning signs (**ABCDE**: Asymmetry, Border irregular, Colour variation, Diameter > 6 mm, Evolving; "ugly duckling"); **Stevens–Johnson syndrome/TEN** (drug-induced: allopurinol, anticonvulsants, sulfonamides; mucosal involvement, skin detachment; stop the drug, burns-unit care); **necrotizing fasciitis** (pain out of proportion, rapid spread → urgent surgery); **cellulitis**; **eczema herpeticum**; **non-blanching rash** with fever (meningococcal).

?recall Give the ABCDE warning signs of melanoma.
= Asymmetry, irregular Border, uneven Colour, Diameter over 6 mm, Evolution (change).

?apply An older woman has a painful red eye, haloes around lights, a fixed mid-dilated pupil and vomiting. Diagnosis?
= Acute angle-closure glaucoma: emergency ophthalmology referral and pressure-lowering treatment.

# Palliative and end-of-life care {#palliative}
group: specialties
tags: palliative care
source: who3
requires: medicine-1/ethics

Palliative care improves quality of life for people with life-limiting illness and their families, from diagnosis onward alongside other treatment, not just at the end. Holistic: physical, psychological, social and spiritual needs; **advance care planning** (preferences, place of care, resuscitation decisions, surrogate decision-makers).

Symptom control:
- **Pain**: the **WHO analgesic ladder** concept (non-opioid → weak opioid → strong opioid, plus adjuvants for neuropathic pain); regular dosing with breakthrough doses (~1/6 of the 24-h dose); always prescribe a **laxative** with opioids.
- **Breathlessness** (opioids, fan, positioning), **nausea** (choose antiemetic by cause: haloperidol for metabolic/drug causes, metoclopramide for gastric stasis, cyclizine for bowel obstruction/raised ICP), **agitation**, **respiratory secretions**.
- **Last days of life**: recognize dying (bedbound, reduced intake, drowsiness), stop non-essential medicines, prescribe **anticipatory medicines** (pain, agitation, nausea, secretions, breathlessness), mouth care, communicate with family.

Breaking bad news: **SPIKES** (Setting, Perception, Invitation, Knowledge, Emotions, Strategy and summary).

?recall What does SPIKES stand for in breaking bad news?
= Setting, Perception, Invitation, Knowledge, Emotions (empathy), Strategy and Summary.

?apply A patient takes 60 mg of oral morphine per day in sustained-release form. What breakthrough dose is appropriate?
= About one-sixth of the daily dose: 10 mg of immediate-release oral morphine as needed.

# Clinical reasoning and diagnostic error {#clinical-reasoning}
group: reasoning
tags: clinical reasoning
source: merck3
requires: medicine-1/ebm, abcde

Clinicians combine **pattern recognition** (fast, System 1) with **analytical reasoning** (slow, System 2: problem representation, differential diagnosis, pre-test probability, tests that change management). Build a **problem representation** (one-line summary with key features in medical terms). Rank the differential by **likelihood** and by **danger**: always consider the "**can't miss**" diagnoses (e.g. chest pain → ACS, PE, aortic dissection, tension pneumothorax, oesophageal rupture).

Cognitive biases: **anchoring** (sticking with the first impression), **premature closure**, **availability**, **confirmation bias**, **diagnostic momentum** (labels passed on unchecked), **framing**, overconfidence. Debiasing: diagnostic time-outs ("what else could it be?"), checklists, seeking disconfirming evidence, **safety-netting** (telling patients what symptoms should bring them back), closing the loop on test results.

Systems thinking: most errors involve faulty systems, not just individuals (Swiss cheese model). Report and learn from incidents; open communication with patients after errors.

?recall What is premature closure?
= Accepting a diagnosis before it is fully verified, so further alternatives are not considered.

?apply A patient labelled "anxiety" in triage has pleuritic pain, tachycardia and recent long-haul travel. What bias threatens care, and what should you consider?
= Anchoring/diagnostic momentum; consider pulmonary embolism (a can't-miss diagnosis) and assess with Wells score, D-dimer or CTPA.
