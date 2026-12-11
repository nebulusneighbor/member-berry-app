---
id: chemistry-3
title: Chemistry 3: Organic Chemistry & Biochemistry
subject: Chemistry
level: 3
start: paused
track: Chemistry · Level 3 · Organic chemistry and biochemistry
description: Carbon chemistry in depth — structure and bonding, functional groups, stereochemistry, acidity, reaction mechanisms (SN1/SN2/E1/E2, additions, carbonyl chemistry, aromatic substitution), spectroscopy, synthesis, and the biochemistry of amino acids, carbohydrates, lipids and nucleotides. Follows OpenStax Organic Chemistry and MIT 5.12/5.13.
---

## Resources
- osorg | [OpenStax Organic Chemistry](https://openstax.org/details/books/organic-chemistry) | Open textbook | book
- mit512 | [MIT 5.12 Organic Chemistry I](https://ocw.mit.edu/courses/5-12-organic-chemistry-i-spring-2003/) | MIT OpenCourseWare | course
- mit513 | [MIT 5.13 Organic Chemistry II](https://ocw.mit.edu/courses/5-13-organic-chemistry-ii-fall-2006/) | MIT OpenCourseWare | course
- masterorg | [Master Organic Chemistry (reaction guides)](https://www.masterorganicchemistry.com/) | Master Organic Chemistry | notes
- khanorg | [Khan Academy: Organic chemistry](https://www.khanacademy.org/science/organic-chemistry) | Khan Academy | course
- osbiochem | [OpenStax Biology 2e: Biological macromolecules](https://openstax.org/books/biology-2e/pages/3-introduction) | Open textbook | book

# Carbon bonding and drawing structures {#carbon}
group: structure
tags: structure
source: osorg
requires: chemistry-1/hybridization

Carbon forms four bonds: sp³ (tetrahedral, single bonds), sp² (trigonal, one π bond), sp (linear, two π bonds). Organic molecules are drawn as **skeletal (bond-line) structures**: vertices and line ends are carbons; hydrogens on carbon are implied; heteroatoms and their H's are shown.

**Degree of unsaturation** (rings + π bonds) = (2C + 2 + N − H − X)/2. Formal charges matter: a carbon with three bonds is a **carbocation** (+, empty p orbital), **carbanion** (−, lone pair) or **radical** (one electron).

**Curved arrows** show electron movement: from a lone pair or bond (source) to an atom or bond (sink). Arrows always start at electrons.

?apply What is the degree of unsaturation of C₆H₆?
= (2·6 + 2 − 6)/2 = 4 (one ring + three π bonds).

?recall In a curved-arrow mechanism, where does the arrow begin?
= At electrons: a lone pair or a bond, never at a positive charge or a bare atom.

# Functional groups {#functional-groups}
group: structure
tags: functional groups
source: khanorg
requires: carbon

| Group | Structure | Example |
|---|---|---|
| Alkane / alkene / alkyne | C–C / C=C / C≡C | propane, ethene, ethyne |
| Arene | benzene ring | toluene |
| Alkyl halide | C–X | chloromethane |
| Alcohol | C–OH | ethanol |
| Ether | C–O–C | diethyl ether |
| Amine | C–N | methylamine |
| Aldehyde | R–CHO | formaldehyde |
| Ketone | R–CO–R | acetone |
| Carboxylic acid | R–COOH | acetic acid |
| Ester | R–COO–R | ethyl acetate |
| Amide | R–CONR₂ | acetamide (peptide bonds) |
| Acid chloride, anhydride | R–COCl, (RCO)₂O | acetyl chloride |
| Nitrile | R–C≡N | acetonitrile |
| Thiol | R–SH | cysteine side chain |

**IUPAC naming**: find the longest chain containing the main group, number to give it the lowest locant, list substituents alphabetically. Priority (highest first): carboxylic acid > ester > amide > nitrile > aldehyde > ketone > alcohol > amine > alkene/alkyne.

?recall Distinguish an aldehyde from a ketone structurally.
= Both have C=O. In an aldehyde the carbonyl carbon carries at least one H (at a chain end); in a ketone it is bonded to two carbons.

?apply Name CH₃CH₂CH(CH₃)CH₂OH.
= 2-Methylbutan-1-ol (number from the OH end).

# Conformations of alkanes and cyclohexane {#conformations}
group: structure
tags: conformations
source: osorg
requires: carbon

Rotation about σ bonds gives **conformations**. In **Newman projections**, staggered (lowest energy) vs eclipsed (torsional strain). For butane, **anti** (CH₃ groups 180°) < **gauche** (60°, steric strain) < eclipsed.

**Cyclohexane** adopts a **chair** with no angle or torsional strain. Each carbon has an **axial** (up/down) and an **equatorial** (outward) position; ring flips interconvert them. Bulky substituents prefer **equatorial** to avoid **1,3-diaxial interactions** (tert-butyl essentially locks the ring). Small rings (cyclopropane) have **angle strain**.

?explain Why does methylcyclohexane prefer the methyl group equatorial?
= Axial methyl clashes with the axial hydrogens on carbons 3 and 5 (1,3-diaxial strain); equatorial avoids it.

?apply In cis-1,4-dimethylcyclohexane, can both methyls be equatorial?
= No. Cis-1,4 puts one axial and one equatorial in either chair; trans-1,4 can have both equatorial.

# Stereochemistry and chirality {#stereochemistry}
group: stereo
tags: stereochemistry
source: osorg
requires: conformations

**Stereoisomers** have the same connectivity but different 3D arrangement. A **chiral** molecule is non-superimposable on its mirror image, usually from a **stereocentre** (carbon with four different groups).

- **Enantiomers**: mirror images; identical physical properties except **rotation of plane-polarized light** (equal and opposite) and interactions with other chiral things (enzymes, receptors). A 50:50 mix is **racemic**.
- **Diastereomers**: stereoisomers that aren't mirror images (different properties). Includes cis/trans (E/Z) alkenes.
- **Meso** compounds have stereocentres but an internal mirror plane, so are achiral.
- Maximum stereoisomers = 2ⁿ for n stereocentres.

**Cahn–Ingold–Prelog**: rank substituents by atomic number; point the lowest away; 1→2→3 clockwise = **R**, counterclockwise = **S**. E/Z for alkenes uses the same priorities (Z = same side).

?recall What distinguishes enantiomers from diastereomers?
= Enantiomers are non-superimposable mirror images (all stereocentres inverted). Diastereomers are stereoisomers that aren't mirror images (only some centres differ).

?explain Why does chirality matter for drugs?
= Receptors and enzymes are chiral, so enantiomers can act differently: one may be therapeutic and the other inactive or harmful (thalidomide).

?apply How many stereoisomers does 2,3-dibromobutane have?
= Three: the (2R,3R)/(2S,3S) enantiomer pair and one meso compound (2R,3S).

# Acidity and resonance in organic molecules {#organic-acidity}
group: reactivity
tags: acids, resonance
source: masterorg
requires: functional-groups, chemistry-2/acids-bases

An acid is stronger when its **conjugate base is more stable**. Factors (ARIO):
- **Atom**: larger atoms hold charge better down a group (HI > HF); more electronegative across a row (HF > H₂O > NH₃ > CH₄).
- **Resonance**: delocalized charge (carboxylate, phenoxide) → stronger acid.
- **Induction**: nearby electron-withdrawing groups stabilize (CF₃COOH ≫ CH₃COOH).
- **Orbital**: more s-character holds electrons closer (sp C–H pKa ~25 vs sp³ ~50).

Approximate pKa values: HCl −7, carboxylic acid ~4–5, phenol ~10, water 15.7, alcohol ~16–18, terminal alkyne ~25, amine N–H ~35, alkane ~50. The equilibrium favours the **weaker acid**.

?explain Why is acetic acid (pKa ~4.8) much more acidic than ethanol (pKa ~16)?
= Acetate's negative charge is delocalized by resonance over two oxygens; ethoxide's charge sits on one oxygen.

?apply Will NaOH (water pKa 15.7) fully deprotonate a terminal alkyne (pKa 25)?
= No. Equilibrium favours the weaker acid, which is the alkyne; a stronger base such as NaNH₂ (NH₃ pKa ~38) is needed.

# Nucleophiles, electrophiles and carbocations {#reactivity-basics}
group: reactivity
tags: mechanisms
source: masterorg
requires: organic-acidity

Most reactions are a **nucleophile** (electron-rich: lone pairs, π bonds, anions) attacking an **electrophile** (electron-poor: carbocations, carbonyl carbon, C attached to a leaving group).

**Carbocation stability**: 3° > 2° > 1° > methyl, from **hyperconjugation** and induction; **allylic** and **benzylic** cations are resonance-stabilized. Carbocations **rearrange** (hydride or methyl shift) to more stable ones.

**Leaving group ability** follows weak-base character: I⁻ > Br⁻ > Cl⁻ ≫ F⁻; tosylate excellent; OH⁻ is poor (protonate it to water first).

?recall Rank carbocation stability: primary, tertiary, benzylic, methyl.
= Benzylic ≈ tertiary > secondary > primary > methyl (benzylic and tertiary are both strongly stabilized; exact order depends on substitution).

?explain Why must an alcohol be protonated before it can act as a substrate in substitution?
= OH⁻ is a strong base and poor leaving group; protonation makes water, a weak base and good leaving group.

# SN2 and SN1 substitution {#substitution}
group: mechanisms
tags: substitution, mechanisms
source: osorg
requires: reactivity-basics, stereochemistry

**SN2**: one concerted step; nucleophile attacks from the **back side** as the leaving group leaves. Rate = k[substrate][Nu]. **Inversion** of configuration (Walden). Favoured by **methyl > 1° > 2°** (3° doesn't react; steric hindrance), strong nucleophiles, **polar aprotic solvents** (DMSO, acetone, DMF).

**SN1**: two steps; leaving group departs to form a **carbocation** (rate-determining), then nucleophile attacks. Rate = k[substrate]. **Racemization** (attack from either face). Favoured by **3°**, allylic, benzylic substrates, weak nucleophiles, **polar protic solvents** (water, alcohols). Watch for rearrangements.

?compare SN1 versus SN2: rate law, stereochemistry, substrate preference?
= SN2: second order, inversion, methyl/primary best. SN1: first order, racemization via a planar carbocation, tertiary best.

?apply (R)-2-bromobutane + NaCN in DMSO. Mechanism and product?
= SN2 (secondary, strong nucleophile, polar aprotic): (S)-2-methylbutanenitrile, with inversion.

# E2 and E1 elimination {#elimination}
group: mechanisms
tags: elimination, mechanisms
source: masterorg
requires: substitution

**E2**: concerted; a base removes a β-H as the leaving group leaves; requires an **anti-periplanar** arrangement (in cyclohexanes both must be **axial**). Rate = k[substrate][base]. Favoured by **strong, bulky bases** (t-BuOK) and heat.

**E1**: carbocation first, then loss of β-H. Competes with SN1; favoured by heat and weak bases.

**Zaitsev's rule**: the more substituted (more stable) alkene usually predominates; **bulky bases** give the **Hofmann** (less substituted) product.

Deciding SN1/SN2/E1/E2: strong nucleophile + unhindered substrate → SN2; strong bulky base or 3° + strong base → E2; weak nucleophile/base + 3° → SN1/E1 (heat favours E1).

?apply 2-Bromo-2-methylbutane + sodium ethoxide, heat. Main product?
= E2 (tertiary + strong base): mainly 2-methylbut-2-ene (Zaitsev).

?explain Why does potassium tert-butoxide give the less substituted alkene?
= It is so bulky that it removes the more accessible hydrogen on the less hindered carbon (Hofmann product).

# Addition to alkenes and alkynes {#alkene-addition}
group: mechanisms
tags: alkenes, addition
source: osorg
requires: reactivity-basics, stereochemistry

The π bond is a nucleophile. Key additions:

- **HX**: **Markovnikov** (H to the carbon with more H's, X to the more substituted carbon) via the more stable carbocation; rearrangements possible. With peroxides, HBr adds **anti-Markovnikov** (radical).
- **Acid-catalysed hydration** (H₃O⁺): Markovnikov alcohol.
- **Oxymercuration–demercuration**: Markovnikov alcohol without rearrangement.
- **Hydroboration–oxidation** (BH₃; H₂O₂, NaOH): **anti-Markovnikov, syn** addition.
- **X₂** (Br₂): **anti** addition via a bromonium ion.
- **Hydrogenation** (H₂, Pd/Pt): **syn** addition → alkane.
- **Epoxidation** (mCPBA); **OsO₄** → syn diol; **ozonolysis** (O₃, then Zn or DMS) cleaves C=C into carbonyls.

Alkynes: H₂ with **Lindlar's catalyst** → cis alkene; **Na/NH₃** → trans alkene.

?apply Propene + HBr (no peroxides) and propene + BH₃ then H₂O₂/NaOH. Products?
= HBr: 2-bromopropane (Markovnikov). Hydroboration: propan-1-ol (anti-Markovnikov).

?recall How do you make a cis-alkene versus a trans-alkene from an alkyne?
= H₂ with Lindlar's catalyst gives cis; sodium in liquid ammonia gives trans.

# Alcohols, ethers and oxidation {#alcohols}
group: functional
tags: alcohols, redox
source: khanorg
requires: substitution, elimination

Alcohols: polar, H-bonding (higher boiling points), weak acids. Reactions:
- To alkyl halides: HX, or **SOCl₂** (→ Cl) and **PBr₃** (→ Br) for 1°/2° without rearrangement. To **tosylates** (good leaving groups, retention).
- **Dehydration** (H₂SO₄, heat) → alkenes (E1 for 2°/3°).
- **Oxidation**: 1° → aldehyde (**PCC**, Swern, DMP) or → carboxylic acid (**Jones/CrO₃**, KMnO₄); 2° → ketone; 3° → no reaction.

**Ethers** are unreactive (good solvents); made by **Williamson synthesis** (alkoxide + 1° alkyl halide, SN2). **Epoxides** are strained and open with nucleophiles: basic conditions attack the **less hindered** carbon; acidic conditions attack the **more substituted** carbon.

?apply What do you get from oxidizing butan-1-ol with PCC, and with Jones reagent?
= PCC: butanal (aldehyde). Jones: butanoic acid.

?explain How would you make tert-butyl methyl ether by Williamson synthesis?
= Use sodium tert-butoxide with methyl iodide (SN2 on unhindered CH₃I). The reverse (methoxide + tert-butyl halide) gives elimination.

# Aromaticity and electrophilic aromatic substitution {#aromatic}
group: aromatic
tags: aromatic, mechanisms
source: osorg
requires: alkene-addition

**Aromatic** compounds are cyclic, planar, fully conjugated and have **4n + 2 π electrons** (**Hückel's rule**: benzene 6, pyridine, pyrrole, furan). They are unusually stable (resonance energy) and substitute rather than add.

**Electrophilic aromatic substitution (EAS)**: the ring attacks E⁺ forming an arenium ion (sigma complex), then loses H⁺. Reactions: halogenation (Br₂/FeBr₃), **nitration** (HNO₃/H₂SO₄), sulfonation, **Friedel–Crafts alkylation** (rearrangements, polyalkylation) and **acylation** (cleaner; deactivates further reaction).

Substituent effects: **activating, ortho/para directors**: –OH, –NH₂, –OR, alkyl. **Deactivating, meta directors**: –NO₂, –CN, –CO–, –SO₃H, –CF₃. **Halogens** are deactivating but ortho/para directing.

?recall State Hückel's rule and give one aromatic heterocycle.
= Cyclic, planar, fully conjugated with 4n + 2 π electrons. Examples: pyridine, pyrrole, furan.

?apply Predict the main product(s) of nitrating toluene and of nitrating nitrobenzene.
= Toluene (methyl, activating o/p): ortho- and para-nitrotoluene. Nitrobenzene (meta director): 1,3-dinitrobenzene.

# Carbonyl chemistry: aldehydes and ketones {#carbonyls}
group: carbonyl
tags: carbonyls, addition
source: mit513
requires: alcohols

The C=O carbon is electrophilic. **Nucleophilic addition**:
- **Grignard** (RMgX) and organolithiums add carbon nucleophiles → alcohols (formaldehyde → 1°, aldehyde → 2°, ketone → 3°). Destroyed by water/acids.
- **Hydride reduction**: **NaBH₄** (mild: aldehydes, ketones) and **LiAlH₄** (strong: also esters, acids, amides).
- **Hydrates**, **acetals** (alcohol + acid; acetals protect carbonyls, stable to base), **cyanohydrins**.
- **Imines** from 1° amines (C=N), **enamines** from 2° amines.
- **Wittig reaction**: phosphorus ylide converts C=O into C=C.

Aldehydes are more reactive than ketones (less steric hindrance, less electron donation).

?apply What alcohol forms from acetone + CH₃MgBr, then H₃O⁺ work-up?
= 2-Methylpropan-2-ol (tert-butyl alcohol), a tertiary alcohol.

?explain Why use an acetal as a protecting group?
= Acetals are stable to bases, nucleophiles and hydride reagents, so a carbonyl can be hidden while another group reacts, then restored with aqueous acid.

# Carboxylic acids and derivatives {#acyl-substitution}
group: carbonyl
tags: carbonyls, substitution
source: osorg
requires: carbonyls

Derivatives react by **nucleophilic acyl substitution** (addition, tetrahedral intermediate, then elimination of the leaving group). Reactivity order: **acid chloride > anhydride > ester ≈ acid > amide** (amides are least reactive because of strong N resonance; why peptide bonds are stable). A derivative can be converted only into a less reactive one (directly).

- **Fischer esterification**: acid + alcohol, acid catalyst, equilibrium.
- **Saponification**: ester + NaOH → carboxylate + alcohol (soap making), irreversible.
- Amides from acid chlorides + amines; hydrolysis needs strong acid/base and heat.
- Reductions: LiAlH₄ turns esters/acids into 1° alcohols, amides into amines; DIBAL-H stops esters at aldehydes.

?recall Rank acid chloride, amide, ester and anhydride by reactivity.
= Acid chloride > anhydride > ester > amide.

?explain Why is ester hydrolysis in base (saponification) irreversible while Fischer esterification is reversible?
= In base the carboxylic acid is deprotonated to a carboxylate, which is no longer electrophilic and can't react back with the alcohol.

# Enolates and carbonyl condensations {#enolates}
group: carbonyl
tags: carbonyls, C–C bonds
source: mit513
requires: acyl-substitution

The **α-hydrogen** next to a carbonyl is acidic (pKa ~19–20 for ketones) because the **enolate** is resonance-stabilized. **Keto–enol tautomerism** favours the keto form.

- **LDA** (bulky, strong) forms the **kinetic** (less substituted) enolate at −78 °C; weaker bases/heat give the **thermodynamic** enolate.
- **α-Alkylation**: enolate + alkyl halide (SN2).
- **Aldol reaction**: enolate adds to another carbonyl → β-hydroxy carbonyl; heating dehydrates to an α,β-unsaturated carbonyl (**aldol condensation**).
- **Claisen condensation**: ester enolate + ester → β-keto ester.
- **Michael addition**: enolate adds to the β-carbon of an α,β-unsaturated carbonyl (1,4-addition); with aldol → **Robinson annulation** (ring formation).

These are the main carbon–carbon bond-forming tools, and the same logic appears in metabolism (aldolase in glycolysis, citrate synthase in the Krebs cycle).

?recall Why are α-hydrogens acidic?
= Removing one gives an enolate whose negative charge is delocalized onto the carbonyl oxygen by resonance.

?apply What is the product of an aldol condensation of two acetaldehyde molecules with heat?
= Crotonaldehyde (but-2-enal): the aldol (3-hydroxybutanal) dehydrates to the α,β-unsaturated aldehyde.

# Amines {#amines}
group: functional
tags: amines
source: khanorg
requires: acyl-substitution

Amines are **bases and nucleophiles** (lone pair on N). Basicity: alkylamines (conjugate acid pKa ~10–11) > ammonia (9.3) > aniline (4.6; lone pair delocalized into the ring) ≫ amides (not basic). At physiological pH most alkylamines are protonated.

Synthesis: **reductive amination** (carbonyl + amine → imine → reduce with NaBH₃CN), Gabriel synthesis (1° amines cleanly), reduction of nitriles, amides or nitro compounds. Direct alkylation over-alkylates.

Aryl diazonium salts (ArN₂⁺, from aniline + HNO₂) are converted to many groups (Sandmeyer: Cl, Br, CN; also OH, F, H). Many drugs and neurotransmitters are amines (dopamine, serotonin, amphetamine).

?explain Why is aniline a much weaker base than cyclohexylamine?
= Aniline's nitrogen lone pair is delocalized into the aromatic ring, making it less available to accept a proton.

?apply How would you make N-methylcyclohexylamine from cyclohexanone?
= Reductive amination: cyclohexanone + methylamine forms an imine, reduced in situ by NaBH₃CN.

# Spectroscopy: IR, NMR and mass spectrometry {#spectroscopy}
group: analysis
tags: spectroscopy
source: osorg
requires: functional-groups

- **IR** (bond vibrations): broad **O–H ~3200–3550** cm⁻¹ (alcohol); very broad 2500–3300 (carboxylic acid); **N–H ~3300–3500**; **C=O ~1700** (strong, sharp); C≡N ~2250; C≡C ~2100–2260; C–H just below 3000 (sp³), above 3000 (sp², sp).
- **¹H NMR**: **chemical shift** (δ ppm): alkyl 0.9–1.7, next to C=O ~2–2.5, next to O 3.3–4, alkene 4.5–6.5, aromatic 6.5–8, aldehyde 9–10, carboxylic acid 10–12. **Integration** = relative number of H. **Splitting** (n + 1 rule): n neighbouring H's give n + 1 peaks.
- **¹³C NMR**: one signal per unique carbon; C=O ~160–220.
- **Mass spectrometry**: molecular ion M⁺ gives molar mass; M+2 peak 1:1 for Br, 3:1 for Cl; fragmentation pattern.

?apply An ¹H NMR shows a triplet (3H) at 1.2 ppm and a quartet (2H) at 3.6 ppm, plus a broad singlet. Which compound fits?
= Ethanol: CH₃ split by CH₂ (triplet), CH₂ next to O split by CH₃ (quartet), and the OH singlet.

?recall Where does a carbonyl stretch appear in IR?
= Around 1700 cm⁻¹ (roughly 1650–1800 depending on the type), a strong sharp peak.

# Retrosynthesis {#synthesis}
group: analysis
tags: synthesis
source: mit513
requires: enolates, aromatic, amines

**Retrosynthetic analysis** works backward from the target: identify key bonds to "disconnect" into simpler **synthons** and real reagents. Strategies:
- Look for C–C bonds made by Grignard, aldol, Claisen, Wittig, Friedel–Crafts, alkylation.
- Use **functional group interconversions** (oxidation/reduction, substitution).
- Order EAS steps to exploit directing effects (install a meta director before or after as needed).
- Use **protecting groups** when one group would interfere.

Good syntheses are short, high-yielding, and control stereochemistry.

?apply Plan a synthesis of 2-phenylpropan-2-ol from benzene.
= Friedel–Crafts acylation with acetyl chloride/AlCl₃ → acetophenone; then CH₃MgBr and acid work-up → 2-phenylpropan-2-ol.

?apply How would you make m-bromoaniline from benzene?
= Nitrate (nitrobenzene; NO₂ is a meta director), brominate (m-bromonitrobenzene), then reduce NO₂ to NH₂ (Fe/HCl or H₂/Pd).

# Amino acids, peptides and proteins (chemistry) {#amino-acids}
group: biochem
tags: biochemistry, proteins
source: osbiochem
requires: acyl-substitution, chemistry-2/buffers

Amino acids have an α-carbon bearing –NH₂, –COOH, H and a side chain R. All standard ones except glycine are chiral; proteins use **L** (S) amino acids (cysteine is R by CIP priorities).

At physiological pH they are **zwitterions** (–NH₃⁺, –COO⁻). The **isoelectric point pI** = average of the pKas flanking the neutral form (neutral amino acids: (pKa₁ + pKa₂)/2 ≈ 6).

Side-chain classes: **nonpolar** (Gly, Ala, Val, Leu, Ile, Met, Pro, Phe, Trp), **polar uncharged** (Ser, Thr, Cys, Asn, Gln, Tyr), **acidic** (Asp, Glu), **basic** (Lys, Arg, His; His pKa ~6 makes it a common catalytic residue).

**Peptide bonds** are amides: planar, rigid (partial double-bond character), usually trans. **Disulfide bonds** link cysteines. Proteins are sequenced by Edman degradation or mass spectrometry; synthesized by solid-phase methods (Merrifield).

?apply What is the pI of glycine (pKa 2.34 and 9.60)?
= (2.34 + 9.60)/2 ≈ 5.97.

?explain Why is the peptide bond planar?
= The nitrogen lone pair is delocalized into the carbonyl (resonance), giving the C–N bond partial double-bond character that prevents rotation.

# Carbohydrates (chemistry) {#carbohydrates}
group: biochem
tags: biochemistry, carbohydrates
source: osbiochem
requires: carbonyls, stereochemistry

Monosaccharides are polyhydroxy **aldoses** (glucose) or **ketoses** (fructose). **D/L** refers to the configuration of the stereocentre farthest from the carbonyl (natural sugars are D). Glucose has 4 stereocentres (16 aldohexose stereoisomers); **epimers** differ at one centre (glucose and galactose at C4).

In water, sugars cyclize to **hemiacetals**: glucose forms a six-membered **pyranose**; the new stereocentre (**anomeric carbon**) gives **α** (OH axial/down) and **β** (equatorial/up) anomers, interconverting by **mutarotation**. β-D-glucopyranose has all large groups equatorial (most stable).

**Glycosidic bonds** (acetals) join sugars: maltose α(1→4), lactose β(1→4) galactose–glucose, sucrose α1→β2 (non-reducing). Polysaccharides: **starch/glycogen** α(1→4) with α(1→6) branches (digestible by humans); **cellulose** β(1→4) (not digestible by humans). **Reducing sugars** have a free hemiacetal.

?compare Starch versus cellulose?
= Both are glucose polymers. Starch uses α(1→4) links (helical, digestible by amylase); cellulose uses β(1→4) (straight, H-bonded fibres, indigestible to humans).

?recall What is the anomeric carbon?
= The former carbonyl carbon that becomes a new stereocentre when the sugar cyclizes (C1 in glucose), giving α and β forms.

# Lipids (chemistry) {#lipids}
group: biochem
tags: biochemistry, lipids
source: osbiochem
requires: acyl-substitution

- **Fatty acids**: long carboxylic acids. **Saturated** (no C=C; straight, pack well, solid fats) vs **unsaturated** (cis C=C kinks; liquid oils). **Trans fats** (from partial hydrogenation) pack like saturated fats and raise cardiovascular risk. Omega-3 and omega-6 are named from the methyl end.
- **Triacylglycerols**: glycerol triesters; energy storage (≈9 kcal/g vs 4 for carbohydrate). Saponification makes soap (amphipathic carboxylates forming micelles).
- **Phospholipids**: glycerol + two fatty acids + phosphate head group; amphipathic, form bilayers.
- **Steroids**: four fused rings: cholesterol (membranes; precursor of steroid hormones, bile acids, vitamin D).
- **Eicosanoids** (prostaglandins from arachidonic acid; aspirin inhibits COX), terpenes (isoprene units), fat-soluble vitamins A, D, E, K.

?explain Why are unsaturated fats liquid at room temperature?
= Cis double bonds put kinks in the chains, so they can't pack tightly; weaker dispersion forces lower the melting point.

?recall How does aspirin reduce inflammation at the molecular level?
= It irreversibly acetylates cyclooxygenase (COX), blocking conversion of arachidonic acid into prostaglandins.

# Nucleotides and nucleic acid chemistry {#nucleotides}
group: biochem
tags: biochemistry, nucleic acids
source: osbiochem
requires: carbohydrates

A **nucleoside** = base + sugar (ribose or 2′-deoxyribose) joined by a β-N-glycosidic bond; a **nucleotide** adds phosphate(s) at 5′. **Purines** (two rings: A, G) and **pyrimidines** (one ring: C, T, U).

Nucleic acids are joined by **3′→5′ phosphodiester bonds**; the backbone is negatively charged. DNA lacks the 2′-OH, making it far more stable than RNA (RNA's 2′-OH can attack its own phosphate and cleave the chain under basic conditions).

**Base pairing**: G≡C three H-bonds, A=T two; GC-rich DNA melts at higher temperature. **Base stacking** (hydrophobic and van der Waals) contributes most to helix stability. **ATP**'s phosphoanhydride bonds store energy; **NAD⁺**, **FAD** and **coenzyme A** are nucleotide-derived coenzymes.

?explain Why is DNA chemically more stable than RNA?
= DNA lacks the 2′-hydroxyl that, in RNA, can attack the adjacent phosphodiester bond and cleave the backbone.

?apply Which melts at a higher temperature: a DNA with 30% GC or one with 60% GC?
= 60% GC: G–C pairs have three hydrogen bonds and stack more strongly.
