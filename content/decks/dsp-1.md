---
id: dsp-1
title: Signal Processing 1: Signals & Systems
subject: Signal Processing
level: 1
start: paused
track: Signal Processing · 1 · Signals, systems and the Fourier view
description: The foundations of signal processing, in continuous and discrete time — signals and their classification, sinusoids and complex exponentials (phasors), basic operations and elementary signals, systems and their properties, linear time-invariant systems and the impulse response, convolution, difference and differential equations, Fourier series, the Fourier transform and its properties, frequency response and Bode plots, sampling and aliasing, reconstruction, quantization, the discrete-time Fourier transform, the DFT and FFT, and the Laplace and z-transforms with poles and zeros.
---

## Resources
- mit6003 | [MIT 6.003 Signals and Systems (Freeman, 2011)](https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/) | MIT OpenCourseWare | course
- smithdft | [Julius O. Smith III, Mathematics of the Discrete Fourier Transform (DFT), with audio applications](https://ccrma.stanford.edu/~jos/mdft/) | Stanford CCRMA (free online) | book
- dspguide | [Steven W. Smith, The Scientist and Engineer's Guide to Digital Signal Processing](https://www.dspguide.com/pdfbook.htm) | free online | book
- thinkdsp | [Allen Downey, Think DSP: Digital Signal Processing in Python](https://greenteapress.com/wp/think-dsp/) | Green Tea Press (free) | book
- fmp-sp | [Müller, Fundamentals of Music Processing, ch. 2 (Fourier analysis of signals)](https://link.springer.com/book/10.1007/978-3-030-69808-9) | Springer · in your library | book

# Signals and their classification {#signals}
group: signals
tags: signals
source: mit6003
requires: math-1/functions

A **signal** is a function carrying information, usually of time: x(t) (continuous-time, CT) or x[n] (discrete-time, DT, defined only at integers n).
- **Analog vs digital**: analog signals are continuous in time and amplitude; digital signals are discrete in both (sampled and quantized).
- **Deterministic vs random**: a formula vs a statistical description (noise, speech as a random process).
- **Periodic**: x(t + T) = x(t) for all t; the smallest such T is the **fundamental period**, f₀ = 1/T. A DT sinusoid cos(ω₀n) is periodic only if ω₀/2π is rational.
- **Even/odd**: x(−t) = x(t) or −x(t); every signal = even part + odd part.
- **Energy** E = ∫|x(t)|² dt (finite for pulses) vs **power** P = average of |x|² (finite for periodic signals, infinite energy).
- **Causal**: zero for t < 0.
- Examples: audio (pressure vs time), EEG, images (2-D signals of space), stock prices (DT).

?recall What distinguishes an energy signal from a power signal?
= An energy signal has finite total energy ∫|x|² (and zero average power), e.g. a pulse; a power signal has finite nonzero average power (and infinite energy), e.g. a sinusoid.

?apply Is x[n] = cos(0.5n) periodic?
= No: ω₀/2π = 0.25/π is irrational, so no integer N satisfies 0.5N = 2πk. (cos(πn/4) would be periodic with N = 8.)

# Sinusoids, complex exponentials and phasors {#complex-exponentials}
group: signals
tags: sinusoids, complex numbers
source: smithdft
requires: signals, math-1/complex, math-1/trig-identities

- **Sinusoid**: x(t) = A cos(2πft + φ) = A cos(ωt + φ): amplitude A, frequency f (Hz), angular frequency ω = 2πf (rad/s), phase φ.
- **Euler's formula**: e^{jθ} = cos θ + j sin θ, so cos θ = (e^{jθ} + e^{−jθ})/2 — a real sinusoid is two counter-rotating complex exponentials (positive and **negative frequencies**).
- **Phasor**: A cos(ωt + φ) = Re{A e^{jφ} e^{jωt}}; the complex number A e^{jφ} holds amplitude and phase. Adding same-frequency sinusoids = adding phasors.
- Multiplying complex numbers multiplies magnitudes and adds angles — so phase shifts and gains are just complex multiplication.
- **Complex exponentials are eigenfunctions of LTI systems**: input e^{jωt} gives output H(ω)e^{jωt}. This is why Fourier analysis works.
- **Beating**: cos(ω₁t) + cos(ω₂t) = 2 cos(Δω t/2) cos(ω̄t) — an amplitude envelope at the difference frequency (tuning instruments by ear).

?explain Why are complex exponentials so central to signal processing?
= They are eigenfunctions of linear time-invariant systems: an LTI system only scales and phase-shifts them by H(ω), so decomposing signals into exponentials (Fourier analysis) reduces any LTI problem to multiplication.

?apply Add 3cos(ωt) and 4sin(ωt) as phasors.
= 3cos ωt ↔ 3; 4sin ωt = 4cos(ωt − 90°) ↔ −4j. Sum 3 − 4j = 5∠−53.1°, so the result is 5cos(ωt − 53.1°).

# Elementary signals and signal operations {#elementary-signals}
group: signals
tags: impulse, step
source: mit6003
requires: complex-exponentials

- **Unit impulse**: DT δ[n] = 1 at n = 0, else 0. CT **Dirac delta** δ(t): zero except at 0, area 1; **sifting property** ∫x(t)δ(t − t₀)dt = x(t₀).
- **Unit step** u(t): 0 for t < 0, 1 for t ≥ 0; u is the running integral (sum) of δ, δ is the derivative (first difference) of u.
- **Any DT signal is a sum of shifted, scaled impulses**: x[n] = Σₖ x[k]δ[n − k] — the key to convolution.
- **Other building blocks**: rectangular pulse, ramp, sinc(t) = sin(πt)/(πt), real and complex exponentials, damped sinusoids e^{−at}cos(ωt).
- **Operations on the time axis**: shift x(t − t₀) (delay if t₀ > 0), reversal x(−t), scaling x(at) (compression if |a| > 1). Do shift then scale carefully: x(at − b) = x(a(t − b/a)).
- **Amplitude operations**: scaling, adding, multiplying (modulation), and in DT, downsampling x[Mn] and upsampling.

?recall State the sifting property of the Dirac delta.
= ∫ x(t) δ(t − t₀) dt = x(t₀): integrating against a shifted delta picks out the signal's value at t₀.

?apply How is x(2t − 4) obtained from x(t)?
= Write x(2(t − 2)): compress x(t) by 2, then delay by 2 (or delay by 4 then compress by 2).

# System properties {#system-properties}
group: systems
tags: systems
source: mit6003
requires: elementary-signals

A **system** maps an input signal to an output signal: y = T{x}.
- **Linear**: superposition — T{a x₁ + b x₂} = a T{x₁} + b T{x₂}. (y = 2x + 3 is *not* linear: zero input gives nonzero output.)
- **Time-invariant**: delaying the input delays the output by the same amount and nothing else changes. (y(t) = t·x(t) is time-varying.)
- **Causal**: output depends only on present and past inputs (necessary for real-time processing).
- **Memoryless**: output depends only on the present input (a resistor, a gain).
- **Stable (BIBO)**: every bounded input gives a bounded output. For LTI systems: the impulse response is absolutely summable/integrable.
- **Invertible**: distinct inputs give distinct outputs (an equalizer undoing a channel).
- Interconnections: **series** (cascade), **parallel**, **feedback** — block diagrams.

?apply Is y[n] = x[n] + x[n − 1] linear, time-invariant, causal and stable?
= Yes to all: superposition holds, shifting x shifts y, it uses only present and past samples, and bounded inputs give outputs at most twice the bound.

?explain Why is y = 2x + 3 not linear even though its graph is a line?
= Linearity requires zero input to give zero output and superposition; the offset 3 violates both (it is "affine").

# LTI systems and the impulse response {#lti-impulse}
group: systems
tags: LTI, impulse response
source: mit6003
requires: system-properties

- A **linear time-invariant (LTI)** system is completely characterized by its **impulse response** h[n] (or h(t)) — its output when the input is a unit impulse.
- Why: x[n] = Σₖ x[k]δ[n − k]; by time-invariance δ[n − k] → h[n − k]; by linearity the output is Σₖ x[k]h[n − k] — **convolution**.
- Properties read from h: **causal** ⇔ h[n] = 0 for n < 0; **stable** ⇔ Σ|h[n]| < ∞; **memoryless** ⇔ h = cδ.
- **FIR** (finite impulse response, e.g. moving average) vs **IIR** (infinite, e.g. recursive filter y[n] = x[n] + 0.9y[n − 1] has h[n] = 0.9ⁿu[n]).
- **Step response** = running sum (integral) of the impulse response.
- Real examples: a room's **impulse response** (clap or sine sweep) characterizes its reverberation; **convolution reverb** applies it to any dry recording.

?explain Why does the impulse response fully determine an LTI system?
= Any input is a weighted sum of shifted impulses; linearity and time-invariance mean the output is the same weighted sum of shifted impulse responses, so knowing h gives the output for every input.

?apply What is the impulse response of y[n] = x[n] + 0.9y[n − 1], and is it stable?
= h[n] = 0.9ⁿ u[n], an IIR decaying exponential; Σ|h| = 1/(1 − 0.9) = 10 < ∞, so it is stable.

# Convolution {#convolution}
group: systems
tags: convolution
source: dspguide
requires: lti-impulse

- **DT**: y[n] = (x ∗ h)[n] = Σₖ x[k] h[n − k]. **CT**: y(t) = ∫ x(τ) h(t − τ) dτ.
- **Flip-and-slide**: reverse h, shift it to position n, multiply pointwise with x, sum. Lengths: N-point ∗ M-point → N + M − 1 points.
- **Properties**: commutative, associative (cascaded systems = convolved impulse responses), distributive (parallel systems add); δ is the identity; convolving with δ[n − d] delays by d.
- **Intuition**: each input sample launches a scaled copy of h; the output is their sum. Smoothing kernels (moving average, Gaussian) blur; difference kernels ([1, −1]) highlight edges.
- **Convolution theorem**: convolution in time ⇔ **multiplication** in frequency — the basis of fast convolution via FFT and of filtering intuition.
- Related: **correlation** (no flip) measures similarity vs lag — template matching, echo detection, autocorrelation for pitch.

?apply Convolve x = [1, 2, 3] with h = [1, 1].
= y = [1, 3, 5, 3] (length 3 + 2 − 1 = 4).

?explain What does the convolution theorem say, and why is it useful?
= Convolving two signals in time equals multiplying their Fourier transforms; filtering becomes multiplication by a frequency response, and long convolutions can be computed quickly with FFTs.

# Difference and differential equations {#difference-equations}
group: systems
tags: difference equations
source: mit6003
requires: convolution, calculus-2/separable-odes

- Many LTI systems are described by **linear constant-coefficient** equations:
  - DT: Σₖ aₖ y[n − k] = Σₖ bₖ x[n − k] — the standard form of digital filters.
  - CT: Σ aₖ dᵏy/dtᵏ = Σ bₖ dᵏx/dtᵏ — circuits, springs, acoustic resonators.
- **Recursive** (feedback, aₖ ≠ 0 for k ≥ 1) → IIR; **non-recursive** → FIR.
- Solving: **homogeneous** (natural/zero-input) response from characteristic roots (e.g. y[n] = 0.5y[n − 1] → (0.5)ⁿ), plus **particular** (forced) response; initial rest condition makes the system LTI and causal.
- Block diagrams use delays (z⁻¹), multipliers and adders; direct forms realize them in code.
- Example: a mass–spring–damper (m y″ + c y′ + k y = x) is a **second-order resonator**, like a vibrating string mode or an RLC circuit; its digital counterpart is a two-pole resonant filter.

?recall Which kind of difference equation gives an IIR filter?
= A recursive one, where the output depends on past outputs (feedback terms).

?apply Compute the first four outputs of y[n] = x[n] + 0.5y[n − 1] for x = δ.
= 1, 0.5, 0.25, 0.125 (h[n] = 0.5ⁿ).

# Fourier series {#fourier-series}
group: fourier
tags: Fourier series
source: mit6003
requires: complex-exponentials, calculus-2/integration-by-parts

- Any reasonable **periodic** signal with period T is a sum of **harmonics** at integer multiples of f₀ = 1/T:
  - x(t) = Σₖ cₖ e^{j2πkf₀t}, with **cₖ = (1/T) ∫_T x(t) e^{−j2πkf₀t} dt**;
  - real form: a₀ + Σ (aₖ cos kω₀t + bₖ sin kω₀t).
- **Line spectrum**: magnitudes |cₖ| and phases ∠cₖ at discrete frequencies kf₀. For real x, c₋ₖ = cₖ* (conjugate symmetry).
- **Classic series**:
  - **square wave**: odd harmonics only, amplitudes ∝ 1/k (clarinet-like timbre);
  - **sawtooth**: all harmonics ∝ 1/k (bright, string/brass-like; basis of subtractive synthesis);
  - **triangle**: odd harmonics ∝ 1/k² (mellower).
- **Gibbs phenomenon**: near a jump, partial sums overshoot by ~9% however many terms are used.
- **Parseval**: average power = Σ|cₖ|².
- Smoothness ↔ decay: discontinuities give 1/k decay, continuous with kinks 1/k².

?recall Which harmonics does a square wave contain, and how do their amplitudes fall off?
= Only odd harmonics, with amplitudes proportional to 1/k.

?explain What is the Gibbs phenomenon?
= Truncated Fourier series of a discontinuous signal overshoot near the jump by about 9% of the jump; adding terms narrows the overshoot but doesn't reduce its height.

# The Fourier transform {#fourier-transform}
group: fourier
tags: Fourier transform
source: smithdft
requires: fourier-series, convolution

- For non-periodic signals, the spacing f₀ → 0 and the line spectrum becomes continuous: **X(f) = ∫ x(t) e^{−j2πft} dt**, inverse x(t) = ∫ X(f) e^{j2πft} df.
- **Key pairs**: rect pulse ↔ sinc; Gaussian ↔ Gaussian; δ(t) ↔ 1 (all frequencies); 1 ↔ δ(f); cos(2πf₀t) ↔ ½[δ(f − f₀) + δ(f + f₀)]; decaying exponential ↔ Lorentzian (1/(a + j2πf)).
- **Properties**:
  - linearity; **time shift** → linear phase e^{−j2πft₀}; **frequency shift (modulation)** e^{j2πf₀t}x(t) ↔ X(f − f₀);
  - **time scaling** x(at) ↔ (1/|a|)X(f/a): shorter in time = wider in frequency;
  - **convolution ↔ multiplication** (both ways); differentiation ↔ multiplication by j2πf;
  - **Parseval/Plancherel**: energy is the same in both domains; duality.
- **Uncertainty principle**: Δt · Δf ≥ 1/(4π) — a signal can't be sharply localized in both time and frequency (short notes have broad spectra).

?apply What happens to a signal's spectrum if you play it back twice as fast?
= Time scaling x(2t) compresses it in time and stretches the spectrum by 2 (pitch up an octave), scaling magnitude by ½.

?explain What does the time–frequency uncertainty principle imply for analysing short sounds?
= A brief event necessarily has a broad spectrum, and precise frequency measurement needs a long observation; you can't have both arbitrarily sharp.

# Frequency response and filtering {#frequency-response}
group: fourier
tags: frequency response, filters
source: mit6003
requires: fourier-transform, difference-equations, math-1/logarithms

- The **frequency response** H(f) is the Fourier transform of the impulse response: output spectrum Y(f) = H(f)X(f).
- **Magnitude response** |H(f)| (gain per frequency, usually in **decibels**: 20 log₁₀|H|) and **phase response** ∠H(f). **Group delay** −dφ/dω: delay of a narrow-band envelope; **linear phase** = constant delay, no waveform distortion.
- **Ideal filters**: low-pass, high-pass, band-pass, band-stop (notch). Ideal "brick-wall" filters are non-causal (sinc impulse response), so real filters trade off **transition width**, **ripple** and **attenuation**.
- **Bode plots**: log frequency axis; a first-order low-pass (RC) has −3 dB at the cutoff f_c = 1/(2πRC) and rolls off **−20 dB/decade (−6 dB/octave)**; each additional order adds another −20 dB/decade.
- **Resonance**: second-order systems peak near the natural frequency; Q factor = f₀/bandwidth (sharper with less damping).
- Musical uses: equalizers (shelf, peak), synthesizer filters (resonant low-pass), crossovers.

?recall What is the slope of a first-order low-pass filter above its cutoff?
= −20 dB per decade (−6 dB per octave), with −3 dB at the cutoff.

?explain Why is linear phase desirable?
= Linear phase delays all frequencies by the same time, preserving the waveform shape (transients aren't smeared), only shifting it in time.

# Sampling and aliasing {#sampling}
group: sampling
tags: sampling, aliasing
source: dspguide
requires: fourier-transform

- **Sampling** at rate f_s (period T_s = 1/f_s): x[n] = x(nT_s). In frequency, sampling makes the spectrum **periodic with period f_s** (copies at every multiple of f_s).
- **Nyquist–Shannon theorem**: a signal band-limited to below B can be perfectly reconstructed if **f_s > 2B**. f_s/2 is the **Nyquist frequency**.
- **Aliasing**: frequencies above f_s/2 fold back: a tone at f appears at |f − k f_s| (the nearest image in [0, f_s/2]). Once aliased, it can't be removed.
- **Anti-aliasing filter**: analog low-pass before the ADC. CD audio: 44.1 kHz sampling for content up to ~20 kHz (leaving room for the filter's transition band); oversampling converters ease filter design.
- Visual aliasing: wagon wheels appearing to rotate backwards in film; moiré patterns.
- In synthesis, naive sawtooth/square waveforms alias badly (infinite harmonics) → band-limited oscillators (BLEP, wavetables).

?apply A 30 kHz tone is sampled at 44.1 kHz without an anti-aliasing filter. Where does it appear?
= At 44.1 − 30 = 14.1 kHz (folded about the 22.05 kHz Nyquist frequency).

?recall State the Nyquist–Shannon sampling theorem.
= A signal band-limited to below B Hz can be perfectly reconstructed from samples taken at a rate greater than 2B.

# Reconstruction and quantization {#quantization}
group: sampling
tags: DAC, quantization
source: dspguide
requires: sampling

- **Ideal reconstruction**: sinc interpolation — x(t) = Σ x[n] sinc((t − nT_s)/T_s) — equivalently an ideal low-pass on the impulse train. Real DACs use **zero-order hold** (staircase, with a sinc-shaped droop) followed by a **reconstruction (smoothing) filter**.
- **Quantization**: rounding amplitudes to 2^B levels with step Δ. Error is roughly uniform in ±Δ/2 with power Δ²/12.
- **Signal-to-quantization-noise ratio** for a full-scale sine ≈ **6.02 B + 1.76 dB**: 16-bit ≈ 98 dB, 24-bit ≈ 146 dB (beyond analog circuitry).
- Low-level signals produce correlated, harmonic distortion; **dither** (adding small noise before quantizing) decorrelates the error, trading distortion for benign noise; **noise shaping** pushes it to frequencies where hearing is less sensitive.
- **Clipping**: exceeding full scale flattens peaks, adding harsh harmonics (and in digital, aliased ones).
- Formats: PCM, floating point (large dynamic range for processing), perceptual codecs (MP3, AAC, Opus) remove masked components.

?apply What is the approximate SNR of 16-bit audio, and how much does each extra bit add?
= About 98 dB (6.02 × 16 + 1.76); each bit adds about 6 dB.

?explain Why add dither before reducing bit depth?
= It randomizes the quantization error so it becomes a smooth, signal-independent noise floor instead of distortion correlated with the signal, preserving low-level detail.

# The discrete-time Fourier transform {#dtft}
group: discrete fourier
tags: DTFT
source: smithdft
requires: sampling, fourier-transform

- **DTFT**: X(e^{jω}) = Σₙ x[n] e^{−jωn}, a continuous function of **normalized frequency** ω (radians/sample), **periodic with 2π**. ω = π corresponds to f_s/2; ω = 2πf/f_s.
- Inverse: x[n] = (1/2π) ∫_{−π}^{π} X(e^{jω}) e^{jωn} dω.
- Same properties as the CT transform (shift → linear phase, convolution ↔ multiplication, Parseval), but frequency is circular.
- **Frequency response of a digital filter**: H(e^{jω}) = Σ h[n]e^{−jωn}. Example: the two-point average h = [½, ½] gives H = e^{−jω/2} cos(ω/2): gain 1 at DC, 0 at ω = π (Nyquist) — a crude low-pass with linear phase.
- **Ideal DT low-pass** with cutoff ω_c has impulse response h[n] = sin(ω_c n)/(πn): infinite and non-causal → truncate and window to design FIR filters.

?recall Why is the DTFT periodic in frequency?
= Because e^{−jωn} is unchanged when ω increases by 2π for integer n; discrete-time signals can't distinguish frequencies differing by multiples of the sampling rate.

?apply What is the gain of the filter h = [½, ½] at DC and at the Nyquist frequency?
= |H| = |cos(ω/2)|: 1 at DC (ω = 0) and 0 at Nyquist (ω = π).

# The DFT and FFT {#dft}
group: discrete fourier
tags: DFT, FFT
source: smithdft
requires: dtft, linear-algebra-2/change-of-basis

- **DFT** of N samples: X[k] = Σ_{n=0}^{N−1} x[n] e^{−j2πkn/N}, k = 0…N − 1 — samples of the DTFT at N equally spaced frequencies; bin k ↔ f = k f_s / N.
- **Linear-algebra view**: X = F x, where F is the N × N DFT matrix; its columns (complex sinusoids) are orthogonal, so the DFT is a change of basis to sinusoids (F/√N is unitary).
- **Implicit periodicity**: the DFT treats x as one period of a periodic signal → **circular convolution**; to get linear convolution, zero-pad to length ≥ N + M − 1.
- **Spectral leakage**: a sinusoid not exactly on a bin spreads into neighbours; **windowing** (Hann, Hamming, Blackman) trades main-lobe width for lower side lobes.
- **Zero-padding** interpolates the spectrum (smoother plot) but does **not** improve true resolution, which is set by the observation length (≈ f_s/N).
- **FFT** (Cooley–Tukey radix-2): split into even and odd samples recursively → O(N log N) instead of O(N²): for N = 1024, ~10,000 vs ~1,000,000 operations.

?explain Why doesn't zero-padding improve frequency resolution?
= It only samples the same underlying DTFT more densely; the ability to separate two close frequencies depends on how long the signal was observed, not on the number of interpolated bins.

?apply You need linear convolution of a 1000-sample signal with a 200-tap filter via FFT. What FFT length?
= At least 1000 + 200 − 1 = 1199, so use 2048 (the next power of two), zero-padding both.

# The z-transform, poles and zeros {#z-transform}
group: transforms
tags: z-transform, stability
source: mit6003
requires: dft, difference-equations

- **z-transform**: X(z) = Σ x[n] z⁻ⁿ (z complex); the DTFT is X on the **unit circle** z = e^{jω}. The **Laplace transform** X(s) = ∫ x(t)e^{−st}dt plays the same role in CT (Fourier on the jω axis).
- A delay is multiplication by **z⁻¹**, so a difference equation becomes a rational **transfer function** H(z) = B(z)/A(z).
- **Zeros** (roots of B) pull the response down near their angle; **poles** (roots of A) push it up — the magnitude response at ω is ∝ product of distances to zeros ÷ product of distances to poles.
- **Stability** (causal system): all poles **inside the unit circle** (CT: left half-plane). Poles near the circle → sharp resonances (high Q); on it → oscillator.
- Examples: one-pole low-pass H(z) = (1 − a)/(1 − a z⁻¹) with 0 < a < 1; a **comb filter** 1 + z^{−D} has zeros evenly spaced around the circle (notches at harmonics of f_s/D) — flanging and Karplus–Strong string synthesis use combs.
- **Region of convergence** distinguishes causal/anti-causal sequences with the same formula.

?recall Where must the poles of a causal, stable digital filter lie?
= Strictly inside the unit circle in the z-plane.

?explain How can you sketch a filter's magnitude response from its pole–zero plot?
= At each frequency, move around the unit circle: the gain is the product of distances to the zeros divided by the product of distances to the poles, so it dips near zeros and peaks near poles.
