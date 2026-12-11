---
id: neuroscience-1
title: Neuroscience 1: Cellular & Molecular
subject: Neuroscience
level: 1
start: paused
track: Neuroscience · Level 1 · Cellular and molecular neuroscience
description: How neurons work — cell types and glia, passive membrane properties and cable theory, ion channels, the Hodgkin–Huxley model, synaptic release and receptors, neurotransmitter systems, synaptic integration, plasticity (LTP, LTD, STDP), neuromodulation, neural development and the blood–brain barrier. Follows Purves' Neuroscience, Kandel's Principles and MIT 9.01.
---

## Resources
- squire-a | [Squire et al., Fundamental Neuroscience 4e, chs. 1–5, 10–11, 18–19 (cells, signalling, synapses, plasticity)](https://www.sciencedirect.com/book/9780123858702/fundamental-neuroscience) | Elsevier · in your library | book
- kandel-a | [Kandel et al., Principles of Neural Science 5e, parts I–III](https://neurology.mhmedical.com/book.aspx?bookID=1049) | McGraw-Hill · in your library | book
- bear-a | [Bear, Connors & Paradiso, Neuroscience: Exploring the Brain, chs. 2–6](https://search.worldcat.org/search?q=Bear+Connors+Paradiso+Neuroscience+Exploring+the+Brain) | Wolters Kluwer · in your library | book
- purves | [Purves et al., Neuroscience (NCBI Bookshelf, 2nd ed.)](https://www.ncbi.nlm.nih.gov/books/NBK10799/) | Sinauer / NCBI | book
- mit901 | [MIT 9.01 Introduction to Neuroscience](https://ocw.mit.edu/courses/9-01-introduction-to-neuroscience-fall-2007/) | MIT OpenCourseWare | course
- neuroonline | [Neuroscience Online (UTHealth open textbook)](https://nba.uth.tmc.edu/neuroscience/) | McGovern Medical School | book
- dayan | [Neuronal Dynamics (Gerstner et al., free online)](https://neuronaldynamics.epfl.ch/) | EPFL | book
- khanneuro | [Khan Academy: Nervous system and sensory information](https://www.khanacademy.org/science/biology/human-biology/neuron-nervous-system) | Khan Academy | course

# Neurons and the neuron doctrine {#neurons}
group: cells
tags: neurons
source: purves

**Cajal's neuron doctrine**: the nervous system is made of discrete cells (neurons) that communicate at specialized contacts (Sherrington's **synapses**), with **dynamic polarization**: information flows dendrites → soma → **axon initial segment** (spike initiation) → axon → terminals.

Morphological types: **multipolar** (most CNS neurons; pyramidal cells, Purkinje cells), **bipolar** (retina, olfactory), **pseudounipolar** (dorsal root ganglion sensory neurons). Functional: sensory (afferent), motor (efferent), interneurons (the vast majority; local circuits). The human brain has ~86 billion neurons and ~10¹⁴–10¹⁵ synapses.

Neurons are **post-mitotic** and long-lived; their size (axons up to ~1 m) requires **axonal transport**: fast anterograde (kinesin; vesicles), retrograde (dynein; neurotrophins, also exploited by rabies, herpes, tetanus toxin), and slow transport (cytoskeleton).

?recall State the principle of dynamic polarization.
= Signals flow in one direction through a neuron: from dendrites and soma, to the axon initial segment where spikes start, along the axon to the presynaptic terminals.

?explain How does tetanus toxin get from a wound to the spinal cord?
= It is taken up at motor nerve terminals and carried by retrograde axonal transport (dynein) to the spinal cord, where it enters inhibitory interneurons.

# Glia {#glia}
group: cells
tags: glia
source: neuroonline
requires: neurons

Glia are roughly as numerous as neurons and are active partners:
- **Astrocytes**: regulate extracellular K⁺ and glutamate (uptake via EAAT transporters), supply lactate to neurons, form part of the **blood–brain barrier** (end-feet), the **tripartite synapse**, scar formation (reactive gliosis).
- **Oligodendrocytes** (CNS; one cell myelinates many axons) and **Schwann cells** (PNS; one cell per internode; support regeneration).
- **Microglia**: resident immune cells (yolk-sac derived macrophages); prune synapses during development (complement tagging); implicated in neurodegeneration.
- **Ependymal cells** line ventricles; choroid plexus makes CSF.
- **Oligodendrocyte precursor cells (NG2 glia)** persist in adults.

Diseases: **multiple sclerosis** (autoimmune CNS demyelination), **Guillain–Barré** (PNS demyelination, often post-infectious), Charcot–Marie–Tooth (inherited peripheral myelin disorders), **gliomas** (most common primary brain tumours; glioblastoma).

?compare Oligodendrocytes versus Schwann cells?
= Oligodendrocytes myelinate CNS axons, each wrapping segments of many axons, and inhibit regeneration. Schwann cells myelinate PNS axons, one segment each, and support regeneration.

?recall Name three functions of astrocytes.
= Buffering extracellular K⁺; clearing glutamate; metabolic support (lactate shuttle); contributing to the blood–brain barrier; regulating synapses; scar formation.

# Passive membrane properties and cable theory {#passive-properties}
group: biophysics
tags: biophysics
source: dayan
requires: neurons, biology-2/membrane-potential

A patch of membrane is a **resistor and capacitor in parallel**. **Time constant τ = R_mC_m** (~10–20 ms): how fast the voltage responds; longer τ → more **temporal summation**.

Along a dendrite or axon, current leaks out as it travels: voltage decays exponentially with distance, **V(x) = V₀ e^{−x/λ}**, with **length constant λ = √(r_m / r_i)** (membrane vs internal resistance). Larger diameter and higher membrane resistance (myelin) → larger λ → signals spread farther → **spatial summation** across distant synapses and faster conduction.

**Input resistance** (Ohm's law: ΔV = I × R_in) is higher in small neurons, so they are recruited first (size principle). Distal dendritic inputs are attenuated and slowed (dendritic filtering), partly offset by active dendritic channels.

?apply A dendrite has λ = 0.5 mm. What fraction of a synaptic potential reaches the soma 1 mm away (passive)?
= e^{−1/0.5} = e^{−2} ≈ 0.14 (about 14%).

?explain Why does myelin increase the length constant?
= It greatly raises membrane resistance (and lowers capacitance), so less current leaks out per unit length and the depolarization spreads farther.

# Ion channels {#ion-channels}
group: biophysics
tags: channels
source: purves
requires: passive-properties

Channels are characterized by **selectivity**, **conductance** and **gating**. Families:
- **Voltage-gated**: Nav (spike upstroke; Nav1.7 mutations → congenital insensitivity to pain or erythromelalgia), Kv (repolarization; many subtypes shape firing patterns), Cav (L-type: muscle, hormone release; N/P/Q-type: transmitter release; T-type: bursting, thalamic rhythms, absence seizures), HCN (I_h: pacemaking).
- **Ligand-gated**: nicotinic ACh, GABA_A, glycine, 5-HT₃ (pentameric "Cys-loop"), AMPA/NMDA/kainate (tetrameric glutamate), P2X.
- **Other**: K⁺ leak (K2P), inward rectifiers (Kir; GIRK activated by Gβγ), Ca²⁺-activated K⁺ (afterhyperpolarization; spike-frequency adaptation), TRP channels (temperature: TRPV1 capsaicin/heat, TRPM8 menthol/cold), mechanosensitive (Piezo).

**Channelopathies**: epilepsies (SCN1A in Dravet syndrome), long QT, periodic paralyses, episodic ataxias, cystic fibrosis (CFTR).

?recall Which channel family generates the action potential upstroke, and which T-type channel disorder links to absence seizures?
= Voltage-gated Na⁺ (Nav) channels. T-type Ca²⁺ channels drive thalamocortical bursting; ethosuximide blocks them to treat absence seizures.

?apply Capsaicin and menthol activate which channels, and what do they report?
= TRPV1 (heat/pain) and TRPM8 (cold), respectively.

# The Hodgkin–Huxley model {#hodgkin-huxley}
group: biophysics
tags: biophysics, models
source: dayan
requires: ion-channels

Hodgkin and Huxley (1952, squid giant axon, **voltage clamp**) described the spike quantitatively:

**C dV/dt = −g_Na m³h(V − E_Na) − g_K n⁴(V − E_K) − g_L(V − E_L) + I**

with gating variables m (Na activation, fast), h (Na inactivation, slow) and n (K activation, slow), each relaxing toward voltage-dependent steady states. It explains threshold, the all-or-none spike, refractoriness, and conduction velocity, decades before channels were seen.

Simplified models used in computational neuroscience: **leaky integrate-and-fire** (sum inputs until threshold, then reset), FitzHugh–Nagumo, Izhikevich (reproduces many firing patterns cheaply).

?recall What technique did Hodgkin and Huxley use, and why was it essential?
= The voltage clamp: holding membrane voltage fixed let them measure ionic currents separately as functions of voltage and time.

?explain Why is h important in the Hodgkin–Huxley model?
= It represents Na⁺ channel inactivation, which terminates the spike's upstroke and causes the refractory period.

# Transmitter release {#release}
group: synapse
tags: synapses, release
source: purves
requires: ion-channels, physiology-1/synapses

Release is **quantal** (Katz): transmitter comes in packets (vesicles); **miniature** postsynaptic potentials reflect single vesicles. Release probability per vesicle is often low and highly variable.

Mechanics: vesicles **dock** and are **primed** at the **active zone** (Munc13, RIM); Ca²⁺ entering through nearby Cav2 channels binds **synaptotagmin**, triggering **SNARE** (synaptobrevin, syntaxin, SNAP-25) zippering and fusion within <1 ms. Release ∝ [Ca²⁺]⁴ (cooperative): small Ca²⁺ changes have big effects. Vesicles are recycled (clathrin endocytosis, kiss-and-run) and refilled by vesicular transporters (VGLUT, VGAT, VMAT, VAChT) driven by a proton gradient.

**Short-term plasticity**: **facilitation** (residual Ca²⁺; low-probability synapses) and **depression** (vesicle depletion; high-probability synapses) over milliseconds to seconds; paired-pulse ratios diagnose presynaptic changes.

?explain Why does release depend so steeply on extracellular Ca²⁺?
= Several Ca²⁺ ions must bind synaptotagmin cooperatively; release scales roughly with the fourth power of Ca²⁺ concentration.

?compare Paired-pulse facilitation versus depression?
= Facilitation: the second response is larger because residual Ca²⁺ boosts release (typical of low-probability synapses). Depression: smaller because vesicles were depleted (high-probability synapses).

# Glutamate receptors and NMDA {#glutamate}
group: synapse
tags: glutamate, receptors
source: neuroonline
requires: release

**Glutamate** is the main excitatory transmitter.
- **AMPA receptors**: fast Na⁺/K⁺ currents (most EPSCs). GluA2-lacking AMPARs also pass Ca²⁺.
- **NMDA receptors**: permeable to **Ca²⁺**; need glutamate **and** a co-agonist (glycine/D-serine) **and** **depolarization** to expel the **Mg²⁺ block**: a **coincidence detector** of pre- and postsynaptic activity. Slow kinetics.
- **Kainate** receptors; **metabotropic** mGluRs (modulation).

**Excitotoxicity**: excessive glutamate → Ca²⁺ overload → cell death (stroke penumbra, trauma, ALS). Drugs: **ketamine**, PCP, memantine (NMDA blockers; ketamine is a rapid antidepressant; memantine for Alzheimer's); perampanel (AMPA blocker; epilepsy).

?explain Why is the NMDA receptor called a coincidence detector?
= It only conducts when glutamate is bound (presynaptic activity) and the membrane is depolarized enough to relieve the Mg²⁺ block (postsynaptic activity) at the same time.

?recall What is excitotoxicity?
= Neuronal death from excessive glutamate receptor activation, mainly via Ca²⁺ overload triggering proteases, free radicals and mitochondrial failure.

# Inhibition: GABA and glycine {#inhibition}
group: synapse
tags: GABA, inhibition
source: purves
requires: glutamate

**GABA** (brain) and **glycine** (spinal cord, brainstem) mediate fast inhibition through Cl⁻-permeable receptors (GABA_A, glycine receptors). **GABA_B** receptors are metabotropic (open GIRK K⁺ channels, inhibit Ca²⁺ channels).

Inhibition can hyperpolarize or **shunt** (open channels lower input resistance, dampening excitation even with little voltage change). In early development, high intracellular Cl⁻ (NKCC1 dominance over **KCC2**) makes GABA depolarizing.

Interneuron diversity in cortex: **parvalbumin** (fast-spiking, perisomatic, gamma rhythms), **somatostatin** (dendritic), **VIP** (disinhibit by inhibiting other interneurons).

Drugs on GABA_A: **benzodiazepines** (↑ channel opening frequency), **barbiturates** (↑ duration; direct opening at high dose), alcohol, propofol, neurosteroids, general anaesthetics; flumazenil reverses benzodiazepines. **Strychnine** blocks glycine receptors (convulsions). Baclofen (GABA_B agonist) treats spasticity.

?compare Benzodiazepines versus barbiturates at the GABA_A receptor?
= Benzodiazepines increase the frequency of channel opening (need GABA present). Barbiturates increase duration of opening and can open the channel directly at high doses, making overdose more dangerous.

?explain What is shunting inhibition?
= Opening inhibitory conductances near the resting potential lowers membrane resistance, so excitatory currents produce smaller depolarizations, even without much hyperpolarization.

# Neuromodulatory systems {#neuromodulators}
group: transmitters
tags: neuromodulation
source: purves
requires: inhibition, biology-2/gpcr

Small nuclei with brain-wide projections act mostly through **GPCRs**:
- **Dopamine**: **substantia nigra** → striatum (movement; lost in Parkinson's); **VTA** → nucleus accumbens and prefrontal cortex (reward prediction error, motivation; addiction); hypothalamus → pituitary (inhibits prolactin). D1-like (Gs) and D2-like (Gi) receptors.
- **Norepinephrine**: **locus coeruleus** (arousal, attention, stress).
- **Serotonin (5-HT)**: **raphe nuclei** (mood, sleep, appetite, pain). SSRIs block SERT.
- **Acetylcholine**: **basal forebrain** (nucleus basalis; attention, memory; lost in Alzheimer's), brainstem (sleep–wake).
- **Histamine**: tuberomammillary nucleus (wakefulness; why antihistamines sedate).
- **Neuropeptides** (endorphins, substance P, oxytocin, orexin): co-released, slow, often from dense-core vesicles. **Endocannabinoids**: retrograde messengers that suppress presynaptic release.

?recall Which nucleus is the main source of norepinephrine in the brain, and of serotonin?
= Locus coeruleus (norepinephrine); raphe nuclei (serotonin).

?explain What does the "reward prediction error" signal of dopamine neurons mean?
= They fire more when outcomes are better than expected, less when worse, and not at all for fully predicted rewards, a teaching signal for learning.

# Synaptic integration and dendritic computation {#integration}
group: computation
tags: integration, dendrites
source: dayan
requires: passive-properties, inhibition

A cortical pyramidal cell receives ~10,000 synapses. Integration combines:
- **Spatial and temporal summation** at the axon initial segment.
- **Dendritic nonlinearities**: NMDA spikes, Ca²⁺ spikes in apical dendrites, back-propagating action potentials. A single neuron can act like a two-layer network.
- **Location**: perisomatic inhibition vetoes output; dendritic inhibition gates specific inputs.
- **Neural codes**: rate coding, temporal/precise spike timing, population coding, sparse coding.
- **Excitation–inhibition balance** keeps networks stable and sharpens timing.

?explain Why can one pyramidal neuron compute more than a simple weighted sum?
= Active dendrites generate local spikes, so clustered inputs on one branch combine nonlinearly before reaching the soma, like hidden units in a network.

?recall What is meant by excitation–inhibition balance?
= Excitatory and inhibitory inputs scale together, keeping firing stable and timing precise; imbalance is linked to seizures and some neurodevelopmental disorders.

# Long-term potentiation and depression {#ltp}
group: plasticity
tags: plasticity, learning
source: neuroonline
requires: glutamate, integration

**Hebb (1949)**: "cells that fire together wire together". **LTP** (Bliss & Lømo, 1973, hippocampus): high-frequency stimulation produces a lasting increase in synaptic strength.

Mechanism (CA1 Schaffer collaterals): strong depolarization relieves the NMDA Mg²⁺ block → **Ca²⁺ influx** → **CaMKII** autophosphorylates → **AMPA receptor insertion** and increased conductance (early LTP). **Late LTP** (hours+) needs gene transcription (**CREB**), protein synthesis and structural spine growth.

Properties: **input specificity**, **cooperativity**, **associativity**. **LTD**: modest, prolonged Ca²⁺ rise → phosphatases (calcineurin) → AMPAR removal. **Spike-timing-dependent plasticity (STDP)**: pre-before-post (by ~10–20 ms) → LTP; post-before-pre → LTD. **Homeostatic synaptic scaling** keeps overall activity in range.

?explain How does Ca²⁺ concentration decide between LTP and LTD?
= A large, fast Ca²⁺ rise activates kinases (CaMKII) → LTP; a modest, prolonged rise preferentially activates phosphatases → LTD.

?recall Name three properties of hippocampal LTP.
= Input specificity, cooperativity and associativity (plus persistence).

# Neural development {#development}
group: development
tags: development
source: purves
requires: neurons, biology-2/stem-cells

1. **Neural induction**: the ectoderm becomes neural plate (BMP inhibition by noggin, chordin); **neurulation** forms the neural tube (folic acid reduces neural tube defects such as spina bifida).
2. **Patterning**: anterior–posterior (Hox, retinoic acid, FGF, Wnt) and dorsal–ventral (**Sonic hedgehog** from the notochord ventrally; BMPs dorsally) gradients specify neuron types.
3. **Proliferation** in the ventricular zone; **migration** along radial glia (cortex builds **inside-out**); migration defects → lissencephaly.
4. **Axon guidance**: growth cones follow attractive and repulsive cues (netrins, slits, semaphorins, ephrins).
5. **Synaptogenesis**, then **pruning** and **programmed cell death** (~half of neurons die; survival depends on **neurotrophins** such as NGF, BDNF).
6. **Activity-dependent refinement** in **critical periods** (ocular dominance: Hubel & Wiesel; language). Myelination continues into the twenties (prefrontal last).

?recall What does Sonic hedgehog do in spinal cord development?
= Secreted from the notochord and floor plate, its ventral-to-dorsal gradient specifies ventral cell types such as motor neurons.

?explain What did Hubel and Wiesel's monocular deprivation experiments show?
= Closing one eye during a critical period shifts visual cortex responses to the open eye permanently; experience shapes wiring only within certain developmental windows.

# Neurotrophins, regeneration and neurogenesis {#regeneration}
group: development
tags: regeneration
source: neuroonline
requires: development, glia

**Neurotrophins** (NGF, BDNF, NT-3, NT-4) act via **Trk** receptors (survival, growth, plasticity) and p75 (can trigger apoptosis). BDNF is central to LTP and antidepressant action.

**PNS axons regenerate** (~1–3 mm/day): Schwann cells clear debris and form guiding bands of Büngner; Wallerian degeneration distal to the cut. **CNS axons largely don't**: inhibitory myelin proteins (Nogo, MAG), the **glial scar** (chondroitin sulfate proteoglycans) and low intrinsic growth capacity.

**Adult neurogenesis** is limited in humans (debated extent in the hippocampal dentate gyrus; subventricular zone in rodents). Recovery after injury relies mostly on **plasticity**: remapping, sprouting, and rehabilitation-driven reorganization.

?explain Why do peripheral nerves regenerate but spinal cord axons do not?
= Schwann cells create a permissive, growth-promoting environment in the PNS, while the CNS has inhibitory myelin proteins, glial scarring and neurons with low intrinsic regenerative programs.

?apply A clean nerve cut at the wrist is repaired 200 mm from the fingertips. Roughly how long until sensation returns at the tips?
= At ~1–3 mm/day, about 2–7 months (plus a delay before regrowth begins).

# The blood–brain barrier and CSF {#bbb}
group: environment
tags: BBB, CSF
source: purves
requires: glia

The **blood–brain barrier**: brain capillary endothelium joined by **tight junctions**, with few vesicles, supported by pericytes and astrocyte end-feet. Lipophilic small molecules cross; others need transporters (GLUT1 for glucose, LAT1 for large amino acids, so L-DOPA crosses but dopamine doesn't). Efflux pumps (P-glycoprotein) expel many drugs. **Circumventricular organs** (area postrema — vomiting centre; OVLT; posterior pituitary) lack the barrier to sense or secrete into blood.

**CSF** (~150 mL, ~500 mL/day) is made by the **choroid plexus**, flows through the ventricles to the subarachnoid space and is absorbed by arachnoid granulations (and glymphatic/meningeal lymphatic routes). Low protein, low cells; analysed by lumbar puncture. **Hydrocephalus**: communicating vs obstructive.

?explain Why is Parkinson's disease treated with L-DOPA rather than dopamine?
= Dopamine can't cross the blood–brain barrier; L-DOPA is carried across by the large neutral amino acid transporter and converted to dopamine in the brain (given with carbidopa to block peripheral conversion).

?recall Why can the area postrema detect toxins in the blood?
= It is a circumventricular organ without a blood–brain barrier, letting its chemoreceptor trigger zone sense circulating substances and trigger vomiting.
