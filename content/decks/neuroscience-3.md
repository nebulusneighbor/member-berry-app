---
id: neuroscience-3
title: Neuroscience 3: Cognitive, Behavioural & Clinical
subject: Neuroscience
level: 4
start: paused
track: Neuroscience · Level 4 · Cognition, behaviour and neurological disease
description: The brain basis of higher function and its disorders — methods (EEG, fMRI, lesions), memory systems, attention, executive function, language, emotion, reward and decision-making, social cognition, consciousness, neural computation, and the major neurological and psychiatric disorders: stroke, epilepsy, dementia, movement disorders, multiple sclerosis, traumatic brain injury, depression, schizophrenia and addiction.
---

## Resources
- squire-c | [Squire et al., Fundamental Neuroscience 4e, chs. 41, 46–51 (reward, memory, language, consciousness)](https://www.sciencedirect.com/book/9780123858702/fundamental-neuroscience) | Elsevier · in your library | book
- kandel-c | [Kandel et al., Principles of Neural Science 5e, parts VIII–IX (cognition, disorders)](https://neurology.mhmedical.com/book.aspx?bookID=1049) | McGraw-Hill · in your library | book
- bear-c | [Bear, Connors & Paradiso, Neuroscience: Exploring the Brain, chs. 18–25](https://search.worldcat.org/search?q=Bear+Connors+Paradiso+Neuroscience+Exploring+the+Brain) | Wolters Kluwer · in your library | book
- purves3 | [Purves et al., Neuroscience (NCBI Bookshelf, 2nd ed.)](https://www.ncbi.nlm.nih.gov/books/NBK10799/) | Sinauer / NCBI | book
- mit9012 | [MIT 9.13 The Human Brain (Nancy Kanwisher)](https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/) | MIT OpenCourseWare | course
- statpearls4 | [StatPearls (NCBI Bookshelf)](https://www.ncbi.nlm.nih.gov/books/NBK430685/) | NCBI | notes
- ninds | [NINDS: Disorders A–Z](https://www.ninds.nih.gov/health-information/disorders) | National Institutes of Health | notes
- nimh | [NIMH: Health topics](https://www.nimh.nih.gov/health/topics) | National Institutes of Health | notes

# Methods in cognitive neuroscience {#methods}
group: methods
tags: methods
source: mit9012
requires: neuroscience-1/integration

- **Lesion studies**: patients (Broca's Tan, Phineas Gage, H.M.) and experimental lesions show necessity. **Double dissociations** (A damages X not Y; B damages Y not X) are strong evidence for separate systems.
- **EEG/ERP**: millisecond timing, poor spatial resolution (P300, N400, mismatch negativity). **MEG**: better localization.
- **fMRI**: **BOLD** signal (deoxyhemoglobin changes from neurovascular coupling); ~mm spatial, ~seconds temporal; correlational; beware reverse inference and multiple comparisons. **PET**: metabolism, receptors, amyloid/tau imaging.
- **TMS/tDCS**: transiently perturb cortex (causal tests in humans).
- **Single-unit recordings**, calcium imaging, **optogenetics** (light-gated channels like channelrhodopsin in genetically defined cells for causal manipulation), chemogenetics (DREADDs), connectomics.

?explain Why is a double dissociation more convincing than a single dissociation?
= A single dissociation might reflect one task simply being harder; showing that a different lesion produces the opposite pattern shows the functions rely on separable systems.

?compare EEG versus fMRI?
= EEG has millisecond temporal resolution but poor spatial localization; fMRI localizes to millimetres but tracks a slow hemodynamic signal (seconds).

# Memory systems {#memory-systems}
group: memory
tags: memory
source: purves3
requires: methods, neuroscience-1/ltp, neuroanatomy/hippocampus

Patient **H.M.** (bilateral medial temporal lobe removal, 1953): severe **anterograde amnesia** for new facts and events, graded retrograde amnesia, yet intact working memory, intelligence and **motor skill learning** (mirror drawing). This revealed multiple systems:
- **Declarative (explicit)**: **episodic** (events) and **semantic** (facts); depends on the **hippocampus** and medial temporal lobe for encoding and consolidation, with long-term storage in neocortex.
- **Non-declarative (implicit)**: procedural skills and habits (**basal ganglia**, cerebellum), priming (neocortex), classical conditioning (cerebellum for eyeblink; **amygdala** for fear), non-associative learning.
- **Working memory**: prefrontal and parietal cortex.

**Consolidation**: memories stabilize over time (synaptic and systems consolidation; replay of hippocampal sequences during sleep). **Reconsolidation**: retrieved memories become labile again. **Place cells** (hippocampus) and **grid cells** (entorhinal cortex) map space (Nobel 2014).

?recall What did patient H.M. show about memory?
= Declarative memory formation depends on the medial temporal lobes, while working memory and procedural (skill) learning rely on other systems.

?explain Why is spacing out study sessions effective, in neural terms?
= Repeated retrieval after delays drives consolidation and reconsolidation, strengthening and stabilizing memory traces more than massed repetition.

# Attention {#attention}
group: cognition
tags: attention
source: mit9012
requires: methods, neuroscience-2/visual-cortex

Attention selects information for further processing. **Bottom-up** (salience; stimulus-driven) vs **top-down** (goal-directed). Effects: enhanced firing, sharper tuning and reduced noise correlations for attended stimuli; increased BOLD in relevant areas.

Networks: **dorsal attention network** (frontal eye fields, intraparietal sulcus; voluntary orienting), **ventral attention network** (right temporoparietal junction, ventral frontal; reorienting to unexpected events). Neuromodulation by ACh and NE.

**Hemispatial neglect**: usually **right parietal** damage → ignoring the left side of space and body (line bisection, drawing half a clock), though vision is intact. **Inattentional blindness** and **change blindness** show how little unattended information we register. ADHD involves fronto-striatal and catecholamine systems (stimulants increase dopamine and NE).

?explain Why does hemispatial neglect follow right but rarely left parietal damage?
= The right hemisphere attends to both sides of space while the left attends mainly to the right, so left damage is compensated but right damage leaves the left side unattended.

?compare Bottom-up versus top-down attention?
= Bottom-up is captured automatically by salient stimuli; top-down is directed voluntarily by goals and expectations.

# Executive function and the prefrontal cortex {#executive}
group: cognition
tags: prefrontal cortex
source: purves3
requires: attention

The **prefrontal cortex** supports **working memory** (persistent delay-period firing in dorsolateral PFC), planning, **cognitive flexibility** (Wisconsin Card Sorting), **inhibitory control** (Stroop, stop-signal), and goal maintenance. It matures last (into the mid-twenties).

Subdivisions: **dorsolateral** (working memory, planning), **orbitofrontal/ventromedial** (value, social behaviour, decision-making; Phineas Gage: personality change, poor judgment), **anterior cingulate** (conflict and error monitoring; error-related negativity), **inferior frontal** (response inhibition).

Dopamine has an **inverted-U** effect on PFC function: too little or too much impairs working memory. Damage produces **dysexecutive syndrome**: perseveration, disinhibition, apathy, poor planning, utilization behaviour, with normal IQ test scores.

?recall What did Phineas Gage's injury suggest about the ventromedial prefrontal cortex?
= It is crucial for social behaviour, personality and decision-making; after damage he became impulsive and unreliable despite intact intellect and memory.

?apply A patient keeps sorting cards by the old rule after being told it changed. What does this indicate?
= Perseveration, a sign of impaired cognitive flexibility from (dorsolateral) prefrontal dysfunction.

# Language {#language}
group: cognition
tags: language
source: statpearls4
requires: executive, neuroanatomy/cortical-areas

Language is left-lateralized in ~95% of right-handers (and ~70% of left-handers).
- **Broca's aphasia** (inferior frontal gyrus): non-fluent, effortful, telegraphic speech; comprehension relatively preserved; impaired repetition; patients aware and frustrated; often with right hemiparesis.
- **Wernicke's aphasia** (posterior superior temporal gyrus): fluent but meaningless speech (paraphasias, neologisms, "word salad"); poor comprehension; impaired repetition; often unaware.
- **Conduction aphasia** (arcuate fasciculus/supramarginal): fluent, good comprehension, **poor repetition**.
- **Global aphasia**; **transcortical** aphasias (repetition preserved).
- **Alexia without agraphia** (left occipital + splenium): can write but not read.

The right hemisphere contributes **prosody** and pragmatics. Modern models use **dual streams**: ventral (sound to meaning) and dorsal (sound to articulation).

?compare Broca's versus Wernicke's aphasia?
= Broca's: non-fluent, effortful speech with relatively good comprehension (frontal). Wernicke's: fluent but meaningless speech with poor comprehension (temporal).

?apply A patient speaks fluently and understands well but cannot repeat "no ifs, ands or buts". Which aphasia?
= Conduction aphasia (arcuate fasciculus/supramarginal region).

# Emotion and the amygdala {#emotion}
group: affect
tags: emotion
source: purves3
requires: memory-systems, neuroanatomy/amygdala

The **amygdala** detects threat and salience and drives **fear conditioning** (a tone paired with shock → freezing, autonomic responses via the central nucleus → hypothalamus and brainstem). Pathways: fast **"low road"** (thalamus → amygdala) and slower **"high road"** via cortex. It also enhances memory consolidation for emotional events (via NE). Bilateral damage (**Urbach–Wiethe disease**, Klüver–Bucy syndrome in monkeys) blunts fear and impairs recognition of fearful faces.

**Extinction** is new inhibitory learning involving the **ventromedial PFC**, the basis of exposure therapy; PTSD involves overactive amygdala and weak PFC control.

Theories: **James–Lange** (bodily changes cause feelings), **Cannon–Bard** (simultaneous), **two-factor** (Schachter–Singer: arousal plus appraisal), **somatic marker hypothesis** (Damasio: bodily signals guide decisions via vmPFC). The **insula** represents interoception and disgust.

?explain How does exposure therapy work, in neural terms?
= Repeatedly encountering the feared cue without harm builds extinction memories in ventromedial prefrontal cortex that inhibit amygdala fear output; the original memory isn't erased (it can return: renewal, spontaneous recovery).

?recall What happens to fear recognition after bilateral amygdala damage?
= Recognition of fear in faces (and the experience of fear) is impaired, as in patient S.M.

# Reward, motivation and decision-making {#reward}
group: affect
tags: reward, decision-making
source: mit9012
requires: emotion, neuroscience-1/neuromodulators

**Mesolimbic dopamine** (VTA → nucleus accumbens) signals **reward prediction errors** (Schultz) and **incentive salience** ("wanting" more than "liking"; liking involves opioid hotspots). Reinforcement learning models (temporal difference learning) mirror dopamine firing.

Decision-making circuits: **orbitofrontal and ventromedial PFC** represent subjective value; **striatum** learns action values; **anterior cingulate** weighs effort and conflict; **insula** risk and aversion. **Model-free** (habitual, dorsolateral striatum) vs **model-based** (goal-directed, prefrontal/dorsomedial striatum) control.

Behavioural economics: humans **discount** future rewards hyperbolically, show **loss aversion** and framing effects (prospect theory). **Iowa Gambling Task**: vmPFC patients fail to learn to avoid risky decks.

**Abstract rewards: music.** Zatorre's group showed that the same circuit handles a reward with no survival value. Peak pleasure ("chills") releases **dopamine in the nucleus accumbens**, and anticipation releases it in the **caudate** (Salimpoor et al. 2011, PET + fMRI). How much a listener will **pay for a new song** is predicted by nucleus accumbens activity and its coupling with **auditory cortex** (Salimpoor et al. 2013). Raising or blocking dopamine pharmacologically increases or decreases musical pleasure (Ferreri et al. 2019). See *Music Neuroscience* for the full story.

?explain What is a reward prediction error and why is it useful for learning?
= The difference between received and expected reward; updating predictions in proportion to it (as in temporal-difference learning) drives behaviour toward better outcomes.

?recall What did Salimpoor, Zatorre and colleagues (2011) find when people listened to music that gave them chills?
= Dopamine release in the striatum: in the caudate while anticipating the peak and in the nucleus accumbens during the peak pleasure — music engages the same reward system as food or drugs.

?compare Habitual versus goal-directed behaviour?
= Goal-directed actions depend on the current value of outcomes (sensitive to devaluation; prefrontal/dorsomedial striatum). Habits are triggered by cues regardless of current outcome value (dorsolateral striatum), typical after extensive training.

# Social cognition {#social}
group: affect
tags: social
source: mit9012
requires: reward

- **Face perception**: fusiform face area, superior temporal sulcus (gaze, expression); **prosopagnosia** after fusiform damage (or congenital).
- **Theory of mind** (inferring others' beliefs): temporoparietal junction (right TPJ), medial PFC, precuneus; tested by false-belief tasks (Sally–Anne). Develops ~4 years.
- **Empathy**: shared representations in anterior insula and anterior cingulate for others' pain.
- **Oxytocin** and **vasopressin** influence bonding (prairie voles) and social salience.
- **Autism spectrum disorder**: differences in social communication and restricted, repetitive behaviours; highly heritable, polygenic; altered E/I balance and connectivity are proposed.

?recall Which brain region is most consistently linked to reasoning about others' beliefs?
= The right temporoparietal junction (with medial prefrontal cortex).

?apply A child watches Sally hide a marble, then Anne moves it while Sally is away. Where will a 3-year-old say Sally looks, and why?
= In the new location; children under about 4 typically can't yet represent false beliefs distinct from reality.

# Consciousness, coma and brain death {#consciousness}
group: states
tags: consciousness
source: statpearls4
requires: neuroscience-2/sleep

Two dimensions: **arousal (wakefulness)** — the ascending reticular activating system (brainstem, thalamus, hypothalamus, basal forebrain) — and **awareness (content)** — thalamocortical networks.

States: **coma** (no arousal or awareness), **vegetative state/unresponsive wakefulness** (eyes open, sleep–wake cycles, no awareness), **minimally conscious state** (inconsistent but reproducible signs of awareness), **locked-in syndrome** (ventral pons lesion: fully aware, paralysed except vertical eye movements and blinking). The **Glasgow Coma Scale** (eye 4, verbal 5, motor 6; 3–15; ≤ 8 → protect the airway).

**Brain death**: irreversible loss of all brain function including the brainstem (no brainstem reflexes, apnea test positive), after excluding confounders (drugs, hypothermia, metabolic).

Theories of consciousness: **global neuronal workspace** (information broadcast widely through fronto-parietal networks), **integrated information theory**; **neural correlates of consciousness** studied with blindsight (V1 lesions with residual visual guidance without awareness), binocular rivalry and masking.

?compare Vegetative state versus locked-in syndrome?
= Vegetative: awake (eyes open) but no awareness. Locked-in: fully aware but almost entirely paralysed, communicating with vertical eye movements or blinks; easily mistaken for coma.

?recall What are the three components of the Glasgow Coma Scale and their maximum scores?
= Eye opening (4), verbal response (5), motor response (6); total 3–15.

# Stroke {#stroke}
group: clinical
tags: stroke, neurology
source: ninds
requires: neuroanatomy/blood-supply, physiology-2/coronary-shock

**Ischemic** (~85%: thrombotic, embolic — often atrial fibrillation or carotid disease — or lacunar small-vessel) vs **hemorrhagic** (intracerebral: hypertension, amyloid angiopathy; subarachnoid: ruptured berry aneurysm, "worst headache of my life").

Syndromes:
- **MCA**: contralateral face and arm > leg weakness and sensory loss, homonymous hemianopia; **aphasia** (dominant) or **neglect** (non-dominant).
- **ACA**: contralateral **leg** weakness, behavioural change.
- **PCA**: contralateral hemianopia with macular sparing.
- **Lacunar**: pure motor (internal capsule), pure sensory (thalamus).
- **Posterior circulation**: vertigo, ataxia, diplopia, crossed signs (e.g. lateral medullary/Wallenberg syndrome).

**Time is brain** (~1.9 million neurons lost per minute). Non-contrast **CT** first to exclude hemorrhage; **thrombolysis** (alteplase/tenecteplase) within ~4.5 h of last known well for eligible patients; **mechanical thrombectomy** for large-vessel occlusion (up to 24 h in selected patients). Recognize early with **BE FAST** (Balance, Eyes, Face, Arm, Speech, Time). Prevention: BP control, anticoagulation for AF, antiplatelets, statins, carotid endarterectomy for significant symptomatic stenosis.

?apply Sudden right arm and face weakness with expressive aphasia. Which artery?
= Left middle cerebral artery (superior division).

?explain Why must CT be done before giving thrombolytics?
= To exclude intracranial hemorrhage, in which thrombolysis would be catastrophic.

# Epilepsy {#epilepsy}
group: clinical
tags: epilepsy, neurology
source: ninds
requires: neuroscience-1/inhibition, neuroscience-1/ion-channels

A **seizure** is abnormal, excessive, synchronous neuronal activity; **epilepsy** is a tendency to recurrent unprovoked seizures. Mechanisms: E/I imbalance, channelopathies, structural lesions (hippocampal sclerosis, tumours, scars).

Classification: **focal** (aware or impaired awareness; may spread to bilateral tonic–clonic) vs **generalized** (tonic–clonic, **absence** — brief staring with 3-Hz spike-and-wave, myoclonic, atonic). Provoked seizures: hypoglycemia, hyponatremia, alcohol withdrawal, fever in children (**febrile seizures**).

Treatment: antiseizure medications (levetiracetam, lamotrigine, valproate — avoid in pregnancy, carbamazepine — Na⁺ channels; **ethosuximide** for absence; benzodiazepines acutely). Drug-resistant cases: surgery (temporal lobectomy), vagus nerve stimulation, ketogenic diet. **Status epilepticus** (≥ 5 min or repeated without recovery) is an emergency: benzodiazepine first.

?recall What EEG pattern characterizes childhood absence epilepsy?
= Generalized 3 Hz spike-and-wave discharges.

?apply A seizure has lasted 6 minutes. What is it called and what is the first-line drug?
= Status epilepticus; a benzodiazepine (e.g. IV lorazepam, or buccal/intranasal midazolam, or rectal diazepam outside hospital).

# Dementia and neurodegeneration {#dementia}
group: clinical
tags: dementia, neurodegeneration
source: ninds
requires: memory-systems, neuroscience-2/basal-ganglia-function

Neurodegenerative diseases share **protein misfolding and spread**:
- **Alzheimer's disease** (most common dementia): extracellular **amyloid-β plaques** and intracellular **tau tangles**; early episodic memory loss (hippocampus/entorhinal), then language, visuospatial and executive decline. Risk: age, **APOE ε4**; early-onset familial: APP, PSEN1/2 (and Down syndrome: extra APP). Cholinesterase inhibitors, memantine; anti-amyloid antibodies (lecanemab, donanemab) modestly slow early disease.
- **Vascular dementia**: stepwise decline with strokes.
- **Dementia with Lewy bodies**: fluctuating cognition, **visual hallucinations**, parkinsonism, REM sleep behaviour disorder; very sensitive to antipsychotics.
- **Frontotemporal dementia**: early behavioural change (disinhibition, apathy) or language decline; tau or TDP-43.
- **ALS**: upper and lower motor neuron degeneration (TDP-43; C9orf72, SOD1).
- **Prion disease** (Creutzfeldt–Jakob): rapidly progressive dementia, myoclonus.

Rule out reversible causes: hypothyroidism, B₁₂ deficiency, depression, **normal pressure hydrocephalus** (wet, wobbly, wacky: incontinence, gait apraxia, dementia), medications.

?recall What are the two hallmark pathologies of Alzheimer's disease?
= Extracellular amyloid-β plaques and intracellular neurofibrillary tangles of hyperphosphorylated tau.

?apply An older man has fluctuating confusion, vivid visual hallucinations and mild parkinsonism. Likely diagnosis and a key drug caution?
= Dementia with Lewy bodies; avoid typical antipsychotics, which can cause severe sensitivity reactions.

# Multiple sclerosis and neuroimmunology {#ms}
group: clinical
tags: multiple sclerosis
source: ninds
requires: neuroscience-1/glia

**Multiple sclerosis**: autoimmune CNS demyelination (T and B cells), lesions "disseminated in time and space"; commonest in young women, higher at higher latitudes (vitamin D, EBV infection strongly implicated). Presentations: **optic neuritis** (painful monocular vision loss), internuclear ophthalmoplegia, sensory symptoms, weakness, **Lhermitte's sign**, bladder dysfunction, fatigue, **Uhthoff's phenomenon** (worse with heat).

Diagnosis: MRI (periventricular, juxtacortical, infratentorial, spinal lesions), **CSF oligoclonal bands**. Courses: relapsing–remitting (most), secondary progressive, primary progressive. Treatment: steroids for relapses; disease-modifying therapies (interferons, natalizumab, ocrelizumab, etc.).

Other neuroimmune disorders: **neuromyelitis optica** (aquaporin-4 antibodies), **Guillain–Barré** (ascending flaccid paralysis, areflexia, often after *Campylobacter*; IVIG/plasma exchange), autoimmune encephalitis (anti-NMDA receptor), myasthenia gravis.

?recall What CSF finding supports multiple sclerosis?
= Oligoclonal IgG bands not present in the serum (intrathecal antibody synthesis).

?explain Why do MS symptoms worsen in a hot bath?
= Heat further slows or blocks conduction in demyelinated axons (Uhthoff's phenomenon), which already have a reduced safety factor.

# Traumatic brain injury and raised intracranial pressure {#tbi}
group: clinical
tags: trauma, neurology
source: statpearls4
requires: consciousness, neuroanatomy/meninges

- **Concussion** (mild TBI): transient dysfunction without structural lesion; headache, confusion, amnesia; graded return to activity; repeated injury → chronic traumatic encephalopathy (tau).
- **Epidural hematoma**: middle meningeal artery (temporal bone fracture); **lucid interval** then rapid deterioration; biconvex (lens-shaped) on CT, doesn't cross sutures. Surgical emergency.
- **Subdural hematoma**: bridging veins (elderly, alcohol, anticoagulants; shaken babies); crescent-shaped, crosses sutures; may be chronic.
- **Diffuse axonal injury**: shearing; coma with initially unimpressive CT.

**Monro–Kellie doctrine**: the skull holds brain, blood and CSF; added volume raises ICP once compensation is exhausted. **Cerebral perfusion pressure = MAP − ICP**. **Cushing's triad** (hypertension, bradycardia, irregular respirations) signals impending herniation; **uncal herniation** compresses CN III (blown pupil) and the cerebral peduncle.

?compare Epidural versus subdural hematoma?
= Epidural: arterial (middle meningeal), lucid interval, biconvex, doesn't cross sutures. Subdural: venous (bridging veins), often slower, crescent-shaped, crosses sutures.

?recall What is Cushing's triad?
= Hypertension (widening pulse pressure), bradycardia and irregular breathing, signalling raised intracranial pressure and possible herniation.

# Psychiatric neuroscience: mood and anxiety {#mood}
group: psychiatry
tags: psychiatry, depression
source: nimh
requires: emotion, reward, neuroscience-1/regeneration

**Major depressive disorder**: ≥ 2 weeks of low mood or **anhedonia** plus symptoms (sleep, appetite, energy, concentration, guilt, psychomotor change, **suicidal thoughts**). Biology: heritable (~35%), stress and HPA axis dysregulation, altered prefrontal–limbic connectivity, reduced neuroplasticity (BDNF), inflammation. The old "monoamine deficiency" idea is too simple: SSRIs raise serotonin within hours but help over weeks (plasticity). Treatments: psychotherapy (CBT), SSRIs/SNRIs, bupropion, **ketamine/esketamine** (fast, NMDA), ECT (most effective for severe depression), TMS, lithium augmentation.

**Bipolar disorder**: mania/hypomania episodes; lithium (narrow therapeutic window), valproate, lamotrigine (depression), antipsychotics.

**Anxiety disorders** (generalized anxiety, panic, phobias) and **PTSD**: overactive threat circuits; CBT and exposure therapy, SSRIs.

**Suicide risk** must always be asked about directly; asking does not increase risk.

?explain Why do antidepressants take weeks to work if they raise serotonin within hours?
= Clinical benefit seems to depend on downstream adaptations (receptor changes, neurogenesis and plasticity, BDNF signalling, network reorganization) that take weeks.

?recall Name the core symptoms of a major depressive episode.
= Depressed mood and/or anhedonia for at least two weeks, with others such as sleep and appetite change, fatigue, poor concentration, worthlessness/guilt, psychomotor change and thoughts of death or suicide.

# Schizophrenia and psychosis {#schizophrenia}
group: psychiatry
tags: psychiatry, psychosis
source: nimh
requires: mood, neuroscience-1/glutamate

**Schizophrenia**: **positive symptoms** (hallucinations — usually auditory — delusions, disorganized thought), **negative symptoms** (blunted affect, avolition, alogia, social withdrawal), **cognitive deficits**. Typical onset in late adolescence/early adulthood; heritability ~80%; many common variants plus rare CNVs (22q11.2 deletion); cannabis use and urban upbringing raise risk.

Hypotheses: **dopamine** (excess striatal dopamine → positive symptoms; all antipsychotics block **D2**; amphetamines can cause psychosis), **glutamate/NMDA hypofunction** (PCP and ketamine reproduce positive, negative and cognitive symptoms), excessive synaptic pruning (complement C4).

Antipsychotics: **typical** (haloperidol: extrapyramidal side effects, tardive dyskinesia, hyperprolactinemia) and **atypical** (risperidone, olanzapine: metabolic syndrome; **clozapine** for treatment-resistant cases — risk of agranulocytosis, needs blood monitoring). **Neuroleptic malignant syndrome**: fever, rigidity, autonomic instability, high CK — emergency.

?compare Positive versus negative symptoms of schizophrenia?
= Positive: added experiences (hallucinations, delusions, disorganized thinking). Negative: loss of normal functions (flat affect, apathy, poverty of speech, withdrawal).

?explain What links dopamine to psychosis?
= Antipsychotic potency correlates with D2 receptor blockade, dopamine-releasing drugs can induce psychosis, and imaging shows increased presynaptic striatal dopamine synthesis in schizophrenia.

# Addiction {#addiction}
group: psychiatry
tags: psychiatry, addiction
source: nimh
requires: reward

All addictive drugs increase **dopamine in the nucleus accumbens**, by different routes: cocaine (blocks DAT), amphetamine (reverses DAT, releases DA), opioids (disinhibit VTA dopamine neurons via μ receptors on GABA interneurons), nicotine (nicotinic receptors on VTA neurons), alcohol and benzodiazepines (GABA_A), cannabis (CB1).

Addiction develops in stages: binge/intoxication (basal ganglia), withdrawal/negative affect (extended amygdala; stress systems — CRF, dynorphin), preoccupation/anticipation (prefrontal). Shift from goal-directed to **habitual, compulsive** use; **tolerance** and **dependence**; cue-induced craving drives **relapse**. Genetics (~50% heritable) and environment both matter.

Treatment: **opioid use disorder**: methadone, buprenorphine (partial agonist), naltrexone; **naloxone** reverses overdose. Alcohol: naltrexone, acamprosate, disulfiram. Smoking: varenicline, NRT. Plus behavioural therapies and harm reduction.

?recall What do all addictive drugs share neurochemically?
= They increase dopamine release in the nucleus accumbens (mesolimbic pathway), directly or indirectly.

?explain Why is buprenorphine safer than full opioid agonists?
= As a partial μ agonist with high affinity, its respiratory depression plateaus (ceiling effect), and it blocks other opioids from binding.
