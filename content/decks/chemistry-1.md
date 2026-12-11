---
id: chemistry-1
title: Chemistry 1: Atoms, Bonds & Reactions
subject: Chemistry
level: 1
start: paused
track: Chemistry · Level 1 · General chemistry I
description: The foundations of chemistry — measurement, atomic structure, the periodic table, quantum model of the atom, bonding and molecular shape, the mole and stoichiometry, reaction types, gases and intermolecular forces. Follows OpenStax Chemistry 2e and MIT 5.111.
---

## Resources
- oschem | [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e) | Open textbook | book
- mit5111 | [MIT 5.111SC Principles of Chemical Science](https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/) | MIT OpenCourseWare | course
- khanchem | [Khan Academy: Chemistry](https://www.khanacademy.org/science/chemistry) | Khan Academy | course
- libre | [LibreTexts Chemistry](https://chem.libretexts.org/) | LibreTexts | notes
- ptable | [Ptable: interactive periodic table](https://ptable.com/) | Ptable | notes

# Matter, measurement and significant figures {#measurement}
group: foundations
tags: foundations, units
source: oschem

Matter is anything with mass and volume. **Pure substances** (elements, compounds) have fixed composition; **mixtures** are homogeneous (solutions) or heterogeneous. **Physical changes** keep identity (melting); **chemical changes** make new substances (burning).

SI base units: kg, m, s, mol, K, A, cd. Prefixes: k (10³), c (10⁻²), m (10⁻³), µ (10⁻⁶), n (10⁻⁹). **Dimensional analysis**: multiply by conversion factors equal to 1 so units cancel.

**Significant figures**: all nonzero digits count; zeros between them count; leading zeros don't; trailing zeros count only with a decimal point. Multiplying/dividing: keep the fewest sig figs. Adding/subtracting: keep the fewest decimal places. **Accuracy** = closeness to the true value; **precision** = reproducibility.

?recall How many significant figures in 0.004050?
= Four (4, 0, 5, 0): leading zeros don't count, the trailing zero after the decimal does.

?apply Convert 65 miles per hour to metres per second (1 mile = 1609 m).
= 65 × 1609 m / 3600 s ≈ 29 m/s.

?compare Accuracy versus precision?
= Accuracy: how close measurements are to the true value. Precision: how close repeated measurements are to each other. You can be precise but inaccurate (a consistent bias).

# Atomic structure and isotopes {#atoms}
group: atoms
tags: atoms
source: oschem
requires: measurement

An atom has a tiny dense **nucleus** (protons + neutrons) surrounded by electrons. **Atomic number Z** = protons (defines the element); **mass number A** = protons + neutrons. Notation: ¹⁴₆C.

**Isotopes** have the same Z but different neutron numbers. The **atomic mass** on the periodic table is the abundance-weighted average of isotope masses (in u, where 1 u = 1/12 the mass of a ¹²C atom).

Historical models: Dalton (indivisible atoms) → Thomson (electron, "plum pudding") → **Rutherford** (gold foil: most α particles pass through, a few bounce back, so a small dense positive nucleus) → Bohr (quantized orbits) → quantum mechanical model.

?apply Chlorine is 75.8% ³⁵Cl (34.97 u) and 24.2% ³⁷Cl (36.97 u). What is its average atomic mass?
= 0.758 × 34.97 + 0.242 × 36.97 ≈ 26.51 + 8.95 = 35.45 u.

?recall What did Rutherford's gold foil experiment show?
= Atoms are mostly empty space with a tiny, dense, positively charged nucleus, since most alpha particles passed straight through but a few were deflected sharply.

?recall How many protons, neutrons and electrons are in ⁵⁶Fe³⁺?
= Z = 26 protons; 56 − 26 = 30 neutrons; 26 − 3 = 23 electrons.

# Light and quantized energy {#light-quantum}
group: quantum
tags: quantum, spectroscopy
source: mit5111
requires: atoms

Light is an electromagnetic wave: **c = λν**. It also comes in **photons** with energy **E = hν = hc/λ** (h = 6.626 × 10⁻³⁴ J·s).

- **Photoelectric effect**: electrons are ejected only if each photon exceeds the metal's work function; brightness changes the number, not the energy, of electrons. Evidence for photons.
- **Line spectra**: atoms emit/absorb only specific wavelengths. **Bohr model** for hydrogen: Eₙ = −2.18 × 10⁻¹⁸ J / n². A photon is emitted when an electron drops levels: ΔE = hν.
- **Wave–particle duality**: electrons have wavelength **λ = h/mv** (de Broglie). **Heisenberg uncertainty**: position and momentum can't both be known precisely.

?apply What is the energy of a photon of 500 nm light?
= E = hc/λ = (6.626 × 10⁻³⁴)(3.00 × 10⁸)/(5.00 × 10⁻⁷) ≈ 3.98 × 10⁻¹⁹ J.

?explain Why does dim ultraviolet light eject electrons from a metal when bright red light can't?
= Ejection depends on each photon's energy (frequency), not on intensity. UV photons individually exceed the work function; red photons don't, however many there are.

# Quantum numbers and orbitals {#orbitals}
group: quantum
tags: quantum, electrons
source: mit5111
requires: light-quantum

Solving the Schrödinger equation gives **orbitals**: regions of electron probability, labelled by four quantum numbers:

- **n** (principal, 1, 2, 3…): energy level and size.
- **l** (angular momentum, 0 to n−1): shape. l = 0 **s** (sphere), 1 **p** (dumbbell), 2 **d**, 3 **f**.
- **mₗ** (−l to +l): orientation; number of orbitals in a subshell = 2l + 1.
- **mₛ** (+½ or −½): electron spin.

Each orbital holds at most **two electrons** of opposite spin (**Pauli exclusion principle**). Shell n holds 2n² electrons. Nodes: n − 1 total; l angular nodes.

?recall What are the allowed values of l and mₗ when n = 3?
= l = 0, 1, 2 (3s, 3p, 3d); mₗ ranges from −l to +l, giving 1 + 3 + 5 = 9 orbitals.

?apply How many electrons can occupy the n = 4 shell?
= 2n² = 32.

# Electron configurations {#electron-config}
group: quantum
tags: electrons, periodic table
source: oschem
requires: orbitals

**Aufbau**: fill lowest energy first: 1s 2s 2p 3s 3p **4s 3d** 4p 5s 4d 5p 6s 4f 5d 6p…
**Hund's rule**: in a subshell, electrons occupy separate orbitals with parallel spins before pairing.

Examples: O 1s² 2s² 2p⁴; Fe [Ar] 4s² 3d⁶. Exceptions: **Cr** [Ar] 4s¹ 3d⁵ and **Cu** [Ar] 4s¹ 3d¹⁰ (half-filled and filled d subshells are extra stable). Transition-metal **cations lose 4s electrons first**: Fe²⁺ is [Ar] 3d⁶.

**Valence electrons** (outermost) drive chemistry; the periodic table's blocks (s, p, d, f) match the subshell being filled. **Paramagnetic** species have unpaired electrons; **diamagnetic** have none.

?apply Write the electron configuration of S and of S²⁻.
= S: [Ne] 3s² 3p⁴. S²⁻: [Ne] 3s² 3p⁶ (= [Ar]).

?recall Which electrons does iron lose first when forming Fe²⁺?
= The 4s electrons, giving [Ar] 3d⁶.

?explain Is O₂ paramagnetic? How do you know from configuration alone, and why is it surprising?
= Yes. A single O atom has unpaired 2p electrons, but the real reason O₂ is paramagnetic needs molecular orbital theory: two unpaired electrons in π* orbitals, which a Lewis structure (all paired) fails to predict.

# Periodic trends {#periodic-trends}
group: atoms
tags: periodic table
source: khanchem
requires: electron-config

**Effective nuclear charge** (Z_eff ≈ Z − shielding) rises across a period; new shells are added going down a group. Hence:

- **Atomic radius**: decreases across, increases down.
- **Ionization energy** (energy to remove an electron): increases across, decreases down. Small dips at group 13 (new p subshell) and group 16 (first paired p electron).
- **Electron affinity**: generally more negative (more favourable) across, halogens highest.
- **Electronegativity** (pull on bonding electrons; Pauling): increases across and up; **F = 4.0** is the highest.
- **Ions**: cations are smaller than their atoms, anions larger. Isoelectronic ions shrink as Z rises (O²⁻ > F⁻ > Na⁺ > Mg²⁺).

Families: alkali metals (1), alkaline earths (2), transition metals, halogens (17), noble gases (18).

?recall Rank Na, Mg, K by first ionization energy.
= K < Na < Mg. K is lower than Na (bigger, farther electron); Mg is higher than Na (more Z_eff across the period).

?explain Why is the second ionization energy of Na enormous compared with its first?
= The second electron comes from the filled n = 2 core (a noble-gas configuration), much closer to the nucleus and with far higher effective nuclear charge.

?apply Order these by radius: Cl⁻, K⁺, Ar, S²⁻.
= All have 18 electrons; more protons pull harder: S²⁻ > Cl⁻ > Ar > K⁺.

# Ionic and covalent bonding {#bonding}
group: bonding
tags: bonding
source: oschem
requires: periodic-trends

- **Ionic bonds**: electron transfer, typically metal + nonmetal (large electronegativity difference, ≳ 1.8–2). Ions form lattices; **lattice energy** grows with charge and shrinks with distance (Coulomb's law: ∝ q₁q₂/r). High melting points, conduct when molten or dissolved.
- **Covalent bonds**: shared electron pairs between nonmetals. **Polar** if electronegativities differ (partial charges δ+/δ−); **nonpolar** if equal.
- **Metallic bonding**: cations in a sea of delocalized electrons; conducts, malleable.

Bond **order** ↑ → bond **length** ↓ and bond **energy** ↑ (C–C 154 pm, C=C 134 pm, C≡C 120 pm).

?apply Which has the larger lattice energy, NaCl or MgO? Why?
= MgO: its ions carry +2 and −2 charges (four times the charge product) and are smaller, so the Coulomb attraction is much stronger.

?compare Ionic versus covalent compounds in properties?
= Ionic: high melting points, brittle, conduct when molten or dissolved. Covalent molecular: low melting points, generally don't conduct. (Network covalent solids like diamond are the hard, high-melting exception.)

# Lewis structures and formal charge {#lewis}
group: bonding
tags: bonding, structures
source: khanchem
requires: bonding

Steps: count valence electrons (adjust for charge); connect atoms with single bonds (least electronegative atom usually central, never H); complete octets on outer atoms; place leftovers on the central atom; form multiple bonds if the central atom lacks an octet.

**Formal charge** = valence electrons − nonbonding electrons − ½ bonding electrons. The best structure minimizes formal charges and puts negative charge on more electronegative atoms.

**Resonance**: when several valid structures differ only in electron placement, the real molecule is a **hybrid** (ozone's two O–O bonds are identical, order 1.5; carbonate's three C–O bonds are equivalent).

Octet exceptions: odd-electron species (NO), incomplete octets (BF₃), **expanded octets** for period 3+ (SF₆, PCl₅).

?apply Draw the Lewis structure of CO₂ and give the formal charges.
= O=C=O with two lone pairs on each O; 16 valence electrons; all formal charges zero.

?explain What does resonance mean physically?
= The molecule is not flipping between structures; it is a single hybrid with electrons delocalized, so bonds have intermediate, equal lengths.

?recall Calculate the formal charge on N in NH₄⁺.
= 5 − 0 − ½(8) = +1.

# VSEPR and molecular geometry {#vsepr}
group: bonding
tags: geometry
source: oschem
requires: lewis

Electron domains (bonds count once regardless of order; lone pairs count) repel and spread out:

| Domains | Electron geometry | With lone pairs |
|---|---|---|
| 2 | linear 180° | — |
| 3 | trigonal planar 120° | bent (1 LP) |
| 4 | tetrahedral 109.5° | trigonal pyramidal (1 LP, NH₃ 107°), bent (2 LP, H₂O 104.5°) |
| 5 | trigonal bipyramidal | seesaw, T-shaped, linear |
| 6 | octahedral 90° | square pyramidal, square planar |

Lone pairs repel more than bonding pairs, compressing angles. **Molecular polarity** needs polar bonds **and** an asymmetric shape: CO₂ and CCl₄ are nonpolar (dipoles cancel), H₂O and NH₃ are polar.

?apply Predict the shape and polarity of SF₄.
= Five domains (4 bonds + 1 lone pair): seesaw; asymmetric, so polar.

?explain Why is CO₂ nonpolar even though C=O bonds are polar?
= It is linear, so the two equal bond dipoles point opposite ways and cancel.

# Hybridization and molecular orbitals {#hybridization}
group: bonding
tags: bonding, orbitals
source: mit5111
requires: vsepr

**Valence bond theory**: atomic orbitals mix into **hybrid** orbitals matching the geometry: **sp** (linear), **sp²** (trigonal planar), **sp³** (tetrahedral), sp³d, sp³d². End-on overlap gives **σ bonds**; side-on p overlap gives **π bonds**. A double bond = 1σ + 1π; triple = 1σ + 2π. π bonds prevent rotation (cis/trans isomers).

**Molecular orbital theory**: atomic orbitals combine into **bonding** (lower energy) and **antibonding** (*) MOs spread over the molecule. **Bond order = ½(bonding − antibonding electrons)**. Explains O₂'s paramagnetism (two unpaired π* electrons), why He₂ doesn't exist (bond order 0), and delocalization in benzene.

?apply What is the hybridization of each carbon in ethyne (HC≡CH), and how many σ and π bonds are there?
= Both carbons are sp. Bonds: 3 σ (two C–H, one C–C) and 2 π.

?apply Use MO theory to find the bond order of N₂ and of N₂⁺.
= N₂: 10 valence electrons, 8 bonding and 2 antibonding → (8 − 2)/2 = 3. N₂⁺ loses a bonding electron → 2.5.

# Naming compounds {#nomenclature}
group: reactions
tags: nomenclature
source: oschem
requires: bonding

- **Ionic**: cation then anion. Metals with several charges use Roman numerals: FeCl₃ is iron(III) chloride. Polyatomic ions to memorize: NH₄⁺ ammonium, OH⁻ hydroxide, NO₃⁻ nitrate, NO₂⁻ nitrite, SO₄²⁻ sulfate, SO₃²⁻ sulfite, PO₄³⁻ phosphate, CO₃²⁻ carbonate, HCO₃⁻ bicarbonate, C₂H₃O₂⁻ acetate, MnO₄⁻ permanganate, Cr₂O₇²⁻ dichromate, ClO₄⁻ perchlorate, ClO⁻ hypochlorite, CN⁻ cyanide.
- **Molecular (binary covalent)**: Greek prefixes: N₂O₄ dinitrogen tetroxide, CO carbon monoxide.
- **Acids**: binary HCl hydrochloric acid; oxyacids: -ate → -ic (H₂SO₄ sulfuric), -ite → -ous (HNO₂ nitrous).
- **Hydrates**: CuSO₄·5H₂O copper(II) sulfate pentahydrate.

?recall Name Fe₂(SO₄)₃ and HClO₂.
= Iron(III) sulfate; chlorous acid (from chlorite, ClO₂⁻).

?apply Write formulas for ammonium phosphate and calcium hydrogen carbonate.
= (NH₄)₃PO₄; Ca(HCO₃)₂.

# The mole and molar mass {#mole}
group: stoichiometry
tags: stoichiometry
source: oschem
requires: atoms

A **mole** is 6.022 × 10²³ particles (**Avogadro's number**). **Molar mass** (g/mol) numerically equals the formula mass in u: H₂O = 18.02 g/mol.

Conversions: grams ⇄ moles (÷ or × molar mass) ⇄ particles (× or ÷ N_A).

**Percent composition** = mass of element / molar mass × 100. **Empirical formula**: assume 100 g, convert % to moles, divide by the smallest, round to whole numbers. **Molecular formula** = (molar mass / empirical formula mass) × empirical formula.

?apply How many molecules are in 9.0 g of water?
= 9.0 / 18.0 = 0.50 mol × 6.022 × 10²³ ≈ 3.0 × 10²³ molecules.

?apply A compound is 40.0% C, 6.7% H, 53.3% O, molar mass 180 g/mol. Find its molecular formula.
= Moles per 100 g: C 3.33, H 6.65, O 3.33 → ratio 1:2:1 → CH₂O (30 g/mol). 180/30 = 6 → C₆H₁₂O₆.

# Balancing equations and stoichiometry {#stoichiometry}
group: stoichiometry
tags: stoichiometry, reactions
source: khanchem
requires: mole

Balance by adjusting **coefficients** (never subscripts) so atoms of each element are conserved. Tip: balance elements appearing once on each side first, H and O last; use fractions then clear them.

Stoichiometry route: **grams A → moles A → (mole ratio) → moles B → grams B**.

- **Limiting reactant**: the one that runs out first; it fixes how much product forms. Compute product from each reactant; the smaller amount wins.
- **Percent yield** = actual / theoretical × 100.

?apply Balance: C₃H₈ + O₂ → CO₂ + H₂O.
= C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.

?apply 10.0 g H₂ reacts with 64.0 g O₂ to make water. Which is limiting, and how much water forms?
= H₂: 4.96 mol (needs 2.48 mol O₂); O₂: 2.00 mol. O₂ is limiting. 2 H₂O per O₂ → 4.00 mol × 18.02 = 72.1 g water.

# Solutions and concentration {#solutions}
group: stoichiometry
tags: solutions
source: oschem
requires: stoichiometry

**Molarity** M = moles solute / litres of solution. **Dilution**: M₁V₁ = M₂V₂. Other units: molality (mol/kg solvent, temperature-independent), mass percent, ppm, mole fraction.

**Solubility rules** (in water): all Group 1 and NH₄⁺ salts and all nitrates and acetates are soluble; most chlorides, bromides, iodides soluble except with Ag⁺, Pb²⁺, Hg₂²⁺; most sulfates soluble except Ba²⁺, Pb²⁺, Ca²⁺, Sr²⁺; most hydroxides, carbonates, phosphates and sulfides insoluble (except with Group 1/NH₄⁺).

**Titration**: add a solution of known concentration until the **equivalence point** (moles match stoichiometrically), seen with an indicator.

?apply How much 12.0 M HCl is needed to make 500 mL of 1.50 M HCl?
= V₁ = M₂V₂/M₁ = 1.50 × 500 / 12.0 = 62.5 mL, diluted to 500 mL.

?apply 25.0 mL of NaOH is neutralized by 18.6 mL of 0.100 M HCl. What is [NaOH]?
= Moles HCl = 1.86 × 10⁻³ = moles NaOH; ÷ 0.0250 L = 0.0744 M.

# Types of chemical reactions {#reaction-types}
group: reactions
tags: reactions
source: oschem
requires: solutions, nomenclature

- **Precipitation**: two soluble salts form an insoluble one. Write **net ionic equations**, dropping **spectator ions**: Ag⁺(aq) + Cl⁻(aq) → AgCl(s).
- **Acid–base (neutralization)**: acid + base → salt + water. Net: H⁺ + OH⁻ → H₂O.
- **Gas-forming**: carbonates + acid → CO₂.
- **Redox**: electron transfer. **Oxidation is loss** of electrons, **reduction is gain** (OIL RIG). Includes **combustion**, single replacement (Zn + Cu²⁺ → Zn²⁺ + Cu), and combination/decomposition often.

**Oxidation numbers**: elements 0; monatomic ions = charge; O usually −2 (−1 in peroxides); H +1 with nonmetals (−1 in metal hydrides); F −1; sum = overall charge.

?apply Write the net ionic equation for mixing Pb(NO₃)₂(aq) and KI(aq).
= Pb²⁺(aq) + 2 I⁻(aq) → PbI₂(s). K⁺ and NO₃⁻ are spectators.

?apply In 2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu, what is oxidized and what is the oxidizing agent?
= Al is oxidized (0 → +3); Cu²⁺ is reduced and is the oxidizing agent.

?recall What is the oxidation number of Mn in KMnO₄?
= K +1, four O = −8, so Mn = +7.

# Thermochemistry {#thermochemistry}
group: energy
tags: energy, thermochemistry
source: oschem
requires: stoichiometry

**Enthalpy change ΔH** = heat at constant pressure. **Exothermic** ΔH < 0 (releases heat); **endothermic** ΔH > 0.

- **Calorimetry**: q = m c ΔT (water c = 4.184 J/g·°C). In a coffee-cup calorimeter q_rxn = −q_solution.
- **Hess's law**: ΔH is a state function, so add reaction steps (flip → change sign; multiply → scale ΔH).
- **Standard enthalpy of formation** ΔH°f (elements in standard states = 0): **ΔH°rxn = Σ n ΔH°f(products) − Σ n ΔH°f(reactants)**.
- **Bond enthalpies**: ΔH ≈ Σ bonds broken − Σ bonds formed (estimate).

?apply 50.0 g of water warms from 22.0 °C to 28.5 °C. How much heat was absorbed?
= q = 50.0 × 4.184 × 6.5 ≈ 1.36 × 10³ J = 1.36 kJ.

?apply Given ΔH°f: CO₂ −393.5, H₂O(l) −285.8, CH₄ −74.8 kJ/mol, find ΔH° for CH₄ + 2 O₂ → CO₂ + 2 H₂O(l).
= [−393.5 + 2(−285.8)] − [−74.8 + 0] = −965.1 + 74.8 = −890.3 kJ.

?explain Why is bond breaking always endothermic?
= Energy must be put in to separate atoms held together by attraction; energy is released only when new bonds form.

# Gas laws {#gases}
group: states
tags: gases
source: khanchem
requires: mole

**Ideal gas law**: **PV = nRT** (R = 0.08206 L·atm/mol·K = 8.314 J/mol·K). Use kelvin. Special cases: Boyle (PV const), Charles (V ∝ T), Avogadro (V ∝ n). At STP (0 °C, 1 atm) one mole occupies 22.4 L.

- **Dalton's law**: P_total = Σ partial pressures; Pᵢ = xᵢ P_total.
- Density: d = PM/RT; molar mass M = dRT/P.
- **Kinetic molecular theory**: average kinetic energy ∝ T; **u_rms = √(3RT/M)**. **Graham's law**: rate of effusion ∝ 1/√M.
- **Real gases** deviate at **high pressure** (molecular volume) and **low temperature** (attractions): van der Waals equation corrects with a and b.

?apply What volume does 2.00 mol of gas occupy at 27 °C and 1.50 atm?
= V = nRT/P = 2.00 × 0.08206 × 300 / 1.50 ≈ 32.8 L.

?apply How much faster does H₂ effuse than O₂?
= √(32/2) = √16 = 4 times faster.

?explain Under which conditions do gases behave least ideally, and why?
= High pressure (molecules' own volume is a significant fraction) and low temperature (intermolecular attractions matter as molecules move slowly).

# Intermolecular forces {#imf}
group: states
tags: liquids, forces
source: oschem
requires: vsepr

Weakest to strongest (typically):
- **London dispersion**: in all molecules; temporary dipoles; grow with size/polarizability (I₂ is solid, F₂ a gas).
- **Dipole–dipole**: between polar molecules.
- **Hydrogen bonding**: H bonded to **N, O or F** attracted to a lone pair on N, O or F. Explains water's high boiling point, ice's lower density, DNA base pairing.
- **Ion–dipole**: ions in water (dissolving salts).

Stronger IMFs → higher boiling point, viscosity and surface tension, lower vapour pressure. "**Like dissolves like**": polar dissolves polar/ionic; nonpolar dissolves nonpolar.

?apply Rank by boiling point: CH₄, H₂O, H₂S.
= CH₄ < H₂S < H₂O: CH₄ only dispersion; H₂S dipole–dipole; H₂O hydrogen bonds.

?explain Why does ice float?
= Hydrogen bonds lock water into an open hexagonal lattice in ice, which is less dense than liquid water.

# Phase changes and phase diagrams {#phases}
group: states
tags: phases
source: oschem
requires: imf, thermochemistry

During a phase change, **temperature stays constant** while heat goes into breaking IMFs (**heat of fusion**, **heat of vaporization**; ΔH_vap of water = 40.7 kJ/mol, much larger than ΔH_fus 6.01 kJ/mol).

A liquid **boils** when its vapour pressure equals the external pressure (so water boils below 100 °C at altitude). **Clausius–Clapeyron**: ln(P₂/P₁) = −(ΔH_vap/R)(1/T₂ − 1/T₁).

**Phase diagram**: regions of solid, liquid, gas; the **triple point** (all three coexist) and **critical point** (beyond it, a **supercritical fluid**). Water's solid–liquid line slopes **backward** (pressure can melt ice) because ice is less dense.

Solids: **crystalline** (ordered lattice: ionic, molecular, covalent-network, metallic) vs **amorphous** (glass).

?explain Why does a steam burn hurt more than a burn from water at the same temperature?
= Steam releases its large heat of vaporization as it condenses on the skin, in addition to the heat released as the water cools.

?recall What happens beyond a substance's critical point?
= Liquid and gas become indistinguishable: a supercritical fluid, with properties of both (e.g. supercritical CO₂ used to decaffeinate coffee).

# Colligative properties {#colligative}
group: states
tags: solutions
source: libre
requires: solutions, phases

Properties depending on **number** of solute particles, not identity:
- **Vapour pressure lowering** (Raoult's law: P = x_solvent P°).
- **Boiling point elevation** ΔT_b = i K_b m.
- **Freezing point depression** ΔT_f = i K_f m (water K_f = 1.86 °C/m).
- **Osmotic pressure** Π = i MRT.

**van 't Hoff factor i**: particles per formula unit (NaCl ≈ 2, CaCl₂ ≈ 3, glucose 1; real values slightly lower from ion pairing).

Uses: salting roads, antifreeze, IV fluids must be isotonic (~0.9% NaCl), determining molar masses of proteins by osmotic pressure.

?apply What is the freezing point of water with 1.00 mol NaCl in 1.00 kg?
= ΔT_f = 2 × 1.86 × 1.00 = 3.72 °C, so about −3.7 °C.

?explain Why is CaCl₂ more effective than NaCl at melting ice per mole?
= Each CaCl₂ gives three ions versus two for NaCl, and colligative effects scale with particle count.
