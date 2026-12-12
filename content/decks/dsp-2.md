---
id: dsp-2
title: Signal Processing 2: Digital Signal Processing in Practice
subject: Signal Processing
level: 2
start: paused
track: Signal Processing · 2 · Filters, spectra, noise and audio DSP
description: Applied digital signal processing — FIR filter design by windowing and Parks–McClellan, IIR design from analog prototypes (Butterworth, Chebyshev, elliptic) via the bilinear transform, biquads and filter structures, zero-phase filtering, fast convolution, windows and spectral estimation (periodogram, Welch, multitaper), the STFT and its trade-offs, multirate processing (decimation, interpolation, resampling, filter banks), random signals (autocorrelation, power spectral density, white and coloured noise, SNR), the Wiener and matched filters, adaptive filtering (LMS) with noise and echo cancellation, linear prediction and the source–filter model, the Hilbert transform and analytic signal, wavelets, and audio effects (delay, reverb, modulation, dynamics, pitch shifting).
---

## Resources
- smithfilters | [Julius O. Smith III, Introduction to Digital Filters with Audio Applications](https://ccrma.stanford.edu/~jos/filters/) | Stanford CCRMA (free online) | book
- smithsasp | [Julius O. Smith III, Spectral Audio Signal Processing](https://ccrma.stanford.edu/~jos/sasp/) | Stanford CCRMA (free online) | book
- mit6341 | [MIT 6.341 Discrete-Time Signal Processing (Oppenheim)](https://ocw.mit.edu/courses/6-341-discrete-time-signal-processing-fall-2005/) | MIT OpenCourseWare | course
- dspguide2 | [Steven W. Smith, The Scientist and Engineer's Guide to Digital Signal Processing](https://www.dspguide.com/pdfbook.htm) | free online | book
- scipysignal | [SciPy signal processing (scipy.signal) tutorial](https://docs.scipy.org/doc/scipy/tutorial/signal.html) | SciPy | site
- zolzer | [Zölzer (ed.), DAFX: Digital Audio Effects, 2nd ed.](https://onlinelibrary.wiley.com/doi/book/10.1002/9781119991298) | Wiley | book

# FIR filter design {#fir-design}
group: filters
tags: FIR
source: smithfilters
requires: dsp-1/dtft, dsp-1/frequency-response

**FIR filters**: y[n] = Σ_{k=0}^{M} b_k x[n − k]. Always stable; can have **exactly linear phase** when coefficients are symmetric (delay M/2 samples).
- **Window method**: take the ideal impulse response (e.g. low-pass sin(ω_c n)/(πn)), shift to make it causal, truncate to M + 1 taps and multiply by a **window**. Rectangular truncation causes Gibbs ripple (~9%, only −21 dB stopband); Hamming (~−53 dB), Blackman (~−74 dB) and **Kaiser** (adjustable β) trade transition width for attenuation.
- **Frequency sampling**: specify H at DFT frequencies and invert.
- **Parks–McClellan (Remez exchange)**: **equiripple** optimal design that minimizes the maximum error over specified bands — fewest taps for a spec.
- **Length rule of thumb**: taps ≈ attenuation (dB) / (22 × transition width/f_s). Sharp transitions need many taps → more latency (delay ≈ half the length).
- Uses: linear-phase crossovers, anti-aliasing in resamplers, EEG band-pass filters (where phase distortion would shift ERP latencies).

?compare FIR versus IIR filters?
= FIR: always stable, can be exactly linear phase, but need many taps (more computation, more delay) for sharp responses. IIR: recursive, very efficient for sharp responses, but non-linear phase and can be unstable or numerically sensitive.

?explain Why does truncating an ideal impulse response with a rectangular window give a poor stopband?
= Multiplying by a rectangle convolves the ideal response with a sinc in frequency, whose large side lobes produce Gibbs ripples and only ~21 dB attenuation; tapered windows have lower side lobes.

# IIR filter design {#iir-design}
group: filters
tags: IIR, Butterworth
source: smithfilters
requires: fir-design, dsp-1/z-transform

- Design an **analog prototype**, then map it to digital:
  - **Butterworth**: maximally flat passband, monotonic; gentlest roll-off for its order.
  - **Chebyshev I**: ripple in the passband, steeper transition; **Chebyshev II**: ripple in the stopband.
  - **Elliptic (Cauer)**: ripple in both; steepest transition for a given order.
  - **Bessel**: maximally flat group delay (best transient response, slow roll-off).
- **Bilinear transform**: s = (2/T)(1 − z⁻¹)/(1 + z⁻¹) maps the whole jΩ axis onto the unit circle once — no aliasing, but **frequency warping**; **pre-warp** critical frequencies (Ω = (2/T)tan(ω/2)).
- **Impulse invariance**: samples the analog impulse response (aliases; OK for low-pass resonators).
- **Order**: each order adds −20 dB/decade of roll-off (for Butterworth).
- **Biquads**: implement high-order IIR filters as cascades of **second-order sections** (two poles, two zeros) for numerical robustness; RBJ "Audio EQ Cookbook" formulas give peaking, shelving and notch biquads.
- **Zero-phase filtering**: filter forward then backward (filtfilt) offline — doubles the order and cancels phase, but is non-causal.

?recall What does the bilinear transform do, and what must you compensate?
= It maps an analog filter to digital by s = (2/T)(1 − z⁻¹)/(1 + z⁻¹), mapping the jΩ axis onto the unit circle without aliasing; the frequency axis is warped, so critical frequencies are pre-warped.

?apply Why implement an 8th-order IIR filter as four biquads?
= High-order direct-form polynomials are numerically sensitive (pole locations shift with coefficient rounding, risking instability); cascaded second-order sections are much more robust.

# Fast convolution and block processing {#fast-convolution}
group: filters
tags: FFT, convolution
source: smithsasp
requires: fir-design, dsp-1/dft

- Direct convolution of a length-L block with an M-tap filter costs O(LM); via FFT, O(N log N) per block — far cheaper for long filters (reverb impulse responses of seconds).
- **Overlap-add**: split the input into blocks, zero-pad each, multiply spectra, inverse FFT, and add the overlapping tails (length L + M − 1).
- **Overlap-save**: overlap input blocks by M − 1 samples and discard the wrapped-around (circularly corrupted) outputs.
- **Partitioned convolution**: split a long impulse response into segments with small FFTs for the early part (low latency) and larger ones later — real-time convolution reverb.
- **Real-time audio constraints**: buffer size × 1/f_s sets latency (256 samples at 48 kHz ≈ 5.3 ms); processing must finish within one buffer period (no allocation, locks or blocking I/O on the audio thread).

?compare Overlap-add versus overlap-save?
= Overlap-add processes non-overlapping input blocks and adds overlapping output tails; overlap-save overlaps input blocks and discards output samples corrupted by circular wrap-around. Both implement linear convolution with FFTs.

?apply What latency does a 512-sample buffer give at 48 kHz?
= 512/48,000 ≈ 10.7 ms (per buffer; round-trip latency is typically about twice that plus converter delays).

# Spectral estimation {#spectral-estimation}
group: spectra
tags: PSD, Welch
source: smithsasp
requires: dsp-1/dft

- **Periodogram**: |DFT|²/N of the whole record — an inconsistent estimator: its variance doesn't shrink with more data (noisy spectra).
- **Welch's method**: split into overlapping (e.g. 50%) windowed segments, average their periodograms → lower variance at the cost of resolution (segment length sets Δf).
- **Multitaper** (Thomson): average spectra computed with orthogonal **Slepian (DPSS)** tapers — good variance–bias trade-off, widely used for EEG/LFP.
- **Parametric** methods: autoregressive (AR/Burg) spectra fit an all-pole model — smooth, high resolution for short data, but model order matters.
- **Resolution vs leakage vs variance**: window choice (main-lobe width vs side-lobe height), segment length (resolution vs averaging).
- Units: power spectral density in V²/Hz (or dB/Hz); integrate the PSD over a band to get band power (e.g. EEG alpha power).
- **Peak frequency estimation**: interpolate between bins (parabolic on log magnitude) for sub-bin accuracy.

?explain Why does Welch's method reduce variance, and what does it cost?
= Averaging periodograms of many segments averages out random fluctuations, but each segment is shorter, so frequency resolution is coarser.

?recall What tapers does the multitaper method use?
= Discrete prolate spheroidal sequences (Slepian tapers), which are orthogonal and maximally concentrated in a chosen bandwidth.

# The short-time Fourier transform in depth {#stft-theory}
group: spectra
tags: STFT, time-frequency
source: smithsasp
requires: spectral-estimation, music-tech-1/stft

- **STFT**: X(m, k) = Σₙ x[n] w[n − mH] e^{−j2πkn/N} — a DFT of each windowed frame (window w, hop H, FFT size N).
- **Perfect reconstruction** by overlap-add requires windows that sum to a constant at the hop (COLA): e.g. Hann at 50% or 75% overlap; for modification, use **weighted overlap-add** with analysis and synthesis windows.
- **Time–frequency trade-off**: window length L gives frequency resolution ~f_s/L and time resolution ~L/f_s; no single choice suits both low bass notes and sharp drum onsets → multi-resolution methods (constant-Q, wavelets).
- **Phase**: the STFT is redundant and its phase matters; **phase vocoder** uses phase differences between frames to estimate instantaneous frequency, enabling time stretching and pitch shifting. Reconstructing from magnitude only requires **Griffin–Lim** or neural vocoders.
- **Mel spectrograms** compress frequency to a perceptual scale for ML models.

?recall What is the COLA condition?
= Constant overlap-add: shifted copies of the analysis window, spaced by the hop size, must sum to a constant so overlap-add reconstructs the signal exactly.

?explain How does a phase vocoder time-stretch audio without changing pitch?
= It analyses with an STFT, estimates each bin's true frequency from phase changes between frames, then resynthesizes with a different hop size while advancing phases consistently, so durations change but frequencies don't.

# Multirate processing and filter banks {#multirate}
group: multirate
tags: resampling
source: mit6341
requires: fir-design, dsp-1/sampling

- **Decimation by M**: low-pass to below π/M (anti-aliasing), then keep every M-th sample.
- **Interpolation by L**: insert L − 1 zeros between samples (creates spectral images), then low-pass at π/L (anti-imaging) and scale by L.
- **Rational resampling L/M**: upsample, filter once, downsample — e.g. 44.1 → 48 kHz uses L/M = 160/147. **Polyphase** structures compute only the outputs you keep.
- **Filter banks**: split a signal into sub-bands (analysis) and recombine (synthesis). **Quadrature mirror filters** cancel aliasing; **perfect reconstruction** banks underlie MP3/AAC (MDCT) and sub-band coding.
- **Oversampling** in converters relaxes analog filter requirements; **sigma–delta** ADCs use 1-bit high-rate sampling with noise shaping, then decimate.

?apply How do you convert audio from 48 kHz to 16 kHz?
= Decimate by 3: low-pass filter below 8 kHz (the new Nyquist), then keep every third sample.

?explain Why must you low-pass after inserting zeros when upsampling?
= Zero-stuffing creates images of the original spectrum at multiples of the old sampling rate; the anti-imaging filter removes them, interpolating the missing samples.

# Random signals and noise {#random-signals}
group: random
tags: noise, stochastic
source: mit6341
requires: math-4/random-variables, dsp-1/convolution

- **Random process**: an ensemble of signals; **wide-sense stationary** if mean is constant and autocorrelation depends only on lag.
- **Autocorrelation** R_x[k] = E[x[n]x[n + k]]; **Wiener–Khinchin**: the **power spectral density** S_x(f) is its Fourier transform.
- **White noise**: flat PSD, uncorrelated samples (R = σ²δ[k]). **Coloured noise**: **pink** (1/f, equal power per octave — perceptually "balanced"; common in nature and brain signals), **brown/red** (1/f², integrated white noise).
- **Through an LTI system**: S_y(f) = |H(f)|² S_x(f) — filtering shapes noise colour.
- **SNR** = signal power / noise power, often in dB. Averaging N independent repetitions improves amplitude SNR by √N (ERPs!).
- **Ergodicity** lets you estimate ensemble statistics from time averages of one long recording.
- **Correlation for detection**: cross-correlation finds delays (time-difference of arrival, sonar, GPS).

?recall What does the Wiener–Khinchin theorem state?
= The power spectral density of a wide-sense stationary process is the Fourier transform of its autocorrelation function.

?compare White versus pink noise?
= White noise has equal power per hertz (flat spectrum, sounds hissy); pink noise has power falling as 1/f, i.e. equal power per octave, sounding more balanced to our ears.

# Optimal filters: Wiener and matched filters {#optimal-filters}
group: random
tags: Wiener, matched filter
source: mit6341
requires: random-signals

- **Matched filter**: to detect a known waveform s in white noise, correlate with s (impulse response = time-reversed s); it **maximizes output SNR** at the detection instant. Used in radar, communications, template detection of spikes or ERPs.
- **Wiener filter**: the linear filter minimizing mean squared error between its output and a desired signal; in frequency, H(f) = S_s(f) / (S_s(f) + S_n(f)) for signal + additive noise — pass frequencies where signal dominates, attenuate where noise does.
- **Spectral subtraction** for speech denoising: estimate the noise spectrum in silent frames and subtract (risk: "musical noise" artefacts).
- **Kalman filter**: the recursive, time-varying optimal estimator for linear state-space models with Gaussian noise (tracking, sensor fusion).

?explain What is the frequency response of the Wiener filter for signal plus independent noise, intuitively?
= H(f) = S_s/(S_s + S_n): near 1 where the signal is much stronger than noise, near 0 where noise dominates — a frequency-dependent SNR-based gain.

?recall What does a matched filter maximize?
= The output signal-to-noise ratio for detecting a known signal in white noise.

# Adaptive filtering: LMS {#adaptive-filters}
group: random
tags: LMS, adaptive
source: dspguide2
requires: optimal-filters, ml-modern/gradient-descent

- An **adaptive filter** adjusts its coefficients to minimize an error signal as statistics change.
- **LMS (least mean squares)**: w ← w + μ e[n] x[n], with error e[n] = d[n] − wᵀx[n] — stochastic gradient descent on squared error. Step size μ trades convergence speed against misadjustment and stability (μ < 2/(input power × taps)). **NLMS** normalizes by input power; **RLS** converges faster at higher cost.
- **Applications**:
  - **Noise cancellation**: a reference microphone picks up the noise; the filter learns the path to the primary mic and subtracts it (active noise-cancelling headphones, EEG line-noise or ECG artefact removal with reference channels).
  - **Acoustic echo cancellation**: model the loudspeaker-to-microphone path in video calls.
  - **System identification** and **channel equalization**.
- Connects to neural networks: LMS is the Widrow–Hoff rule, a single linear neuron trained by gradient descent.

?recall What is the LMS update rule?
= w ← w + μ e[n] x[n], where e is the difference between the desired signal and the filter's output.

?apply How could adaptive filtering remove mains interference from EEG?
= Use a reference signal at the mains frequency (or a reference electrode) as the adaptive filter's input; it learns the amplitude and phase of the interference in each channel and subtracts it.

# Linear prediction and the source–filter model {#linear-prediction}
group: models
tags: LPC, speech
source: smithsasp
requires: random-signals, dsp-1/z-transform

- **Linear prediction**: predict x[n] from p previous samples, x̂[n] = Σ aₖ x[n − k]; choose aₖ to minimize prediction error (normal equations / Yule–Walker, solved by the **Levinson–Durbin** recursion).
- The prediction error filter A(z) **whitens** the signal; 1/A(z) is an **all-pole model** of the spectral envelope.
- **Source–filter model** of speech and singing: a **source** (glottal pulses at F0 for voiced sounds, noise for fricatives) shaped by a **vocal-tract filter** whose resonances are **formants** (F1, F2 identify vowels). LPC estimates the filter.
- Uses: speech coding (LPC/CELP in phones), formant analysis, **cepstrum** (inverse FFT of log magnitude spectrum) to separate envelope from pitch harmonics; **talk box/vocoder** effects cross-synthesize envelopes onto other sounds.

?explain What is the source–filter model of the voice?
= Sound is produced by a source (periodic glottal pulses or noise) and shaped by a filter (the vocal tract) whose resonances, the formants, determine the vowel; pitch comes from the source and timbre/vowel largely from the filter.

?recall What do the first two formants mainly determine?
= Vowel identity (F1 relates to tongue height/jaw opening, F2 to front–back tongue position).

# The Hilbert transform and analytic signal {#hilbert}
group: models
tags: envelope, instantaneous phase
source: smithsasp
requires: dsp-1/fourier-transform

- The **Hilbert transform** shifts every positive-frequency component by −90° (and negative by +90°). The **analytic signal** z(t) = x(t) + j·H{x}(t) has **no negative frequencies**.
- From z: **instantaneous amplitude (envelope)** |z(t)| and **instantaneous phase** ∠z(t); instantaneous frequency = derivative of phase / 2π.
- Meaningful for **narrow-band** signals: in EEG, band-pass first (e.g. 8–12 Hz), then take the Hilbert envelope (band power over time) and phase (for phase-locking, phase–amplitude coupling).
- In audio: amplitude envelopes for onset detection and speech-envelope tracking; single-sideband modulation and frequency shifting (not the same as pitch shifting — it breaks harmonic ratios).
- Computed in practice via FFT: zero the negative frequencies, double the positive ones, inverse FFT.

?recall What is the analytic signal?
= x(t) + j·H{x}(t): a complex signal with only positive frequencies, whose magnitude is the envelope and whose angle is the instantaneous phase.

?apply Why must you band-pass EEG before taking the Hilbert phase?
= Instantaneous phase is only meaningful for narrow-band signals; broadband data mixes many oscillations, making the phase uninterpretable.

# Wavelets {#wavelets}
group: models
tags: wavelets, multiresolution
source: mit6341
requires: stft-theory, multirate

- A **wavelet transform** analyses a signal with scaled and shifted copies of a short "mother wavelet": long (dilated) wavelets for low frequencies, short ones for high frequencies → **constant relative bandwidth** (constant-Q), good time resolution for transients and good frequency resolution for low tones.
- **Continuous wavelet transform** (e.g. complex **Morlet** wavelets) gives time–frequency maps used in EEG analysis; the number of cycles sets the time–frequency trade-off.
- **Discrete wavelet transform**: an octave **filter bank** — repeatedly split into low-pass (approximation) and high-pass (detail) with downsampling by 2 (Mallat's algorithm), O(N). Families: Haar, Daubechies, symlets.
- **Applications**: denoising by thresholding small detail coefficients, compression (JPEG 2000), motion-artefact correction in fNIRS (wavelet coefficients outside an IQR threshold are zeroed), spike detection.

?compare STFT versus wavelet time–frequency analysis?
= The STFT uses one fixed window for all frequencies (constant absolute resolution); wavelets scale the window with frequency, giving fine time resolution at high frequencies and fine frequency resolution at low frequencies (constant-Q).

?explain How does wavelet denoising work?
= Transform the signal; noise spreads into many small coefficients while the signal concentrates in a few large ones; threshold (shrink or zero) the small coefficients and invert.

# Audio effects {#audio-effects}
group: audio
tags: effects, audio
source: zolzer
requires: iir-design, fast-convolution, dsp-1/z-transform

- **Delay-based**: echo (feedback delay line); **comb filters**; **chorus** and **flanger** (short delays modulated by a low-frequency oscillator, creating moving notches); **vibrato** (modulated delay without dry signal).
- **Reverb**: early reflections + dense late tail. **Schroeder/Moorer** algorithms (parallel combs + series all-pass filters), **feedback delay networks**, or **convolution** with measured room impulse responses. RT60 = time for a 60 dB decay.
- **Filters and EQ**: parametric peaking and shelving biquads, resonant low-pass sweeps (wah = moving band-pass).
- **Dynamics**: compressor (gain reduction above threshold by a ratio, attack/release times, make-up gain), limiter, expander/gate. Envelope followers and gain computers; look-ahead.
- **Distortion**: memoryless non-linear waveshaping (tanh, soft/hard clipping) adds harmonics — oversample to avoid aliasing.
- **Pitch and time**: resampling changes both; phase vocoder or PSOLA change one independently; auto-tune detects pitch and corrects it.
- **Spatial**: panning laws, interaural time and level differences, HRTF binaural rendering.

?explain How does a flanger produce its sweeping sound?
= It mixes the signal with a copy delayed by a few milliseconds whose delay is slowly modulated; the resulting comb-filter notches move up and down the spectrum.

?recall What parameters define a compressor?
= Threshold, ratio, attack and release times (plus knee and make-up gain).
