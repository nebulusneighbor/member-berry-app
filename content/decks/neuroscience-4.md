---
id: neuroscience-4
title: Neuroscience 5: Molecular Signalling & Neural Development
subject: Neuroscience
level: 5
start: paused
track: Neuroscience · 5 · Fundamental Neuroscience chs 4, 6–9, 12–21
description: The textbook chapters not yet covered elsewhere, from Squire et al.'s Fundamental Neuroscience (4th ed.) with Kandel's Principles and Bear's Exploring the Brain — neuronal cell biology and axonal transport, neurotransmitter chemistry, the vesicle cycle and quantal release, receptor families, second messengers and gene expression, brain energy metabolism; then development from neural induction and patterning, cell fate and neurogenesis, migration, axon guidance and synapse formation to cell death, synapse elimination, dendrites and sensitive periods.
---

## Resources
- squire | [Squire et al., Fundamental Neuroscience, 4th ed. (Academic Press, 2013)](https://www.sciencedirect.com/book/9780123858702/fundamental-neuroscience) | Elsevier · chapter PDFs in your library | book
- kandel | [Kandel et al., Principles of Neural Science, 5th ed.](https://neurology.mhmedical.com/book.aspx?bookID=1049) | McGraw-Hill · in your library | book
- bear | [Bear, Connors & Paradiso, Neuroscience: Exploring the Brain](https://www.worldcat.org/search?q=Bear+Connors+Paradiso+Neuroscience+Exploring+the+Brain) | Wolters Kluwer · in your library | book
- purves4 | [Purves et al., Neuroscience (NCBI Bookshelf, 2nd ed.)](https://www.ncbi.nlm.nih.gov/books/NBK10799/) | Sinauer / NCBI | book

# Neuronal cell biology and axonal transport {#axonal-transport}
group: cell-biology
tags: cell biology, cytoskeleton
source: squire
requires: neuroscience-1/neurons

*Fundamental Neuroscience* ch. 4 (subcellular organization).
- Proteins are made in the soma (rough ER = **Nissl substance**, Golgi) and some locally in dendrites (mRNA transport for synaptic plasticity).
- **Cytoskeleton**: **microtubules** (tubulin; tracks for transport; plus ends point away from the soma in axons, mixed in dendrites), **neurofilaments** (intermediate filaments setting axon calibre), **actin** (growth cones, spines, presynaptic terminals). **Tau** stabilizes axonal microtubules; **MAP2** marks dendrites.
- **Fast axonal transport** (~50–400 mm/day): **kinesin** carries vesicles and mitochondria **anterogradely** (toward the terminal); **dynein** carries endosomes and trophic signals **retrogradely**.
- **Slow transport** (~0.2–8 mm/day) moves cytoskeletal and cytosolic proteins.
- Clinical links: tau tangles (Alzheimer's), transport defects in ALS and hereditary neuropathies; retrograde transport is hijacked by rabies, herpes and tetanus toxin.

?compare Kinesin versus dynein?
= Kinesin moves cargo anterogradely along microtubules toward the axon terminal; dynein moves cargo retrogradely toward the cell body.

?recall Which cytoskeletal element sets axon diameter?
= Neurofilaments.

# Neurotransmitters: chemistry, synthesis and inactivation {#transmitter-chemistry}
group: transmitters
tags: neurotransmitters
source: squire
requires: axonal-transport, neuroscience-1/neuromodulators

*Fundamental Neuroscience* ch. 6. Criteria for a transmitter: present presynaptically, released on stimulation (Ca²⁺-dependent), acts on receptors, and is inactivated.
- **Acetylcholine**: choline + acetyl-CoA by choline acetyltransferase; broken down by **acetylcholinesterase**; choline is taken back up.
- **Catecholamines**: tyrosine → (tyrosine hydroxylase, **rate-limiting**) L-DOPA → dopamine → (dopamine β-hydroxylase, inside vesicles) noradrenaline → adrenaline. Inactivated by reuptake (DAT, NET) and MAO/COMT.
- **Serotonin**: tryptophan → (tryptophan hydroxylase) 5-HTP → 5-HT; reuptake by SERT (SSRI target).
- **Amino acids**: glutamate (recycled via the **glutamate–glutamine cycle** with astrocytes), GABA (from glutamate by **GAD**), glycine.
- **Neuropeptides** (substance P, opioids, NPY, orexin): synthesized as prepropeptides in the soma, packaged in **dense-core vesicles**, released with high-frequency firing, no reuptake (degraded by peptidases).
- **Unconventional**: **nitric oxide** (gas, made on demand, retrograde), **endocannabinoids** (lipids, retrograde), ATP/adenosine.
- Small-molecule transmitters are loaded into vesicles by vesicular transporters (VGLUT, VGAT, VMAT, VAChT) powered by a proton gradient.

?recall What is the rate-limiting enzyme of catecholamine synthesis?
= Tyrosine hydroxylase.

?compare Small-molecule transmitters versus neuropeptides?
= Small molecules are made in terminals, stored in small clear vesicles, released at low firing rates and recycled; neuropeptides are made in the soma, transported in dense-core vesicles, released with high-frequency firing and degraded, not recycled.

# The vesicle cycle and quantal release {#vesicle-cycle}
group: transmitters
tags: synaptic release
source: squire
requires: transmitter-chemistry, neuroscience-1/release

*Fundamental Neuroscience* ch. 7.
- **Quantal hypothesis** (Katz, frog NMJ): transmitter is released in packets (quanta, one vesicle each); **miniature end-plate potentials** are single quanta; evoked responses are integer multiples. **Quantal analysis**: mean response = n (release sites) × p (release probability) × q (quantal size).
- **Cycle**: vesicles are filled → **docked** at the active zone → **primed** (Munc13, Munc18) → Ca²⁺ entering through voltage-gated channels (N-, P/Q-type) binds **synaptotagmin** → **SNARE** complex (synaptobrevin/VAMP on the vesicle; syntaxin and SNAP-25 on the membrane) zips → fusion within ~0.2 ms → **endocytosis** (clathrin and dynamin; also kiss-and-run) → refill.
- Release rises with roughly the **4th power of [Ca²⁺]** (cooperative binding).
- **Short-term plasticity**: facilitation (residual Ca²⁺) at low-p synapses, depression (vesicle depletion) at high-p synapses; post-tetanic potentiation.
- **Toxins**: botulinum and tetanus toxins cleave SNAREs; α-latrotoxin (black widow) triggers massive release.

?recall Which protein is the Ca²⁺ sensor for fast release, and which complex drives fusion?
= Synaptotagmin senses Ca²⁺; the SNARE complex (synaptobrevin, syntaxin, SNAP-25) drives membrane fusion.

?apply A synapse has n = 10 release sites, p = 0.3 and quantal size q = 0.5 mV. What is the mean EPSP?
= 10 × 0.3 × 0.5 = 1.5 mV.

# Receptor families {#receptor-families}
group: signalling
tags: receptors
source: squire
requires: vesicle-cycle, neuroscience-1/glutamate

*Fundamental Neuroscience* ch. 8.
- **Ionotropic (ligand-gated channels)**: fast (ms), the receptor *is* the channel.
  - **Cys-loop pentamers**: nicotinic ACh, GABA_A, glycine, 5-HT₃.
  - **Glutamate tetramers**: AMPA, kainate, NMDA (Mg²⁺ block, Ca²⁺ permeable, needs glycine co-agonist).
  - **P2X** trimers (ATP).
- **Metabotropic (G-protein-coupled, GPCRs)**: seven transmembrane domains; slower (100 ms–minutes), amplifying, modulatory. Examples: muscarinic ACh, GABA_B, mGluRs, all dopamine, most serotonin, adrenergic, opioid and peptide receptors.
- G-protein classes: **Gs** (↑ adenylyl cyclase, cAMP), **Gi/o** (↓ cAMP; βγ subunits open GIRK K⁺ channels and inhibit Ca²⁺ channels), **Gq** (phospholipase C → IP₃ + DAG).
- **Receptor tyrosine kinases** (Trk receptors for neurotrophins) and nuclear receptors (steroids).
- Regulation: desensitization (phosphorylation by GRKs, β-arrestin), internalization, trafficking.

?compare Ionotropic versus metabotropic receptors?
= Ionotropic receptors are ion channels opened directly by the transmitter (fast, brief); metabotropic receptors act through G proteins and second messengers (slower, longer-lasting, amplified, modulatory).

?apply Which G protein do D2 dopamine and μ-opioid receptors couple to, and what are two effects?
= Gi/o: inhibition of adenylyl cyclase (less cAMP) and βγ-mediated opening of GIRK potassium channels (and closing of Ca²⁺ channels).

# Second messengers and gene expression {#second-messengers}
group: signalling
tags: signalling
source: squire
requires: receptor-families

*Fundamental Neuroscience* ch. 9.
- **cAMP → PKA**: cAMP binds PKA's regulatory subunits, freeing catalytic subunits to phosphorylate channels, receptors and transcription factors. Terminated by **phosphodiesterases** (caffeine inhibits them).
- **PLC pathway**: PIP₂ → **IP₃** (releases Ca²⁺ from ER via IP₃ receptors) + **DAG** (activates **PKC**).
- **Ca²⁺** as a messenger: calmodulin → **CaMKII** (autophosphorylates, a molecular memory switch in LTP), calcineurin (phosphatase; LTD).
- **Kinase cascades** (MAPK/ERK) relay signals from neurotrophin receptors to the nucleus.
- **Gene expression**: PKA/CaMK/ERK phosphorylate **CREB**, which binds **CRE** sites to drive transcription; **immediate early genes** (c-fos, Arc, Egr1/Zif268) rise within minutes of activity — used as activity markers; late genes build lasting changes.
- **Amplification**: one receptor activates many G proteins → many cAMP molecules → many phosphorylations.

?recall Which transcription factor links neuronal activity to long-term memory genes?
= CREB (cAMP response element-binding protein).

?explain Why is c-fos used to map active neurons?
= It is an immediate early gene transcribed rapidly when neurons are strongly activated, so its mRNA or protein marks recently active cells.

# Brain energy metabolism {#brain-energy}
group: cell-biology
tags: metabolism, neuroimaging
source: squire
requires: neuroscience-1/glia

*Fundamental Neuroscience* ch. 12.
- The brain is ~2% of body mass but uses ~**20% of resting oxygen and glucose**; most energy goes to restoring ion gradients (**Na⁺/K⁺-ATPase**) after action potentials and synaptic transmission.
- **Glucose** is the main fuel (crosses the BBB via GLUT1); ketone bodies during fasting.
- **Astrocyte–neuron lactate shuttle** (Magistretti): glutamate uptake by astrocytes stimulates their glycolysis; they export lactate that neurons oxidize.
- **Neurovascular coupling**: active regions increase blood flow more than oxygen consumption → **local excess of oxygenated haemoglobin**. This underlies **BOLD fMRI** and **fNIRS** signals; PET measures glucose use (FDG).
- Vulnerability: no fuel stores, so minutes of ischaemia cause damage (see stroke).

?explain Why does neural activity increase oxygenated haemoglobin locally?
= Neurovascular coupling raises blood flow more than oxygen consumption rises, so oxygenated haemoglobin increases and deoxygenated haemoglobin washes out, which BOLD fMRI and fNIRS detect.

?recall Where does most of the brain's energy go?
= Pumping ions (Na⁺/K⁺-ATPase) to restore gradients after action potentials and synaptic activity.

# Neural induction and the neural tube {#neural-induction}
group: development
tags: development
source: squire
requires: neuroscience-1/development

*Fundamental Neuroscience* ch. 13.
- **Gastrulation** forms ectoderm, mesoderm, endoderm. The **organizer** (Spemann organizer / Hensen's node) induces overlying ectoderm to become **neural plate**.
- **Default model**: ectoderm becomes neural unless BMP signalling makes it epidermis; the organizer secretes **BMP antagonists** (**noggin, chordin, follistatin**). FGF and Wnt inhibition also contribute.
- **Neurulation**: the neural plate folds into the **neural tube** (→ brain and spinal cord); **neural crest** cells delaminate from the folds.
- **Neural tube defects**: failure of anterior closure → **anencephaly**; posterior → **spina bifida**. **Folic acid** before and in early pregnancy reduces risk.

?recall What do noggin and chordin do in neural induction?
= They are secreted by the organizer and block BMP signalling, allowing ectoderm to adopt its default neural fate.

?apply Which neural tube defect follows failure of posterior closure, and how is risk reduced?
= Spina bifida; periconceptional folic acid supplementation reduces risk.

# Patterning the neural tube {#neural-patterning}
group: development
tags: development, patterning
source: squire
requires: neural-induction

*Fundamental Neuroscience* ch. 13. Positional information comes from **morphogen gradients** and organizing centres.
- **Anterior–posterior**: forebrain, midbrain, hindbrain, spinal cord. Posteriorizing signals **Wnt, FGF, retinoic acid**; anterior structures need Wnt/BMP inhibition. The hindbrain divides into **rhombomeres** expressing nested **Hox genes**. The **isthmic organizer** (FGF8) at the midbrain–hindbrain boundary patterns midbrain and cerebellum.
- **Dorsal–ventral**: **Sonic hedgehog (Shh)** from the **notochord and floor plate** ventralizes (motor neurons); **BMPs/Wnts** from the **roof plate** dorsalize (sensory interneurons). Concentration thresholds set transcription-factor codes for each progenitor domain.
- Forebrain organizers: anterior neural ridge (FGF8), cortical hem (Wnt/BMP) pattern cortical areas.

?recall What patterns the ventral spinal cord, and from where?
= Sonic hedgehog secreted by the notochord and floor plate.

?explain How does a morphogen gradient specify different cell types?
= Cells read the local concentration; different thresholds switch on different combinations of transcription factors, so position along the gradient determines fate.

# Cell fate and the neural crest {#cell-fate}
group: development
tags: development
source: squire
requires: neural-patterning

*Fundamental Neuroscience* ch. 14.
- Fate is set by **lineage** (intrinsic determinants inherited at division) and **environment** (extrinsic signals); progenitors lose potential over time (**competence**).
- **Lateral inhibition** by **Notch–Delta**: a cell expressing more Delta activates Notch in neighbours, keeping them progenitors while it differentiates (proneural genes like **Ascl1, Neurog2**).
- **Asymmetric division** (Numb segregation) yields one progenitor and one neuron.
- **Neural crest** is multipotent and migratory: sensory and autonomic ganglia, **Schwann cells**, adrenal medulla, melanocytes, craniofacial cartilage and bone. Fate depends on migration route and local signals (e.g. BMP → sympathetic neurons).
- Disorders: Hirschsprung disease (enteric neural crest fails to colonize the gut), neuroblastoma.

?recall What does Notch–Delta lateral inhibition achieve?
= It singles out a cell to differentiate while keeping its neighbours as progenitors, spacing neurons out and preserving the progenitor pool.

?apply Name four derivatives of the neural crest.
= Dorsal root and autonomic ganglia, Schwann cells, adrenal medulla, melanocytes (also craniofacial bone and cartilage).

# Neurogenesis and migration {#neurogenesis-migration}
group: development
tags: development, cortex
source: squire
requires: cell-fate

*Fundamental Neuroscience* ch. 15.
- Progenitors in the **ventricular zone** divide with **interkinetic nuclear migration**; **radial glia** are both progenitors and scaffolds; outer radial glia expanded the primate cortex.
- **Radial migration**: excitatory neurons climb radial glial fibres; the cortex forms **inside-out** — earliest-born neurons in deep layers (VI), later ones pass them to superficial layers (II). **Reelin** from Cajal–Retzius cells signals the stop.
- **Tangential migration**: GABAergic **interneurons** are born in the ventral **ganglionic eminences** and migrate into the cortex.
- **Disorders**: **lissencephaly** (smooth brain; LIS1, DCX mutations), periventricular heterotopia, reeler mouse (inverted layers).
- **Birthdating** with ³H-thymidine/BrdU revealed the inside-out rule.

?recall What does "inside-out" cortical development mean?
= Neurons born earliest settle in the deepest layers and later-born neurons migrate past them to form more superficial layers.

?compare Radial versus tangential migration?
= Excitatory projection neurons migrate radially from the ventricular zone along radial glia; inhibitory interneurons migrate tangentially from the ventral ganglionic eminences into the cortex.

# Growth cones and axon guidance {#axon-guidance}
group: development
tags: development, wiring
source: squire
requires: neurogenesis-migration

*Fundamental Neuroscience* ch. 16.
- The **growth cone** (actin filopodia and lamellipodia, microtubule core) explores and steers by locally regulating actin.
- Cues act by **contact or diffusion**, as **attractants or repellents**:
  - **Netrins** via DCC attract (UNC5 repels);
  - **Slits** via **Robo** repel;
  - **Semaphorins** (via plexins/neuropilins) mostly repel and collapse growth cones;
  - **Ephrins/Eph** receptors give graded repulsion that maps retina onto the tectum (**topographic maps**, Sperry's chemoaffinity hypothesis).
- **Midline crossing**: commissural axons are attracted to the floor plate by netrin; once across they upregulate Robo and become repelled by Slit so they don't re-cross (Robo3 controls the switch).
- Pathfinding uses **intermediate targets** and pioneer axons; responses can switch with cAMP levels.

?apply How do commissural axons cross the midline once and not return?
= Before crossing, Robo3 suppresses Slit repulsion while netrin attracts them; after crossing Robo1 is active, Slit repels them, keeping them on the far side.

?recall What does the ephrin/Eph system set up?
= Graded repulsive cues that produce topographic maps, such as retina-to-tectum (superior colliculus).

# Synapse formation {#synapse-formation}
group: development
tags: development, synapses
source: squire
requires: axon-guidance

*Fundamental Neuroscience* ch. 17.
- **Neuromuscular junction** (best understood): motor nerves release **agrin**, which acts through **LRP4–MuSK** to cluster acetylcholine receptors via **rapsyn**; the muscle provides retrograde signals organizing the nerve terminal; the basal lamina holds organizers (laminin β2).
- **CNS synapses**: trans-synaptic **adhesion and organizer molecules**: **neurexins** (presynaptic) bind **neuroligins** (postsynaptic); also SynCAMs, LRRTMs, cadherins, ephrins. Postsynaptic scaffolds (**PSD-95**) anchor receptors; **gephyrin** at inhibitory synapses.
- **Astrocytes** secrete factors (thrombospondins) promoting synaptogenesis.
- Excitatory vs inhibitory synapse identity is specified by matching molecules.
- Clinical: neurexin/neuroligin/SHANK mutations are associated with **autism** and schizophrenia; myasthenia gravis antibodies can target MuSK.

?recall What clusters acetylcholine receptors at the developing NMJ?
= Nerve-derived agrin acting through the LRP4–MuSK receptor complex and the scaffold rapsyn.

?explain Why are neurexin and neuroligin genes implicated in autism?
= They form trans-synaptic bridges that organize and specify synapses; mutations disrupt synapse formation and the excitatory–inhibitory balance.

# Programmed cell death and neurotrophins {#cell-death}
group: development
tags: development, apoptosis
source: squire
requires: synapse-formation, neuroscience-1/regeneration

*Fundamental Neuroscience* ch. 18.
- About **half** of many neuronal populations die during normal development.
- **Neurotrophic hypothesis** (Levi-Montalcini, Hamburger): targets make limited survival factors; neurons compete, and those failing to get enough die — matching neuron numbers to target size (removing a limb bud increases motor neuron death; adding one reduces it).
- **Neurotrophins**: NGF (TrkA), BDNF and NT-4 (TrkB), NT-3 (TrkC); **p75** receptor can promote death (especially with proneurotrophins). Trk signalling → PI3K–Akt (survival), MAPK (growth), PLCγ.
- **Apoptosis** machinery: Bcl-2 family (Bax promotes, Bcl-2 inhibits), cytochrome c release, **caspases** (caspase-3 executes); orderly, without inflammation — unlike necrosis.
- Relevance: neurodegeneration and injury involve reactivated apoptotic pathways; trophic factors are therapeutic candidates.

?recall What is the neurotrophic hypothesis?
= Neurons compete for limited target-derived survival factors, and those that don't receive enough die, matching neuron numbers to their targets.

?compare Apoptosis versus necrosis?
= Apoptosis is programmed, caspase-mediated, orderly cell death without inflammation; necrosis is uncontrolled swelling and rupture after injury, causing inflammation.

# Synapse elimination and activity-dependent refinement {#synapse-elimination}
group: development
tags: development, plasticity
source: squire
requires: cell-death

*Fundamental Neuroscience* ch. 19. Early wiring is exuberant; activity prunes it.
- **NMJ**: at birth each muscle fibre receives several motor axons; within weeks all but one withdraw (**polyneuronal → mononeuronal innervation**), through competition based on relative activity.
- **Climbing fibres** to Purkinje cells: many → one.
- **Visual system**: before eye opening, **retinal waves** of spontaneous activity refine eye-specific layers in the LGN; Hebbian rules ("fire together, wire together") stabilize correlated inputs and weaken uncorrelated ones.
- **Microglia** and the **complement** system (C1q, C3) tag weak synapses for engulfment; astrocytes also prune.
- Human synapse density peaks in childhood and is pruned through adolescence (prefrontal last); excessive pruning is hypothesized in schizophrenia.

?explain How does correlated activity refine connections?
= Inputs whose activity correlates with the postsynaptic cell's firing are strengthened and stabilized, while uncorrelated inputs weaken and are eliminated (Hebbian competition).

?recall Which immune molecules and cells help prune synapses?
= Complement proteins (C1q, C3) tag synapses and microglia engulf them.

# Dendritic development and spines {#dendrite-development}
group: development
tags: development, dendrites
source: squire
requires: synapse-elimination

*Fundamental Neuroscience* ch. 20.
- Dendrites grow by branch addition and retraction; **intrinsic programmes** (transcription factors) set cell-type-specific shapes (Purkinje fan, pyramidal apical/basal trees).
- **Extrinsic** factors: neurotrophins (BDNF), Semaphorin 3A (orients apical dendrites toward the pia), activity and Ca²⁺ signalling (CaMKs, Rho GTPases controlling actin).
- **Self-avoidance** (Dscam, protocadherins) spreads branches without overlap; **tiling** divides territory between same-type neurons.
- **Dendritic spines** (actin-rich protrusions) host most excitatory synapses; they turn over with experience and enlarge with LTP.
- **Disorders**: abnormal spines in **fragile X syndrome** (many long immature spines), Down syndrome, Rett syndrome (MECP2).

?recall Which molecules let a neuron's dendrites avoid each other?
= Self-avoidance molecules such as Dscam (in flies) and clustered protocadherins (in mammals).

?apply What spine abnormality characterizes fragile X syndrome?
= An excess of long, thin, immature dendritic spines.

# Sensitive and critical periods {#critical-periods}
group: development
tags: plasticity, development
source: squire
requires: dendrite-development, neuroscience-2/visual-cortex

*Fundamental Neuroscience* ch. 21: early experience shapes circuits during **sensitive periods**.
- **Hubel & Wiesel**: closing one eye in kittens during the critical period shifts **ocular dominance** toward the open eye and causes lasting deficits; the same closure in adults does little. Human parallel: **amblyopia** from untreated strabismus or cataract — treat early (patching the good eye).
- **Mechanisms**: competition between inputs; opening requires maturation of **parvalbumin (PV) GABAergic interneurons** (benzodiazepines can open it early); closing involves **perineuronal nets**, myelin-associated inhibitors (Nogo) and Lynx1.
- Plasticity can be reopened in adults experimentally (chondroitinase digests perineuronal nets, fluoxetine, environmental enrichment).
- Other sensitive periods: **birdsong** learning, **language** (phoneme discrimination narrows to native contrasts by ~10–12 months), **absolute pitch** (early musical training), barn owl auditory maps, attachment.

?recall What happens if one eye is deprived during the visual critical period?
= Cortical neurons shift their responses toward the open eye, and the deprived eye's acuity stays poor (amblyopia) even after it is reopened.

?explain What role do PV interneurons play in critical periods?
= Their maturation (and the resulting inhibitory balance) triggers the opening of the critical period; perineuronal nets forming around them help close it.
