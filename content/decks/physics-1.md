---
id: physics-1
title: Physics 1: Mechanics
subject: Physics
level: 1
start: paused
track: Physics · Level 1 · Classical mechanics
description: Motion and its causes — units and vectors, kinematics, Newton's laws, friction and circular motion, work and energy, momentum and collisions, rotation, gravitation, oscillations and fluids. Follows OpenStax University Physics Vol. 1 and MIT 8.01.
---

## Resources
- osup1 | [OpenStax University Physics Volume 1](https://openstax.org/details/books/university-physics-volume-1) | Open textbook | book
- mit801 | [MIT 8.01SC Classical Mechanics](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/) | MIT OpenCourseWare | course
- khanphys | [Khan Academy: Physics](https://www.khanacademy.org/science/physics) | Khan Academy | course
- hyperphys | [HyperPhysics](https://hyperphysics.phy-astr.gsu.edu/hbase/index.html) | Georgia State University | notes
- feynman | [The Feynman Lectures on Physics, Vol. I](https://www.feynmanlectures.caltech.edu/I_toc.html) | Caltech | book

# Units, dimensions and estimation {#units}
group: foundations
tags: foundations
source: osup1

SI base units: metre, kilogram, second, ampere, kelvin, mole, candela. Derived: newton (kg·m/s²), joule (N·m), watt (J/s), pascal (N/m²).

**Dimensional analysis** checks equations (both sides must have the same dimensions [M], [L], [T]) and can even predict forms: a pendulum's period can only depend on √(L/g). **Order-of-magnitude (Fermi) estimates** build intuition: round to powers of ten and multiply.

?apply Use dimensional analysis to show the period of a pendulum can't depend on its mass.
= Period has dimension [T]. From L [L], g [L/T²] and m [M], the only combination giving [T] is √(L/g); mass can't be cancelled by anything else, so it can't appear.

?recall Express the joule and the watt in SI base units.
= J = kg·m²/s²; W = kg·m²/s³.

# Vectors {#vectors}
group: foundations
tags: vectors, math
source: osup1
requires: units

Vectors have magnitude and direction (displacement, velocity, force); scalars don't (mass, energy, temperature). Components: Aₓ = A cos θ, A_y = A sin θ; A = √(Aₓ² + A_y²), θ = tan⁻¹(A_y/Aₓ) (check the quadrant).

- Addition: add components (tip to tail).
- **Dot product** A·B = AB cos θ = AₓBₓ + A_yB_y + A_zB_z (a scalar; used for work).
- **Cross product** |A × B| = AB sin θ, direction by the **right-hand rule** (a vector; used for torque, angular momentum, magnetic force).

?apply A = (3, 4) and B = (−1, 2). Find A + B, |A| and A·B.
= A + B = (2, 6); |A| = 5; A·B = −3 + 8 = 5.

?recall When is the dot product of two non-zero vectors zero? The cross product?
= Dot product is zero when they're perpendicular; cross product is zero when they're parallel or antiparallel.

# One-dimensional kinematics {#kinematics-1d}
group: kinematics
tags: kinematics
source: khanphys
requires: vectors

Velocity v = dx/dt; acceleration a = dv/dt. On a graph, the slope of x(t) is v; the slope of v(t) is a; the **area under v(t)** is displacement.

For **constant acceleration**:
- v = v₀ + at
- x = x₀ + v₀t + ½at²
- v² = v₀² + 2a(x − x₀)
- x − x₀ = ½(v₀ + v)t

**Free fall**: a = −g = −9.8 m/s² (ignoring air resistance), independent of mass.

?apply A car accelerates from rest at 3.0 m/s² for 5.0 s. How far does it go and how fast is it moving?
= v = 15 m/s; x = ½(3.0)(25) = 37.5 m.

?apply A ball is thrown straight up at 20 m/s. How high does it rise?
= At the top v = 0: 0 = 400 − 2(9.8)h → h ≈ 20.4 m.

?explain At the top of its flight, is a thrown ball's acceleration zero?
= No. Its velocity is momentarily zero, but gravity still accelerates it downward at 9.8 m/s² throughout.

# Projectile motion {#projectiles}
group: kinematics
tags: kinematics, 2D
source: osup1
requires: kinematics-1d

Horizontal and vertical motions are **independent**: horizontally constant velocity (aₓ = 0); vertically constant acceleration −g. Trajectory is a parabola.

For launch speed v₀ at angle θ over level ground:
- Time of flight T = 2v₀ sin θ / g
- **Range R = v₀² sin 2θ / g** (maximum at 45°; complementary angles give equal range)
- Maximum height H = v₀² sin²θ / 2g

A bullet fired horizontally and one dropped from the same height hit the ground at the same time.

?apply A ball rolls off a 1.25 m table at 2.0 m/s. Where does it land?
= Fall time: 1.25 = ½(9.8)t² → t ≈ 0.505 s. Horizontal distance = 2.0 × 0.505 ≈ 1.0 m from the table edge.

?explain Why do 30° and 60° launches give the same range?
= Range ∝ sin 2θ, and sin 60° = sin 120°. The lower shot is faster horizontally but spends less time in the air; the effects balance.

# Relative motion {#relative-motion}
group: kinematics
tags: kinematics, frames
source: osup1
requires: projectiles

Velocities add as vectors between frames: **v_A/C = v_A/B + v_B/C** (Galilean relativity, valid at speeds ≪ c). Physics (Newton's laws) is the same in all **inertial frames** moving at constant velocity relative to one another.

Classic problems: a boat crossing a river (to go straight across, head partly upstream), planes in crosswinds, rain seen from a moving car.

?apply A boat moves at 4 m/s relative to water in a river flowing at 3 m/s. If it heads straight across, what is its ground speed and direction?
= √(4² + 3²) = 5 m/s, at tan⁻¹(3/4) ≈ 37° downstream from straight across.

?recall What is an inertial reference frame?
= A frame that isn't accelerating, in which Newton's first law holds.

# Newton's laws of motion {#newton-laws}
group: dynamics
tags: forces
source: mit801
requires: vectors

1. **Inertia**: an object keeps its velocity unless a net force acts.
2. **ΣF = ma** (vector equation; apply per component).
3. **Action–reaction**: forces come in equal, opposite pairs **acting on different objects**.

Common forces: weight **W = mg**, **normal force** (perpendicular to surfaces, not always mg), **tension**, **friction**, spring force. Method: draw a **free-body diagram** for each object, choose axes (along the incline is handy), write ΣF = ma per axis, solve.

?explain A horse pulls a cart; the cart pulls back equally (third law). How does anything move?
= The pair acts on different objects. The cart accelerates because the horse's pull on it exceeds friction on the cart; the horse accelerates because the ground pushes it forward more than the cart pulls it back.

?apply A 1000 kg elevator accelerates upward at 2 m/s². What is the cable tension?
= T − mg = ma → T = 1000(9.8 + 2) = 11,800 N.

?apply Two blocks (2 kg and 3 kg) touching on a frictionless floor are pushed with 10 N on the 2 kg block. What force does the 2 kg block exert on the 3 kg block?
= a = 10/5 = 2 m/s². The 3 kg block needs 3 × 2 = 6 N.

# Friction and inclines {#friction}
group: dynamics
tags: forces, friction
source: osup1
requires: newton-laws

- **Static friction** fₛ ≤ μₛN: adjusts to prevent sliding up to its maximum.
- **Kinetic friction** f_k = μ_kN, opposing relative motion; usually μ_k < μₛ.

On an incline of angle θ: gravity components mg sin θ (down the slope) and mg cos θ (into the surface), so N = mg cos θ (no other perpendicular forces). A block is on the verge of slipping when **tan θ = μₛ**. Sliding down with friction: a = g(sin θ − μ_k cos θ).

**Drag** in fluids rises with speed (∝ v at low speed, ∝ v² at high), giving a **terminal velocity** when drag equals weight.

?apply A block slides down a 30° incline with μ_k = 0.2. What is its acceleration?
= a = 9.8(0.5 − 0.2 × 0.866) ≈ 9.8 × 0.327 ≈ 3.2 m/s².

?explain Why is it harder to start pushing a heavy box than to keep it moving?
= Maximum static friction (μₛN) exceeds kinetic friction (μ_kN).

# Circular motion {#circular-motion}
group: dynamics
tags: forces, circular motion
source: khanphys
requires: friction

An object moving in a circle at constant speed accelerates toward the centre: **a_c = v²/r = ω²r**. A **net inward force** (centripetal force) of **mv²/r** is required; it is supplied by real forces (tension, gravity, friction, normal force), not an extra force.

- Car on a flat curve: friction provides it; maximum speed v = √(μₛgr).
- **Banked curve** (no friction): tan θ = v²/(rg).
- **Vertical loop**: at the top, mg + N = mv²/r; minimum speed v = √(gr).

"Centrifugal force" appears only in the rotating (non-inertial) frame.

?apply What is the maximum speed for a car on a flat curve of radius 50 m with μₛ = 0.8?
= v = √(0.8 × 9.8 × 50) ≈ √392 ≈ 19.8 m/s (~71 km/h).

?explain Why do passengers feel thrown outward when a car turns?
= Their bodies tend to continue in a straight line (inertia) while the car turns beneath them; the door pushes them inward to make them turn.

# Work and kinetic energy {#work-energy}
group: energy
tags: energy, work
source: osup1
requires: newton-laws

**Work** by a constant force: W = F·d = Fd cos θ. Variable force: W = ∫F·dx (area under F vs x). A spring's force is F = −kx; work to stretch it is ½kx².

**Kinetic energy** K = ½mv². **Work–energy theorem**: **W_net = ΔK**.

**Power** P = dW/dt = F·v; units watt (1 hp ≈ 746 W).

?apply How much work is needed to stop a 1200 kg car moving at 20 m/s?
= ΔK = 0 − ½(1200)(400) = −240,000 J; the brakes do −240 kJ of work.

?explain A person carries a box horizontally at constant speed. How much work does their upward force do on the box?
= Zero: the force is vertical and the displacement horizontal (cos 90° = 0).

# Potential energy and conservation of energy {#energy-conservation}
group: energy
tags: energy, conservation
source: mit801
requires: work-energy

For **conservative forces** (gravity, springs) work is path-independent and defines **potential energy**: U_g = mgh (near Earth), U_s = ½kx². F = −dU/dx: the force points downhill on the potential curve; equilibrium points are where dU/dx = 0 (minima stable, maxima unstable).

**Conservation of mechanical energy**: K + U = constant when only conservative forces do work. With friction: **K₁ + U₁ = K₂ + U₂ + |W_friction|** (energy goes to thermal energy). Total energy is always conserved.

?apply A roller coaster starts from rest 30 m high. Ignoring friction, how fast is it at ground level?
= v = √(2gh) = √(2 × 9.8 × 30) ≈ 24 m/s, independent of mass and track shape.

?apply A 0.5 kg block compresses a spring (k = 200 N/m) by 0.1 m and is released. Speed when it leaves the spring?
= ½kx² = ½mv² → 0.5 × 200 × 0.01 = 1 J = ½(0.5)v² → v = 2 m/s.

# Momentum and impulse {#momentum}
group: momentum
tags: momentum
source: osup1
requires: newton-laws

**Momentum p = mv**. Newton's second law in general form: **F = dp/dt**. **Impulse** J = ∫F dt = Δp. Extending stopping time reduces the force for the same Δp (airbags, crumple zones, bending knees on landing).

**Conservation of momentum**: if the external net force on a system is zero, total momentum is constant. Applies to collisions and explosions (internal forces cancel by Newton's third law). Recoil: a gun and bullet move apart with equal and opposite momenta.

?apply A 0.15 kg ball at 40 m/s is hit back at 50 m/s. If contact lasts 1 ms, what is the average force?
= Δp = 0.15 × (50 − (−40)) = 13.5 kg·m/s; F = 13.5/0.001 = 13,500 N.

?explain Why do airbags reduce injuries?
= They lengthen the time over which the person's momentum changes, so the average force is much smaller for the same impulse.

# Collisions and centre of mass {#collisions}
group: momentum
tags: momentum, collisions
source: mit801
requires: momentum, energy-conservation

- **Elastic**: momentum and kinetic energy both conserved. In 1D the relative speed reverses: v₁ − v₂ = −(u₁ − u₂). Equal masses, one at rest: they swap velocities.
- **Inelastic**: momentum conserved, KE lost. **Perfectly inelastic**: objects stick together, maximum KE loss.

**Centre of mass** x_cm = Σmᵢxᵢ/M. It moves as if all mass and all external forces acted there: **F_ext = M a_cm**. An exploding shell's fragments keep their centre of mass on the original parabola.

?apply A 2 kg cart at 3 m/s hits and sticks to a 1 kg cart at rest. Final speed? KE lost?
= v = 6/3 = 2 m/s. KE before 9 J, after ½(3)(4) = 6 J, so 3 J lost.

?recall What is conserved in an elastic collision that isn't in an inelastic one?
= Total kinetic energy (momentum is conserved in both).

# Rotational kinematics and moment of inertia {#rotation}
group: rotation
tags: rotation
source: osup1
requires: circular-motion, work-energy

Angular variables mirror linear ones: θ, **ω = dθ/dt**, **α = dω/dt**, with the same constant-acceleration equations. Links: s = rθ, v = rω, a_t = rα.

**Moment of inertia** I = Σmr² (rotational inertia), depends on mass distribution:
- point mass/hoop about centre: MR²
- solid disk/cylinder: ½MR²
- solid sphere: (2/5)MR²; hollow sphere: (2/3)MR²
- rod about centre: (1/12)ML²; about end: (1/3)ML²

**Parallel-axis theorem**: I = I_cm + Md². Rotational KE = ½Iω².

?apply A solid ball and a hoop roll from rest down the same ramp without slipping. Which reaches the bottom first?
= The solid ball: less of its energy goes into rotation (smaller I/MR²), so more into translation.

?apply Find I of a rod (mass M, length L) about one end from I_cm = ML²/12.
= I = ML²/12 + M(L/2)² = ML²/3.

# Torque and rotational dynamics {#torque}
group: rotation
tags: rotation, torque
source: mit801
requires: rotation

**Torque** τ = r × F, magnitude **τ = rF sin θ** (force × lever arm). Rotational second law: **Στ = Iα**.

**Static equilibrium**: ΣF = 0 **and** Στ = 0 about any point. Choose the pivot where unknown forces act to eliminate them (ladders, beams, seesaws). An object topples when its centre of mass moves outside its base of support.

Rolling without slipping: v_cm = Rω; total KE = ½Mv² + ½Iω².

?apply A 60 kg child sits 1.5 m from a seesaw's pivot. Where must a 40 kg child sit to balance?
= 60 × 1.5 = 40 × d → d = 2.25 m on the other side.

?explain Why is a door easier to open by pushing at the handle than near the hinge?
= Torque = force × lever arm; pushing far from the hinge gives the same torque with a smaller force.

# Angular momentum {#angular-momentum}
group: rotation
tags: rotation, conservation
source: osup1
requires: torque, momentum

**Angular momentum L = r × p**; for a rigid body about a fixed axis **L = Iω**. **Στ = dL/dt**; with no external torque, **L is conserved**.

Examples: a figure skater pulls in her arms (I ↓, ω ↑); a collapsing star becomes a fast-spinning pulsar; planets sweep equal areas in equal times (Kepler's 2nd law). A spinning top or gyroscope **precesses** because gravity's torque changes the direction of L. Bikes are stabilized partly by this.

?apply A skater spinning at 2 rev/s with I = 4 kg·m² pulls in her arms to I = 1.6 kg·m². New spin rate?
= Iω constant: 4 × 2 = 1.6 ω → ω = 5 rev/s.

?explain When a skater spins faster by pulling in her arms, where does the extra kinetic energy come from?
= KE = L²/2I increases as I falls; the extra energy comes from the work her muscles do pulling her arms inward.

# Universal gravitation and orbits {#gravitation}
group: gravity
tags: gravity, orbits
source: osup1
requires: circular-motion, energy-conservation

**Newton's law of gravitation**: F = Gm₁m₂/r² (G = 6.67 × 10⁻¹¹ N·m²/kg²). Surface gravity g = GM/R². Gravitational potential energy **U = −GMm/r** (zero at infinity).

- **Circular orbit**: GMm/r² = mv²/r → **v = √(GM/r)**.
- **Kepler's laws**: elliptical orbits with the Sun at a focus; equal areas in equal times; **T² ∝ a³** (T² = 4π²a³/GM).
- **Escape speed** v_esc = √(2GM/R) ≈ 11.2 km/s for Earth.
- Astronauts in orbit are "weightless" because they and the station are **in free fall** together, not because gravity is absent (it's ~90% of surface value at ISS altitude).

?apply If Earth's radius doubled with the same mass, what would surface gravity be?
= g ∝ 1/R², so a quarter of its present value (~2.45 m/s²).

?apply A planet orbits at 4 times Earth's orbital radius. How long is its year?
= T² ∝ a³: T = 4^{3/2} = 8 Earth years.

# Simple harmonic motion {#shm}
group: oscillations
tags: oscillations
source: mit801
requires: energy-conservation

**SHM** arises from a restoring force proportional to displacement (F = −kx): x(t) = A cos(ωt + φ).

- Mass–spring: **ω = √(k/m)**, T = 2π√(m/k).
- Simple pendulum (small angles): **ω = √(g/L)**, T = 2π√(L/g), independent of mass and amplitude.
- Max speed Aω at equilibrium; max acceleration Aω² at the extremes. Energy ½kA² is constant, exchanging between K and U.

**Damping** removes energy (amplitude decays); **driven oscillators** show **resonance** when the driving frequency matches the natural frequency (Tacoma Narrows, tuning radios, MRI).

?apply What length pendulum has a 2.0 s period?
= L = g(T/2π)² = 9.8 × (0.318)² ≈ 0.99 m.

?apply Quadrupling the mass on a spring changes the period how?
= T ∝ √m, so the period doubles.

# Fluids: pressure and buoyancy {#fluid-statics}
group: fluids
tags: fluids
source: osup1
requires: newton-laws

**Pressure** P = F/A (Pa = N/m²; 1 atm = 101.3 kPa). In a fluid at rest, **P = P₀ + ρgh** (water adds ~1 atm per 10 m depth). Gauge pressure = P − P_atm.

- **Pascal's principle**: pressure applied to an enclosed fluid spreads undiminished (hydraulic lifts: F₂ = F₁A₂/A₁).
- **Archimedes' principle**: buoyant force = **weight of displaced fluid** (ρ_fluid V_displaced g). Floats if average density < fluid density; floating fraction submerged = ρ_object/ρ_fluid (about 90% of an iceberg is submerged).

?apply What is the pressure 20 m under the sea surface (ρ = 1025 kg/m³)?
= P = 101.3 kPa + 1025 × 9.8 × 20 ≈ 101.3 + 200.9 ≈ 302 kPa (~3 atm).

?explain How does a steel ship float?
= Its hull encloses a large volume of air, so its average density is less than water's and it displaces its own weight of water before sinking.

# Fluid dynamics {#fluid-dynamics}
group: fluids
tags: fluids
source: hyperphys
requires: fluid-statics, energy-conservation

For an incompressible fluid:
- **Continuity**: A₁v₁ = A₂v₂ (narrower pipe → faster flow).
- **Bernoulli's equation** (along a streamline, no viscosity): **P + ½ρv² + ρgh = constant**. Faster flow → lower pressure: venturi meters, atomizers, part of aerodynamic lift. **Torricelli**: efflux speed v = √(2gh).
- **Viscosity** and **Poiseuille's law** for flow in tubes: **Q = πr⁴ΔP / (8ηL)**. Flow depends on r⁴, so narrowing a blood vessel by half cuts flow 16-fold at the same pressure.
- **Turbulence** appears at high Reynolds number (Re = ρvd/η).

?apply Water flows at 2 m/s in a pipe that narrows to one third the area. New speed?
= Continuity: v₂ = 3 × 2 = 6 m/s.

?explain Why does narrowing of an artery matter so much for blood flow?
= Poiseuille's law: flow ∝ r⁴, so a modest radius decrease reduces flow dramatically unless pressure rises greatly.
