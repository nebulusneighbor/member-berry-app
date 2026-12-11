---
id: physics-2
title: Physics 2: Waves, Heat, Electricity & Magnetism
subject: Physics
level: 2
start: paused
track: Physics · Level 2 · Waves, thermodynamics, electromagnetism, optics
description: Waves and sound, temperature and the laws of thermodynamics, electrostatics, circuits, magnetism, induction, Maxwell's equations and light, and geometric and wave optics. Follows OpenStax University Physics Vols. 1–3 and MIT 8.02/8.03.
---

## Resources
- osup2 | [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2) | Open textbook | book
- osup3 | [OpenStax University Physics Volume 3](https://openstax.org/details/books/university-physics-volume-3) | Open textbook | book
- osup1b | [OpenStax University Physics Volume 1 (waves)](https://openstax.org/details/books/university-physics-volume-1) | Open textbook | book
- mit802 | [MIT 8.02 Physics II: Electricity and Magnetism](https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/) | MIT OpenCourseWare | course
- mit803 | [MIT 8.03SC Physics III: Vibrations and Waves](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/) | MIT OpenCourseWare | course
- khanphys2 | [Khan Academy: Physics](https://www.khanacademy.org/science/physics) | Khan Academy | course

# Waves: description and speed {#waves}
group: waves
tags: waves
source: osup1b
requires: physics-1/shm

A wave carries energy without net transport of matter. **Transverse** (displacement ⟂ travel: strings, light) or **longitudinal** (parallel: sound). A travelling sinusoid y = A sin(kx − ωt): wavelength λ, period T, frequency f = 1/T, **k = 2π/λ**, **ω = 2πf**, speed **v = fλ = ω/k**.

Speed depends on the **medium**, not the source: string **v = √(T/μ)**; sound in air ≈ 343 m/s at 20 °C (faster in liquids and solids). Intensity (power/area) falls as **1/r²** from a point source; intensity ∝ amplitude².

?apply A 440 Hz note travels at 343 m/s. What is its wavelength?
= λ = v/f = 343/440 ≈ 0.78 m.

?explain When a wave passes from a rope into a heavier rope, which properties change?
= Frequency stays the same (set by the source); speed decreases in the heavier rope, so wavelength decreases.

# Superposition, interference and standing waves {#standing-waves}
group: waves
tags: waves, interference
source: mit803
requires: waves

Waves add (**superposition**): in phase → **constructive**; half a wavelength out of phase → **destructive**. Two close frequencies produce **beats** at f_beat = |f₁ − f₂|.

**Standing waves** form from reflections: **nodes** (no motion) and **antinodes**.
- String fixed at both ends (and pipe open at both ends): **λₙ = 2L/n**, fₙ = nv/2L (all harmonics).
- Pipe closed at one end: **λₙ = 4L/n**, n odd only: fₙ = nv/4L.

The **fundamental** (n = 1) sets the pitch; overtones set **timbre**.

?apply A guitar string 0.65 m long has fundamental 330 Hz. What is the wave speed?
= λ₁ = 2L = 1.30 m; v = fλ = 330 × 1.30 ≈ 429 m/s.

?apply Two tuning forks, 440 Hz and 444 Hz, sound together. What do you hear?
= A tone near 442 Hz whose loudness pulses 4 times per second (beats).

# Sound and the Doppler effect {#sound}
group: waves
tags: sound, doppler
source: osup1b
requires: standing-waves

**Sound level** β = 10 log₁₀(I/I₀) dB, with I₀ = 10⁻¹² W/m² (threshold of hearing). Every +10 dB is 10× the intensity; doubling intensity adds ~3 dB.

**Doppler effect**: f′ = f (v ± v_observer)/(v ∓ v_source), with upper signs for approach. Approaching → higher pitch; receding → lower. Used in radar guns, Doppler ultrasound of blood flow, and the **redshift** of galaxies (for light, a relativistic formula). A source faster than sound makes a **shock wave** (sonic boom), half-angle sin θ = v/v_s.

?apply A sound increases from 60 dB to 90 dB. By what factor does its intensity increase?
= 30 dB = 10³, so 1000 times.

?apply An ambulance siren (700 Hz) approaches at 30 m/s (sound 343 m/s). What frequency do you hear?
= f′ = 700 × 343/(343 − 30) ≈ 767 Hz.

# Temperature and thermal expansion {#temperature}
group: thermo
tags: thermodynamics
source: osup2
requires: physics-1/units

Temperature measures average molecular kinetic energy. **Zeroth law**: if A and B are each in equilibrium with C, they're in equilibrium with each other (thermometers work). Scales: T(K) = T(°C) + 273.15; T(°F) = 1.8 T(°C) + 32. Absolute zero 0 K.

**Thermal expansion**: ΔL = αLΔT; ΔV = βVΔT (β ≈ 3α for solids). Water is anomalous: densest at 4 °C, so lakes freeze from the top.

**Kinetic theory of an ideal gas**: average translational KE per molecule = (3/2)k_BT; internal energy of a monatomic ideal gas U = (3/2)nRT.

?apply A 100 m steel bridge (α = 12 × 10⁻⁶ /°C) heats by 40 °C. How much does it lengthen?
= ΔL = 12 × 10⁻⁶ × 100 × 40 = 0.048 m ≈ 5 cm (hence expansion joints).

?explain Why does a lake freeze from the top down?
= Water is densest at 4 °C; as the surface cools below that it becomes less dense and stays on top, freezing first and insulating the water below.

# Heat, specific heat and heat transfer {#heat}
group: thermo
tags: thermodynamics, heat
source: osup2
requires: temperature

**Heat** is energy transferred due to temperature difference. **Q = mcΔT** (specific heat c; water 4186 J/kg·K, very high). Phase changes: **Q = mL** (water: L_f = 334 kJ/kg, L_v = 2256 kJ/kg).

Transfer mechanisms:
- **Conduction**: P = kAΔT/d (thermal conductivity k).
- **Convection**: bulk fluid motion.
- **Radiation**: **P = εσAT⁴** (Stefan–Boltzmann); hotter objects radiate much more and at shorter wavelength (**Wien**: λ_max T = 2.90 × 10⁻³ m·K).

?apply How much heat is needed to turn 1.0 kg of ice at 0 °C into water at 20 °C?
= Melt: 334 kJ; warm: 1.0 × 4186 × 20 ≈ 84 kJ. Total ≈ 418 kJ.

?explain Why do coastal regions have milder climates than inland ones?
= Water's high specific heat means the ocean warms and cools slowly, moderating nearby air temperatures.

# First law of thermodynamics {#first-law}
group: thermo
tags: thermodynamics
source: osup2
requires: heat, chemistry-1/gases

**ΔU = Q − W** (Q heat added to the system, W work done **by** the system). For gases **W = ∫P dV** = area under the P–V curve.

Processes for an ideal gas:
- **Isobaric** (constant P): W = PΔV.
- **Isochoric** (constant V): W = 0, so ΔU = Q.
- **Isothermal** (constant T): ΔU = 0, Q = W = nRT ln(V₂/V₁).
- **Adiabatic** (Q = 0): ΔU = −W; PV^γ = constant (γ = Cp/Cv, 5/3 monatomic, 7/5 diatomic). Rapid compression heats a gas (diesel engines).

Molar heats: Cv = (3/2)R (monatomic), **Cp = Cv + R**.

?apply A gas absorbs 500 J of heat and does 200 J of work. What is ΔU?
= ΔU = 500 − 200 = +300 J.

?explain Why does air cool as it rises in the atmosphere?
= Pressure drops, so the air expands roughly adiabatically, doing work on its surroundings; with no heat in, its internal energy and temperature fall.

# Second law, entropy and heat engines {#second-law}
group: thermo
tags: thermodynamics, entropy
source: osup2
requires: first-law

**Second law**: heat flows spontaneously from hot to cold; no engine can convert heat entirely to work (Kelvin–Planck); the entropy of an isolated system never decreases. **ΔS = Q_rev/T**.

**Heat engines**: efficiency e = W/Q_h = 1 − Q_c/Q_h. The **Carnot** (reversible) engine is the maximum: **e_Carnot = 1 − T_c/T_h** (kelvin). **Refrigerators/heat pumps** move heat from cold to hot using work; coefficient of performance COP_ref = Q_c/W ≤ T_c/(T_h − T_c).

Statistically, entropy counts microstates (S = k_B ln Ω); "disorder" increases because disordered macrostates have overwhelmingly more microstates.

?apply What is the maximum efficiency of an engine between 500 °C and 20 °C?
= 1 − 293/773 ≈ 0.62, i.e. 62%.

?explain Can a refrigerator with its door open cool a closed room?
= No. It moves heat from inside to the coils on the back, both in the room, and adds its motor's work as heat, so the room warms.

# Electric charge and Coulomb's law {#coulomb}
group: electrostatics
tags: electricity
source: osup2
requires: physics-1/vectors

Charge is **quantized** (e = 1.60 × 10⁻¹⁹ C) and **conserved**. Like charges repel, unlike attract. Conductors let charges move; insulators don't. Charging by friction, conduction, and **induction** (polarization without contact).

**Coulomb's law**: **F = kq₁q₂/r²**, k = 8.99 × 10⁹ N·m²/C² = 1/(4πε₀). Forces from several charges add as vectors (superposition). The electric force is enormously stronger than gravity (~10³⁶ times between two protons).

?apply Two 1 µC charges are 1 cm apart. What is the force between them?
= F = 8.99 × 10⁹ × (10⁻⁶)² / (0.01)² ≈ 90 N.

?explain How can a charged balloon stick to a neutral wall?
= It polarizes the wall's molecules; opposite charges shift slightly closer to the balloon, and the closer attraction outweighs the farther repulsion.

# Electric fields and Gauss's law {#electric-field}
group: electrostatics
tags: electricity, fields
source: mit802
requires: coulomb

The **electric field** E = F/q (N/C), pointing away from positive charges. Point charge: E = kq/r². Field lines start on + and end on −; their density shows strength.

**Gauss's law**: **Φ_E = ∮E·dA = Q_enclosed/ε₀**. With symmetry:
- point/spherical charge: E = kQ/r² outside;
- infinite line: E = λ/(2πε₀r);
- infinite plane: E = σ/(2ε₀); between parallel plates: σ/ε₀.

In electrostatic equilibrium, **E = 0 inside a conductor**; excess charge sits on the surface (Faraday cage; shielding of cars in lightning). A **dipole** in a field feels torque τ = p × E.

?recall What is the electric field inside a charged conducting sphere in equilibrium?
= Zero; all excess charge resides on the outer surface.

?apply A spherical shell carries charge Q. What is the field at a point inside it, and at distance r outside?
= Inside: zero (no enclosed charge). Outside: kQ/r², as if all charge were at the centre.

# Electric potential and capacitance {#potential}
group: electrostatics
tags: electricity, potential
source: osup2
requires: electric-field, physics-1/energy-conservation

**Electric potential** V = U/q (volts = J/C). Point charge: V = kq/r. **ΔU = qΔV**; field points toward decreasing potential: **E = −dV/dx** (uniform field: E = V/d). **Equipotential** surfaces are perpendicular to field lines. An electron-volt (eV) = 1.6 × 10⁻¹⁹ J.

**Capacitors** store charge: **C = Q/V** (farads). Parallel-plate **C = ε₀A/d**; a dielectric multiplies C by κ. Energy stored: **U = ½CV² = Q²/2C**.
- Series: 1/C = Σ 1/Cᵢ. Parallel: C = Σ Cᵢ.

Uses: camera flashes, **defibrillators**, filtering, memory (DRAM).

?apply A 100 µF defibrillator capacitor is charged to 2000 V. How much energy does it store?
= U = ½ × 100 × 10⁻⁶ × 2000² = 200 J.

?apply An electron accelerates through 100 V. What kinetic energy does it gain?
= 100 eV = 1.6 × 10⁻¹⁷ J.

# Current, resistance and Ohm's law {#current}
group: circuits
tags: circuits
source: osup2
requires: potential

**Current** I = dQ/dt (amperes). Conventional current flows from + to −; electrons drift the other way, slowly (~mm/s), though the signal travels near light speed.

**Resistance**: R = ρL/A (resistivity ρ rises with temperature for metals). **Ohm's law**: **V = IR** (ohmic materials). **Power**: **P = IV = I²R = V²/R**. Energy cost = power × time (kWh).

Household AC: Vrms = V_peak/√2. Hazards depend on **current** through the body (~10 mA causes can't-let-go muscle contraction; ~100 mA through the heart can cause fibrillation).

?apply A 1200 W hair dryer runs on 120 V. What current flows, and what is its resistance?
= I = P/V = 10 A; R = V/I = 12 Ω.

?explain Why are long-distance power lines run at very high voltage?
= For the same power P = IV, higher voltage means lower current, and line losses I²R fall with the square of the current.

# DC circuits and Kirchhoff's rules {#circuits}
group: circuits
tags: circuits
source: khanphys2
requires: current

- **Series**: same current; R_eq = ΣRᵢ; voltages divide.
- **Parallel**: same voltage; 1/R_eq = Σ1/Rᵢ; currents divide. Household outlets are in parallel.
- **Kirchhoff's junction rule**: currents into a junction = currents out (charge conservation).
- **Loop rule**: ΣΔV = 0 around any closed loop (energy conservation).
- Real batteries have **internal resistance** r: terminal voltage = ε − Ir.
- Meters: **ammeters** in series (low R), **voltmeters** in parallel (high R).

**RC circuits**: charging q(t) = Cε(1 − e^{−t/RC}); discharging q₀e^{−t/RC}. **Time constant τ = RC** (63% of the way).

?apply Resistors of 6 Ω and 3 Ω in parallel, in series with 4 Ω, across 12 V. Total current?
= Parallel: 2 Ω; total 6 Ω; I = 12/6 = 2 A.

?apply A 10 kΩ resistor and 100 µF capacitor: what is the time constant?
= τ = RC = 10⁴ × 10⁻⁴ = 1 s.

# Magnetic fields and forces {#magnetism}
group: magnetism
tags: magnetism
source: mit802
requires: circuits, physics-1/circular-motion

Moving charges feel the **magnetic force F = qv × B**, magnitude qvB sin θ, perpendicular to both v and B (right-hand rule). It does **no work** (it changes direction, not speed). A charge in a uniform field circles with **r = mv/qB** (cyclotron frequency f = qB/2πm; mass spectrometers).

On a current-carrying wire: **F = IL × B**. A current loop feels torque τ = NIAB sin θ (electric motors, galvanometers).

Sources of B (tesla): currents. Long straight wire **B = µ₀I/(2πr)** (circles around the wire, right-hand grip rule); solenoid **B = µ₀nI** inside. Parallel currents attract; antiparallel repel. **Ampère's law**: ∮B·dl = µ₀I_enclosed. Ferromagnets have aligned domains.

?apply A proton (1.67 × 10⁻²⁷ kg) moves at 10⁶ m/s perpendicular to a 0.5 T field. What is its orbit radius?
= r = mv/qB = (1.67 × 10⁻²⁷ × 10⁶)/(1.6 × 10⁻¹⁹ × 0.5) ≈ 0.021 m.

?explain Why can't a static magnetic field change a charged particle's speed?
= The force is always perpendicular to the velocity, so it does no work; only the direction changes.

# Electromagnetic induction {#induction}
group: magnetism
tags: magnetism, induction
source: osup2
requires: magnetism

**Faraday's law**: a changing magnetic flux Φ_B = BA cos θ induces an emf **ε = −N dΦ_B/dt**. **Lenz's law** (the minus sign): the induced current opposes the change that caused it.

Applications: **generators** (rotating coils: ε = NBAω sin ωt), **transformers** (V_s/V_p = N_s/N_p; work only with AC), induction cooktops, wireless charging, electric guitar pickups, **eddy-current** braking, MRI gradient coils. **Motional emf** ε = BLv for a rod moving through a field.

**Inductors** resist changes in current: ε = −L dI/dt; energy ½LI². **RL** time constant L/R. **LC circuits** oscillate at ω = 1/√(LC) (radio tuning).

?apply A transformer steps 120 V down to 6 V. If the primary has 400 turns, how many does the secondary have?
= N_s = 400 × 6/120 = 20 turns.

?explain A magnet dropped through a copper pipe falls slowly. Why?
= The changing flux induces eddy currents in the pipe that, by Lenz's law, create fields opposing the magnet's motion.

# Maxwell's equations and electromagnetic waves {#maxwell}
group: light
tags: electromagnetism, light
source: mit802
requires: induction, electric-field

**Maxwell's equations** unify electricity and magnetism:
1. Gauss (E): ∮E·dA = Q/ε₀
2. Gauss (B): ∮B·dA = 0 (no magnetic monopoles)
3. Faraday: ∮E·dl = −dΦ_B/dt
4. Ampère–Maxwell: ∮B·dl = µ₀I + µ₀ε₀ dΦ_E/dt (the **displacement current**)

Together they predict self-sustaining **electromagnetic waves** with E ⟂ B ⟂ direction, travelling at **c = 1/√(µ₀ε₀) ≈ 3.00 × 10⁸ m/s**. E = cB. They carry energy (intensity ∝ E²) and momentum (radiation pressure).

**Spectrum** (long → short λ): radio, microwave, infrared, **visible (~700–400 nm, red → violet)**, ultraviolet, X-rays, gamma rays.

?recall What term did Maxwell add to Ampère's law, and why did it matter?
= The displacement current µ₀ε₀ dΦ_E/dt: a changing electric field makes a magnetic field. It made the equations consistent and predicted light as an electromagnetic wave.

?apply An FM station broadcasts at 100 MHz. What is the wavelength?
= λ = c/f = 3 × 10⁸ / 10⁸ = 3 m.

# Reflection, refraction and lenses {#geometric-optics}
group: light
tags: optics
source: osup3
requires: maxwell

- **Reflection**: angle of incidence = angle of reflection.
- **Refraction**: light slows in media (n = c/v); **Snell's law n₁ sin θ₁ = n₂ sin θ₂**. Bends toward the normal entering a denser medium.
- **Total internal reflection** when going to lower n beyond the **critical angle** sin θ_c = n₂/n₁ (fibre optics, endoscopes, diamond sparkle).
- **Dispersion**: n depends on wavelength, so prisms and raindrops split white light.

Lenses and mirrors: **1/f = 1/d_o + 1/d_i**; magnification m = −d_i/d_o. Converging lens (f > 0): real inverted image beyond f, virtual upright magnified inside f (magnifying glass). **Optical power** P = 1/f (diopters). **Myopia** corrected with diverging lenses, **hyperopia** with converging.

?apply An object is 30 cm from a converging lens of focal length 10 cm. Where is the image and what is its magnification?
= 1/d_i = 1/10 − 1/30 = 2/30 → d_i = 15 cm; m = −0.5 (real, inverted, half size).

?apply Find the critical angle for light going from glass (n = 1.5) to air.
= sin θ_c = 1/1.5 → θ_c ≈ 41.8°.

# Wave optics: interference, diffraction and polarization {#wave-optics}
group: light
tags: optics, waves
source: osup3
requires: geometric-optics, standing-waves

- **Young's double slit**: bright fringes where **d sin θ = mλ**; fringe spacing ≈ λL/d. Proved light is a wave.
- **Single-slit diffraction**: dark fringes at **a sin θ = mλ** (m ≠ 0); central maximum twice as wide.
- **Diffraction gratings**: many slits → sharp lines; spectroscopy.
- **Thin-film interference**: soap bubbles, oil slicks, anti-reflective coatings (remember the half-wave phase shift on reflection from a higher-n medium).
- **Resolution** (Rayleigh): θ_min ≈ 1.22λ/D; bigger apertures and shorter wavelengths resolve finer detail (why electron microscopes beat light microscopes).
- **Polarization**: polarizers transmit **I = I₀ cos²θ** (Malus's law); reflected glare is partly polarized (polarized sunglasses).

?apply Light of 600 nm passes through slits 0.10 mm apart onto a screen 2.0 m away. What is the fringe spacing?
= Δy = λL/d = 600 × 10⁻⁹ × 2.0 / 1.0 × 10⁻⁴ = 0.012 m = 1.2 cm.

?explain Why can't an optical microscope resolve individual viruses well?
= Resolution is limited by diffraction to roughly half the wavelength of light (~200 nm); many viruses are smaller.
