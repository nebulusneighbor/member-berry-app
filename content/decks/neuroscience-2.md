---
id: neuroscience-2
title: Neuroscience 2: Sensory & Motor Systems
subject: Neuroscience
level: 3
start: paused
track: Neuroscience · Level 3 · Systems neuroscience
description: How the brain senses and acts — sensory transduction and coding, vision from retina to cortex, hearing and balance, touch, proprioception and pain, taste and smell, spinal reflexes and motor control, motor cortex, the cerebellum and basal ganglia in action, eye movements, the hypothalamus and the regulation of sleep and circadian rhythms.
---

## Resources
- squire-b | [Squire et al., Fundamental Neuroscience 4e, chs. 22–33 (sensory and motor systems)](https://www.sciencedirect.com/book/9780123858702/fundamental-neuroscience) | Elsevier · in your library | book
- kandel-b | [Kandel et al., Principles of Neural Science 5e, parts V–VI (perception, movement)](https://neurology.mhmedical.com/book.aspx?bookID=1049) | McGraw-Hill · in your library | book
- bear-b | [Bear, Connors & Paradiso, Neuroscience: Exploring the Brain, chs. 8–14](https://search.worldcat.org/search?q=Bear+Connors+Paradiso+Neuroscience+Exploring+the+Brain) | Wolters Kluwer · in your library | book
- purves2 | [Purves et al., Neuroscience (NCBI Bookshelf, 2nd ed.)](https://www.ncbi.nlm.nih.gov/books/NBK10799/) | Sinauer / NCBI | book
- neuroonline2 | [Neuroscience Online (UTHealth open textbook)](https://nba.uth.tmc.edu/neuroscience/) | McGovern Medical School | book
- mit904 | [MIT 9.04 Sensory Systems](https://ocw.mit.edu/courses/9-04-sensory-systems-fall-2013/) | MIT OpenCourseWare | course
- webvision | [Webvision: The Organization of the Retina and Visual System](https://webvision.med.utah.edu/) | University of Utah | book
- mit901b | [MIT 9.01 Introduction to Neuroscience](https://ocw.mit.edu/courses/9-01-introduction-to-neuroscience-fall-2007/) | MIT OpenCourseWare | course

# Principles of sensory coding {#sensory-coding}
group: sensory
tags: sensory systems
source: purves2
requires: neuroscience-1/integration

**Transduction** converts a stimulus into a **receptor potential** (graded). Each receptor has an **adequate stimulus** and **receptive field**. Coding:
- **Modality**: by labelled lines (which fibres are active).
- **Intensity**: firing rate and number of receptors recruited (roughly logarithmic: Weber–Fechner; ΔI/I constant).
- **Location**: receptive fields; **two-point discrimination** is finest where receptive fields are small and dense (fingertips, lips).
- **Duration**: **slowly adapting** (tonic; sustained stimulus, e.g. Merkel discs) vs **rapidly adapting** (phasic; change and vibration, e.g. Pacinian corpuscles).

**Lateral inhibition** sharpens contrast (Mach bands). Sensory systems relay via the **thalamus** to primary cortex (except smell), organized **topographically** (somatotopy, retinotopy, tonotopy).

?compare Slowly versus rapidly adapting receptors?
= Slowly adapting keep firing during a sustained stimulus (signal pressure, position). Rapidly adapting fire at onset/offset (signal change, vibration).

?explain What does lateral inhibition accomplish?
= Active receptors suppress their neighbours' output, exaggerating differences at edges and sharpening spatial resolution.

# The retina and phototransduction {#retina}
group: vision
tags: vision, retina
source: webvision
requires: sensory-coding

Light passes through the inner retina to **photoreceptors**: **rods** (very sensitive, scotopic, one pigment, no colour, peripheral) and **cones** (photopic, colour: S, M, L; concentrated in the **fovea**, highest acuity). **Phototransduction**: light isomerizes retinal in **rhodopsin** → transducin → **phosphodiesterase** breaks down cGMP → cGMP-gated cation channels **close** → photoreceptor **hyperpolarizes**, releasing **less glutamate**. In the dark, the "dark current" keeps them depolarized.

Vertical pathway: photoreceptor → **bipolar cells** (**ON** bipolars invert via mGluR6; **OFF** bipolars via AMPA/kainate) → **retinal ganglion cells** (only spiking output; axons form the optic nerve). **Horizontal** and **amacrine** cells provide lateral inhibition → **centre–surround** receptive fields. Ganglion cell types: midget (P; fine detail, colour), parasol (M; motion, contrast), intrinsically photosensitive (melanopsin; circadian and pupillary light reflex).

The **blind spot** is where the optic nerve leaves (no photoreceptors). Colour blindness: usually X-linked M or L cone defects.

?explain Why does a photoreceptor hyperpolarize in response to light?
= Light activates a cascade that lowers cGMP, closing cGMP-gated cation channels that are open in the dark, so the cell hyperpolarizes and releases less glutamate.

?compare Rods versus cones?
= Rods: very sensitive, dim-light vision, no colour, absent from the fovea, high convergence (poor acuity). Cones: less sensitive, colour (three types), concentrated in the fovea, little convergence (high acuity).

# Central visual processing {#visual-cortex}
group: vision
tags: vision, cortex
source: mit904
requires: retina, neuroanatomy/visual-pathway

Retina → **LGN** (6 layers; magno and parvo streams, eye-specific) → **V1** (primary visual cortex, occipital, layer 4C input). Hubel and Wiesel found **orientation-selective** simple and complex cells, **ocular dominance columns** and orientation columns (pinwheels). V1 is retinotopic with the fovea hugely over-represented (cortical magnification).

Two streams:
- **Ventral ("what")** → inferotemporal cortex: object and face recognition (fusiform face area; lesion → **prosopagnosia**).
- **Dorsal ("where/how")** → parietal cortex: motion (**MT/V5**; lesion → akinetopsia), spatial location, visually guided action.

Visual field defects follow anatomy: optic nerve → monocular loss; **chiasm → bitemporal hemianopia**; optic tract/radiation → **contralateral homonymous hemianopia**; Meyer's loop (temporal lobe) → "pie in the sky" superior quadrantanopia; occipital lesions often spare the macula (dual blood supply).

?compare Dorsal versus ventral visual streams?
= Ventral (occipitotemporal): what an object is (recognition). Dorsal (occipitoparietal): where it is and how to act on it (motion, spatial location).

?apply A patient sees nothing in the left half of the visual field of both eyes. Where is the lesion?
= Behind the chiasm on the right: right optic tract, radiation or occipital cortex (contralateral homonymous hemianopia).

# Hearing {#audition}
group: hearing
tags: hearing, cochlea
source: purves2
requires: sensory-coding, physics-2/sound

Sound → eardrum → ossicles (malleus, incus, stapes; impedance matching ~20-fold pressure gain) → **oval window** → cochlear fluid waves → **basilar membrane** vibration. The basilar membrane is **tonotopic**: **base** (stiff, narrow) responds to **high** frequencies, **apex** (floppy, wide) to **low**.

**Inner hair cells** (~3,500) transduce: deflection of stereocilia toward the tallest opens **mechanotransduction channels** (tip links) → **K⁺ influx** from K⁺-rich **endolymph** → depolarization → glutamate release onto auditory nerve fibres. **Outer hair cells** amplify (electromotility via prestin), giving sharp tuning; damage by noise or ototoxic drugs (aminoglycosides) causes hearing loss.

Pathway: cochlear nuclei → **superior olive** (sound localization: interaural time and level differences) → lateral lemniscus → inferior colliculus → **medial geniculate** → **primary auditory cortex** (Heschl's gyrus). Bilateral from the olive onward, so unilateral cortical lesions don't cause deafness.

Hearing loss: **conductive** (outer/middle ear: wax, otitis, otosclerosis) vs **sensorineural** (cochlea or nerve). Weber and Rinne tests distinguish them.

?recall Which end of the cochlea responds to high frequencies?
= The base (near the oval window), where the basilar membrane is narrow and stiff.

?explain Why does hair-cell depolarization use K⁺ influx rather than Na⁺?
= Stereocilia bathe in endolymph, which is K⁺-rich with a large positive potential, so opening transduction channels lets K⁺ flow in and depolarize the cell.

?apply Weber lateralizes to the left ear, and Rinne in the left ear shows bone conduction > air. What type of hearing loss?
= Conductive hearing loss in the left ear.

# Balance: the vestibular system {#vestibular}
group: hearing
tags: vestibular, balance
source: neuroonline2
requires: audition

The **semicircular canals** (three, roughly orthogonal) sense **angular acceleration** (head rotation) via endolymph pushing the cupula. The **otolith organs** (**utricle**: horizontal; **saccule**: vertical) sense **linear acceleration and head tilt** (otoconia on hair cells).

Reflexes: the **vestibulo-ocular reflex (VOR)** keeps the eyes stable during head movement (eyes move opposite to the head); vestibulospinal reflexes maintain posture. Mismatch between vestibular and visual input causes **motion sickness**.

Disorders: **benign paroxysmal positional vertigo** (displaced otoconia in a canal; brief vertigo with head position; Dix–Hallpike test, Epley manoeuvre), **vestibular neuritis**, **Ménière's disease** (vertigo, fluctuating hearing loss, tinnitus, aural fullness). Central causes (cerebellar stroke) must be excluded: the **HINTS** exam.

?compare Semicircular canals versus otolith organs?
= Canals detect angular acceleration (rotation). Otoliths detect linear acceleration and gravity/head tilt.

?explain Why can you read a sign while shaking your head but not when the sign shakes?
= The vestibulo-ocular reflex compensates for head motion automatically; moving the sign gives no vestibular signal, so the slower visual pursuit system can't keep up.

# Touch and proprioception {#touch}
group: somatosensory
tags: touch, somatosensory
source: purves2
requires: sensory-coding, neuroanatomy/dcml

Mechanoreceptors (large myelinated **Aβ** fibres):
- **Meissner corpuscles** (RA1; light touch, flutter, grip control)
- **Merkel discs** (SA1; pressure, edges, texture; fine spatial detail)
- **Pacinian corpuscles** (RA2; high-frequency vibration, deep)
- **Ruffini endings** (SA2; skin stretch)

**Proprioception**: **muscle spindles** (stretch and its rate; Ia and II afferents), **Golgi tendon organs** (tension; Ib), joint receptors.

Pathway: **dorsal column–medial lemniscus**: ascends ipsilaterally, synapses in gracile/cuneate nuclei, crosses in the medulla, → **VPL thalamus** → **primary somatosensory cortex** (postcentral gyrus; somatotopic **homunculus**, large hands and face). S1 lesions impair fine discrimination; parietal association lesions cause astereognosis and neglect.

?recall Which receptor detects high-frequency vibration, and which detects fine spatial detail?
= Pacinian corpuscles (vibration); Merkel discs (fine spatial detail and edges).

?compare Muscle spindles versus Golgi tendon organs?
= Spindles lie in parallel with muscle fibres and sense length and rate of stretch. Golgi tendon organs lie in series in tendons and sense tension.

# Pain and temperature {#pain}
group: somatosensory
tags: pain
source: neuroonline2
requires: touch, neuroanatomy/spinothalamic

**Nociceptors** are free nerve endings: **Aδ** (thin myelinated; sharp, fast "first pain") and **C** fibres (unmyelinated; dull, burning "second pain"). Activated by heat (TRPV1), cold (TRPM8), mechanical damage, chemicals (H⁺, bradykinin, ATP). They enter the dorsal horn (substance P, glutamate) and ascend in the **spinothalamic tract**, which **crosses within 1–2 segments** of entry.

**Modulation**:
- **Gate control** (Melzack & Wall): Aβ touch input activates inhibitory interneurons that reduce pain transmission (rubbing a bump).
- **Descending control**: **periaqueductal grey** → rostral ventromedial medulla → dorsal horn; endogenous opioids, serotonin, norepinephrine. Placebo analgesia engages this system.
- **Sensitization**: peripheral (inflammatory mediators, prostaglandins → hyperalgesia; NSAIDs target this) and **central** (wind-up, NMDA-dependent).

**Referred pain**: visceral and somatic afferents converge on the same dorsal horn neurons (heart → left arm/jaw; diaphragm → shoulder tip; appendix early → periumbilical). **Neuropathic pain** follows nerve damage (gabapentinoids, TCAs, SNRIs). **Phantom limb pain** reflects cortical reorganization.

?explain Why does rubbing an injury reduce the pain?
= Large-diameter touch fibres activate dorsal horn inhibitory interneurons that suppress nociceptive transmission (gate control).

?apply Why can a heart attack hurt in the left arm?
= Cardiac and arm afferents enter overlapping spinal segments (T1–T4) and converge on the same dorsal horn neurons, so the brain misattributes the source (referred pain).

# Taste and smell {#chemical-senses}
group: chemical
tags: taste, smell
source: purves2
requires: sensory-coding

**Taste**: five qualities via taste receptor cells in taste buds: **sweet, umami, bitter** (GPCRs: T1R2/T1R3, T1R1/T1R3, T2Rs, signalling through gustducin), **salty** (ENaC Na⁺ channels) and **sour** (H⁺ channel OTOP1). Carried by **CN VII** (anterior ⅔ tongue), **IX** (posterior ⅓), **X** (epiglottis) → **nucleus of the solitary tract** → VPM thalamus → gustatory cortex (insula/frontal operculum). "Flavour" is mostly smell.

**Smell**: ~400 olfactory receptor genes in humans (GPCRs, Golf → cAMP → CNG channels). Each **olfactory sensory neuron** expresses one receptor; all neurons with that receptor converge on ~2 **glomeruli** in the olfactory bulb (a combinatorial code). Olfactory neurons are **replaced throughout life**. Projections go to piriform cortex, amygdala and entorhinal cortex **without obligatory thalamic relay** (hence smell's strong link to emotion and memory). Loss of smell (anosmia) occurs with head trauma, viral infection (including COVID-19) and early in Parkinson's and Alzheimer's.

?recall Which cranial nerves carry taste?
= Facial (VII) for the anterior two-thirds of the tongue, glossopharyngeal (IX) for the posterior third, vagus (X) for the epiglottis and pharynx.

?explain How do ~400 receptor types let us distinguish thousands of odours?
= Each odorant activates a distinctive combination of receptors, so odours are coded by patterns of glomerular activity rather than one receptor per odour.

# Spinal reflexes and motor units {#spinal-motor}
group: motor
tags: motor, reflexes
source: neuroonline2
requires: touch, physiology-1/motor-units

**Lower motor neurons** (α motor neurons in the ventral horn) are the "final common pathway". **γ motor neurons** set spindle sensitivity (α–γ co-activation keeps spindles informative during contraction).

Reflexes:
- **Stretch (myotatic) reflex**: monosynaptic: spindle Ia → α motor neuron of the same muscle (knee jerk L3–L4; ankle S1; biceps C5–C6; triceps C7), with **reciprocal inhibition** of the antagonist.
- **Golgi tendon organ (inverse myotatic) reflex**: Ib → inhibitory interneuron → relaxes the muscle under high tension.
- **Flexor withdrawal + crossed extensor**: polysynaptic; withdraw the injured limb, extend the opposite for support.
- **Central pattern generators** in the spinal cord generate rhythmic locomotion.

**Upper vs lower motor neuron signs**: UMN lesions → **spasticity**, **hyperreflexia**, **Babinski sign** (upgoing toe), weakness without much atrophy. LMN lesions → **flaccid weakness**, **hyporeflexia**, **atrophy**, **fasciculations**. ALS shows both.

?compare Upper versus lower motor neuron lesion signs?
= UMN: spasticity, hyperreflexia, upgoing plantar (Babinski), little atrophy. LMN: flaccidity, hyporeflexia, marked atrophy, fasciculations.

?recall Describe the circuit of the knee-jerk reflex.
= Tapping the patellar tendon stretches quadriceps spindles; Ia afferents synapse directly on quadriceps α motor neurons (L3–L4), which contract the muscle, while interneurons inhibit the hamstrings.

# Motor cortex and descending pathways {#motor-cortex}
group: motor
tags: motor, cortex
source: purves2
requires: spinal-motor, neuroanatomy/corticospinal

**Primary motor cortex (M1)**, precentral gyrus, is somatotopic (motor homunculus). Neurons encode **movement direction** as a **population vector** (Georgopoulos), force and more abstract parameters; this is the basis of **brain–computer interfaces** that decode intended movements.

**Premotor and supplementary motor areas** plan and sequence movements (SMA: internally generated sequences; premotor: externally cued; **mirror neurons** in ventral premotor fire for both doing and observing). Posterior parietal cortex transforms sensory coordinates into motor plans. **Apraxia**: can't perform learned movements despite intact strength.

Descending tracts: **lateral corticospinal** (crosses at the pyramidal decussation; fine distal movement), anterior corticospinal, **corticobulbar** (cranial nerve nuclei; mostly bilateral except lower face), plus brainstem pathways (rubrospinal, reticulospinal and vestibulospinal for posture; tectospinal for head orientation).

?explain Why does a cortical stroke weaken the lower face but spare the forehead on the opposite side?
= The upper face receives bilateral corticobulbar input, so the intact hemisphere still drives the forehead; the lower face is controlled mainly by the opposite hemisphere.

?recall What does population coding in motor cortex mean?
= Each neuron is broadly tuned to a preferred movement direction; the intended direction is represented by the weighted sum (population vector) of many neurons' activity.

# The cerebellum in motor control {#cerebellum-function}
group: motor
tags: cerebellum
source: neuroonline2
requires: motor-cortex, neuroanatomy/cerebellum

The cerebellum compares **intended** movements (copies of motor commands) with **actual** movement (sensory feedback) and corrects errors: timing, coordination, smooth trajectories, balance and **motor learning**.

Circuit: **mossy fibres** (from pontine nuclei, spinal cord, vestibular) → granule cells → **parallel fibres** → **Purkinje cells** (sole output of the cortex; **inhibitory**) → deep cerebellar nuclei → thalamus/brainstem. **Climbing fibres** from the **inferior olive** produce complex spikes signalling **errors**, inducing LTD at parallel fibre–Purkinje synapses (Marr–Albus–Ito theory of motor learning; VOR adaptation).

Lesions are **ipsilateral**: **ataxia**, **dysmetria** (past-pointing on finger–nose), **intention tremor**, **dysdiadochokinesia**, scanning dysarthria, nystagmus; **vermis** lesions → truncal ataxia (wide-based gait; alcohol). Strength is preserved.

?recall Why are cerebellar signs on the same side as the lesion?
= Cerebellar output crosses to the contralateral thalamus and motor cortex, whose corticospinal output crosses back, so each cerebellar hemisphere controls the same side of the body.

?explain What role do climbing fibres play in motor learning?
= They signal motor errors; coincident climbing fibre and parallel fibre activity depresses parallel fibre–Purkinje synapses (LTD), adjusting future motor commands.

# Basal ganglia function and disorders {#basal-ganglia-function}
group: motor
tags: basal ganglia
source: purves2
requires: motor-cortex, neuroanatomy/bg-pathways, neuroscience-1/neuromodulators

The basal ganglia **select** desired actions and **suppress** competing ones. The output nuclei (**GPi/SNr**) tonically inhibit the thalamus.
- **Direct pathway** (striatal D1 neurons → inhibit GPi) → disinhibits thalamus → **promotes** movement.
- **Indirect pathway** (D2 neurons → GPe → STN → GPi) → **suppresses** movement.
- **Dopamine** from substantia nigra pars compacta excites the direct (D1) and inhibits the indirect (D2) pathway: net facilitation of movement. Also a teaching signal for habit learning.

Disorders:
- **Parkinson's disease**: loss of nigral dopamine neurons (Lewy bodies, α-synuclein) → **hypokinetic**: bradykinesia, rigidity, resting tremor, postural instability. Treat with **L-DOPA**, dopamine agonists, MAO-B inhibitors; **deep brain stimulation** of STN or GPi.
- **Huntington's disease**: CAG repeat in *HTT* (autosomal dominant, anticipation); loss of striatal indirect-pathway neurons → **hyperkinetic chorea**, then cognitive and psychiatric decline.
- **Hemiballismus**: contralateral STN lesion (often stroke) → violent flinging.

?explain Why does dopamine loss cause difficulty initiating movement?
= Without dopamine the direct pathway is underactive and the indirect overactive, so GPi/SNr inhibit the thalamus excessively, suppressing cortical motor output.

?compare Parkinson's versus Huntington's disease in basal ganglia terms?
= Parkinson's: loss of nigral dopamine → too much output inhibition → hypokinesia. Huntington's: early loss of indirect-pathway striatal neurons → too little inhibition → hyperkinetic chorea.

# Eye movements {#eye-movements}
group: motor
tags: eye movements
source: purves2
requires: vestibular, neuroanatomy/cranial-nerves

Types: **saccades** (fast jumps; frontal eye fields and superior colliculus; brainstem gaze centres: **PPRF** for horizontal, riMLF for vertical), **smooth pursuit** (tracking; MT/MST, cerebellum), **VOR**, optokinetic, **vergence** (near triad: convergence, accommodation, pupil constriction).

Cranial nerves: **CN III** (most muscles, levator, pupil constriction), **CN IV** (superior oblique: depresses the adducted eye; palsy → head tilt, trouble with stairs), **CN VI** (lateral rectus: abduction). **III palsy**: eye "down and out", ptosis, ± dilated pupil (a dilated pupil suggests compression, e.g. posterior communicating artery aneurysm).

**Internuclear ophthalmoplegia**: **MLF** lesion (MS in the young, stroke in the old) → on lateral gaze, the eye on the lesion side fails to adduct, and the other eye shows nystagmus.

?apply A patient's right eye won't adduct on left gaze, and the left eye shows nystagmus. Convergence is intact. Lesion?
= Right medial longitudinal fasciculus (right internuclear ophthalmoplegia).

?explain Why is a "blown" pupil with CN III palsy alarming?
= Parasympathetic pupillary fibres run on the outside of the nerve; compression (aneurysm or uncal herniation) affects them early, unlike ischemic palsies, which often spare the pupil.

# The hypothalamus and homeostatic drives {#hypothalamus-function}
group: homeostatic
tags: hypothalamus
source: neuroonline2
requires: neuroanatomy/hypothalamus, physiology-1/endocrine-principles

The hypothalamus integrates autonomic, endocrine and behavioural responses:
- **Feeding**: arcuate nucleus **POMC** neurons (α-MSH; satiety) vs **AgRP/NPY** neurons (hunger). **Leptin** (from fat) and insulin signal long-term energy stores; **ghrelin** (stomach) signals hunger; GLP-1, PYY and CCK signal satiety. Leptin or MC4R mutations cause severe obesity. Lateral hypothalamus: orexin/hypocretin (arousal, feeding).
- **Thirst and water**: osmoreceptors (OVLT) → ADH (supraoptic, paraventricular) and thirst.
- **Temperature**: preoptic area.
- **Stress**: paraventricular nucleus → CRH → ACTH → cortisol.
- **Circadian**: suprachiasmatic nucleus.
- **Reproduction**: GnRH neurons; sexually dimorphic nuclei.

?compare POMC versus AgRP neurons in the arcuate nucleus?
= POMC neurons release α-MSH to suppress appetite (activated by leptin). AgRP/NPY neurons stimulate appetite (inhibited by leptin, activated by ghrelin).

?recall Which hormone from fat tissue signals long-term energy stores to the brain?
= Leptin.

# Sleep and circadian rhythms {#sleep}
group: homeostatic
tags: sleep, circadian
source: purves2
requires: hypothalamus-function, neuroscience-1/neuromodulators

**Circadian clock**: the **suprachiasmatic nucleus** contains a molecular transcription–translation feedback loop (**CLOCK/BMAL1** activate **Period** and **Cryptochrome**, which inhibit them; ~24 h). Light entrains it via melanopsin ganglion cells (retinohypothalamic tract); the SCN drives **melatonin** from the pineal at night.

**Two-process model**: sleep pressure (**adenosine**; process S; caffeine blocks adenosine receptors) and circadian timing (process C).

Sleep stages (EEG): wake (beta/alpha) → **N1** (theta) → **N2** (sleep spindles, K-complexes) → **N3** (slow-wave sleep, delta; deepest; growth hormone; sleepwalking and night terrors) → **REM** (low-voltage fast EEG, rapid eye movements, **atonia**, vivid dreams). ~90-minute cycles; N3 dominates early in the night, REM late.

Wake-promoting systems: orexin, NE, 5-HT, histamine, ACh; the **ventrolateral preoptic nucleus** (GABA) promotes sleep (flip-flop switch). **Narcolepsy**: loss of **orexin** neurons → sleep attacks, cataplexy, REM intrusions. **REM sleep behaviour disorder** (acting out dreams) often precedes Parkinson's. **Obstructive sleep apnea**: airway collapse; daytime sleepiness, hypertension.

?recall Describe the core molecular loop of the circadian clock.
= CLOCK and BMAL1 activate transcription of Period and Cryptochrome genes; PER and CRY proteins accumulate, then inhibit CLOCK/BMAL1, and as they degrade the cycle restarts (~24 h).

?explain What causes narcolepsy with cataplexy?
= Loss of hypothalamic orexin (hypocretin) neurons, usually autoimmune, destabilizing the sleep–wake switch and letting REM features (atonia) intrude into wakefulness.
