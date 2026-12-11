---
id: physics-3
title: Physics 3: Modern Physics
subject: Physics
level: 3
start: paused
track: Physics · Level 3 · Relativity, quantum mechanics and beyond
description: Special and general relativity, the quantum revolution (photons, matter waves, uncertainty), the Schrödinger equation and its solvable systems, atoms and spin, statistical physics, solids and semiconductors, nuclear and particle physics, and cosmology, with a look at Lagrangian mechanics. Follows OpenStax University Physics Vol. 3, MIT 8.04 and 8.20.
---

## Resources
- osup3m | [OpenStax University Physics Volume 3](https://openstax.org/details/books/university-physics-volume-3) | Open textbook | book
- mit804 | [MIT 8.04 Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/) | MIT OpenCourseWare | course
- mit820 | [MIT 8.20 Introduction to Special Relativity](https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/) | MIT OpenCourseWare | course
- tmin | [The Theoretical Minimum (Susskind lectures)](https://theoreticalminimum.com/) | Stanford | video
- feynman3 | [The Feynman Lectures on Physics, Vol. III](https://www.feynmanlectures.caltech.edu/III_toc.html) | Caltech | book
- pdg | [Particle Data Group: Review of Particle Physics](https://pdg.lbl.gov/) | LBNL | notes

# Postulates of special relativity {#relativity-postulates}
group: relativity
tags: relativity
source: mit820
requires: physics-1/relative-motion, physics-2/maxwell

Einstein (1905): (1) the laws of physics are the same in all inertial frames; (2) the **speed of light c is the same for all observers**, regardless of the source's motion (consistent with Maxwell's equations and Michelson–Morley's null result).

Consequences: **simultaneity is relative** (events simultaneous in one frame aren't in another moving relative to it). The **Lorentz factor γ = 1/√(1 − v²/c²)** ≥ 1 governs everything; it matters only near c (at 0.1c, γ ≈ 1.005; at 0.866c, γ = 2).

?recall State Einstein's two postulates of special relativity.
= The laws of physics are identical in all inertial frames, and light in vacuum moves at c for every inertial observer.

?apply What is γ at v = 0.6c?
= γ = 1/√(1 − 0.36) = 1/0.8 = 1.25.

# Time dilation, length contraction and Lorentz transformations {#time-dilation}
group: relativity
tags: relativity
source: osup3m
requires: relativity-postulates

- **Time dilation**: a moving clock runs slow: **Δt = γΔt₀**, where Δt₀ is **proper time** (measured in the clock's rest frame). Muons created in the upper atmosphere reach the ground because their lifetimes are dilated; GPS satellites must correct for it.
- **Length contraction**: **L = L₀/γ** along the direction of motion (L₀ is proper length).
- **Lorentz transformation**: x′ = γ(x − vt), t′ = γ(t − vx/c²).
- **Velocity addition**: u′ = (u − v)/(1 − uv/c²): nothing exceeds c.
- **Spacetime interval** s² = (cΔt)² − Δx² is the same in all frames.
- **Twin paradox**: the travelling twin, who changes frames (accelerates), ages less.

?apply A muon (proper lifetime 2.2 µs) moves at 0.995c (γ ≈ 10). How long does it live in the lab frame, and how far can it travel?
= ≈ 22 µs; distance ≈ 0.995 × 3 × 10⁸ × 22 × 10⁻⁶ ≈ 6.6 km (versus ~660 m without dilation).

?explain In the muon's own frame, how does it reach the ground in its short lifetime?
= In its frame the atmosphere is length-contracted by γ, so the distance to the ground is short enough.

# Relativistic energy and momentum {#mass-energy}
group: relativity
tags: relativity, energy
source: mit820
requires: time-dilation

- Momentum **p = γmv**; total energy **E = γmc²**; rest energy **E₀ = mc²**; kinetic energy K = (γ − 1)mc² (reduces to ½mv² at low speed).
- **E² = (pc)² + (mc²)²**. Massless particles (photons): E = pc.
- An object with mass would need infinite energy to reach c.
- Mass–energy equivalence explains nuclear binding energy, fission/fusion yields and pair production (γ → e⁻ + e⁺ needs ≥ 1.022 MeV).

Useful: electron rest energy 0.511 MeV; proton 938 MeV.

?apply How much energy would converting 1 g of mass release?
= E = mc² = 10⁻³ × (3 × 10⁸)² = 9 × 10¹³ J (~21 kilotons of TNT).

?explain Why can't a massive particle reach the speed of light?
= Its energy γmc² diverges as v → c, so reaching c would require infinite energy.

# General relativity in brief {#general-relativity}
group: relativity
tags: relativity, gravity
source: tmin
requires: mass-energy, physics-1/gravitation

**Equivalence principle**: locally, gravity is indistinguishable from acceleration (an observer in a closed lift can't tell). So **gravity is the curvature of spacetime**: mass-energy tells spacetime how to curve; curvature tells matter how to move (along **geodesics**).

Predictions and confirmations:
- **Gravitational time dilation**: clocks run slower deeper in a potential (GPS satellites gain ~38 µs/day net from both effects).
- **Light bending** (1919 eclipse) and **gravitational lensing**.
- **Mercury's perihelion precession**.
- **Gravitational redshift**.
- **Black holes**: event horizon at the Schwarzschild radius **r_s = 2GM/c²** (~3 km for one solar mass); imaged by the Event Horizon Telescope (2019).
- **Gravitational waves**: ripples of spacetime, detected by LIGO in 2015 from merging black holes.

?recall What is the equivalence principle?
= The local effects of gravity are indistinguishable from those of being in an accelerating frame.

?apply What is the Schwarzschild radius of Earth (M ≈ 6 × 10²⁴ kg)?
= r_s = 2 × 6.67 × 10⁻¹¹ × 6 × 10²⁴ / (9 × 10¹⁶) ≈ 8.9 × 10⁻³ m ≈ 9 mm.

# Photons: blackbody, photoelectric and Compton {#photons}
group: early-quantum
tags: quantum, photons
source: osup3m
requires: physics-2/maxwell, physics-2/heat

- **Blackbody radiation**: classical theory predicted infinite UV energy (the **ultraviolet catastrophe**). Planck (1900) fixed it by quantizing energy: **E = nhf**.
- **Photoelectric effect** (Einstein 1905): light comes in photons of energy **E = hf**; electron KE_max = hf − φ (work function). Below a **threshold frequency** nothing is emitted, however bright.
- **Compton scattering**: X-rays scattered by electrons lose energy like billiard-ball collisions: **Δλ = (h/mₑc)(1 − cos θ)**, proving photons carry momentum **p = h/λ**.

?apply Light of 300 nm (4.14 eV) hits sodium (φ = 2.28 eV). What is the maximum electron kinetic energy?
= 4.14 − 2.28 = 1.86 eV.

?explain What was the ultraviolet catastrophe and how did Planck resolve it?
= Classical physics predicted blackbody radiation intensity growing without bound at short wavelengths. Planck assumed oscillator energy comes in quanta hf, which suppresses high-frequency modes and matches experiment.

# Matter waves and the uncertainty principle {#matter-waves}
group: early-quantum
tags: quantum, wave-particle duality
source: mit804
requires: photons, physics-2/wave-optics

**de Broglie**: all matter has wavelength **λ = h/p**. Confirmed by electron diffraction (Davisson–Germer); electron microscopes use short electron wavelengths.

**Double-slit with single electrons**: each lands at one point, but the accumulated pattern shows interference. Detecting which slit the electron goes through **destroys** the interference: measurement disturbs the system.

**Heisenberg uncertainty**: **Δx Δp ≥ ħ/2** and ΔE Δt ≳ ħ/2 (ħ = h/2π). Not instrument error: a particle doesn't have simultaneously sharp position and momentum. Explains zero-point energy and why atoms don't collapse.

?apply What is the de Broglie wavelength of an electron moving at 10⁶ m/s?
= λ = h/mv = 6.63 × 10⁻³⁴ / (9.11 × 10⁻³¹ × 10⁶) ≈ 7.3 × 10⁻¹⁰ m (0.73 nm, about atomic spacing).

?explain Why don't we notice the wave nature of a thrown baseball?
= Its momentum is so large that λ = h/p is ~10⁻³⁴ m, unimaginably smaller than anything it interacts with, so no interference or diffraction is observable.

# The Schrödinger equation and wavefunctions {#schrodinger}
group: quantum-mechanics
tags: quantum mechanics
source: mit804
requires: matter-waves, calculus-2/separable-odes

A quantum state is a **wavefunction ψ(x, t)**. **Born rule**: |ψ|² is the probability density; ∫|ψ|² dx = 1 (normalization).

Time-dependent Schrödinger equation: iħ ∂ψ/∂t = Ĥψ. For stationary states, the **time-independent** form: **−(ħ²/2m) d²ψ/dx² + V(x)ψ = Eψ**, an eigenvalue equation whose allowed energies are often **quantized** by boundary conditions.

Observables are **operators** (momentum p̂ = −iħ d/dx); measurement yields an eigenvalue, with probability given by the overlap with the eigenstate; the state then "collapses" to it. **Expectation value** ⟨A⟩ = ∫ψ*Âψ dx. **Superposition**: linear combinations of solutions are solutions.

?recall What does |ψ(x)|² represent?
= The probability density of finding the particle at position x.

?explain Why does confining a particle lead to quantized energies?
= The wavefunction must satisfy boundary conditions (e.g. vanish at walls), which only certain wavelengths, and so certain energies, can meet, like standing waves on a string.

# Particle in a box, harmonic oscillator and tunnelling {#quantum-systems}
group: quantum-mechanics
tags: quantum mechanics
source: osup3m
requires: schrodinger

- **Infinite square well** (width L): ψₙ = √(2/L) sin(nπx/L), **Eₙ = n²h²/(8mL²)**, n = 1, 2, 3… No zero energy (zero-point energy); smaller boxes → larger spacings (quantum dots' colour depends on size).
- **Quantum harmonic oscillator**: **Eₙ = (n + ½)ħω**, evenly spaced; models molecular vibrations (IR spectra).
- **Tunnelling**: a particle can cross a barrier higher than its energy, with probability ∝ e^{−2κL} (κ = √(2m(V − E))/ħ). Explains α decay, the scanning tunnelling microscope, tunnel diodes, and fusion in stars.

?apply For an electron in a box, the ground state is 1 eV. What are the n = 2 and n = 3 energies?
= Eₙ ∝ n²: 4 eV and 9 eV.

?explain How does quantum tunnelling allow alpha decay?
= The alpha particle lacks the energy to climb over the nucleus's Coulomb barrier, but its wavefunction leaks through it, giving a small probability per unit time of escape (hence long half-lives).

# The hydrogen atom and quantum numbers {#hydrogen}
group: atoms
tags: atoms, quantum mechanics
source: feynman3
requires: quantum-systems, chemistry-1/orbitals

Solving Schrödinger's equation for the Coulomb potential gives **Eₙ = −13.6 eV/n²**, matching Bohr and the observed spectral series (Lyman to n = 1 in UV; **Balmer** to n = 2 in visible; Paschen to n = 3 in IR).

Quantum numbers: n, l (0…n−1), mₗ (−l…l) from the 3D solution; **spin** mₛ = ±½ is intrinsic. Orbital angular momentum |L| = √(l(l+1))ħ, L_z = mₗħ.

The **Stern–Gerlach experiment** showed spatial quantization and spin: silver atoms split into two beams. **Zeeman effect**: magnetic fields split spectral lines. **Fine structure** comes from spin–orbit coupling.

?apply What photon energy is emitted when hydrogen drops from n = 3 to n = 2?
= 13.6(1/4 − 1/9) = 13.6 × 5/36 ≈ 1.89 eV (656 nm, red Balmer Hα line).

?recall What did the Stern–Gerlach experiment reveal?
= Angular momentum is quantized in direction, and electrons have intrinsic spin with only two possible projections.

# Spin, Pauli exclusion and the periodic table {#spin}
group: atoms
tags: quantum mechanics, spin
source: feynman3
requires: hydrogen

Particles are **fermions** (half-integer spin: electrons, protons, neutrons, quarks) or **bosons** (integer spin: photons, gluons, Higgs, ⁴He atoms). Fermions obey the **Pauli exclusion principle**: no two in the same quantum state (antisymmetric wavefunctions). Bosons can pile into one state (**Bose–Einstein condensates**, lasers, superfluid helium).

Exclusion builds the **periodic table** (shell structure) and gives matter its stiffness (**degeneracy pressure** holds up white dwarfs and neutron stars).

Spin-½ measurement: along any axis, only ±ħ/2; a qubit is a two-state system |ψ⟩ = α|0⟩ + β|1⟩. **Entanglement**: correlated states that can't be described separately; Bell inequality violations rule out local hidden variables.

?compare Fermions versus bosons?
= Fermions have half-integer spin and obey Pauli exclusion (matter particles). Bosons have integer spin and can share states (force carriers, condensates, laser light).

?explain What supports a white dwarf against gravitational collapse?
= Electron degeneracy pressure: the Pauli principle forces electrons into ever higher momentum states as they're compressed, resisting further compression.

# Lasers and atomic spectroscopy {#lasers}
group: atoms
tags: applications, optics
source: osup3m
requires: spin

Atoms absorb and emit at specific energies. Three processes: **absorption**, **spontaneous emission**, and **stimulated emission** (an incoming photon triggers an identical photon: same frequency, phase, direction).

A **laser** needs a **population inversion** (more atoms in an excited state than below, achieved by pumping into a **metastable** level) and an **optical cavity** (mirrors) for feedback. Output is **monochromatic**, **coherent** and **collimated**.

Spectroscopy identifies elements by line spectra (stars' compositions, helium discovered in the Sun). **Fluorescence** (fast re-emission at longer wavelength) and **phosphorescence** (slow, from forbidden transitions). Atomic clocks use hyperfine transitions (the second is defined by caesium-133).

?recall What two conditions are needed for laser action?
= A population inversion (via pumping into a metastable state) and an optical resonator to build up stimulated emission.

?explain Why is fluorescent light emitted at a longer wavelength than the absorbed light?
= Some energy is lost to vibrations (non-radiative relaxation) before emission, so emitted photons have less energy.

# Statistical mechanics {#stat-mech}
group: statistical
tags: thermodynamics, statistics
source: tmin
requires: physics-2/second-law, spin

Macroscopic properties emerge from huge numbers of microscopic states.
- **Boltzmann distribution**: the probability of a state of energy E ∝ **e^{−E/k_BT}**. Explains reaction rates (Arrhenius), atmospheric density falling with altitude, and population of energy levels.
- **Equipartition**: each quadratic degree of freedom carries ½k_BT on average (fails when quantum level spacing ≫ k_BT, explaining "frozen" vibrations in gases).
- **Entropy** S = k_B ln Ω; the **partition function** Z = Σe^{−Eᵢ/k_BT} generates all thermodynamic quantities (F = −k_BT ln Z).
- Quantum statistics: **Fermi–Dirac** (fermions; at T = 0 states fill up to the **Fermi energy**) and **Bose–Einstein** (bosons; photon gas gives Planck's law).

At room temperature k_BT ≈ **0.025 eV**: a handy scale for whether thermal energy can excite a transition.

?apply Two levels differ by 0.1 eV. At room temperature (k_BT ≈ 0.025 eV), what is the population ratio upper/lower?
= e^{−0.1/0.025} = e^{−4} ≈ 0.018.

?explain Why does the heat capacity of hydrogen gas rise in steps as temperature increases?
= Rotational and then vibrational modes are quantized; they only contribute (equipartition) once k_BT is comparable to their level spacing.

# Solids, band theory and semiconductors {#solids}
group: condensed
tags: solid state, semiconductors
source: osup3m
requires: stat-mech

In crystals, atomic levels broaden into **energy bands** separated by **gaps**.
- **Conductors**: partly filled band (or overlapping bands).
- **Insulators**: full valence band, large gap (> ~4 eV).
- **Semiconductors**: small gap (Si 1.1 eV); conductivity rises with temperature and with **doping**: **n-type** (donors such as P add electrons), **p-type** (acceptors such as B create **holes**).

A **p–n junction** forms a depletion region and acts as a **diode** (conducts one way). LEDs emit light as electrons recombine with holes (colour set by the gap); **solar cells** separate light-generated pairs; **transistors** (MOSFETs) are voltage-controlled switches, the basis of all chips.

**Superconductivity**: zero resistance below T_c and expulsion of magnetic fields (Meissner effect); explained by Cooper pairs (BCS). Used in MRI magnets.

?explain Why does a semiconductor's conductivity increase with temperature while a metal's decreases?
= In a semiconductor heat promotes more electrons across the gap, adding carriers. In a metal the carrier number is fixed, and more lattice vibration scatters them more.

?recall What is a hole in a p-type semiconductor?
= A missing electron in the valence band that behaves like a positive charge carrier moving through the lattice.

# Nuclear physics {#nuclear-physics}
group: nuclear
tags: nuclear
source: osup3m
requires: mass-energy, chemistry-2/nuclear

The nucleus is held by the **strong nuclear force** (short range, ~1 fm, attractive between nucleons) against proton repulsion. Nuclear radius R ≈ 1.2 fm × A^{1/3}.

**Binding energy** = (mass defect) × c²; per nucleon it peaks near **⁵⁶Fe/⁶²Ni (~8.8 MeV)**. The **semi-empirical mass formula** (liquid-drop model) accounts for volume, surface, Coulomb, asymmetry and pairing terms; **magic numbers** (2, 8, 20, 28, 50, 82, 126) show shell structure.

- **Fission**: ²³⁵U + n → fragments + 2–3 n + ~200 MeV; **chain reactions** controlled in reactors (moderators slow neutrons, control rods absorb them).
- **Fusion**: in the Sun, the proton–proton chain makes ⁴He (~26.7 MeV per helium); needs huge temperatures (tunnelling helps). Fusion reactors aim to confine plasma (tokamaks, inertial confinement).
- **Radiation dose**: gray (J/kg absorbed); sievert (biologically weighted).

?explain Why does fusion require such high temperatures?
= Nuclei must get close enough for the strong force to act, overcoming their Coulomb repulsion; this needs very high kinetic energies (plus tunnelling).

?recall Which nuclei are most tightly bound per nucleon?
= Those near iron-56 and nickel-62 (~8.8 MeV per nucleon).

# The Standard Model of particle physics {#particles}
group: particles
tags: particle physics
source: pdg
requires: nuclear-physics, spin

**Matter** (fermions) in three generations:
- **Quarks**: up, down; charm, strange; top, bottom (charges +2/3, −1/3; carry colour). Bound into **hadrons**: baryons (qqq: proton uud, neutron udd) and mesons (q q̄). **Confinement**: free quarks are never seen.
- **Leptons**: electron, muon, tau and their neutrinos.

**Forces** (bosons): **electromagnetic** (photon), **strong** (8 gluons, quantum chromodynamics), **weak** (W±, Z; beta decay, changes quark flavour). The **Higgs field** gives W, Z and fermions mass; the **Higgs boson** was found at the LHC in 2012. Gravity is not included.

Every particle has an **antiparticle**. **Conservation laws**: charge, baryon number, lepton number (per generation, except neutrino oscillations show neutrinos have mass). Open problems: dark matter, matter–antimatter asymmetry, neutrino masses, quantum gravity.

?recall What quarks make up a proton and a neutron?
= Proton: up, up, down (uud). Neutron: up, down, down (udd).

?explain In beta-minus decay, what happens at the quark level?
= A down quark turns into an up quark by emitting a W⁻ boson, which decays into an electron and an electron antineutrino; the neutron becomes a proton.

# Cosmology {#cosmology}
group: particles
tags: cosmology, astrophysics
source: osup3m
requires: general-relativity, particles

- **Hubble's law**: distant galaxies recede with v = H₀d (H₀ ≈ 70 km/s/Mpc): space is expanding. Age of the universe ≈ **13.8 billion years**.
- **Big Bang evidence**: expansion, the **cosmic microwave background** (2.7 K blackbody, relic of recombination ~380,000 years after), abundances of light elements (~25% helium by mass from big-bang nucleosynthesis).
- **Composition**: ~5% ordinary matter, ~27% **dark matter** (inferred from galaxy rotation curves, lensing, the CMB), ~68% **dark energy** (accelerating expansion, discovered with supernovae in 1998).
- **Inflation**: a brief exponential expansion explains flatness and uniformity.
- Stellar life cycles: stars fuse up to iron; heavier elements are made in supernovae and neutron-star mergers. Remnants: white dwarf, neutron star, black hole (by mass).

?recall What is the cosmic microwave background and why is it evidence for the Big Bang?
= Nearly uniform 2.7 K blackbody radiation filling space: light released when the hot early universe cooled enough for atoms to form, stretched by expansion, as the Big Bang model predicts.

?explain What observations point to dark matter?
= Galaxy rotation curves stay flat far out, galaxy clusters bind and lens more strongly than visible mass allows, and the CMB fluctuation pattern requires extra non-luminous matter.

# Lagrangian and Hamiltonian mechanics {#lagrangian}
group: advanced-mechanics
tags: mechanics, advanced
source: tmin
requires: physics-1/energy-conservation, calculus-2/separable-odes

Reformulations of Newton's mechanics using energy:
- **Lagrangian L = T − V**. The **principle of least action**: the true path makes the action S = ∫L dt stationary, giving the **Euler–Lagrange equations**: d/dt(∂L/∂q̇) − ∂L/∂q = 0. Works in any **generalized coordinates** (angles, etc.), making constraints easy (double pendulum, bead on a hoop).
- **Noether's theorem**: every continuous symmetry gives a conservation law: time symmetry → energy; space translation → momentum; rotation → angular momentum.
- **Hamiltonian H = T + V** (usually total energy), with Hamilton's equations q̇ = ∂H/∂p, ṗ = −∂H/∂q. Phase space; the bridge to quantum mechanics (Ĥ in Schrödinger's equation) and statistical mechanics.

?apply Write the Lagrangian of a simple pendulum (length l, angle θ) and its equation of motion.
= L = ½ml²θ̇² + mgl cos θ. Euler–Lagrange: ml²θ̈ + mgl sin θ = 0, i.e. θ̈ = −(g/l) sin θ.

?recall What does Noether's theorem say about conservation of momentum?
= It follows from the laws of physics being the same everywhere (translation symmetry of the Lagrangian).
