---
id: chemistry-2
title: Chemistry 2: Equilibrium, Energy & Change
subject: Chemistry
level: 2
start: paused
track: Chemistry · Level 2 · General chemistry II
description: How far and how fast reactions go — kinetics, chemical equilibrium, acids and bases, buffers and titrations, solubility, thermodynamics (entropy and Gibbs energy), electrochemistry, nuclear chemistry, and coordination chemistry. Follows OpenStax Chemistry 2e and MIT 5.112.
---

## Resources
- oschem2 | [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e) | Open textbook | book
- mit5112 | [MIT 5.112 Principles of Chemical Science](https://ocw.mit.edu/courses/5-112-principles-of-chemical-science-fall-2005/) | MIT OpenCourseWare | course
- khanchem2 | [Khan Academy: Chemistry](https://www.khanacademy.org/science/chemistry) | Khan Academy | course
- libre2 | [LibreTexts Chemistry](https://chem.libretexts.org/) | LibreTexts | notes

# Reaction rates and rate laws {#rates}
group: kinetics
tags: kinetics
source: oschem2
requires: chemistry-1/stoichiometry

**Rate** = change in concentration per time, e.g. −Δ[A]/Δt, scaled by coefficients so all species give the same rate.

**Rate law**: rate = k[A]^m[B]^n, with orders m, n found **experimentally** (not from coefficients, unless the step is elementary). Overall order = m + n. Find orders by the **method of initial rates**: if doubling [A] doubles the rate, first order in A; quadruples, second order; no change, zero order.

Units of k depend on overall order (first order: s⁻¹; second: M⁻¹s⁻¹).

?apply Doubling [A] (with [B] fixed) quadruples the rate; doubling [B] (with [A] fixed) doubles it. Write the rate law.
= rate = k[A]²[B]; third order overall.

?recall Can you read reaction orders from a balanced overall equation?
= No, orders come from experiment (they equal coefficients only for elementary steps).

# Integrated rate laws and half-life {#integrated-rates}
group: kinetics
tags: kinetics
source: khanchem2
requires: rates

| Order | Integrated law | Linear plot | Half-life |
|---|---|---|---|
| 0 | [A] = [A]₀ − kt | [A] vs t | [A]₀/2k |
| 1 | ln[A] = ln[A]₀ − kt | ln[A] vs t | **0.693/k** (constant) |
| 2 | 1/[A] = 1/[A]₀ + kt | 1/[A] vs t | 1/(k[A]₀) |

First-order half-life is independent of concentration, which is why it describes radioactive decay and most drug elimination.

?apply A first-order reaction has k = 0.0231 min⁻¹. What is its half-life, and what fraction remains after 90 min?
= t½ = 0.693/0.0231 = 30 min. 90 min = 3 half-lives → (1/2)³ = 1/8 remains.

?recall Which plot is linear for a second-order reaction?
= 1/[A] versus time (slope k).

# Collision theory, activation energy and catalysis {#arrhenius}
group: kinetics
tags: kinetics, catalysis
source: oschem2
requires: integrated-rates

Molecules must collide with enough energy (≥ **activation energy Eₐ**) and the right orientation. The **Arrhenius equation**: **k = A e^{−Eₐ/RT}**; two-point form ln(k₂/k₁) = −(Eₐ/R)(1/T₂ − 1/T₁). A rough rule: rates often double per 10 °C rise.

On an energy diagram, the **transition state** sits at the peak; **intermediates** sit in valleys between steps.

**Catalysts** provide an alternative pathway with lower Eₐ; they speed forward and reverse equally, so they **don't change equilibrium** or ΔH. Homogeneous (same phase), heterogeneous (surfaces: catalytic converters, Haber process iron), enzymes.

?apply A reaction's rate constant triples from 300 K to 320 K. Estimate Eₐ.
= ln 3 = (Eₐ/8.314)(1/300 − 1/320) → 1.099 = (Eₐ/8.314)(2.08 × 10⁻⁴) → Eₐ ≈ 4.4 × 10⁴ J/mol ≈ 44 kJ/mol.

?explain Why doesn't a catalyst change the equilibrium constant?
= It lowers the barrier for forward and reverse reactions equally, so equilibrium is reached faster but at the same position; ΔG is unchanged.

# Reaction mechanisms {#mechanisms}
group: kinetics
tags: kinetics, mechanisms
source: libre2
requires: arrhenius

A **mechanism** is a series of **elementary steps** whose sum is the overall equation. Each elementary step's rate law follows its molecularity (unimolecular, bimolecular; termolecular is rare).

The **rate-determining step** (slowest) controls the overall rate. If a fast equilibrium precedes the slow step, substitute for the intermediate using that equilibrium. A valid mechanism must (1) sum to the overall equation and (2) predict the observed rate law. Intermediates must not appear in the final rate law. Chain reactions involve initiation, propagation and termination (radicals).

?apply Mechanism: (1) NO₂ + NO₂ → NO₃ + NO (slow); (2) NO₃ + CO → NO₂ + CO₂ (fast). Overall reaction and rate law?
= Overall NO₂ + CO → NO + CO₂. Rate = k[NO₂]², set by the slow first step (CO doesn't appear).

?compare Transition state versus intermediate?
= A transition state is a fleeting maximum-energy arrangement that can't be isolated. An intermediate is a real species formed in one step and consumed in a later one, at a local energy minimum.

# Chemical equilibrium and K {#equilibrium}
group: equilibrium
tags: equilibrium
source: oschem2
requires: rates

At **dynamic equilibrium**, forward and reverse rates are equal and concentrations stay constant. For aA + bB ⇌ cC + dD:

**K = [C]^c[D]^d / ([A]^a[B]^b)**, using products over reactants; pure solids and liquids are omitted. Kp uses partial pressures; **Kp = Kc(RT)^Δn**.

- K ≫ 1: products favoured; K ≪ 1: reactants favoured.
- Reverse the reaction → 1/K; multiply coefficients by n → K^n; add reactions → multiply Ks.
- **Reaction quotient Q** has the same form with current values: Q < K → proceeds forward; Q > K → reverse.

?apply For N₂ + 3 H₂ ⇌ 2 NH₃, K = 0.5. What is K for 2 NH₃ ⇌ N₂ + 3 H₂, and for ½N₂ + 3/2 H₂ ⇌ NH₃?
= Reverse: 1/0.5 = 2. Halved: √0.5 ≈ 0.71.

?apply For a reaction with K = 10, a mixture has Q = 50. Which way does it shift?
= Q > K, so it shifts toward reactants (reverse) until Q = K.

# ICE tables {#ice-tables}
group: equilibrium
tags: equilibrium, calculation
source: khanchem2
requires: equilibrium

Solve for equilibrium concentrations with an **ICE table** (Initial, Change, Equilibrium): write changes in terms of x using stoichiometry, substitute into K, and solve. If K is small relative to initial concentrations, use the **small-x approximation** (check: x < 5% of the initial value), otherwise use the quadratic formula.

?apply H₂ + I₂ ⇌ 2 HI, K = 49. Starting with 1.0 M H₂ and 1.0 M I₂, find [HI] at equilibrium.
= (2x)²/(1 − x)² = 49 → 2x/(1 − x) = 7 → x = 7/9 ≈ 0.78. [HI] = 2x ≈ 1.56 M.

?explain When is the small-x approximation valid?
= When K is small enough that x is under about 5% of the initial concentration it is subtracted from; otherwise solve exactly.

# Le Châtelier's principle {#le-chatelier}
group: equilibrium
tags: equilibrium
source: oschem2
requires: equilibrium

A system at equilibrium shifts to **counteract** a disturbance:
- **Add reactant / remove product** → shifts right (Q < K).
- **Increase pressure by reducing volume** → shifts toward **fewer gas moles**. Adding an inert gas at constant volume does nothing.
- **Temperature** is different: it **changes K**. Raising T favours the **endothermic** direction.
- Catalysts: no shift.

The Haber process (N₂ + 3 H₂ ⇌ 2 NH₃, ΔH < 0) runs at high pressure (favours fewer moles) and moderate temperature with a catalyst (a compromise between yield and rate), removing NH₃ as it forms.

?apply For 2 SO₂ + O₂ ⇌ 2 SO₃ (exothermic), list three ways to increase SO₃ yield.
= Raise pressure (3 → 2 gas moles), lower temperature (exothermic forward), add O₂ or SO₂, or remove SO₃.

?explain Why does temperature change K when concentration changes don't?
= K depends on ΔG° = −RT ln K, which varies with T; changing concentrations only changes Q, and the system re-equilibrates to the same K.

# Acids and bases: definitions and strength {#acids-bases}
group: acid-base
tags: acids, bases
source: oschem2
requires: equilibrium

- **Arrhenius**: acids give H⁺, bases give OH⁻ in water.
- **Brønsted–Lowry**: acids **donate protons**, bases **accept** them. Each acid has a **conjugate base**: HA + H₂O ⇌ H₃O⁺ + A⁻.
- **Lewis**: acids accept electron pairs, bases donate them (BF₃ + NH₃).

**Strong acids** ionize completely: HCl, HBr, HI, HNO₃, H₂SO₄ (first proton), HClO₄ (HClO₃). Strong bases: Group 1 hydroxides, Ca/Sr/Ba(OH)₂. The **stronger the acid, the weaker its conjugate base**.

Acid strength trends: down a group, stronger (weaker H–X bond: HI > HF); across a period, stronger with electronegativity; more oxygens on oxyacids, stronger (HClO₄ > HClO); resonance-stabilized conjugate bases make stronger acids.

?recall Identify the conjugate pairs in NH₃ + H₂O ⇌ NH₄⁺ + OH⁻.
= NH₃/NH₄⁺ (base/conjugate acid) and H₂O/OH⁻ (acid/conjugate base).

?explain Why is HF a weak acid while HCl is strong, even though F is more electronegative?
= The H–F bond is much stronger and F⁻ is small and poorly stabilized in solution (strongly hydrated in a way that favours HF), so HF ionizes only partially.

# pH, Ka and Kb {#ph}
group: acid-base
tags: acids, calculation
source: khanchem2
requires: acids-bases, ice-tables

Water autoionizes: **Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴** at 25 °C. **pH = −log[H₃O⁺]**, pOH = −log[OH⁻], **pH + pOH = 14**.

Weak acid: **Ka = [H₃O⁺][A⁻]/[HA]**, pKa = −log Ka (smaller pKa = stronger). For a weak acid of concentration C with small Ka: **[H₃O⁺] ≈ √(Ka·C)**. Weak bases similarly with Kb; for conjugates **Ka·Kb = Kw**.

Salts: anions of weak acids make solutions basic (CH₃COO⁻), cations of weak bases acidic (NH₄⁺), small highly charged metal ions acidic (Al³⁺, Fe³⁺).

?apply What is the pH of 0.10 M acetic acid (Ka = 1.8 × 10⁻⁵)?
= [H₃O⁺] ≈ √(1.8 × 10⁻⁶) ≈ 1.34 × 10⁻³ M; pH ≈ 2.87.

?apply What is the pH of 0.020 M NaOH?
= [OH⁻] = 0.020, pOH = 1.70, pH = 12.30.

?recall Is a solution of NH₄Cl acidic, basic or neutral?
= Acidic: NH₄⁺ is the conjugate acid of the weak base NH₃; Cl⁻ is a negligible base.

# Buffers {#buffers}
group: acid-base
tags: buffers
source: oschem2
requires: ph

A **buffer** (weak acid + its conjugate base, or weak base + conjugate acid) resists pH change: added acid is consumed by A⁻, added base by HA.

**Henderson–Hasselbalch**: **pH = pKa + log([A⁻]/[HA])**. Equal amounts → pH = pKa. Buffers work best within **pKa ± 1**; **buffer capacity** rises with total concentration.

Blood is buffered at **pH 7.4** mainly by **carbonic acid/bicarbonate** (CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻), with lungs adjusting CO₂ and kidneys adjusting HCO₃⁻.

?apply A buffer has 0.20 M acetic acid (pKa 4.74) and 0.10 M acetate. What is its pH?
= 4.74 + log(0.10/0.20) = 4.74 − 0.30 = 4.44.

?explain Why can't a strong acid and its conjugate base form a buffer?
= The conjugate base of a strong acid (e.g. Cl⁻) is too weak to absorb added H⁺, so it can't neutralize added acid.

?apply Hyperventilation removes CO₂ quickly. What happens to blood pH?
= Losing CO₂ shifts the equilibrium to consume H⁺, so pH rises (respiratory alkalosis).

# Titration curves {#titrations}
group: acid-base
tags: titration
source: khanchem2
requires: buffers

- **Strong acid + strong base**: steep jump around pH 7; equivalence point **pH 7**.
- **Weak acid + strong base**: starts higher; buffer region; **at half-equivalence pH = pKa**; equivalence point **pH > 7** (the conjugate base is basic).
- **Weak base + strong acid**: equivalence point **pH < 7**.
- **Polyprotic acids** show several equivalence points.

Choose an **indicator** whose colour change (around its pKa ± 1) falls in the steep region: phenolphthalein (8.2–10) for weak acid/strong base, methyl orange (3.1–4.4) for weak base/strong acid.

?recall Why is the half-equivalence point useful?
= There [HA] = [A⁻], so pH = pKa, a direct way to measure the acid's pKa.

?apply Why is the equivalence point basic when titrating acetic acid with NaOH?
= At equivalence all acetic acid has become acetate, a weak base that hydrolyses water to make OH⁻.

# Solubility equilibria {#ksp}
group: equilibrium
tags: solubility
source: oschem2
requires: ice-tables

For a sparingly soluble salt, e.g. CaF₂(s) ⇌ Ca²⁺ + 2F⁻: **Ksp = [Ca²⁺][F⁻]²**. Molar solubility s: Ksp = s(2s)² = 4s³.

- **Common ion effect**: adding F⁻ lowers CaF₂'s solubility.
- **Precipitation**: if Q > Ksp a precipitate forms.
- **pH**: salts with basic anions (OH⁻, CO₃²⁻, F⁻, PO₄³⁻) dissolve more in acid (tooth enamel dissolves in acid; fluoride makes more acid-resistant fluorapatite).
- **Complex ion formation** (e.g. AgCl dissolves in NH₃ as Ag(NH₃)₂⁺) increases solubility.

?apply Ksp of AgCl = 1.8 × 10⁻¹⁰. What is its molar solubility in pure water and in 0.10 M NaCl?
= Pure water: s = √(1.8 × 10⁻¹⁰) ≈ 1.3 × 10⁻⁵ M. In 0.10 M Cl⁻: s ≈ 1.8 × 10⁻⁹ M (common ion effect).

?explain Why does acid rain dissolve limestone?
= H⁺ reacts with CO₃²⁻ (forming HCO₃⁻ and CO₂), removing carbonate so CaCO₃'s dissolution equilibrium shifts right.

# Entropy and the second law {#entropy}
group: thermo
tags: thermodynamics
source: mit5112
requires: chemistry-1/thermochemistry

**Entropy S** measures the number of microscopic arrangements (S = k ln W), loosely "dispersal of energy". Entropy increases with: solid → liquid → gas, more gas moles, higher temperature, dissolving (usually), larger and more complex molecules.

**Second law**: in any spontaneous process the entropy of the **universe** increases: ΔS_univ = ΔS_sys + ΔS_surr > 0, with ΔS_surr = −ΔH_sys/T. **Third law**: a perfect crystal at 0 K has S = 0, so absolute entropies (S°) can be tabulated. ΔS°rxn = Σ S°(products) − Σ S°(reactants).

?apply Predict the sign of ΔS for 2 H₂(g) + O₂(g) → 2 H₂O(l).
= Negative: 3 moles of gas become liquid.

?explain How can water freeze spontaneously below 0 °C if its entropy decreases?
= Freezing releases heat, which increases the surroundings' entropy (−ΔH/T); below 0 °C this exceeds the system's decrease, so ΔS_univ > 0.

# Gibbs free energy {#gibbs}
group: thermo
tags: thermodynamics
source: oschem2
requires: entropy, equilibrium

**ΔG = ΔH − TΔS** (at constant T and P). ΔG < 0 spontaneous; = 0 at equilibrium; > 0 non-spontaneous.

| ΔH | ΔS | Spontaneous |
|---|---|---|
| − | + | always |
| + | − | never |
| − | − | at low T |
| + | + | at high T |

Crossover temperature: T = ΔH/ΔS. Links: **ΔG° = −RT ln K** (K > 1 ⇔ ΔG° < 0); **ΔG = ΔG° + RT ln Q**; **ΔG° = −nFE°**.

?apply ΔH = +178 kJ, ΔS = +161 J/K for CaCO₃ → CaO + CO₂. Above what temperature is it spontaneous?
= T = 178,000/161 ≈ 1106 K (~830 °C).

?apply A reaction has ΔG° = −11.4 kJ/mol at 298 K. Find K.
= K = e^{11400/(8.314 × 298)} = e^{4.60} ≈ 100.

# Electrochemistry: galvanic cells {#galvanic}
group: electrochem
tags: electrochemistry, redox
source: oschem2
requires: chemistry-1/reaction-types, gibbs

A **galvanic (voltaic) cell** uses a spontaneous redox reaction to make current. **Oxidation at the anode** (−), **reduction at the cathode** (+) — "An Ox, Red Cat". Electrons flow anode → cathode through the wire; a **salt bridge** keeps solutions neutral.

**Standard reduction potentials** E° (vs the standard hydrogen electrode, 0 V): more positive = stronger oxidizing agent (F₂ +2.87 V; Li⁺ −3.04 V). **E°cell = E°cathode − E°anode**; positive → spontaneous.

**Balancing redox** in acid: split into half-reactions, balance atoms other than O and H, add H₂O for O, H⁺ for H, electrons for charge, equalize electrons, add. In base, then add OH⁻ to cancel H⁺.

?apply Zn²⁺/Zn E° = −0.76 V, Cu²⁺/Cu E° = +0.34 V. Find E°cell and the anode.
= Zn is oxidized (anode), Cu²⁺ reduced. E°cell = 0.34 − (−0.76) = 1.10 V.

?apply Balance in acid: MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺.
= MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O.

# The Nernst equation, batteries and electrolysis {#nernst}
group: electrochem
tags: electrochemistry
source: mit5112
requires: galvanic

**Nernst**: **E = E° − (RT/nF) ln Q = E° − (0.0592/n) log Q** at 25 °C. A cell's voltage falls as it runs (Q → K) until **E = 0 at equilibrium**; E°cell = (0.0592/n) log K. **Concentration cells** work purely from concentration differences (as in nerve membranes).

**Batteries**: alkaline (Zn/MnO₂), lead–acid (rechargeable), **lithium-ion** (Li⁺ shuttles between graphite and metal-oxide electrodes). **Fuel cells**: H₂ + O₂ → H₂O, continuously fed.

**Electrolysis** forces non-spontaneous reactions with external voltage (electroplating, Al production, splitting water). **Faraday's law**: charge **q = It**; moles of electrons = q/F (F = 96,485 C/mol).

**Corrosion** of iron is electrochemical; prevent by coating, galvanizing (zinc as a sacrificial anode) or cathodic protection.

?apply How long does it take to plate 1.00 g of Cu from Cu²⁺ using 2.00 A?
= 1.00/63.55 = 0.01574 mol Cu × 2 = 0.03147 mol e⁻ × 96,485 = 3037 C ÷ 2.00 A ≈ 1520 s ≈ 25 min.

?explain Why does a battery go "dead"?
= As it discharges, Q approaches K; by the Nernst equation E falls to zero at equilibrium.

# Nuclear chemistry {#nuclear}
group: nuclear
tags: nuclear
source: oschem2
requires: chemistry-1/atoms, integrated-rates

Unstable nuclei decay (stability depends on the neutron/proton ratio; band of stability):
- **α** (⁴₂He): Z −2, A −4. Stopped by paper; dangerous if ingested.
- **β⁻** (electron): neutron → proton; Z +1. Too many neutrons.
- **β⁺** (positron) or **electron capture**: proton → neutron; Z −1. Too few neutrons. (PET scans use positron emitters.)
- **γ**: high-energy photons, no change in Z or A.

Decay is **first order**: N = N₀e^{−kt}, t½ = 0.693/k. **Carbon-14 dating** (t½ = 5730 yr). **Mass defect** → binding energy via **E = mc²**; iron-56 has the highest binding energy per nucleon, so **fission** of heavy nuclei and **fusion** of light ones both release energy.

?apply Complete: ²³⁸₉₂U → ⁴₂He + ?
= ²³⁴₉₀Th.

?apply A bone has 25% of the ¹⁴C of living tissue. How old is it?
= Two half-lives: 2 × 5730 ≈ 11,460 years.

?explain Why do both fission and fusion release energy?
= Binding energy per nucleon peaks near iron. Splitting very heavy nuclei or fusing very light ones moves toward that peak, converting mass to energy.

# Coordination chemistry {#coordination}
group: inorganic
tags: inorganic, transition metals
source: libre2
requires: chemistry-1/electron-config, acids-bases

Transition metals form **complexes**: a central metal (Lewis acid) bound to **ligands** (Lewis bases). **Coordination number** 4 (tetrahedral or square planar) or 6 (octahedral). Ligands may be monodentate (NH₃, Cl⁻, H₂O) or **chelating** (ethylenediamine, EDTA — used to treat lead poisoning). Hemoglobin's iron is held by a porphyrin.

**Crystal field theory**: ligands split d orbitals (octahedral: e_g above t₂g by Δₒ). Large Δ (**strong-field** ligands: CN⁻, CO) → **low-spin**; small Δ (weak-field: I⁻, Cl⁻) → **high-spin**. Spectrochemical series: I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO.

Colour: the complex absorbs light of energy Δ and shows the **complementary colour**. Isomerism: cis/trans, optical (chiral).

?explain Why are many transition metal complexes coloured?
= Ligands split the d orbitals; electrons absorb visible light to jump between them, and we see the complementary colour of what is absorbed.

?apply [Fe(CN)₆]⁴⁻ is diamagnetic while [Fe(H₂O)₆]²⁺ is paramagnetic. Explain.
= Both are Fe²⁺ (d⁶). CN⁻ is strong-field: large Δ pairs all six electrons in t₂g (low-spin, diamagnetic). H₂O is weaker-field: electrons spread out with four unpaired (high-spin).
