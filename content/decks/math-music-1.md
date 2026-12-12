---
id: math-music-1
title: Mathematics of Music 1: Acoustics, Harmonics & Tuning
subject: Mathematics of Music
level: 1
start: paused
track: Mathematics of Music · 1 · The physics and arithmetic of musical sound
description: The mathematics behind musical sound — waves and the wave equation, vibrating strings and the harmonic series, pipes and air columns, membranes, bars and bells (inharmonic modes and Bessel functions), Fourier analysis of timbre, loudness and decibels, the logarithmic perception of pitch, intervals as frequency ratios and cents, consonance and dissonance (Helmholtz, Plomp–Levelt roughness), Pythagorean tuning and the comma, just intonation, meantone and well temperaments, twelve-tone equal temperament and why 12 works (continued fractions), other equal divisions, and synthesis (additive, subtractive, FM and physical modelling) as applied mathematics.
---

## Resources
- benson | [David J. Benson, Music: A Mathematical Offering (Cambridge University Press, 2006; free author draft)](https://homepages.abdn.ac.uk/d.j.benson/pages/html/maths-music.html) | University of Aberdeen | book
- smithpasp | [Julius O. Smith III, Physical Audio Signal Processing](https://ccrma.stanford.edu/~jos/pasp/) | Stanford CCRMA (free online) | book
- unsw | [UNSW Music Acoustics (Joe Wolfe)](https://www.phys.unsw.edu.au/music/) | University of New South Wales | site
- sethares | [William Sethares, Tuning, Timbre, Spectrum, Scale](https://sethares.engr.wisc.edu/ttss.html) | University of Wisconsin | book
- loy | [Gareth Loy, Musimathics: The Mathematical Foundations of Music](https://mitpress.mit.edu/9780262516556/musimathics/) | MIT Press | book

# Waves and the wave equation {#wave-equation}
group: acoustics
tags: waves
source: benson
requires: physics-2/waves, calculus-1/derivative-definition

- Sound is a **longitudinal pressure wave**: small pressure deviations travel at c ≈ **343 m/s** in air at 20 °C (faster in warmer air, much faster in water and solids).
- **Wavelength** λ = c/f: 20 Hz → 17 m, 1 kHz → 34 cm, 20 kHz → 1.7 cm (why bass diffracts around obstacles and treble beams).
- **1-D wave equation**: ∂²y/∂t² = c² ∂²y/∂x². **d'Alembert's solution**: y = F(x − ct) + G(x + ct) — any shape travelling right plus any travelling left.
- **Superposition**: the equation is linear, so waves add (interference, beats, standing waves).
- **Separation of variables**: try y = X(x)T(t) → sinusoidal spatial shapes and time oscillations — the origin of **normal modes**.
- Energy and **intensity** fall with distance from a point source as 1/r² (−6 dB per doubling of distance).

?apply What is the wavelength of A4 (440 Hz) in air?
= λ = 343/440 ≈ 0.78 m.

?recall What is d'Alembert's solution of the wave equation?
= y(x, t) = F(x − ct) + G(x + ct): the sum of an arbitrary right-moving and an arbitrary left-moving wave shape.

# Vibrating strings and the harmonic series {#strings}
group: acoustics
tags: strings, harmonics
source: benson
requires: wave-equation, physics-2/standing-waves

- A string fixed at both ends (length L) supports **standing waves** with nodes at the ends: wavelengths λₙ = 2L/n, so **fₙ = n·c/(2L)**, n = 1, 2, 3, … — the **harmonic series**.
- Wave speed on a string c = √(T/μ) (tension / mass per length). **Mersenne's laws**: f₁ = (1/2L)√(T/μ) — halve the length → octave up; quadruple the tension → octave up; heavier strings → lower.
- The **harmonic series** above C2: C2, C3, G3, C4, E4, G4, (B♭4 flat), C5, D5, E5, … — intervals shrink: octave (2:1), fifth (3:2), fourth (4:3), major third (5:4), minor third (6:5)…
- **Plucking or bowing position** shapes the spectrum: harmonics with a node at the plucking point are missing (plucking at 1/5 of the length removes the 5th, 10th… harmonics); plucking near the bridge sounds brighter.
- **Stiffness** makes real strings slightly **inharmonic** (partials sharp, fₙ ≈ n f₁ √(1 + Bn²)) — the reason pianos are **stretch-tuned**.
- **Harmonics/flageolets**: lightly touching at 1/n of the length silences modes without a node there.

?apply A string sounds 110 Hz. What is its 5th harmonic, and what note interval is it above the fundamental?
= 550 Hz; two octaves and a major third above (5 = 4 × 5/4).

?explain Why are pianos tuned with stretched octaves?
= Stiff piano strings have partials slightly sharper than exact harmonics; tuning octaves to match the upper partials (rather than exact 2:1) avoids beating, so octaves are slightly wider than 2:1.

# Air columns: pipes and wind instruments {#pipes}
group: acoustics
tags: pipes, winds
source: unsw
requires: strings

- **Open–open pipe** (flute, open organ pipe): pressure nodes at both ends → all harmonics, f₁ = c/(2L).
- **Closed–open pipe** (stopped organ pipe; roughly a clarinet, closed at the reed): **odd harmonics only**, f₁ = c/(4L) — an octave lower than an open pipe of the same length. The clarinet **overblows a twelfth** (3rd harmonic), the flute an octave.
- **Conical bores** (oboe, saxophone, bassoon) behave like open pipes — all harmonics, overblowing an octave.
- **End correction**: the effective length is slightly longer than the physical pipe (~0.6 × radius per open end).
- **Brass**: a lip-buzzed cylindrical/conical tube with a flaring bell whose resonances approximate a harmonic series; valves add tubing to lower the series.
- **Helmholtz resonator** (bottle, guitar body): f = (c/2π)√(A/(V·L_neck)).
- **Voice**: vocal tract as a tube closed at the glottis → resonances (formants) roughly at odd multiples of c/(4L) for a neutral vowel (~500, 1500, 2500 Hz for 17 cm).

?compare Open versus closed–open pipes?
= Open pipes have all harmonics with f₁ = c/2L; closed–open pipes have only odd harmonics with f₁ = c/4L, sounding an octave lower for the same length.

?apply Estimate the formants of a neutral vowel for a 17.5 cm vocal tract.
= Odd multiples of c/(4L) = 343/0.7 ≈ 490 Hz: about 490, 1470 and 2450 Hz.

# Membranes, bars and bells {#inharmonic-modes}
group: acoustics
tags: drums, Bessel functions
source: benson
requires: strings, calculus-2/power-series

- In 2-D, the wave equation's modes depend on shape. A **circular membrane** (drum) has modes described by **Bessel functions** Jₘ: mode (m, n) has m nodal diameters and n nodal circles; frequencies are proportional to the zeros of Jₘ — **not integer multiples**: 1, 1.59, 2.14, 2.30, 2.65, … × f₀₁ → **inharmonic**, so most drums have weak pitch.
- **Timpani** get a clearer pitch because the air load and kettle shift the (1,1), (2,1), (3,1)… modes toward ratios near 1 : 1.5 : 2 : 2.5.
- **Free bars** (xylophone, glockenspiel): partials at 1 : 2.76 : 5.40… for a uniform bar; marimba bars are **undercut** to tune the second partial to 4× (two octaves) or 3×.
- **Bells**: carefully shaped to place partials at hum (½), prime (1), tierce (minor third, 1.2), quint, nominal (2) — the minor-third partial gives bells their characteristic sound.
- **Chladni figures** visualize nodal patterns of vibrating plates.
- Inharmonic spectra pair best with unusual tunings (Sethares: tuning should match timbre).

?explain Why do most drums lack a clear pitch?
= A circular membrane's modal frequencies follow the zeros of Bessel functions and are not integer multiples of a fundamental, so they don't fuse into a single pitch.

?recall How are marimba bars tuned to sound more harmonic?
= By undercutting (thinning the middle) to lower the upper partials so the second partial falls at a harmonic ratio such as 4:1.

# Fourier analysis of timbre {#timbre-fourier}
group: spectra
tags: timbre, Fourier
source: benson
requires: strings, dsp-1/fourier-series

- A periodic tone = sum of harmonics with amplitudes and phases (Fourier series). The **steady-state spectrum** (relative harmonic amplitudes) shapes **timbre**; **phase** relations are largely inaudible for steady tones (Ohm's acoustic law, approximately).
- **Spectral envelope** (formants) vs **harmonic spacing** (pitch): a voice keeps its vowel across pitches because the envelope stays fixed while harmonics move under it.
- **Time-varying spectra** matter as much: attack transients, different decay rates per partial (high partials decay faster on a piano), vibrato and noise.
- Instruments differ: clarinet's weak even harmonics in the low register; brass brightness grows with loudness (non-linear propagation); oboe's strong formant.
- **Missing fundamental**: a harmonic series without its first partial still sounds at f₁ (small speakers rely on it).
- **Spectral centroid** = amplitude-weighted mean frequency ("brightness").

?explain Why does a singer's vowel sound the same at different pitches?
= The vocal-tract filter sets a fixed spectral envelope (formants); changing pitch only changes which harmonics sample that envelope, so the envelope's shape — and the vowel — is preserved.

?recall What is the spectral centroid a correlate of?
= Perceived brightness of a sound.

# Loudness and decibels {#decibels}
group: spectra
tags: decibels, loudness
source: unsw
requires: math-1/logarithms

- **Sound pressure level**: L = 20 log₁₀(p/p₀) dB, with p₀ = 20 µPa (threshold of hearing at 1 kHz). **Intensity level**: 10 log₁₀(I/I₀).
- Rules: ×2 pressure = +6 dB; ×2 power/intensity = +3 dB; ×10 power = +10 dB. Two equal, uncorrelated sources add +3 dB; coherent in-phase ones +6 dB.
- Range of hearing ≈ **0–120+ dB** (a 10¹² intensity ratio) — why logarithms are needed. Conversation ~60 dB; orchestra peaks ~100 dB; pain ~130 dB.
- **Loudness** (perceived) roughly doubles for each **+10 dB** (Stevens' power law, exponent ~0.3 for intensity). Units: **phon** (equal-loudness level), **sone** (1 sone = 40 phon; doubling sones = doubling loudness).
- **Equal-loudness contours** (Fletcher–Munson, ISO 226): hearing is most sensitive around 2–5 kHz, much less at low frequencies, especially at low levels → loudness compensation, A-weighting.
- **Dynamics** markings (pp–ff) span ~30–40 dB in practice.

?apply Two violins each produce 70 dB. What level do they produce together?
= About 73 dB (uncorrelated sources: doubling power adds 3 dB).

?recall By roughly how much must the level increase for a sound to seem twice as loud?
= About 10 dB.

# Pitch, logarithms and cents {#cents}
group: intervals
tags: pitch, logarithms
source: benson
requires: decibels, math-1/exponentials

- Pitch perception is roughly **logarithmic**: equal musical intervals = equal frequency **ratios**, not differences. 100 → 200 Hz and 1000 → 2000 Hz are both octaves.
- Intervals **multiply** frequencies but **add** as perceived steps: fifth (3/2) + fourth (4/3) = octave (2/1); logarithms turn this multiplication into addition.
- **Cents**: c = 1200 log₂(f₂/f₁); octave = 1200 cents; equal-tempered semitone = 100 cents. Just fifth 3/2 = 701.96 cents; just major third 5/4 = 386.31 cents.
- **MIDI**: p = 69 + 12 log₂(f/440).
- **JND** for pitch ≈ 5–10 cents in the mid range; vibrato typically ±20–100 cents at 5–7 Hz.
- **Octave equivalence** makes pitch helical (height + chroma); pitch-class arithmetic is modulo 12 (math-music-2).

?apply How many cents is the interval 5/4?
= 1200 log₂(1.25) ≈ 386.3 cents (about 13.7 cents narrower than an equal-tempered major third).

?explain Why are logarithms the natural scale for musical intervals?
= Intervals correspond to frequency ratios that combine by multiplication; logarithms convert them to additive steps matching how we hear intervals stack.

# Consonance and dissonance {#consonance}
group: intervals
tags: consonance, roughness
source: sethares
requires: cents, timbre-fourier, music-psych-1/pitch

- **Pythagoras**: consonant intervals have **simple integer ratios** (2:1, 3:2, 4:3).
- **Helmholtz**: dissonance is **roughness** from **beating** between nearby partials; for harmonic tones, simple ratios make many partials coincide exactly, so few clash.
- **Plomp & Levelt (1965)**: two pure tones are most dissonant at about **a quarter of a critical bandwidth** apart (~25 Hz at middle frequencies), consonant when far apart or identical. Summing this curve over all partial pairs predicts the consonance of complex tones — dips at simple ratios.
- **Critical band**: the frequency range within which the ear integrates; roughly a minor third wide above 500 Hz, wider at low frequencies — why low chords in close position sound muddy.
- **Sethares**: the dissonance curve depends on the **spectrum**; inharmonic timbres have consonances at non-traditional intervals — choose scales to match timbres (e.g. gamelan instruments and their tunings).
- **Harmonicity** theories: consonant chords resemble a single harmonic series (periodicity/virtual pitch). **Culture** shapes preferences (Tsimané findings).

?explain According to Helmholtz and Plomp–Levelt, why is a perfect fifth smoother than a tritone for harmonic tones?
= In a 3:2 fifth many partials coincide exactly or lie far apart, so few pairs fall within a critical band to beat; a tritone's partials land close together, producing roughness.

?recall At what separation are two pure tones most dissonant according to Plomp & Levelt?
= At about a quarter of the critical bandwidth (roughly 25 Hz in the mid range).

# Pythagorean tuning and the comma {#pythagorean}
group: tuning
tags: tuning, Pythagorean
source: benson
requires: cents, consonance

- Build a scale by stacking **pure fifths (3/2)** and reducing by octaves: C–G–D–A–E–B gives a major scale with whole tones of **9/8** (203.9 cents) and semitones (limmas) of **256/243** (90.2 cents).
- **Pythagorean comma**: 12 pure fifths overshoot 7 octaves: (3/2)¹² / 2⁷ = 531441/524288 ≈ **23.46 cents** — the circle of fifths doesn't close. One fifth must be a dissonant **wolf fifth**.
- **Major third** = 4 fifths up − 2 octaves = 81/64 = **407.8 cents** — 21.5 cents wider than the pure 5/4. The difference 81/80 is the **syntonic comma**.
- Medieval music based on fifths and fourths sounded fine in Pythagorean tuning; thirds were treated as dissonances — Renaissance harmony with thirds pushed tuning changes.
- Mathematical reason: no power of 3/2 equals a power of 2 (unique prime factorization), so pure fifths can never close a circle.

?recall What is the Pythagorean comma?
= The gap between 12 pure fifths and 7 octaves: 3¹²/2¹⁹ ≈ 23.46 cents.

?explain Why can't a circle of pure fifths ever close exactly?
= That would require (3/2)ᵃ = 2ᵇ, i.e. 3ᵃ = 2^{a+b}, impossible by unique prime factorization since powers of 3 are odd.

# Just intonation {#just-intonation}
group: tuning
tags: tuning, just intonation
source: benson
requires: pythagorean

- **Just intonation** uses small-integer ratios including the prime 5: major triad **4:5:6**, minor triad 10:12:15. Just major scale: 1, 9/8, 5/4, 4/3, 3/2, 5/3, 15/8, 2.
- Two sizes of whole tone: **9/8** (203.9 cents) and **10/9** (182.4 cents), differing by the **syntonic comma** 81/80 (21.5 cents).
- Problems: the just scale's D–A fifth is 40/27 (680 cents, a comma flat); modulation and some chords go out of tune; **comma pumps** (e.g. C–A–D–G–C with pure intervals) make the pitch drift.
- **Lattice** representation: notes as points 3ᵃ5ᵇ in a 2-D grid (Euler's Tonnetz) — fifths one way, major thirds another.
- **Practice**: unaccompanied choirs, string quartets and barbershop drift toward just thirds and pure fifths; **limit** classification (5-limit, 7-limit with 7/4 harmonic seventh).

?recall What is the just major triad's frequency ratio?
= 4:5:6.

?explain What is a comma pump?
= A chord progression that, if every interval is tuned pure, returns to the starting chord a syntonic comma lower or higher, causing pitch drift.

# Meantone and well temperaments {#temperaments}
group: tuning
tags: temperament
source: benson
requires: just-intonation

- **Tempering** distributes commas by mistuning some intervals slightly.
- **Quarter-comma meantone** (16th–17th centuries): narrow each fifth by ¼ syntonic comma (696.6 cents) so four fifths give a **pure major third 5/4**. Great thirds in common keys, but the circle doesn't close — a very wide **wolf fifth** (G♯–E♭) and unusable remote keys; enharmonics differ (G♯ ≠ A♭), hence split-key keyboards.
- **Well temperaments** (Werckmeister, Kirnberger, Vallotti, 18th century): unequal fifths that close the circle; **all keys usable** but each with its own colour (purer thirds in C, sharper in F♯) — context for Bach's *Well-Tempered Clavier*.
- **Key colour** arguments from this era reflect these real differences.
- Historically informed performance uses these tunings today (A = 415 Hz is also common for Baroque pitch).

?explain What does quarter-comma meantone gain and lose?
= It makes major thirds pure (5/4) by narrowing fifths by a quarter comma, but the fifths don't close: one wolf fifth is badly out of tune, limiting usable keys.

?compare Meantone versus well temperament?
= Meantone has uniform narrow fifths and a wolf, so only some keys work; well temperaments vary fifth sizes to close the circle, making all keys usable with distinct characters.

# Twelve-tone equal temperament {#equal-temperament}
group: tuning
tags: equal temperament, continued fractions
source: benson
requires: temperaments, math-5/number-theory

- **12-TET**: every semitone is 2^{1/12} ≈ 1.05946 (100 cents). Every key is identical; modulation and enharmonic equivalence are exact; fifths are 2 cents narrow (700 vs 701.96), **major thirds 13.7 cents wide** (400 vs 386.3) — audible beating.
- **Why 12?** Approximating log₂(3/2) ≈ 0.58496 by fractions k/n: its **continued fraction** [0; 1, 1, 2, 2, 3, 1, 5, …] gives convergents 1/2, 3/5, **7/12**, 24/41, **31/53**… — 12 divisions give a fifth within 2 cents with few notes; 12 also approximates 5/4 decently.
- **Other equal divisions**: **19-TET** (good thirds, ≈ ⅓-comma meantone), **31-TET** (≈ ¼-comma meantone, used by Huygens and Fokker), **53-TET** (nearly pure fifths and thirds; Turkish theory), 24-TET quarter tones (Arabic maqam approximations), Bohlen–Pierce (13 equal divisions of the 3:1 "tritave").
- **Gamelan** slendro (~5 near-equal steps) and pelog tunings vary by ensemble.

?apply What is the frequency of the note a perfect fifth (7 semitones) above A4 = 440 Hz in 12-TET?
= 440 × 2^{7/12} ≈ 659.26 Hz (E5); a pure fifth would be 660 Hz.

?explain How do continued fractions explain the 12-note octave?
= Convergents of log₂(3/2) give the best rational approximations k/n of the fifth; 7/12 is a convergent, so 12 equal steps approximate the fifth extremely well for a small number of notes.

# Synthesis as applied mathematics {#synthesis}
group: synthesis
tags: synthesis
source: smithpasp
requires: timbre-fourier, dsp-1/fourier-transform

- **Additive**: sum sinusoidal partials with individual envelopes (Fourier synthesis); powerful but parameter-heavy; resynthesis from analysis (sinusoidal modelling, SMS).
- **Subtractive**: start with a harmonically rich waveform (sawtooth, square, noise) and filter (resonant low-pass with envelopes) — the classic analogue synthesizer.
- **FM synthesis** (Chowning, 1973; Yamaha DX7): y = sin(2πf_c t + I sin(2πf_m t)). Sidebands at f_c ± k f_m with amplitudes given by **Bessel functions** Jₖ(I); the index I controls brightness; integer f_c:f_m ratios give harmonic spectra, irrational ones bell-like inharmonic spectra.
- **Wavetable** and granular synthesis (short grains, Xenakis/Roads).
- **Physical modelling**: simulate the instrument's equations — **Karplus–Strong** plucked string (a noise burst circulating in a delay line with a low-pass in the loop; delay length sets pitch), **digital waveguides** (d'Alembert's travelling waves in delay lines), modal synthesis (sums of damped resonators), finite-difference simulations.
- **Band-limiting**: digital oscillators must avoid aliasing (see dsp-1).

?recall In FM synthesis, which functions give the sideband amplitudes?
= Bessel functions of the first kind, Jₖ(I), where I is the modulation index.

?explain How does the Karplus–Strong algorithm model a plucked string?
= A short burst of noise circulates in a delay line whose length sets the period; a low-pass filter in the feedback loop removes high frequencies a little each cycle, mimicking a string's brighter-to-duller decay.
