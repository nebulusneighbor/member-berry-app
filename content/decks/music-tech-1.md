---
id: music-tech-1
title: Music Technology 1: Music Information Retrieval & Audio Processing
subject: Music Technology & AI
level: 1
start: paused
track: Music technology · 1 · Fundamentals of Music Processing (Müller)
description: Chapter by chapter through Meinard Müller's Fundamentals of Music Processing (and its Python companion) in your library — symbolic and audio music representations, the Fourier transform, DFT/FFT and STFT spectrograms, log-frequency and chroma features, dynamic time warping and music synchronization, self-similarity matrices and structure analysis, chord recognition with templates and HMMs, onset detection, tempo and beat tracking, audio identification (fingerprinting), audio matching and version identification, and source separation (harmonic–percussive, NMF).
---

## Resources
- fmp | [Müller, Fundamentals of Music Processing (Springer, 2015; 2nd ed. 2021)](https://link.springer.com/book/10.1007/978-3-030-69808-9) | Springer · in your library | book
- fmpnb | [FMP Notebooks: Python companion to Fundamentals of Music Processing](https://www.audiolabs-erlangen.de/resources/MIR/FMP/C0/C0.html) | International Audio Laboratories Erlangen · in your library | course
- librosa | [librosa: audio and music analysis in Python](https://librosa.org/doc/latest/index.html) | librosa | site
- ismir | [ISMIR: International Society for Music Information Retrieval](https://ismir.net/) | ISMIR | site

# Music representations {#music-representations}
group: representation
tags: representation
source: fmp

Müller ch. 1.
- **Sheet music**: visual score (notes, key/time signatures, dynamics); digital formats (MusicXML) and optical music recognition (OMR).
- **Symbolic**: **MIDI** — events (note-on/off with **pitch number 0–127**, **velocity**, channel, time in ticks); **piano-roll** (time × pitch grid). Pitch p ↔ frequency: **f = 440 · 2^((p − 69)/12)** Hz (A4 = MIDI 69). Symbolic data lacks timbre and expressive nuance unless encoded.
- **Audio**: the waveform sampled (e.g. **44.1 kHz**, 16-bit for CD), capturing everything but with no explicit notes.
- **Pitch and frequency**: equal temperament divides the octave into 12 semitones (ratio 2^(1/12) ≈ 1.0595); **cents** (100 per semitone); harmonics at integer multiples of F0.
- **Dynamics**: sound intensity in dB; loudness depends on frequency (equal-loudness contours).
- **Timbre**: spectral envelope and temporal evolution (ADSR envelope).
- MIR tasks often bridge representations (score-to-audio alignment, transcription).

?apply What is the frequency of MIDI note 81?
= f = 440 · 2^((81 − 69)/12) = 440 · 2 = 880 Hz (A5).

?compare MIDI versus audio representations?
= MIDI encodes explicit note events (pitch, onset, duration, velocity) compactly but without sound; audio encodes the actual sound wave with all its timbre and expression but no explicit note information.

# The Fourier transform {#fourier}
group: fourier
tags: Fourier, signal processing
source: fmp
requires: music-representations, calculus-2/taylor-series

Müller ch. 2.
- Idea: express a signal as a superposition of sinusoids; the **Fourier transform** measures, for each frequency ω, how much a sinusoid of that frequency (with optimal phase) correlates with the signal.
- Complex formulation: X(ω) = ∫ x(t) e^(−2πiωt) dt; |X(ω)| is the **magnitude**, arg X(ω) the **phase**. Using e^(iθ) = cos θ + i sin θ packages amplitude and phase together.
- **Discrete Fourier transform (DFT)**: X(k) = Σ_{n=0}^{N−1} x(n) e^(−2πikn/N), k = 0…N−1; frequency of bin k = k·F_s/N; bins above N/2 mirror below for real signals.
- **FFT** (Cooley–Tukey) computes the DFT in O(N log N) instead of O(N²) by recursively splitting even/odd samples.
- **Sampling theorem**: frequencies above **F_s/2 (Nyquist)** alias; low-pass before sampling.
- Global Fourier transform loses **time** information: you know which frequencies occur, not when — motivating the STFT.

?apply With F_s = 22,050 Hz and N = 2,048, what frequency does DFT bin k = 100 represent, and what is the frequency resolution?
= Resolution = 22,050/2,048 ≈ 10.8 Hz; bin 100 ≈ 1,077 Hz.

?explain Why is the FFT so important?
= It reduces the DFT's cost from O(N²) to O(N log N), making spectral analysis of long audio signals practical in real time.

# The short-time Fourier transform and spectrograms {#stft}
group: fourier
tags: STFT, spectrogram
source: fmp
requires: fourier

Müller §2.5.
- **STFT**: slide a **window** w (length N, e.g. 2,048 samples ≈ 46 ms at 44.1 kHz) along the signal with **hop size** H (e.g. N/4), taking a DFT of each windowed frame: X(m, k).
- **Spectrogram** = |X(m, k)|² displayed over time (x) and frequency (y), often in dB (log compression γ: log(1 + γ|X|)).
- **Time–frequency trade-off** (uncertainty principle): long windows give fine frequency but coarse time resolution, short windows the reverse.
- **Window shape**: Hann/Hamming windows reduce **spectral leakage** (side lobes) compared with a rectangular window.
- **Inverse STFT** (overlap–add) reconstructs signals, enabling spectral editing.
- Uses: visualizing notes and harmonics, onset detection, features for ML (mel spectrograms feed most deep audio models).

?compare Long versus short STFT windows?
= Long windows resolve frequency finely (separating close pitches) but blur timing; short windows localize events in time but smear frequency.

?recall Why apply a Hann window rather than a rectangular one?
= Its tapered edges reduce spectral leakage from the abrupt frame boundaries.

# Log-frequency spectrograms and chroma features {#chroma}
group: features
tags: chroma, features
source: fmp
requires: stft

Müller §3.1.
- Musical pitch is logarithmic in frequency, so pool STFT bins into **pitch bands** (one per MIDI pitch) → **log-frequency spectrogram**. The **constant-Q transform** does this with frequency-dependent window lengths.
- **Chroma features**: sum energy of all pitches sharing a **pitch class** (C, C♯, …, B) across octaves → a 12-dimensional vector per frame. Captures harmony/melody, robust to timbre and octave.
- Normalize each frame (e.g. ℓ² norm) to remove loudness dependence; variants with logarithmic compression, smoothing over time (CENS) and timbre removal (CRP) increase robustness.
- **Mel spectrogram** and **MFCCs** (mel-scaled, log, DCT) capture timbre (spectral envelope) rather than pitch.
- Applications: chord recognition, cover-song identification, synchronization, key detection.

?explain Why are chroma features useful for comparing different performances of a piece?
= They capture pitch-class content (harmony and melody) while discarding octave and much timbre information, so different instruments and recordings of the same music look similar.

?compare Chroma versus MFCC features?
= Chroma summarizes energy per pitch class (harmonic content); MFCCs summarize the spectral envelope (timbre), largely ignoring pitch.

# Dynamic time warping and music synchronization {#dtw}
group: alignment
tags: DTW, alignment
source: fmp
requires: chroma, dsa/dynamic-programming

Müller ch. 3.
- **Synchronization**: align two versions of a piece (two recordings, or score and audio) so musically corresponding positions are linked despite tempo differences.
- Compute features (chroma) for both, then a **cost matrix** C(n, m) = distance between frame n of X and frame m of Y (e.g. cosine distance).
- **Dynamic time warping (DTW)**: find the **warping path** minimizing total cost, subject to boundary (start and end aligned), monotonicity and step-size conditions.
- **Accumulated cost** by dynamic programming: D(n, m) = C(n, m) + min{D(n−1, m−1), D(n−1, m), D(n, m−1)}; backtrack for the optimal path. Cost O(NM).
- Improvements: multiscale DTW (coarse-to-fine), step weights, onset-enhanced features for precise alignment.
- Applications: score following, automatic page turning, linking audio to sheet music, comparing performers' tempo curves.

?recall What is the dynamic-programming recurrence for DTW?
= D(n, m) = C(n, m) + min{D(n−1, m−1), D(n−1, m), D(n, m−1)}.

?apply Why can't you simply align two performances by stretching one linearly?
= Performers vary tempo locally (rubato, fermatas), so a single global stretch misaligns sections; DTW allows non-linear, local time warping.

# Music structure analysis {#structure-analysis}
group: structure
tags: structure, self-similarity
source: fmp
requires: dtw

Müller ch. 4.
- Music is organized into parts (intro, verse, chorus, bridge; A–B–A forms). Principles: **homogeneity** (sections consistent in some property), **novelty** (boundaries at changes), **repetition** (sections recur).
- **Self-similarity matrix (SSM)**: S(n, m) = similarity between frames n and m of the same piece. **Blocks** reveal homogeneous sections; **diagonal stripes** reveal repeated sequences.
- Enhance SSMs with path smoothing, transposition invariance (cyclically shifted chroma), thresholding.
- **Novelty-based segmentation**: slide a **checkerboard kernel** along the SSM's diagonal; peaks of the novelty curve mark boundaries.
- **Audio thumbnailing**: find the most repeated segment (e.g. chorus) with a fitness measure.
- Evaluation: boundary precision/recall/F-measure with tolerance windows; pairwise label agreement.

?explain What do diagonal stripes and blocks mean in a self-similarity matrix?
= Diagonal stripes off the main diagonal show repeated sequences (a section recurring later); square blocks show homogeneous regions where features stay similar.

?recall How does novelty-based segmentation find boundaries?
= By correlating a checkerboard kernel along the SSM's main diagonal; the resulting novelty curve peaks where one homogeneous region transitions to another.

# Chord recognition {#chord-recognition}
group: harmony
tags: chords
source: fmp
requires: chroma, structure-analysis

Müller ch. 5.
- **Harmony basics**: triads (major: root + 4 + 7 semitones; minor: root + 3 + 7), seventh chords; 24 major/minor triads as the usual label set; chord progressions follow tonal grammar.
- **Template-based**: compare each chroma frame with binary chord templates (e.g. C major = C, E, G active) by cosine similarity; pick the best. Simple, but noisy frame-to-frame.
- **Prefiltering** (smoothing chroma) and **postfiltering** reduce fragmented labels.
- **HMM-based**: hidden states = chords, observations = chroma; transition probabilities encode that chords persist and change in musically likely ways; **Viterbi decoding** finds the most probable chord sequence.
- Challenges: harmonics (the 3rd harmonic of C adds G, the 5th adds E), non-chord tones, tuning deviations, ambiguous/extended chords.
- Modern systems use deep networks (CNN/CRNN) on CQT inputs.
- Evaluation: weighted chord symbol recall over time.

?explain Why does an HMM improve over frame-wise template matching?
= Its transition model favours staying on a chord and plausible progressions, smoothing out spurious frame-level changes, with Viterbi finding the globally best sequence.

?recall Which notes make up the template for A minor?
= A, C and E.

# Onset detection, tempo and beat tracking {#beat-tracking}
group: rhythm
tags: tempo, beat
source: fmp
requires: stft, music-psych-1/musical-time

Müller ch. 6.
- **Onset detection** → a **novelty function**: energy-based (increase in local energy), **spectral flux** (sum of positive changes in log-magnitude spectrum — sensitive to soft onsets), phase- or complex-domain methods. Peak picking gives onset times.
- **Tempo estimation**: periodicity of the novelty function via **autocorrelation** or a **Fourier tempogram** (local tempo over time); octave errors (half/double tempo) are common.
- **Predominant local pulse (PLP)**: combines local periodicity kernels into a pulse curve robust to tempo changes.
- **Beat tracking** by dynamic programming (Ellis): choose beat times maximizing onset strength plus a penalty for deviating from the estimated beat period.
- Challenges: soft onsets (strings), expressive tempo changes, syncopation, complex metres.
- Deep-learning trackers (RNN/TCN + dynamic Bayesian networks; madmom) are state of the art.

?recall What is spectral flux?
= The sum over frequency of positive increases in (log-)magnitude between consecutive STFT frames, used as an onset novelty function.

?explain Why do tempo estimators make octave errors?
= Periodicities at half and double the beat rate are also strong in the onset signal (metre hierarchy), so the estimator may lock onto a different metrical level than humans tap.

# Content-based audio retrieval {#audio-retrieval}
group: retrieval
tags: fingerprinting, retrieval
source: fmp
requires: chroma, beat-tracking

Müller ch. 7 distinguishes retrieval by **specificity**:
- **Audio identification (fingerprinting)**: identify the exact recording from a short noisy query (Shazam). Fingerprints = **spectral peaks** (constellation map) hashed in **pairs** (f₁, f₂, Δt), robust to noise and compression; inverted-file indexing gives fast lookup; matches show consistent time offsets.
- **Audio matching**: find all **performances/versions** of a musical passage regardless of instrumentation and tempo — chroma-based (CENS) features with tempo-invariant matching or subsequence DTW.
- **Version (cover song) identification**: whole-piece similarity despite changes in key, tempo, structure and arrangement — transposition-invariant chroma and cross-similarity matrices.
- **Category-based retrieval**: genre, mood, instrument tagging (low specificity), typically with learned embeddings.

?explain Why does Shazam hash pairs of spectral peaks?
= Peak pairs with their time difference form distinctive, noise-robust keys that can be looked up quickly; a true match produces many hits sharing a consistent time offset.

?compare Audio identification versus version identification?
= Identification finds the exact same recording (high specificity); version identification finds other performances or covers of the same piece, which can differ in key, tempo, instrumentation and structure.

# Musically informed source separation {#source-separation}
group: separation
tags: source separation, NMF
source: fmp
requires: audio-retrieval, linear-algebra-2/eigen

Müller ch. 8.
- **Harmonic–percussive source separation (HPSS)**: in a spectrogram, harmonic sounds are **horizontal** lines (stable frequency) and percussive sounds **vertical** lines (broadband, short). Median filtering along time vs frequency builds soft masks for each.
- **Melody extraction**: estimate the predominant F0 trajectory (salience function + continuity tracking), then separate the melody by harmonic masking.
- **Non-negative matrix factorization (NMF)**: approximate a magnitude spectrogram V ≈ W H with non-negative **templates** W (spectral shapes) and **activations** H (when they sound). **Score-informed NMF** initializes W and H from the score (pitches and timings), constraining the decomposition to musically meaningful parts.
- Modern deep separation (Demucs, Open-Unmix, Spleeter) separates vocals, drums, bass and others from mixtures.
- Uses: karaoke, remixing, upmixing, transcription, music education.

?explain How does HPSS separate drums from sustained instruments?
= Harmonic components are smooth along time (horizontal lines) and percussive components smooth along frequency (vertical lines); median filtering in each direction creates masks that assign energy to one or the other.

?recall What do W and H represent in NMF of a spectrogram?
= W holds spectral templates (e.g. the spectrum of each note) and H holds their activations over time.
