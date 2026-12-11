---
id: biology-2
title: Biology 2: Cell & Molecular Biology
subject: Biology
level: 2
start: paused
track: Biology · Level 2 · Cell & molecular biology
description: Inside the cell in depth — thermodynamics of life, enzyme kinetics, membrane potentials, signalling, the cytoskeleton, protein trafficking, cell-cycle control, DNA repair and the molecular machinery of gene expression. Follows Alberts' Molecular Biology of the Cell, MIT 7.05/7.06 and OpenStax.
---

## Resources
- mboc | [Molecular Biology of the Cell (NCBI Bookshelf, 4th ed.)](https://www.ncbi.nlm.nih.gov/books/NBK21054/) | Alberts et al. | book
- mit706 | [MIT 7.013 Introductory Biology](https://ocw.mit.edu/courses/7-013-introductory-biology-spring-2018/) | MIT OpenCourseWare | course
- mit705 | [MIT 7.05 General Biochemistry](https://ocw.mit.edu/courses/7-05-general-biochemistry-spring-2020/) | MIT OpenCourseWare | course
- osbio2 | [OpenStax Biology 2e](https://openstax.org/details/books/biology-2e) | Open textbook | book
- ibio | [iBiology seminars](https://www.ibiology.org/) | iBiology | video

# Free energy and coupled reactions {#bioenergetics}
group: energy
tags: thermodynamics, metabolism
source: mit705
requires: biology-1/enzymes

A reaction is spontaneous when **ΔG < 0** (exergonic). ΔG = ΔH − TΔS. The actual ΔG depends on concentrations: **ΔG = ΔG°′ + RT ln Q**, so a reaction with positive ΔG°′ can still run forward if products are kept low.

Cells drive **endergonic** reactions by **coupling** them to exergonic ones, mostly **ATP hydrolysis** (ΔG°′ ≈ −30.5 kJ/mol; ≈ −50 kJ/mol under cellular conditions). Coupling works through shared intermediates, often a **phosphorylated** substrate: e.g. glutamate + ATP → glutamyl-phosphate, then + NH₃ → glutamine.

ATP is a good currency because its hydrolysis is strongly favourable but **kinetically stable** without an enzyme, and the cell keeps the ATP/ADP ratio far from equilibrium.

?pretest A reaction has ΔG°′ = +10 kJ/mol. Can it ever run forward in a cell?
= Yes. Actual ΔG = ΔG°′ + RT ln Q; keeping products low (small Q) or coupling it to ATP hydrolysis makes ΔG negative.

?recall What sign of ΔG means a reaction is spontaneous, and does that tell you how fast it goes?
= Negative ΔG means spontaneous (exergonic). It says nothing about rate; that depends on activation energy, which enzymes lower.

?explain How does ATP "power" an unfavourable reaction?
= Through coupling: ATP transfers a phosphate to a reactant, making a high-energy intermediate, so the sum of the two steps has negative ΔG.

# Enzyme kinetics: Michaelis–Menten {#enzyme-kinetics}
group: energy
tags: enzymes, kinetics
source: mit705
requires: bioenergetics

For E + S ⇌ ES → E + P, the initial rate is **v = Vmax[S] / (Km + [S])**.

- **Vmax**: rate when the enzyme is saturated. Vmax = kcat·[E]total.
- **Km**: [S] at half Vmax. A rough inverse measure of affinity (low Km = binds at low [S]).
- **kcat** (turnover number): substrates converted per enzyme per second. **kcat/Km** measures catalytic efficiency; the diffusion limit is ~10⁸–10⁹ M⁻¹s⁻¹.

Inhibitors on a **Lineweaver–Burk** (1/v vs 1/[S]) plot:
- **Competitive**: Km ↑, Vmax unchanged (lines meet on the y-axis).
- **Noncompetitive** (pure): Vmax ↓, Km unchanged (lines meet on the x-axis).
- **Uncompetitive** (binds ES only): both Km and Vmax ↓ (parallel lines).

?recall What does Km mean operationally?
= The substrate concentration at which the reaction runs at half its maximum rate.

?apply An enzyme has Km = 2 mM. At [S] = 2 mM and [S] = 18 mM, what fraction of Vmax is reached?
= At 2 mM: 2/(2+2) = 50%. At 18 mM: 18/(18+2) = 90%.

?compare How do competitive and uncompetitive inhibitors change Km and Vmax?
= Competitive: apparent Km rises, Vmax unchanged (enough substrate wins). Uncompetitive: both apparent Km and Vmax fall, because the inhibitor traps the ES complex.

# Allosteric regulation and metabolic control {#allostery}
group: energy
tags: enzymes, regulation
source: mboc
requires: enzyme-kinetics

Many control enzymes are **allosteric**: binding at one site changes activity at another. They often have multiple subunits and show **cooperativity**, giving a **sigmoidal** v vs [S] curve instead of a hyperbola (switch-like behaviour).

Control strategies:
- **Feedback inhibition**: the end product inhibits the first committed step (e.g. CTP inhibits aspartate transcarbamoylase).
- **Covalent modification**: phosphorylation by kinases, removal by phosphatases.
- **Proteolytic activation**: zymogens (trypsinogen → trypsin).
- **Changing enzyme amount**: transcription and degradation.

Glycolysis is controlled at **phosphofructokinase-1 (PFK-1)**: inhibited by ATP and citrate, activated by AMP and fructose-2,6-bisphosphate.

?recall Why do allosteric enzymes give a sigmoidal curve?
= Cooperative binding: substrate binding to one subunit increases affinity in the others, so activity switches on steeply over a narrow range of [S].

?apply High ATP inhibits PFK-1. Explain why this makes physiological sense.
= High ATP means energy is plentiful, so slowing glycolysis avoids burning glucose that isn't needed. AMP (low energy) does the reverse.

# Glycolysis and gluconeogenesis in detail {#glycolysis-detail}
group: metabolism
tags: metabolism
source: mit705
requires: biology-1/respiration, allostery

**Glycolysis** has an investment phase (2 ATP spent: hexokinase, PFK-1) and a payoff phase (4 ATP + 2 NADH). Three **irreversible** steps are the control points: **hexokinase**, **PFK-1**, **pyruvate kinase**.

**Gluconeogenesis** (liver, kidney) makes glucose from lactate, amino acids and glycerol. It reverses glycolysis except at those three steps, which it bypasses:
- pyruvate → oxaloacetate (**pyruvate carboxylase**) → PEP (**PEPCK**)
- fructose-1,6-bisphosphate → F6P (**fructose-1,6-bisphosphatase**)
- glucose-6-phosphate → glucose (**glucose-6-phosphatase**)

The two pathways are **reciprocally regulated** (F2,6BP activates PFK-1 and inhibits FBPase-1), avoiding a futile cycle. Insulin favours glycolysis; glucagon favours gluconeogenesis. The **Cori cycle** sends muscle lactate to the liver to be remade into glucose.

?recall Name the three irreversible steps of glycolysis.
= Hexokinase (glucose → G6P), phosphofructokinase-1 (F6P → F1,6BP), pyruvate kinase (PEP → pyruvate).

?explain Why must gluconeogenesis use different enzymes at three steps?
= Those glycolytic steps are strongly exergonic and effectively irreversible, so separate enzymes with their own favourable reactions are needed. Separate enzymes also allow independent regulation.

?apply What is the Cori cycle and why is it useful during sprinting?
= Muscle makes lactate anaerobically; the liver converts it back to glucose (spending ATP) and returns it to muscle, shifting metabolic cost to the liver and preventing lactate build-up.

# Oxidative phosphorylation and chemiosmosis {#chemiosmosis}
group: metabolism
tags: metabolism, mitochondria
source: mboc
requires: biology-1/respiration, bioenergetics

The electron transport chain (Complexes I–IV, ubiquinone, cytochrome c) passes electrons from NADH/FADH₂ down a **redox potential gradient** to O₂. Complexes I, III and IV pump protons into the intermembrane space, creating a **proton-motive force** (ΔpH + membrane potential).

**ATP synthase** is a rotary motor: H⁺ flowing through F₀ spins it, and conformational changes in F₁ (binding-change mechanism) make ATP. Roughly **2.5 ATP per NADH** and **1.5 per FADH₂**.

- **Uncouplers** (DNP, the protein UCP1 in brown fat) let protons leak back, releasing energy as **heat**.
- **Inhibitors**: rotenone (Complex I), antimycin A (III), cyanide and CO (IV), oligomycin (ATP synthase).

?recall What is the proton-motive force made of?
= A pH gradient (more H⁺ outside the matrix) plus an electrical potential across the inner membrane (matrix negative).

?apply What happens to O₂ consumption and ATP synthesis when an uncoupler is added?
= O₂ consumption rises (the chain runs freely with no back-pressure) while ATP synthesis falls; the energy is released as heat.

?compare Why does FADH₂ yield fewer ATP than NADH?
= FADH₂ feeds electrons in at Complex II (via ubiquinone), bypassing Complex I's proton pumping, so fewer protons are pumped per electron pair.

# Lipid and amino acid metabolism {#lipid-aa-metabolism}
group: metabolism
tags: metabolism
source: mit705
requires: glycolysis-detail, chemiosmosis

- **β-oxidation** (mitochondrial matrix) cuts fatty acids two carbons at a time into **acetyl-CoA**, making NADH and FADH₂. Long chains enter via the **carnitine shuttle**. Palmitate (C16) yields ~106 ATP.
- **Fatty acid synthesis** (cytosol) builds from acetyl-CoA using **malonyl-CoA** (acetyl-CoA carboxylase, the regulated step) and NADPH. Malonyl-CoA blocks carnitine transport, so synthesis and oxidation don't run together.
- **Ketone bodies** (acetoacetate, β-hydroxybutyrate) are made in the liver during fasting from excess acetyl-CoA and fuel brain and muscle.
- **Amino acids**: amino groups are removed by **transamination**; nitrogen is excreted via the **urea cycle** (liver). Carbon skeletons become pyruvate, Krebs intermediates (glucogenic) or acetyl-CoA (ketogenic).

?recall Why can't fatty acids be converted to glucose in humans?
= Fatty acids yield acetyl-CoA, and pyruvate → acetyl-CoA is irreversible; acetyl-CoA's two carbons are lost as CO₂ in the Krebs cycle, giving no net oxaloacetate for gluconeogenesis.

?explain Why does uncontrolled type 1 diabetes cause ketoacidosis?
= Without insulin, cells act as if starving: fat is broken down heavily, the liver overproduces acetyl-CoA beyond Krebs capacity, and it makes ketone bodies, which are acids.

# Membrane potential and ion gradients {#membrane-potential}
group: membranes
tags: membranes, physiology
source: mboc
requires: biology-1/membranes

Cells keep K⁺ high inside and Na⁺, Cl⁻, Ca²⁺ high outside. The resting membrane potential (typically −60 to −80 mV) arises mainly because the membrane is most permeable to **K⁺**, which leaks out until the electrical pull balances the concentration push.

- **Nernst equation** (one ion): E = (RT/zF) ln([out]/[in]) ≈ **61.5 mV · log₁₀([out]/[in])** at 37 °C for z = +1. E_K ≈ −90 mV, E_Na ≈ +60 mV.
- **Goldman–Hodgkin–Katz**: the resting potential is a permeability-weighted mix of ion equilibrium potentials.

The Na⁺/K⁺-ATPase maintains the gradients (and contributes a few mV directly, being electrogenic). The gradients power **secondary active transport** (e.g. SGLT1 co-transports glucose with Na⁺).

?apply [K⁺] is 5 mM outside and 140 mM inside. Estimate E_K at 37 °C.
= 61.5 × log₁₀(5/140) = 61.5 × (−1.45) ≈ −89 mV.

?explain Why is the resting potential close to E_K rather than E_Na?
= At rest the membrane is far more permeable to K⁺ (leak channels) than Na⁺, and the potential is pulled toward the equilibrium potential of the most permeable ion.

?recall What is secondary active transport? Give an example.
= Moving a solute against its gradient by coupling it to an ion flowing down its gradient (created by a primary pump). Example: SGLT1 carries glucose into intestinal cells with Na⁺.

# Membrane proteins and channels {#membrane-proteins}
group: membranes
tags: membranes, proteins
source: mit706
requires: membrane-potential

- **Integral proteins** span the bilayer, usually as α-helices of ~20 hydrophobic residues (or β-barrels in mitochondria and bacteria). **Peripheral proteins** attach to surfaces.
- **Channels** form pores: fast (up to 10⁸ ions/s), selective, and **gated** by voltage, ligands or mechanical force. The K⁺ channel selectivity filter strips hydration from K⁺ but is too large to do so for smaller Na⁺.
- **Transporters/carriers** bind and change shape (alternating access): slower, and can couple solutes (symport, antiport).
- **Aquaporins** conduct water rapidly.

Membrane **lipid rafts** (cholesterol and sphingolipids) cluster signalling proteins; lipids flip-flop rarely without **flippases**, so the two leaflets differ (phosphatidylserine faces inward; exposure signals apoptosis).

?compare Channels versus carriers?
= Channels open a continuous pore, are very fast and move ions down gradients. Carriers bind solutes and change conformation, are much slower, and can couple transport to other gradients.

?explain How can the K⁺ channel be selective for K⁺ over the smaller Na⁺?
= The filter's carbonyl oxygens exactly replace the water shell around K⁺; Na⁺ is too small to contact them all, so shedding its water is energetically unfavourable.

# Protein sorting and the secretory pathway {#protein-sorting}
group: trafficking
tags: trafficking, organelles
source: mboc
requires: biology-1/organelles, membrane-proteins

Proteins are routed by **signal sequences**:
- An N-terminal **ER signal peptide** is recognized by the **signal recognition particle (SRP)**, which brings the ribosome to the ER translocon (co-translational import).
- In the ER: folding with chaperones (BiP), disulfide bonds, **N-linked glycosylation**. Misfolded proteins are retro-translocated and degraded (**ERAD**); overload triggers the **unfolded protein response**.
- **KDEL** returns ER residents from the Golgi. **Mannose-6-phosphate** tags lysosomal enzymes.
- Nuclear proteins carry a **nuclear localization signal** (imported by importins through nuclear pores); mitochondrial proteins an amphipathic N-terminal presequence (TOM/TIM complexes).

Vesicles: **COPII** (ER → Golgi), **COPI** (retrograde), **clathrin** (plasma membrane and trans-Golgi). **Rab** GTPases and **SNAREs** ensure the right vesicle fuses with the right target.

?recall What targets a protein to the ER, and what recognizes it?
= An N-terminal hydrophobic signal peptide, recognized by the signal recognition particle as it emerges from the ribosome.

?apply In I-cell disease, lysosomal enzymes are secreted into the blood instead of reaching lysosomes. Which tag is missing?
= Mannose-6-phosphate (the phosphotransferase that adds it is defective), so the enzymes aren't sorted to lysosomes.

?explain What do SNAREs do?
= v-SNAREs on vesicles pair with matching t-SNAREs on target membranes, zipping them together to drive fusion and adding specificity.

# Endocytosis and protein degradation {#endocytosis-degradation}
group: trafficking
tags: trafficking
source: mit706
requires: protein-sorting

- **Receptor-mediated endocytosis**: ligands (e.g. LDL) bind receptors that cluster in **clathrin-coated pits**; dynamin pinches off the vesicle, which goes to **early endosomes** (acidic: ligands dissociate, receptors recycle) then **lysosomes**. Defective LDL receptors cause **familial hypercholesterolemia**.
- **Phagocytosis** (large particles, by macrophages) and **pinocytosis** (fluid).
- **Ubiquitin–proteasome system**: chains of ubiquitin (added by E1 → E2 → **E3 ligase**, which gives specificity) mark proteins for the **26S proteasome**. Controls cyclins, misfolded proteins, signalling.
- **Autophagy**: double-membrane autophagosomes engulf organelles or cytosol and fuse with lysosomes; increased by starvation (mTOR inhibition).

?recall What gives the ubiquitin system its specificity?
= E3 ubiquitin ligases, hundreds of which each recognize particular substrates.

?apply Patients with defective LDL receptors have very high blood cholesterol. Why?
= LDL can't be taken up by receptor-mediated endocytosis into liver cells, so it stays in the blood; the cells also sense low internal cholesterol and keep making more.

# The cytoskeleton and motor proteins {#cytoskeleton}
group: structure
tags: cytoskeleton
source: mboc
requires: biology-1/organelles

| Filament | Subunit | Size | Roles |
|---|---|---|---|
| Microfilaments | actin | ~7 nm | cell shape, cortex, migration, muscle contraction, cytokinesis |
| Intermediate filaments | keratins, vimentin, lamins, neurofilaments | ~10 nm | mechanical strength; nuclear lamina |
| Microtubules | α/β-tubulin | ~25 nm | tracks for transport, mitotic spindle, cilia and flagella |

Actin and microtubules are **polar** and **dynamic**: subunits add faster at the **plus end**. Microtubules show **dynamic instability** (growing and shrinking), set by GTP-tubulin caps. **Motors**: **myosin** walks on actin; **kinesin** goes toward microtubule plus ends (usually outward), **dynein** toward minus ends (inward, and beats cilia).

Drugs: taxol stabilizes microtubules; colchicine and vinca alkaloids block polymerization (both arrest mitosis).

?recall Which motor carries cargo toward the cell periphery along microtubules, and which toward the centre?
= Kinesin moves toward plus ends (periphery); dynein moves toward minus ends (centre, near the centrosome).

?apply Why are taxol and vincristine useful against cancer?
= Both disrupt microtubule dynamics (taxol freezes them, vincristine prevents assembly), so the mitotic spindle can't function and dividing cells arrest.

# Cell junctions and the extracellular matrix {#junctions}
group: structure
tags: tissues
source: mit706
requires: cytoskeleton

- **Tight junctions** (claudins, occludin) seal neighbouring epithelial cells, blocking paracellular leakage and keeping apical and basolateral membranes distinct.
- **Adherens junctions** (cadherins + actin) and **desmosomes** (cadherins + intermediate filaments) link cells mechanically.
- **Hemidesmosomes** and **focal adhesions** (**integrins**) attach cells to the extracellular matrix.
- **Gap junctions** (connexins) let ions and small molecules pass between cells (e.g. electrical coupling of heart muscle).

The **ECM**: collagen (tensile strength; needs vitamin C for hydroxylation, so deficiency causes scurvy), elastin, proteoglycans (resist compression), fibronectin and laminin (adhesion). The **basal lamina** underlies epithelia.

?recall Which junction lets ions pass directly between cells, and where is it critical?
= Gap junctions (connexins); critical for coordinated contraction in heart muscle and for electrical synapses.

?explain Why does vitamin C deficiency cause bleeding gums and poor wound healing?
= Vitamin C is a cofactor for the enzymes that hydroxylate proline and lysine in collagen; without it collagen triple helices are unstable and connective tissue weakens (scurvy).

# Cell signalling principles {#signalling}
group: signalling
tags: signalling
source: mboc
requires: membrane-proteins

Signals act over different ranges: **endocrine** (blood), **paracrine** (nearby), **autocrine** (self), **juxtacrine** (contact). Hydrophobic signals (steroids, thyroid hormone, NO) cross the membrane and bind **intracellular receptors**; hydrophilic ones bind **cell-surface receptors**:

1. **Ion-channel-coupled** (e.g. nicotinic acetylcholine receptor).
2. **G-protein-coupled receptors (GPCRs)**: seven transmembrane helices; the largest family and ~1/3 of drug targets.
3. **Enzyme-coupled**, especially **receptor tyrosine kinases (RTKs)**.

Signalling pathways **amplify** (one receptor → many second messengers), **integrate** inputs, and **adapt** (desensitize). Molecular switches: **phosphorylation** and **GTP-binding proteins** (on with GTP, off when they hydrolyse it).

?recall Why do steroid hormones use intracellular receptors while peptide hormones use surface receptors?
= Steroids are lipid-soluble and cross the membrane; peptides are hydrophilic and can't, so they must bind receptors on the surface.

?explain How does a G protein act as a switch?
= Bound to GTP it is active; its own GTPase activity hydrolyses GTP to GDP, switching it off. GEFs turn it on (swap GDP for GTP); GAPs speed turning off.

# GPCRs and second messengers {#gpcr}
group: signalling
tags: signalling
source: mit706
requires: signalling

Ligand-bound GPCR acts as a GEF for a heterotrimeric G protein (αβγ); **Gα-GTP** separates and acts:

- **Gs** → adenylyl cyclase ↑ → **cAMP** → **protein kinase A (PKA)**. Example: adrenaline (β-receptors) → glycogen breakdown, faster heart.
- **Gi** → adenylyl cyclase ↓.
- **Gq** → **phospholipase C** → PIP₂ split into **IP₃** (releases Ca²⁺ from ER) and **DAG** (with Ca²⁺ activates **PKC**).

Termination: GTP hydrolysis, **phosphodiesterases** break down cAMP (caffeine inhibits them), GPCR kinases + **arrestin** desensitize receptors. Cholera toxin locks Gs on (constant cAMP → massive Cl⁻ and water secretion, diarrhea); pertussis toxin locks Gi off.

?recall What two second messengers come from PIP₂ cleavage, and what does each do?
= IP₃ opens Ca²⁺ channels in the ER; DAG stays in the membrane and, with Ca²⁺, activates protein kinase C.

?apply Explain the watery diarrhea of cholera at the molecular level.
= Cholera toxin ADP-ribosylates Gαs, blocking its GTPase, so it stays active; cAMP rises in intestinal cells, PKA opens CFTR Cl⁻ channels, and water follows the secreted salt.

# Receptor tyrosine kinases and Ras–MAPK {#rtk}
group: signalling
tags: signalling, cancer
source: mboc
requires: signalling

Growth factors (EGF, PDGF, insulin) bind **RTKs**, which **dimerize** and **autophosphorylate** tyrosines. Phosphotyrosines dock proteins with **SH2 domains**:

- **Grb2–SOS** activates **Ras** (a small GTPase) → **Raf → MEK → ERK** kinase cascade (MAPK) → transcription factors → proliferation.
- **PI3K → Akt → mTOR**: survival, growth, metabolism (insulin's glucose uptake via GLUT4).

**Ras** is mutated in ~25% of human cancers, usually locking it in the GTP-bound "on" state. Targeted drugs: imatinib (BCR-ABL kinase), trastuzumab (HER2 antibody), EGFR inhibitors.

?recall Outline the Ras–MAPK cascade from receptor to nucleus.
= Ligand → RTK dimerization and autophosphorylation → Grb2 → SOS (GEF) → Ras-GTP → Raf → MEK → ERK → enters nucleus, phosphorylates transcription factors.

?explain Why are oncogenic Ras mutations often in its GTPase activity?
= If Ras can't hydrolyse GTP, it stays active, sending a continuous growth signal even without growth factor.

# Cell-cycle control {#cell-cycle-control}
group: cycle
tags: cell cycle, cancer
source: mboc
requires: biology-1/mitosis, rtk

The cycle is driven by **cyclin-dependent kinases (Cdks)**, active only with their **cyclin** partner. Cyclin levels rise and fall; degradation by ubiquitin ligases resets the cycle:
- **G1/S**: cyclin D–Cdk4/6 phosphorylates **Rb**, releasing **E2F** to transcribe S-phase genes (the **restriction point**: after it, the cell is committed).
- **S**: cyclin A–Cdk2 triggers replication once per cycle.
- **M**: cyclin B–Cdk1 (MPF) drives mitosis. The **APC/C** ubiquitin ligase destroys securin (releasing separase to cut cohesin) and cyclin B to exit mitosis.

Checkpoints: **DNA damage** (ATM/ATR → **p53** → p21 Cdk inhibitor, arrest or apoptosis); **spindle assembly checkpoint** (blocks APC/C until all kinetochores attach).

?recall What does Rb do, and how is it switched off?
= Unphosphorylated Rb binds E2F and blocks S-phase gene transcription. Cyclin D–Cdk4/6 (then cyclin E–Cdk2) phosphorylates Rb, releasing E2F.

?explain Why is p53 called "the guardian of the genome"?
= DNA damage activates p53, which induces p21 to halt the cycle for repair, and triggers apoptosis if damage is severe, preventing damaged cells from dividing.

?apply What does the spindle assembly checkpoint prevent?
= Anaphase starting before every chromosome is attached to both spindle poles, which would cause chromosome mis-segregation (aneuploidy).

# Apoptosis {#apoptosis}
group: cycle
tags: cell death
source: mit706
requires: cell-cycle-control

**Apoptosis** is programmed, tidy cell death carried out by **caspases** (cysteine proteases activated in a cascade). The cell shrinks, chromatin condenses, DNA is cut into nucleosome-size fragments, and blebs are eaten by phagocytes **without inflammation** (phosphatidylserine on the outside is the "eat me" signal).

- **Intrinsic (mitochondrial) pathway**: stress or DNA damage → pro-apoptotic **Bax/Bak** permeabilize the outer mitochondrial membrane → **cytochrome c** released → apoptosome → caspase-9 → caspase-3. **Bcl-2** blocks this.
- **Extrinsic pathway**: death ligands (FasL, TNF) bind death receptors → caspase-8.

Contrast **necrosis**: swelling, membrane rupture, contents spill and cause inflammation. Uses of apoptosis: sculpting fingers, removing self-reactive lymphocytes, eliminating damaged cells.

?compare Apoptosis versus necrosis?
= Apoptosis: regulated, energy-requiring, cell shrinks and is cleanly engulfed, no inflammation. Necrosis: uncontrolled, cell swells and bursts, causing inflammation.

?apply Follicular lymphoma has a translocation that overexpresses Bcl-2. How does that promote cancer?
= Bcl-2 blocks the intrinsic pathway, so cells that should die survive and accumulate further mutations.

# Chromatin structure {#chromatin}
group: genome
tags: chromatin, epigenetics
source: mboc
requires: biology-1/gene-regulation

DNA wraps ~147 bp around a **histone octamer** (H2A, H2B, H3, H4 ×2) to form a **nucleosome**; H1 links them. Further folding gives chromatin fibres, loops (held by **cohesin** and **CTCF** into topologically associating domains), and chromosome territories.

- **Euchromatin**: open, transcriptionally active. **Heterochromatin**: compact, silent (centromeres, telomeres, inactive X).
- **Histone code**: acetylation (by HATs; removed by HDACs) loosens chromatin and activates; H3K4me3 marks active promoters; H3K9me3 and H3K27me3 mark repression.
- **DNA methylation** at CpG sites (by DNMTs) silences genes; maintained through replication. Underlies **genomic imprinting** and X inactivation.
- **Chromatin remodelers** (SWI/SNF) slide or evict nucleosomes using ATP.

?recall What does histone acetylation do to chromatin and transcription?
= Neutralizes lysine positive charges, loosening histone–DNA contacts; chromatin opens and transcription is generally activated.

?explain How can gene silencing be inherited through cell division without changing the DNA sequence?
= Maintenance DNA methyltransferase (DNMT1) copies methylation onto the new strand at hemimethylated CpGs, and histone marks are re-established by readers that recruit writers.

# DNA replication machinery and telomeres {#replication-detail}
group: genome
tags: dna, replication
source: mit706
requires: biology-1/dna, chromatin

Replication begins at many **origins** (eukaryotes), licensed in G1 by loading **MCM helicase** (via ORC, Cdc6, Cdt1); firing in S phase by Cdk and DDK. Licensing can happen only once per cycle, preventing re-replication.

Key proteins: **helicase**, **single-strand binding proteins/RPA**, **topoisomerases** (relieve supercoiling; targets of antibiotics like ciprofloxacin and anticancer drugs like etoposide), **primase**, **sliding clamp (PCNA)** for processivity, polymerases δ (lagging) and ε (leading), **RNase H/FEN1** to remove primers, **ligase**.

**Telomeres**: linear chromosomes shorten each round (the end-replication problem). **Telomerase**, a reverse transcriptase carrying its own RNA template, extends the 3′ overhang with TTAGGG repeats. Active in stem and germ cells and in ~90% of cancers.

?recall Why do linear chromosomes shorten with each replication?
= The lagging strand can't be completed at the very end: once the last RNA primer is removed there is no upstream 3′-OH to fill the gap.

?explain How does the cell make sure DNA is replicated exactly once per cycle?
= Origins are licensed (MCM loaded) only in G1 when Cdk activity is low; in S phase high Cdk both fires origins and blocks new licensing.

# DNA damage and repair {#dna-repair}
group: genome
tags: dna, repair, cancer
source: mboc
requires: replication-detail

| Damage | Repair pathway | Disease if defective |
|---|---|---|
| Single wrong base after replication | **Mismatch repair** (MutS/MutL) | Lynch syndrome (hereditary colon cancer) |
| Small base lesions (deamination, oxidation) | **Base excision repair** (glycosylase, AP endonuclease) | |
| Bulky lesions, UV thymine dimers | **Nucleotide excision repair** | Xeroderma pigmentosum |
| Double-strand breaks | **Homologous recombination** (S/G2, accurate, uses sister) or **non-homologous end joining** (error-prone) | BRCA1/2 (breast, ovarian cancer) |

**PARP inhibitors** kill BRCA-deficient tumour cells: blocking a second repair route is lethal only to cells already missing HR (**synthetic lethality**).

?apply A patient has many skin cancers at a young age after mild sun exposure. Which repair pathway is likely defective?
= Nucleotide excision repair, which removes UV-induced pyrimidine dimers (xeroderma pigmentosum).

?compare Homologous recombination versus non-homologous end joining?
= HR uses the sister chromatid as a template, so it is accurate but limited to S/G2. NHEJ ligates broken ends directly, works anytime, but can lose or add bases.

?explain What is synthetic lethality, and how do PARP inhibitors exploit it?
= Losing either of two genes is survivable but losing both kills the cell. BRCA-mutant tumours lack HR; blocking PARP (single-strand break repair) creates breaks they can't fix, while normal cells still have HR.

# Transcription in eukaryotes {#transcription-detail}
group: expression
tags: transcription
source: mit706
requires: biology-1/central-dogma, chromatin

Eukaryotes have three RNA polymerases: **Pol I** (rRNA), **Pol II** (mRNA, most miRNAs), **Pol III** (tRNA, 5S rRNA). Pol II needs **general transcription factors**: TFIID (with **TBP** binding the **TATA box**), TFIIH (helicase; phosphorylates the Pol II C-terminal domain to start elongation).

Regulation: **enhancers** bound by activators (sometimes far from the gene) loop to the promoter via **Mediator**; **silencers** bind repressors. Activators recruit coactivators (HATs, remodelers).

Processing (coupled to transcription via the CTD): **5′ cap** (7-methylguanosine; ribosome binding, protection), **splicing** by the **spliceosome** (snRNPs recognize GU…AG and the branch point A, forming a lariat), **3′ cleavage and poly-A tail** (after AAUAAA). **Alternative splicing** lets ~20,000 genes make many more proteins.

?recall Which RNA polymerase makes mRNA, and what is TBP's role?
= RNA polymerase II. TBP (TATA-binding protein, part of TFIID) binds the TATA box and nucleates assembly of the pre-initiation complex.

?explain How can an enhancer 50 kb away regulate a gene?
= The DNA loops so the activator bound at the enhancer contacts the promoter's machinery, via Mediator and cohesin-mediated loops within the same domain.

?apply A mutation changes the GU at the start of an intron. What might happen to the protein?
= The 5′ splice site is lost, so the intron may be retained or a cryptic site used; this often introduces premature stop codons or frameshifts.

# Translation and its control {#translation-detail}
group: expression
tags: translation
source: mboc
requires: transcription-detail

**Aminoacyl-tRNA synthetases** attach each amino acid to its tRNAs (with proofreading): the true "decoding" step. The ribosome (eukaryotic 80S = 40S + 60S; bacterial 70S = 30S + 50S) has **A, P, E sites**; the large-subunit **rRNA** catalyses peptide bond formation (a **ribozyme**).

- **Initiation** (eukaryotes): the cap-binding complex (eIF4F) recruits the 43S complex, which **scans** to the first AUG in good context (Kozak). Bacteria use a **Shine–Dalgarno** sequence.
- **Elongation**: EF-Tu/eEF1A brings aa-tRNAs; EF-G/eEF2 translocates (GTP-driven).
- **Termination**: release factors recognize stop codons.

Control: phosphorylation of **eIF2α** shuts down most translation under stress. **Nonsense-mediated decay** destroys mRNAs with premature stop codons. Antibiotics exploit bacterial ribosome differences: tetracycline (A site), aminoglycosides (misreading), macrolides (exit tunnel), chloramphenicol (peptidyl transferase).

?recall What actually catalyses peptide bond formation?
= The ribosomal RNA of the large subunit (the peptidyl transferase centre), making the ribosome a ribozyme.

?explain Why can antibiotics block bacterial translation without killing human cells?
= Bacterial 70S ribosomes differ structurally from eukaryotic 80S ribosomes, so drugs bind sites present only in bacteria (mitochondrial ribosomes, which resemble bacterial ones, explain some side effects).

# Non-coding RNA and RNA interference {#ncrna}
group: expression
tags: RNA, regulation
source: mit706
requires: translation-detail

Most of the genome is transcribed, much into **non-coding RNA**:
- **microRNAs** (~22 nt): processed by **Drosha** (nucleus) and **Dicer** (cytoplasm), loaded into **RISC** (Argonaute). Imperfect pairing to 3′ UTRs represses translation and destabilizes mRNA; each miRNA regulates hundreds of genes.
- **siRNAs**: perfect pairing → Argonaute cleaves the target. Basis of **RNAi** tools and drugs (e.g. patisiran for transthyretin amyloidosis).
- **lncRNAs**: e.g. **XIST** coats one X chromosome to inactivate it.
- **snRNAs** (splicing), **snoRNAs** (rRNA modification), **piRNAs** (silence transposons in germline).

?compare miRNA versus siRNA action?
= miRNAs pair imperfectly (seed region) with many targets and mostly repress translation and destabilize mRNA. siRNAs pair perfectly with one target and direct its cleavage.

?recall Which non-coding RNA inactivates the extra X chromosome in female mammals?
= XIST, a long non-coding RNA that coats the X it is transcribed from and recruits silencing complexes.

# Stem cells and differentiation {#stem-cells}
group: development
tags: development, stem cells
source: osbio2
requires: chromatin, signalling

**Stem cells** self-renew and differentiate. Potency: **totipotent** (zygote: all tissues including placenta) → **pluripotent** (embryonic stem cells, inner cell mass: all body tissues) → **multipotent** (hematopoietic stem cells: all blood cells) → unipotent.

Differentiation is driven by **transcription factor networks** and locked in by chromatin. **Induced pluripotent stem cells (iPSCs)**: four factors (Oct4, Sox2, Klf4, c-Myc; Yamanaka) reprogram adult cells to pluripotency.

Development uses a few conserved pathways: **Wnt**, **Hedgehog**, **Notch**, **TGF-β/BMP**, RTKs. **Morphogen gradients** give positional information; **Hox genes** specify segment identity along the body axis, arranged on chromosomes in the order they are expressed (colinearity).

?recall Distinguish totipotent, pluripotent and multipotent cells with an example each.
= Totipotent: zygote (embryo + placenta). Pluripotent: embryonic stem cells (all body cell types). Multipotent: hematopoietic stem cells (all blood cell types).

?explain What did Yamanaka's experiment show about differentiation?
= That it is reversible: four transcription factors can reset an adult cell's gene expression and chromatin to a pluripotent state.

# The molecular biology of cancer {#cancer-biology}
group: cycle
tags: cancer
source: mboc
requires: cell-cycle-control, dna-repair, apoptosis

Cancer results from accumulated mutations in:
- **Proto-oncogenes** → **oncogenes** (gain of function, dominant, one hit): Ras, Myc, HER2, BCR-ABL.
- **Tumour suppressors** (loss of function, recessive at the cell level, **two hits**; Knudson): Rb, p53, APC, BRCA1/2.
- **Caretaker** genes (DNA repair) raise the mutation rate.

**Hallmarks of cancer** (Hanahan & Weinberg): sustained proliferative signalling, evading growth suppressors, resisting cell death, replicative immortality (telomerase), angiogenesis, invasion and metastasis, reprogrammed metabolism (Warburg effect: aerobic glycolysis), evading immune destruction. Enabled by genome instability and tumour-promoting inflammation.

?explain Why does retinoblastoma run in families even though RB1 mutations are recessive at the cellular level?
= Affected families inherit one mutant copy in every cell, so only one more somatic "hit" is needed in any retinal cell, which is very likely; sporadic cases need two independent hits in the same cell.

?recall Name at least six hallmarks of cancer.
= Sustained proliferative signalling; evading growth suppressors; resisting cell death; replicative immortality; inducing angiogenesis; invasion and metastasis; deregulated metabolism; avoiding immune destruction.

?compare Oncogene versus tumour suppressor mutations?
= Oncogenes: gain-of-function, one mutant allele is enough (accelerator stuck on). Tumour suppressors: loss-of-function, usually both alleles must be lost (brakes removed).

# Viruses and molecular microbiology {#viruses}
group: microbes
tags: viruses, microbiology
source: osbio2
requires: translation-detail

Viruses are nucleic acid in a protein **capsid** (some with a lipid **envelope**). Genomes may be DNA or RNA, single- or double-stranded. Baltimore classes describe how each makes mRNA; e.g. (+)ssRNA genomes act directly as mRNA (poliovirus, coronaviruses); (−)ssRNA need their own polymerase (influenza); **retroviruses** (HIV) reverse-transcribe RNA into DNA that **integrates** into the host genome.

Cycles: **lytic** (replicate and burst the cell) and **lysogenic/latent** (genome lies dormant: phage λ, herpesviruses).

Bacteria share genes by **horizontal gene transfer**: **transformation** (uptake of DNA), **transduction** (by phage), **conjugation** (plasmids via pilus), spreading antibiotic resistance.

?recall What enzyme lets HIV make DNA from its RNA genome, and what makes it a drug target?
= Reverse transcriptase. Human cells don't normally need it, so inhibitors (e.g. nucleoside analogues like zidovudine) hit the virus selectively.

?compare Lytic versus lysogenic cycles?
= Lytic: the virus replicates immediately and lyses the cell. Lysogenic: the genome integrates (prophage) or stays latent, copied with the host, until induced into the lytic cycle.

?recall Name the three ways bacteria transfer genes horizontally.
= Transformation (taking up free DNA), transduction (DNA carried by a bacteriophage), conjugation (plasmid transfer through a pilus).
