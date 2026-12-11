---
id: biology-3
title: Biology 3: Genetics, Evolution & Ecology
subject: Biology
level: 3
start: paused
track: Biology · Level 3 · Upper-division genetics, evolution and ecology
description: Upper-division depth — linkage and mapping, quantitative and human genetics, genomics, population genetics theory, phylogenetics, molecular evolution, life-history and population ecology models, community and ecosystem ecology, and conservation. Follows MIT 7.03, Futuyma's Evolution and OpenStax.
---

## Resources
- mit703 | [MIT 7.03 Genetics](https://ocw.mit.edu/courses/7-03-genetics-fall-2004/) | MIT OpenCourseWare | course
- yale-eeb | [Yale EEB 122: Principles of Evolution, Ecology and Behavior](https://oyc.yale.edu/ecology-and-evolutionary-biology/eeb-122) | Open Yale Courses | course
- osbio3 | [OpenStax Biology 2e](https://openstax.org/details/books/biology-2e) | Open textbook | book
- nature-scitable | [Nature Education: Scitable](https://www.nature.com/scitable/) | Nature Education | notes
- ucmp | [Understanding Evolution](https://evolution.berkeley.edu/) | UC Museum of Paleontology | notes

# Linkage and recombination mapping {#linkage}
group: transmission
tags: genetics, mapping
source: mit703
requires: biology-1/mendel, biology-1/meiosis

Genes on the same chromosome are **linked** and violate independent assortment. Crossing over between them makes **recombinant** gametes; the **recombination frequency** (RF) = recombinants / total offspring.

- RF ≈ distance: **1% RF = 1 centimorgan (cM)**. RF tops out at **50%** (indistinguishable from unlinked).
- **Testcross** (AaBb × aabb) reveals gamete types directly. The two most common classes are parental; the two rarest (in a three-point cross) are **double crossovers**, which identify the **middle gene**.
- **Interference**: one crossover reduces the chance of another nearby. Coefficient of coincidence = observed DCO / expected DCO; interference = 1 − c.o.c.

?apply A testcross gives 420 AB, 410 ab, 85 Ab, 85 aB. What is the map distance between A and B?
= Recombinants = 85 + 85 = 170 of 1000 = 17%, so 17 cM.

?explain Why can't recombination frequency exceed 50%?
= With many crossovers between distant genes, even and odd numbers of crossovers become equally likely, so recombinant and parental gametes approach a 1:1 ratio, the same as unlinked genes.

?recall In a three-point testcross, how do you identify the gene order?
= Find the rarest classes (double crossovers); the gene whose allele is swapped relative to the parental combinations is the one in the middle.

# Pedigree analysis {#pedigrees}
group: transmission
tags: genetics, human genetics
source: mit703
requires: biology-1/mendel

Recognize patterns:
- **Autosomal dominant**: affected in every generation, affected × unaffected → ~1/2 affected, male-to-male transmission possible (Huntington's, Marfan).
- **Autosomal recessive**: skips generations, affected children of unaffected carriers, more likely with **consanguinity** (cystic fibrosis, sickle cell).
- **X-linked recessive**: mostly males, passed through carrier mothers, **no male-to-male transmission** (hemophilia A, Duchenne).
- **X-linked dominant**: affected father → all daughters, no sons (hypophosphatemic rickets).
- **Mitochondrial**: from the mother to all her children; variable severity (**heteroplasmy**).

Complications: **incomplete penetrance** (genotype without phenotype), **variable expressivity**, **anticipation** (trinucleotide repeat expansion: earlier, worse onset in later generations), **genomic imprinting** (Prader–Willi vs Angelman on 15q11–13).

?apply An affected father has all affected daughters and all unaffected sons. What inheritance pattern fits best?
= X-linked dominant: he gives his X to every daughter and his Y to every son.

?explain What is anticipation, and what mechanism causes it?
= A disease getting earlier onset or more severe in successive generations, caused by unstable trinucleotide repeats (e.g. CAG in Huntington's) expanding when transmitted.

?compare Prader–Willi versus Angelman syndrome?
= Both involve the same 15q11–13 region. Prader–Willi = loss of the paternally expressed genes (paternal deletion or maternal uniparental disomy); Angelman = loss of the maternal UBE3A (maternal deletion or paternal disomy).

# Chromosomal abnormalities {#chromosomes}
group: transmission
tags: genetics, cytogenetics
source: nature-scitable
requires: pedigrees

- **Aneuploidy** (from **nondisjunction**, mostly maternal meiosis I, rising with maternal age): trisomy 21 (Down), 18 (Edwards), 13 (Patau); **45,X** (Turner); **47,XXY** (Klinefelter).
- **Structural**: deletions (22q11.2 DiGeorge; 5p− cri-du-chat), duplications, **inversions** (suppress recombination in heterozygotes), **translocations**.
  - **Reciprocal**: segments swapped; carriers are balanced but risk unbalanced gametes. BCR-ABL (Philadelphia chromosome, t(9;22)) in CML.
  - **Robertsonian**: two acrocentric chromosomes fuse; can cause familial Down syndrome.
- **Polyploidy**: whole extra sets; common in plants, lethal in humans.

Detected by karyotype, FISH, chromosomal microarray, or non-invasive prenatal testing of cell-free fetal DNA.

?recall Name the chromosome constitutions of Turner and Klinefelter syndromes.
= Turner: 45,X. Klinefelter: 47,XXY.

?explain How can a phenotypically normal parent have recurrent children with Down syndrome?
= They may carry a balanced Robertsonian translocation involving chromosome 21, producing gametes with an extra 21 attached to another chromosome.

# Quantitative genetics and heritability {#quantitative}
group: transmission
tags: genetics, statistics
source: yale-eeb
requires: biology-1/mendel

**Quantitative traits** (height, blood pressure) vary continuously because many genes plus environment contribute. Phenotypic variance **V_P = V_G + V_E** (+ interaction); V_G = V_A (additive) + V_D (dominance) + V_I (epistasis).

- **Broad-sense heritability** H² = V_G / V_P.
- **Narrow-sense heritability** h² = V_A / V_P: predicts response to selection.
- **Breeder's equation**: **R = h² S**, where S is the selection differential (mean of selected parents − population mean) and R the response in offspring.

Heritability is a property of **a population in an environment**, not of an individual, and says nothing about differences **between** groups. Estimated with twin studies, parent–offspring regression and **GWAS** (polygenic scores).

?apply Mean corn height is 200 cm. Breeders select parents averaging 220 cm. If h² = 0.4, what is the expected offspring mean?
= S = 20 cm, R = 0.4 × 20 = 8 cm, so about 208 cm.

?explain Why does high heritability of a trait not mean the environment can't change it?
= Heritability measures the share of variance due to genes within one population and environment. Changing the environment (e.g. nutrition raising height) can shift the whole distribution.

# Genomics and GWAS {#genomics}
group: genomics
tags: genomics, techniques
source: nature-scitable
requires: quantitative

- The human genome: ~3.1 billion bp, ~20,000 protein-coding genes (~1.5% of the sequence), lots of regulatory and repetitive DNA (transposons ~45%).
- **Variation**: SNPs (~4–5 million differences between two people), indels, **copy number variants**, structural variants.
- **Next-generation sequencing** (short reads, massively parallel) and **long-read** sequencing (PacBio, Nanopore) for repeats and structure. **Exome sequencing** targets coding regions for rare disease diagnosis.
- **GWAS**: test millions of SNPs for association with a trait across thousands of people; significance threshold ~**5 × 10⁻⁸** (multiple testing). Hits mark regions in **linkage disequilibrium** with a causal variant, often non-coding.
- **Linkage disequilibrium**: non-random association of alleles at nearby loci, decaying with recombination over generations.

?recall Why does GWAS use such a strict p-value threshold (5 × 10⁻⁸)?
= About a million independent tests are performed, so a Bonferroni-style correction of 0.05 / 10⁶ controls false positives.

?explain Why is the SNP found by GWAS often not the causal variant?
= It is in linkage disequilibrium with the causal variant, so it is merely correlated; fine-mapping and functional studies are needed to find the real cause.

# Model organisms and genetic screens {#genetic-tools}
group: genomics
tags: techniques, genetics
source: mit703
requires: genomics

Model organisms: *E. coli*, yeast (*S. cerevisiae*), *C. elegans* (fixed cell lineage), *Drosophila*, zebrafish (transparent embryos), mouse, *Arabidopsis*.

- **Forward genetics**: mutagenize, screen for a phenotype, then find the gene.
- **Reverse genetics**: start from a gene, disrupt it (knockouts, CRISPR, RNAi), observe phenotype.
- **Complementation test**: cross two recessive mutants with the same phenotype; wild-type offspring → mutations are in **different genes**; mutant offspring → **same gene**.
- **Epistasis analysis**: in a double mutant, the phenotype of the downstream gene's mutant usually shows, ordering genes in a pathway.
- **Suppressor** and **enhancer** screens find interacting genes.

?apply Two white-eyed fly strains are crossed and all offspring have red eyes. What do you conclude?
= The mutations complement: they are in different genes, so each parent supplies a working copy of the gene the other lacks.

?compare Forward versus reverse genetics?
= Forward: phenotype first, then identify the responsible gene. Reverse: gene first, then disrupt it to discover its phenotype.

# Population genetics theory {#popgen-theory}
group: popgen
tags: evolution, population genetics
source: yale-eeb
requires: biology-1/pop-genetics

- **Selection**: with relative fitnesses w, allele frequency change per generation depends on the selection coefficient s and dominance h. Rare **recessive** beneficial alleles rise slowly (hidden in heterozygotes); harmful recessives persist at low frequency.
- **Mutation–selection balance**: for a harmful recessive, q ≈ √(μ/s).
- **Heterozygote advantage** (overdominance) keeps both alleles: sickle-cell HbS in malarial regions.
- **Drift**: probability a new neutral mutation fixes = **1/(2N)**; time to fixation ≈ 4N generations. **Effective population size Nₑ** is usually far below census size (unequal sex ratio, fluctuating size: Nₑ is the harmonic mean).
- **Inbreeding** raises homozygosity (F, inbreeding coefficient), exposing recessive alleles (**inbreeding depression**).

?explain Why does the sickle-cell allele remain common in parts of Africa despite being harmful when homozygous?
= Heterozygotes are protected against severe malaria, so they have the highest fitness; this balancing selection maintains both alleles.

?apply A population's size goes 1000, 10, 1000 over three generations. Estimate Nₑ.
= Harmonic mean: 3 / (1/1000 + 1/10 + 1/1000) = 3 / 0.102 ≈ 29. The bottleneck dominates.

?recall What is the probability that a new neutral mutation eventually becomes fixed?
= 1/(2N) in a diploid population of size N, its initial frequency.

# The neutral theory and molecular evolution {#molecular-evolution}
group: popgen
tags: evolution, molecular
source: ucmp
requires: popgen-theory

**Kimura's neutral theory**: most molecular differences between species are neutral and fixed by drift. A consequence: the **substitution rate equals the neutral mutation rate** (independent of population size), giving a rough **molecular clock**.

Detecting selection in sequences:
- **dN/dS (ω)**: ratio of non-synonymous to synonymous substitution rates. ω < 1 purifying selection (most genes), ω ≈ 1 neutral, **ω > 1 positive selection**.
- **McDonald–Kreitman test**: compares polymorphism within species with divergence between species.
- **Selective sweeps** leave reduced diversity around a favoured allele (e.g. lactase persistence).

Gene families grow by **duplication**; copies can be lost, **subfunctionalize** or gain new functions (**neofunctionalization**), e.g. globins.

?recall What does dN/dS > 1 indicate?
= Positive (diversifying) selection: amino-acid-changing mutations are fixed faster than neutral ones.

?explain Why is the neutral substitution rate independent of population size?
= Larger populations produce more mutations (2Nμ per generation) but each has a smaller chance of fixing (1/2N); the N cancels, leaving rate = μ.

# Phylogenetics {#phylogenetics}
group: macroevolution
tags: evolution, phylogeny
source: ucmp
requires: biology-1/speciation, molecular-evolution

A **phylogeny** is a hypothesis of relationships. Groups are defined by **shared derived characters** (**synapomorphies**), not by overall similarity.

- **Monophyletic** (clade): an ancestor and **all** its descendants (mammals, birds-including-dinosaurs). **Paraphyletic**: ancestor and some descendants ("reptiles" excluding birds). **Polyphyletic**: no common ancestor included ("warm-blooded animals").
- **Homology** (shared ancestry) vs **homoplasy/convergence** (independent evolution: wings in bats and birds as wings).
- Methods: **maximum parsimony** (fewest changes), **distance** (neighbour-joining), **maximum likelihood** and **Bayesian** (explicit substitution models). **Bootstrap** values measure support.
- Rotating branches at a node doesn't change the tree; read relatedness from the most recent common ancestor, not tip order.

?recall Why are "reptiles" (excluding birds) a paraphyletic group?
= Birds descend from the same common ancestor as crocodiles, lizards and turtles, so a group leaving them out doesn't contain all descendants.

?compare Homology versus convergence?
= Homology: similarity because of common ancestry (human arm and whale flipper bones). Convergence: similar traits evolved independently under similar pressures (shark and dolphin body shape).

?apply On a tree, humans are drawn next to frogs and far from mice. Are humans more closely related to frogs?
= No. Relatedness depends on the most recent common ancestor; humans and mice share a more recent ancestor (mammals) than either does with frogs, whatever the drawing order.

# Macroevolution and the history of life {#history-of-life}
group: macroevolution
tags: evolution, history
source: ucmp
requires: phylogenetics

Timeline: Earth ~4.54 Ga → first life ≥3.5 Ga (prokaryotes, stromatolites) → **Great Oxidation** ~2.4 Ga (cyanobacteria) → eukaryotes ~1.8 Ga → multicellular animals ~600 Ma → **Cambrian explosion** ~540 Ma → plants and animals on land ~470–400 Ma → mammals and dinosaurs ~230–200 Ma → **K–Pg extinction** 66 Ma (asteroid) → hominins ~6–7 Ma → *Homo sapiens* ~300 ka.

**Five mass extinctions**: end-Ordovician, Late Devonian, **end-Permian** (largest, ~90% of marine species), end-Triassic, end-Cretaceous. Each was followed by **adaptive radiation** of survivors.

**Evo-devo**: big changes often come from regulatory changes in conserved toolkit genes (Hox, Pax6), not new genes. **Punctuated equilibrium** vs **gradualism** describe tempo in the fossil record.

?recall What caused the Great Oxidation Event and why did it matter?
= Oxygen from cyanobacterial photosynthesis accumulated in the atmosphere ~2.4 billion years ago, enabling aerobic respiration and later complex life (and causing a mass die-off of anaerobes).

?explain How can small genetic changes cause large morphological changes?
= Mutations in regulatory regions of developmental genes (Hox, signalling pathways) change when and where conserved programs run, reshaping body plans.

# Sexual selection and evolution of behaviour {#sexual-selection}
group: behaviour
tags: evolution, behaviour
source: yale-eeb
requires: popgen-theory

**Sexual selection** favours traits that improve mating success even at a survival cost. **Anisogamy** (costly eggs, cheap sperm) usually makes females choosier and males more competitive.

- **Intrasexual** (competition: antlers, body size) and **intersexual** (choice: peacock tails).
- Models of choice: **direct benefits**, **good genes** (handicap principle: costly signals are honest), **Fisherian runaway**, sensory bias.
- **Kin selection**: **Hamilton's rule** — altruism spreads when **rB > C** (relatedness × benefit to recipient > cost to actor). Explains eusociality in haplodiploid insects.
- **Reciprocal altruism** among non-kin, evolutionarily stable strategies (game theory: hawk–dove).

?apply A gene causes an individual to sacrifice one offspring's worth of fitness to give its full sibling three extra offspring. Will it spread?
= r = 1/2 for full siblings: rB = 1/2 × 3 = 1.5 > C = 1, so yes.

?explain What is the handicap principle?
= Costly ornaments are honest signals of quality because only high-quality individuals can afford to bear them.

# Life history and population growth models {#population-models}
group: populations
tags: ecology, models
source: osbio3
requires: biology-1/ecology

- **Exponential**: dN/dt = rN, N(t) = N₀e^{rt}; doubling time = ln2/r.
- **Logistic**: dN/dt = rN(1 − N/K); fastest growth at **N = K/2**, which sets **maximum sustainable yield** in fisheries.
- **Life tables** and **survivorship curves**: Type I (most die old: humans), II (constant risk: many birds), III (most die young: oysters, trees).
- **Life-history trade-offs**: offspring number vs size, reproduction now vs later. **r-selected** (many small offspring, unstable environments) versus **K-selected** (few, well-provisioned offspring, near carrying capacity) is a useful caricature.
- Regulation: **density-dependent** (competition, disease) and **density-independent** (weather, fire) factors.

?apply A population grows with r = 0.07 per year. What is its doubling time?
= ln2 / 0.07 ≈ 0.693 / 0.07 ≈ 10 years.

?explain Why is maximum sustainable yield at K/2 in the logistic model?
= Growth rate rN(1 − N/K) is a downward parabola in N, maximized at N = K/2; harvesting at that rate keeps the population there.

# Species interactions and community models {#community-models}
group: populations
tags: ecology, models
source: yale-eeb
requires: population-models

- **Lotka–Volterra competition**: species coexist only if each limits itself more than it limits the other (intraspecific > interspecific competition). The **competitive exclusion principle** (Gause): two species with identical niches can't coexist. **Resource partitioning** and **character displacement** follow (Darwin's finches).
- **Predator–prey** (Lotka–Volterra): coupled oscillations, prey peaks leading predator peaks (lynx–hare cycles).
- **Fundamental** vs **realized niche** (Connell's barnacles).
- **Trophic cascades**: wolves in Yellowstone → fewer elk browsing → regrowth of willows and aspens.
- **Island biogeography**: species number reflects immigration (falls with distance) and extinction (falls with island area); basis for reserve design.

?compare Fundamental versus realized niche?
= Fundamental: all conditions where a species could live. Realized: the part it actually occupies given competitors, predators and other interactions.

?apply By island biogeography, which island has more species: large and near the mainland, or small and far?
= Large and near: higher immigration (near) and lower extinction (large).

# Ecosystem ecology and biogeochemistry {#ecosystem-ecology}
group: ecosystems
tags: ecology, ecosystems
source: osbio3
requires: biology-1/ecosystems

- **Gross primary production** (GPP) − plant respiration = **net primary production** (NPP). Highest per area in tropical rainforests, estuaries and reefs; the open ocean is large in total but low per area. Limited by light, water, temperature and nutrients (**nitrogen** on land, often **phosphorus** in fresh water, **iron** in parts of the ocean).
- **Ecological efficiency** ~10% between trophic levels; pyramids of energy are always upright, of biomass may invert (ocean plankton turn over fast).
- **Biomagnification**: persistent toxins (DDT, mercury) concentrate up food chains.
- **Eutrophication**: nutrient runoff → algal blooms → decomposition consumes O₂ → **dead zones**.
- Phosphorus cycle has **no atmospheric phase**; it moves through rock weathering and sediments.

?explain Why can an ocean biomass pyramid be inverted while the energy pyramid isn't?
= Phytoplankton reproduce and are eaten so fast that their standing biomass at any moment is smaller than the zooplankton's, though their energy production over time is far larger.

?recall Explain how fertilizer runoff causes a dead zone.
= Excess nitrogen and phosphorus fuel algal blooms; when the algae die, bacterial decomposition uses up dissolved oxygen, killing fish and other animals.

# Climate and biomes {#biomes}
group: ecosystems
tags: ecology, climate
source: osbio3
requires: ecosystem-ecology

Uneven solar heating drives atmospheric circulation: **Hadley cells** cause rising, rainy air at the equator and dry, sinking air at ~30° (where the great deserts lie). Rain shadows, ocean currents and elevation modify climate.

Terrestrial biomes are set mainly by **temperature and precipitation**: tropical rainforest, savanna, desert, chaparral (Mediterranean), temperate grassland, temperate deciduous forest, boreal forest (taiga), tundra. Aquatic zones: photic/aphotic, intertidal, neritic, oceanic, benthic; lakes stratify into epilimnion, thermocline, hypolimnion.

**Climate change**: rising CO₂ (from ~280 ppm pre-industrial to over 420 ppm) shifts ranges poleward and upward, alters phenology (mismatched timing), and acidifies oceans (harming calcifying organisms such as corals).

?explain Why are many deserts found near 30° N and 30° S?
= Air that rose and lost its moisture at the equator descends around 30°, warming and drying as it sinks, which suppresses rainfall.

?recall Name two ways climate change harms coral reefs.
= Warming causes bleaching (corals expel their symbiotic algae), and ocean acidification reduces the carbonate available for building skeletons.

# Conservation biology {#conservation}
group: ecosystems
tags: ecology, conservation
source: ucmp
requires: community-models, popgen-theory

Major threats (often summarized as **HIPPO**): **H**abitat loss and fragmentation, **I**nvasive species, **P**ollution, human **P**opulation growth, **O**verharvesting — plus climate change.

- **Small-population paradigm**: small populations suffer drift, inbreeding depression and demographic chance (the **extinction vortex**). **Minimum viable population** analysis.
- **Declining-population paradigm**: find and remove the cause of decline.
- **Fragmentation** creates **edge effects**; **corridors** reconnect patches. **Metapopulations** persist through local extinction and recolonization.
- **Genetic rescue**: introducing migrants (Florida panthers bred with Texas pumas, restoring fitness).
- **Biodiversity hotspots**, ecosystem services (pollination, water purification, carbon storage).

?explain What is the extinction vortex?
= A feedback loop: a small population loses genetic diversity and suffers inbreeding and demographic randomness, lowering fitness and reproduction, which shrinks it further.

?apply A panther population shows kinked tails, heart defects and low sperm quality. What intervention helped in Florida, and why did it work?
= Genetic rescue: introducing pumas from Texas added new alleles, reducing homozygosity of harmful recessives and restoring fitness.

# Immunology in depth {#immunology}
group: physiology
tags: immunology
source: osbio3
requires: biology-1/organ-systems, biology-2/signalling

**Innate immunity**: barriers, complement, phagocytes (neutrophils, macrophages), NK cells, recognizing **pathogen-associated molecular patterns** via **Toll-like receptors**. Fast but not specific to one antigen and no memory.

**Adaptive immunity**: lymphocytes with unique receptors generated by **V(D)J recombination** (RAG enzymes). **Clonal selection**: antigen activates the matching clone, which expands; memory cells persist (basis of vaccines).
- **B cells** → plasma cells secrete **antibodies** (IgM first, then class switching to IgG, IgA, IgE). Neutralization, opsonization, complement activation.
- **T cells** recognize peptides on **MHC**: **CD8⁺** cytotoxic T cells see **MHC I** (all nucleated cells; intracellular antigens); **CD4⁺** helper T cells see **MHC II** (antigen-presenting cells).
- **Self-tolerance**: negative selection in the thymus and bone marrow; failures cause **autoimmunity**.

?recall Which MHC class presents to CD8⁺ T cells, and which cells express it?
= MHC class I, expressed on all nucleated cells, presenting peptides from inside the cell (e.g. viral proteins).

?explain How does V(D)J recombination generate receptor diversity?
= Each lymphocyte randomly joins one V, (D) and J gene segment, with imprecise junctions (added/removed nucleotides) and two chains pairing, giving billions of combinations from a few hundred segments.

?apply Why does a second exposure to measles produce a faster, stronger response?
= Memory B and T cells from the first exposure are already expanded and quickly activated, and antibodies are class-switched and affinity-matured (secondary response).
