---
id: physiology-1
title: Physiology 1: Cells, Nerves & Muscle
subject: Physiology
level: 1
start: paused
track: Physiology · Level 1 · Premedical foundations
description: The physiological groundwork for medicine — homeostasis and control systems, body fluid compartments, membrane transport, resting and action potentials, synaptic and neuromuscular transmission, the autonomic nervous system, skeletal, smooth and cardiac muscle, hormones, and blood and hemostasis. Follows OpenStax Anatomy & Physiology 2e and standard physiology texts (Guyton, Costanzo, Boron).
---

## Resources
- osap | [OpenStax Anatomy & Physiology 2e](https://openstax.org/details/books/anatomy-and-physiology-2e) | Open textbook | book
- khanmed | [Khan Academy: Health & Medicine](https://www.khanacademy.org/science/health-and-medicine) | Khan Academy | course
- ncbistat | [StatPearls (NCBI Bookshelf)](https://www.ncbi.nlm.nih.gov/books/NBK430685/) | NCBI | notes
- mitphys | [MIT HST.542J Quantitative Physiology: Organ Transport Systems](https://ocw.mit.edu/courses/hst-542j-quantitative-physiology-organ-transport-systems-spring-2004/) | MIT OpenCourseWare | course
- ninja | [Ninja Nerd: Physiology lectures](https://www.youtube.com/@NinjaNerdOfficial) | Ninja Nerd | video

# Homeostasis and control systems {#homeostasis}
group: principles
tags: homeostasis
source: osap
requires: biology-1/homeostasis

Physiology is the study of how the body maintains a stable **internal environment** (Claude Bernard's *milieu intérieur*; Cannon's **homeostasis**). Regulated variables include core temperature (~37 °C), arterial pH (7.35–7.45), plasma glucose (~70–100 mg/dL fasting), plasma Na⁺ (~135–145 mM), K⁺ (3.5–5.0 mM), arterial PO₂ and PCO₂, blood pressure and osmolality (~285–295 mOsm/kg).

**Negative feedback** dominates: a **gain** = correction / remaining error; higher gain gives tighter control (baroreflex gain ~2; temperature control ~33). **Feedforward** control anticipates disturbances (salivation and insulin release before eating, heart rate rise before exercise). **Redundancy** (several systems control one variable) and **set point** changes (fever) are common. **Positive feedback** is used for rapid, self-limiting events and causes vicious cycles in disease (heart failure, shock).

?recall Give normal ranges for plasma Na⁺, K⁺, arterial pH and osmolality.
= Na⁺ ~135–145 mM; K⁺ ~3.5–5.0 mM; pH 7.35–7.45; osmolality ~285–295 mOsm/kg.

?explain How is a fever different from overheating in heat stroke?
= In fever the hypothalamic set point is raised (by pyrogens via prostaglandin E₂) and the body actively heats itself to reach it; in heat stroke the set point is normal but heat gain overwhelms heat loss.

?apply Give an example of feedforward control.
= Cephalic-phase insulin and gastric secretion at the sight or smell of food; or the anticipatory rise in ventilation and heart rate at the start of exercise.

# Body fluid compartments {#fluid-compartments}
group: principles
tags: fluids
source: osap
requires: homeostasis

**Total body water** ≈ 60% of body weight in a lean adult male (less in women and with more fat; ~75% in infants): **⅔ intracellular (ICF), ⅓ extracellular (ECF)**; ECF = ¾ interstitial + ¼ plasma. For 70 kg: TBW 42 L, ICF 28 L, ECF 14 L, plasma ~3.5 L. Blood volume ≈ 5 L (plasma + cells; hematocrit ~40–45%).

Composition: ECF high in **Na⁺, Cl⁻, HCO₃⁻**; ICF high in **K⁺, phosphates, proteins**. Plasma has more protein than interstitial fluid (oncotic pressure).

Water moves to equalize **osmolality** (cells shrink in hypertonic ECF). Plasma osmolality ≈ 2[Na⁺] + glucose/18 + BUN/2.8 (mg/dL). Isotonic saline expands only ECF; **D5W** (free water) distributes into all compartments; measured by **dilution principle** (volume = amount / concentration).

?apply In a 70 kg man, how much of 1 L of IV 0.9% saline stays in the plasma?
= Isotonic saline stays in the ECF (14 L, of which plasma is ¼), so about 250 mL remains intravascular.

?apply Plasma Na⁺ 140 mM, glucose 90 mg/dL, BUN 14 mg/dL. Estimate plasma osmolality.
= 2 × 140 + 90/18 + 14/2.8 = 280 + 5 + 5 = 290 mOsm/kg.

?explain Why does hyponatremia cause brain swelling?
= Low ECF osmolality draws water into cells by osmosis; the skull limits expansion, so cerebral edema raises intracranial pressure.

# Membrane transport and Starling forces {#transport}
group: principles
tags: transport, capillaries
source: ncbistat
requires: fluid-compartments, biology-2/membrane-potential

Transport across membranes (Biology 2) applies throughout physiology: diffusion (**Fick's law**: rate ∝ area × concentration gradient × permeability / thickness), carrier-mediated transport (saturable: **transport maximum**, e.g. renal glucose), primary active (Na⁺/K⁺-ATPase, H⁺/K⁺-ATPase in stomach, Ca²⁺-ATPase), secondary active (SGLT, Na⁺/H⁺ exchanger, Na⁺/Ca²⁺ exchanger), osmosis.

**Capillary exchange (Starling)**: net filtration = Kf[(P_c − P_i) − σ(π_c − π_i)]. Hydrostatic pressure pushes fluid out; **plasma oncotic pressure** (albumin) pulls it in. Excess filtrate returns via **lymph**. **Edema** results from ↑P_c (heart failure, venous obstruction), ↓π_c (cirrhosis, nephrotic syndrome, malnutrition), ↑permeability (inflammation, burns), or lymphatic obstruction.

?apply A patient with nephrotic syndrome loses albumin in the urine. Why do they become edematous?
= Low plasma albumin lowers capillary oncotic pressure, so filtration exceeds reabsorption and fluid accumulates in the interstitium.

?recall List the four Starling forces and which direction each pushes fluid.
= Capillary hydrostatic (out), interstitial hydrostatic (in), plasma oncotic (in), interstitial oncotic (out).

# Resting membrane potential (physiological view) {#rmp}
group: excitable
tags: membrane potential
source: ncbistat
requires: transport

Neurons rest near **−70 mV**, skeletal muscle ~−90 mV. The potential reflects mainly **K⁺ leak** (toward E_K ≈ −90 mV) with a small Na⁺ leak. The Na⁺/K⁺ pump maintains gradients.

Clinical consequences of **potassium**: **hyperkalemia** raises (depolarizes) the resting potential, initially increasing excitability, then inactivating Na⁺ channels: peaked T waves, conduction block, and potentially fatal arrhythmias. **Hypokalemia** hyperpolarizes cells: weakness, ileus, U waves, arrhythmias. Calcium stabilizes membranes (IV calcium is given in hyperkalemia to protect the heart).

?explain Why is hyperkalemia dangerous for the heart?
= Raising extracellular K⁺ depolarizes the resting membrane, inactivating fast Na⁺ channels, slowing conduction and risking bradyarrhythmias, ventricular fibrillation or asystole.

?apply Why is IV calcium gluconate given first in severe hyperkalemia?
= It stabilizes the cardiac membrane (raises the threshold), protecting against arrhythmias within minutes, while other treatments (insulin + glucose, β-agonists, binders, dialysis) lower K⁺.

# The action potential {#action-potential}
group: excitable
tags: action potential
source: osap
requires: rmp

A stimulus depolarizes the membrane to **threshold** (~−55 mV) → **voltage-gated Na⁺ channels** open (positive feedback) → rapid upstroke toward E_Na (overshoot ~+30 mV) → Na⁺ channels **inactivate** while **voltage-gated K⁺ channels** open → repolarization and **afterhyperpolarization**.

- **All-or-none**: size doesn't depend on stimulus strength; intensity is coded by **frequency**.
- **Absolute refractory period** (Na⁺ channels inactivated) prevents summation and backward propagation; **relative refractory period** needs a stronger stimulus.
- **Conduction velocity** rises with axon diameter and **myelination** (**saltatory conduction** between nodes of Ranvier; up to ~120 m/s). Demyelination (multiple sclerosis, Guillain–Barré) slows or blocks conduction.
- Local anesthetics (lidocaine) and tetrodotoxin block Na⁺ channels.

?recall Which ion channel event causes the upstroke, and what ends it?
= Opening of voltage-gated Na⁺ channels causes the upstroke; their inactivation plus opening of voltage-gated K⁺ channels ends it.

?explain How does lidocaine stop pain?
= It blocks voltage-gated Na⁺ channels in nociceptive axons, so action potentials can't be generated or propagated.

?explain Why does myelination speed conduction?
= Myelin increases membrane resistance and lowers capacitance, so current spreads passively and quickly to the next node, where the action potential regenerates (saltatory conduction).

# Synaptic transmission {#synapses}
group: excitable
tags: synapses
source: osap
requires: action-potential

At a chemical synapse: AP reaches the terminal → **voltage-gated Ca²⁺ channels** open → Ca²⁺ triggers vesicle fusion (SNAREs) → neurotransmitter release → binds postsynaptic receptors → signal ended by **reuptake**, **enzymatic breakdown** or diffusion.

- **Ionotropic** receptors (fast; e.g. nicotinic ACh, AMPA, GABA_A) vs **metabotropic** (GPCRs; slower, modulatory).
- **EPSPs** depolarize (often glutamate); **IPSPs** hyperpolarize or shunt (GABA, glycine). Neurons **summate** them spatially and temporally at the axon hillock.
- **Electrical synapses** (gap junctions) are fast and bidirectional.

Toxins and drugs: **botulinum toxin** cleaves SNAREs (blocks ACh release: flaccid paralysis); **tetanus toxin** blocks inhibitory interneuron release (spastic paralysis); SSRIs block serotonin reuptake; benzodiazepines enhance GABA_A.

?explain Why does botulinum toxin cause flaccid paralysis but tetanus toxin causes spasms?
= Botulinum blocks ACh release at neuromuscular junctions (no contraction). Tetanus toxin blocks GABA/glycine release from inhibitory spinal interneurons, so motor neurons fire unchecked.

?compare Spatial versus temporal summation?
= Spatial: inputs from several synapses at once add up. Temporal: repeated inputs from one synapse in quick succession add up before the previous ones decay.

# The neuromuscular junction {#nmj}
group: muscle
tags: synapses, muscle
source: ncbistat
requires: synapses

A motor neuron releases **acetylcholine**, which binds **nicotinic receptors** on the motor end plate, producing an end-plate potential large enough to always trigger a muscle action potential (a high safety factor). **Acetylcholinesterase** rapidly breaks ACh down.

Clinical:
- **Myasthenia gravis**: antibodies against nicotinic receptors → fatigable weakness (ptosis, diplopia); treated with **cholinesterase inhibitors** (pyridostigmine), immunosuppression, thymectomy.
- **Lambert–Eaton syndrome**: antibodies against presynaptic Ca²⁺ channels (often small-cell lung cancer); strength improves with repeated use.
- **Neuromuscular blockers**: non-depolarizing (rocuronium; competitive antagonists, reversed by neostigmine or sugammadex) and depolarizing (**succinylcholine**: persistent depolarization; can raise K⁺, triggers malignant hyperthermia in susceptible people).
- **Organophosphate poisoning** (insecticides, nerve agents) inhibits acetylcholinesterase: excess ACh (SLUDGE/DUMBELS, paralysis); treated with **atropine** and **pralidoxime**.

?compare Myasthenia gravis versus Lambert–Eaton?
= Myasthenia: antibodies to postsynaptic ACh receptors; weakness worsens with use. Lambert–Eaton: antibodies to presynaptic Ca²⁺ channels; strength improves with repeated effort; often paraneoplastic.

?apply Why do organophosphates cause pinpoint pupils, drooling and diarrhea?
= They block acetylcholinesterase, so ACh accumulates at muscarinic synapses (and nicotinic and central ones), overstimulating parasympathetic targets.

# The autonomic nervous system {#ans}
group: control
tags: autonomic
source: osap
requires: synapses

Two-neuron chains (preganglionic → ganglion → postganglionic).
- **Sympathetic** ("fight or flight"): thoracolumbar (T1–L2); short preganglionic fibres to paravertebral chain ganglia. Preganglionic ACh → nicotinic; postganglionic **norepinephrine** → adrenergic receptors (except **sweat glands**: ACh/muscarinic). The **adrenal medulla** is a modified ganglion releasing epinephrine into blood.
- **Parasympathetic** ("rest and digest"): craniosacral (CN III, VII, IX, **X** — the vagus supplies ~75%; S2–S4). Long preganglionic fibres to ganglia near targets; postganglionic **ACh → muscarinic** receptors.

Receptors: **α₁** (vasoconstriction, pupil dilation, bladder sphincter contraction), **α₂** (presynaptic inhibition), **β₁** (heart rate and contractility, renin release), **β₂** (bronchodilation, vasodilation in muscle), **M₂** (slows heart), **M₃** (glands, smooth muscle contraction, bronchoconstriction).

?recall Which sympathetic target uses acetylcholine at its postganglionic synapse?
= Eccrine sweat glands (muscarinic receptors).

?apply Why can a non-selective β-blocker be dangerous for someone with asthma?
= Blocking β₂ receptors prevents bronchodilation and can provoke bronchospasm.

?apply What effects does atropine (muscarinic antagonist) have?
= Faster heart rate, dilated pupils, dry mouth and skin, decreased gut motility, urinary retention, bronchodilation ("hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter").

# Skeletal muscle contraction {#skeletal-muscle}
group: muscle
tags: muscle
source: osap
requires: nmj, biology-2/cytoskeleton

**Excitation–contraction coupling**: the muscle AP travels down **T-tubules** → **dihydropyridine receptors** (voltage sensors) mechanically open **ryanodine receptors** on the **sarcoplasmic reticulum** → Ca²⁺ floods the cytosol → Ca²⁺ binds **troponin C** → **tropomyosin** moves off myosin-binding sites on actin.

**Cross-bridge cycle**: myosin head (ADP + Pᵢ) binds actin → Pᵢ release → **power stroke** → ADP released → **ATP binds, detaching** myosin → ATP hydrolysis re-cocks the head. Relaxation needs ATP to pump Ca²⁺ back (SERCA). **Rigor mortis**: no ATP, heads stay attached.

**Sliding filament**: during contraction the **H band and I band shorten**, the **A band stays the same**. **Length–tension**: maximal force at optimal sarcomere overlap.

?recall What happens to the A band, I band and H zone during contraction?
= A band unchanged; I band and H zone shorten as thin filaments slide over thick filaments.

?explain Why does rigor mortis occur?
= After death ATP runs out; without ATP, myosin can't detach from actin, so muscles lock in place.

?recall What triggers Ca²⁺ release from the sarcoplasmic reticulum in skeletal muscle?
= Depolarization of the T-tubule changes dihydropyridine receptors, which are mechanically coupled to ryanodine receptors that open and release Ca²⁺.

# Motor units, force and fibre types {#motor-units}
group: muscle
tags: muscle, exercise
source: ncbistat
requires: skeletal-muscle

A **motor unit** is one motor neuron and all the fibres it innervates (few for fine control: eye muscles; thousands for postural muscles). Force is graded by:
- **Recruitment** (size principle: small units first, then larger).
- **Rate coding**: twitches **summate**; at high frequency they fuse into **tetanus**.

Fibre types: **Type I** (slow oxidative; red, myoglobin-rich, fatigue-resistant, postural/endurance); **Type IIa** (fast oxidative-glycolytic); **Type IIx/b** (fast glycolytic; powerful, fatigue quickly). Training shifts properties (endurance increases mitochondria and capillaries; resistance training causes hypertrophy).

Energy: phosphocreatine (seconds), anaerobic glycolysis (~1–2 min), oxidative metabolism (sustained). **Fatigue** involves metabolite accumulation, ion shifts and central factors.

?recall What is the size principle of motor unit recruitment?
= Smaller motor neurons (smaller, slow, fatigue-resistant units) are recruited first; larger, more forceful units join as more force is needed.

?compare Type I versus Type II muscle fibres?
= Type I: slow, oxidative, red, fatigue-resistant (endurance, posture). Type II: fast, more glycolytic, more powerful, fatigue sooner (sprinting, lifting).

# Smooth and cardiac muscle {#smooth-cardiac}
group: muscle
tags: muscle
source: osap
requires: skeletal-muscle, ans

**Smooth muscle** (vessels, airways, gut, uterus, bladder): no sarcomeres or troponin. Ca²⁺ (from outside and SR) binds **calmodulin** → activates **myosin light-chain kinase (MLCK)** → phosphorylates myosin → contraction. Relaxation by **myosin light-chain phosphatase**. **Latch state** maintains tone with little ATP. **Nitric oxide** → cGMP → relaxation (nitroglycerin, sildenafil). Single-unit (gap-junction coupled, e.g. gut) vs multi-unit (iris, large airways).

**Cardiac muscle**: striated, but cells are linked by **intercalated discs** (gap junctions) → functional syncytium. **Calcium-induced calcium release**: Ca²⁺ entering through L-type channels triggers ryanodine receptor release. Long plateau and refractory period prevent tetanus. Contractility rises with sympathetic stimulation (β₁ → cAMP → PKA phosphorylates Ca²⁺ channels and phospholamban).

?compare How is contraction triggered in smooth versus skeletal muscle?
= Skeletal: Ca²⁺ binds troponin C, moving tropomyosin. Smooth: Ca²⁺ binds calmodulin, which activates MLCK to phosphorylate myosin.

?explain Why can't cardiac muscle be tetanized?
= Its long action potential plateau makes the refractory period last nearly as long as the contraction, so a new contraction can't summate on the previous one.

# Principles of endocrinology {#endocrine-principles}
group: control
tags: endocrine
source: osap
requires: homeostasis, biology-2/signalling

Hormone classes:
- **Peptides/proteins** (insulin, ADH, GH): stored in vesicles, water-soluble, act on **surface receptors**, short half-lives.
- **Steroids** (cortisol, aldosterone, sex hormones, vitamin D): made on demand from cholesterol, carried by binding proteins, act on **intracellular receptors** to alter transcription (slower, longer-lasting).
- **Amines**: catecholamines (act like peptides) and **thyroid hormones** (act like steroids).

The **hypothalamic–pituitary axes** use hierarchical **negative feedback**: hypothalamus (releasing hormones) → anterior pituitary (TSH, ACTH, LH/FSH, GH, prolactin) → target gland → hormone feeds back on both. **Posterior pituitary** releases ADH and oxytocin made in the hypothalamus.

Diagnosing endocrine disease: measure the hormone **and** its regulator: e.g. low T4 with high TSH = primary hypothyroidism; low T4 with low TSH = secondary (pituitary). Suppression tests for excess, stimulation tests for deficiency.

?apply A patient has high cortisol and low ACTH. Where is the problem likely to be?
= In the adrenal gland (primary, e.g. an adrenal adenoma) or exogenous steroids: cortisol suppresses ACTH through negative feedback.

?compare Peptide versus steroid hormone action?
= Peptides bind surface receptors and act quickly through second messengers. Steroids cross the membrane, bind intracellular receptors and change gene transcription, acting slowly but for longer.

# Blood: composition and red cells {#blood}
group: blood
tags: hematology
source: osap
requires: fluid-compartments

Blood = **plasma** (~55%: water, proteins — albumin, globulins, fibrinogen — electrolytes, nutrients) + **formed elements** (~45%). **Hematocrit** ~40–50% (men), 36–46% (women).

**Erythrocytes**: biconcave, no nucleus, ~120-day lifespan, packed with **hemoglobin** (~14–17 g/dL men, 12–15 women). Production (**erythropoiesis**) in bone marrow is driven by **erythropoietin** from the kidney in response to hypoxia; needs iron, B₁₂ and folate. Old RBCs are removed by the spleen; heme → **bilirubin** (jaundice if excess).

**Anemia** = low Hb. Classify by size (MCV): **microcytic** (iron deficiency, thalassemia), **normocytic** (blood loss, chronic disease, kidney disease, hemolysis), **macrocytic** (B₁₂ or folate deficiency, alcohol). Reticulocyte count shows whether marrow is responding.

?apply A patient has microcytic anemia with low ferritin. Most likely cause?
= Iron deficiency (in adults, look for blood loss, e.g. GI bleeding or heavy menstruation).

?explain Why do people with chronic kidney disease become anemic?
= Damaged kidneys make too little erythropoietin, so the marrow produces fewer red cells.

# White blood cells and platelets {#leukocytes}
group: blood
tags: hematology, immunity
source: osap
requires: blood

Normal WBC 4,000–11,000/µL. Approximate proportions ("Never Let Monkeys Eat Bananas"): **neutrophils** 50–70% (first responders to bacteria; left shift with bands in infection), **lymphocytes** 20–40% (B, T, NK cells; viral infections), **monocytes** 2–8% (become macrophages), **eosinophils** 1–4% (parasites, allergy), **basophils** <1% (histamine).

**Platelets** (150,000–400,000/µL) are fragments of **megakaryocytes**; live ~7–10 days. **Thrombocytopenia** raises bleeding risk (petechiae, mucosal bleeding) when severe.

Hematopoiesis: all blood cells come from **hematopoietic stem cells** in bone marrow (myeloid and lymphoid lineages), driven by growth factors (EPO, G-CSF, thrombopoietin).

?apply A WBC count of 18,000/µL with 85% neutrophils and band forms suggests what?
= An acute bacterial infection (neutrophilia with a left shift).

?recall Which white cell rises in allergies and parasitic infections?
= Eosinophils.

# Hemostasis and coagulation {#hemostasis}
group: blood
tags: hematology, coagulation
source: ncbistat
requires: leukocytes

1. **Vascular spasm**.
2. **Primary hemostasis**: platelets **adhere** to exposed collagen via **von Willebrand factor** (GP Ib), **activate** (release ADP and thromboxane A₂), and **aggregate** (GP IIb/IIIa binds fibrinogen) → platelet plug.
3. **Secondary hemostasis**: the coagulation cascade makes **thrombin**, which converts fibrinogen → **fibrin**, stabilized by factor XIII. The **extrinsic pathway** (tissue factor + VII; measured by **PT/INR**) and **intrinsic pathway** (XII, XI, IX, VIII; measured by **aPTT**) converge on the **common pathway** (X, V, II, fibrinogen). Ca²⁺ and phospholipid are required; factors **II, VII, IX, X** need **vitamin K**.
4. **Fibrinolysis**: plasmin (from plasminogen via tPA) dissolves clots; **D-dimer** is a breakdown product.

Natural anticoagulants: antithrombin (enhanced by heparin), proteins C and S, TFPI. Drugs: aspirin (blocks thromboxane), clopidogrel (ADP receptor), heparin, **warfarin** (vitamin K antagonist; monitored by INR), direct oral anticoagulants (apixaban, dabigatran), tPA (thrombolysis).

?recall Which clotting factors depend on vitamin K?
= II, VII, IX and X (plus proteins C and S).

?apply A patient has a prolonged aPTT but normal PT, and bleeds into joints. Likely diagnosis?
= Hemophilia A or B (factor VIII or IX deficiency, intrinsic pathway).

?explain How does aspirin reduce clotting, and why does a single dose last days?
= It irreversibly acetylates COX-1 in platelets, blocking thromboxane A₂ production; platelets have no nucleus to make new enzyme, so the effect lasts their lifespan (~7–10 days).

# Blood groups and transfusion {#blood-groups}
group: blood
tags: hematology, transfusion
source: osap
requires: blood, biology-3/immunology

**ABO**: red cells carry A and/or B antigens; plasma contains antibodies (IgM) against the antigens a person lacks. Type O has anti-A and anti-B; type AB has neither.
- **O negative** red cells: **universal donor**. **AB positive** recipient: universal recipient of red cells. For **plasma** it's reversed (AB plasma is universal).

**Rh (D antigen)**: Rh-negative people make anti-D only after exposure. **Hemolytic disease of the newborn**: an Rh− mother sensitized by an Rh+ fetus makes IgG anti-D that crosses the placenta in later pregnancies; prevented with **anti-D immunoglobulin (RhoGAM)** at ~28 weeks and after delivery.

**Transfusion reactions**: acute hemolytic (ABO mismatch: fever, hypotension, hemoglobinuria; often clerical error), febrile non-hemolytic, allergic/anaphylactic (IgA deficiency), TRALI, circulatory overload (TACO).

?apply Which red cells can be given to a type A Rh-negative patient?
= A− or O− (lacking B antigen and D antigen).

?explain Why is RhoGAM given to an Rh-negative mother?
= It clears fetal Rh+ red cells from her circulation before her immune system makes anti-D, protecting future Rh+ pregnancies.
