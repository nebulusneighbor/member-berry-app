---
id: class-music-sp
title: Music Signal Processing: Fundamentals of Music Processing
subject: My Classes
level: 1
track: My classes · Music signal processing · Müller, Fundamentals of Music Processing (2nd ed.), chapters 1–8
description: Chapter by chapter through Meinard Müller's Fundamentals of Music Processing and its FMP notebooks, in more depth than Music Technology 1 — pitch and MIDI, audio signals and sampling, the DFT, FFT and STFT, log-frequency and chroma features, DTW and synchronization, self-similarity and novelty, chord recognition with templates and HMMs, onsets, tempograms and beat tracking, fingerprinting, audio matching and version identification, and harmonic–percussive separation, melody extraction and NMF.
---

## Resources
- fmp | [Müller, Fundamentals of Music Processing, 2nd ed. (Springer, 2021)](https://link.springer.com/book/10.1007/978-3-030-69808-9) | Müller FMP · in your library | book
- notebooks | [FMP Notebooks: Python companion to the book](https://www.audiolabs-erlangen.de/resources/MIR/FMP/C0/C0.html) | Müller FMP | site
- librosa | [librosa: audio and music analysis in Python](https://librosa.org/doc/latest/index.html) | Müller FMP | site

# Pitch, frequency and MIDI note numbers {#pitch-midi}
group: representations
tags: ch1, representations
source: fmp

In **12-tone equal temperament** each semitone multiplies frequency by 2^(1/12), so an octave doubles it. **MIDI note numbers** label pitches with integers: A4 = 69 = 440 Hz, middle C (C4) = 60, and in general **f(p) = 440 · 2^((p − 69)/12)**. Pitches an octave apart share a **pitch class** (chroma); there are 12. Perceived pitch is roughly logarithmic in frequency, which is why log-frequency features fit music.

?apply What is the frequency of MIDI pitch 81?
= 81 − 69 = 12 semitones = one octave above A4: 880 Hz.

?apply What MIDI number is about 261.6 Hz?
= p = 69 + 12·log₂(261.6/440) ≈ 69 − 9 = 60: middle C.

?pretest Do C3 and C5 have the same pitch class?
= Yes: they differ by whole octaves, so both have chroma C.

# Music representations: sheet music, symbolic and audio {#representations}
group: representations
tags: ch1, representations
source: fmp
requires: pitch-midi

FMP distinguishes three representations. **Sheet music** is a visual score for performers. **Symbolic** formats (MIDI, MusicXML) encode notes as events with onset, duration, pitch and velocity; MIDI is a performance-oriented event stream, MusicXML encodes notation. **Audio** is a waveform: a recorded performance with all its timing, timbre and expression. A **piano roll** displays symbolic data as pitch over time. Much of MIR is about linking these, e.g. **score following** and **music synchronization**.

?compare MIDI vs MusicXML?
= MIDI is an event stream (note on/off, velocity, timing in ticks) aimed at performance; MusicXML encodes notation (staves, clefs, beams, spelling of notes).

?explain Why is going from audio to score hard?
= Audio mixes overlapping notes, harmonics, timbre and expressive timing; recovering discrete notes and notation needs inference, not just reading.

# Audio signals: sampling, quantization and loudness {#audio-signals}
group: representations
tags: ch1, audio
source: fmp

Digital audio **samples** the continuous waveform at rate **F_s** (44.1 kHz for CD) and **quantizes** each sample (16 bits). By the **sampling theorem**, frequencies up to the **Nyquist frequency** F_s/2 can be represented; higher ones alias. A tone's **partials** at integer multiples of the fundamental shape its **timbre**, along with the **envelope** (attack, decay, sustain, release). Loudness is measured in **decibels**: sound intensity level = 10·log₁₀(I/I₀).

?apply What is the Nyquist frequency at 22,050 Hz sampling?
= 11,025 Hz.

?recall Which properties of a sound shape its timbre?
= Its spectral envelope (relative strengths of partials), how the partials change over time, and the amplitude envelope (attack, decay, sustain, release), plus noise components.

# The Fourier transform as comparing with sinusoids {#fourier-idea}
group: fourier
tags: ch2, fourier
source: fmp
requires: audio-signals

FMP explains the Fourier transform as a **similarity measure**: the coefficient for frequency ω is the **inner product** of the signal with a sinusoid of that frequency, maximized over phase. Using complex exponentials e^(−2πiωt) does this for all phases at once: the **magnitude** |X(ω)| measures how much of ω is present, and the **angle** gives the best-matching phase. The transform is invertible: the signal is a superposition of sinusoids weighted by these coefficients.

?explain Why does the Fourier transform use complex exponentials rather than cosines?
= A complex exponential combines a cosine and a sine, so one inner product captures every phase: the magnitude says how much of the frequency is present, the angle says at which phase.

?recall What do the magnitude and phase of a Fourier coefficient mean?
= Magnitude: how strongly that frequency is present. Phase: the shift of the best-matching sinusoid.

# The DFT and FFT {#dft-fft}
group: fourier
tags: ch2, fourier
source: fmp
requires: fourier-idea

The **DFT** of N samples is X(k) = Σₙ x(n)·e^(−2πikn/N) for k = 0…N−1. Coefficient k corresponds to frequency **F_coef(k) = k·F_s/N**, so bins are spaced F_s/N apart, and for real signals only k ≤ N/2 is needed (the rest mirror). Computed directly the DFT costs O(N²); the **FFT** recursively splits even and odd samples (Cooley–Tukey) for **O(N log N)**, which makes spectral analysis practical. **Zero-padding** interpolates the spectrum but doesn't add resolution.

?apply F_s = 22,050 Hz, N = 2,048. What frequency is bin k = 100?
= 100 × 22,050 / 2,048 ≈ 1,077 Hz (bins are about 10.8 Hz apart).

?explain Does zero-padding improve frequency resolution?
= No: it samples the same underlying spectrum more densely (interpolation), but resolving two close frequencies still needs a longer window of real signal.

# The STFT and spectrograms {#stft}
group: fourier
tags: ch2, time-frequency
source: fmp
requires: dft-fft

The **short-time Fourier transform** applies the DFT to windowed segments: X(m, k) = Σₙ x(n + mH)·w(n)·e^(−2πikn/N), with window length N and **hop size** H. Frame m sits at time m·H/F_s. The **spectrogram** |X(m, k)|² shows energy over time and frequency. A **window** such as Hann reduces the spectral **leakage** a rectangular window causes. The **time–frequency trade-off**: long windows resolve frequency finely but smear time, short windows do the opposite.

?apply N = 4,096, H = 1,024, F_s = 44,100 Hz: what are the frame rate and bin spacing?
= Frame rate = 44,100 / 1,024 ≈ 43 frames/s (one every ≈ 23 ms); bin spacing = 44,100 / 4,096 ≈ 10.8 Hz.

?explain Why use a Hann window instead of a rectangular one?
= Cutting a signal off abruptly spreads energy into neighbouring bins (leakage); a tapered window lowers the side lobes at the cost of a wider main lobe.

# Log-frequency spectrograms and logarithmic compression {#log-frequency}
group: features
tags: ch3, features
source: fmp
requires: stft, pitch-midi

Musical pitch is logarithmic, but STFT bins are linear in frequency. A **log-frequency spectrogram** pools STFT bins into **pitch bands**, one per MIDI pitch p, covering frequencies between the band's lower and upper semitone boundaries. Low pitches get few bins and high pitches many. **Logarithmic compression** Γ_γ(v) = log(1 + γ·v) brings out weak components and roughly matches loudness perception. (The **constant-Q transform** is an alternative that computes log-spaced bins directly.)

?explain Why do low pitch bands of a log-frequency spectrogram look coarse?
= Low pitches are only a few Hz apart, and with ~10 Hz STFT bins only one or two bins fall in each band.

?recall What does logarithmic compression log(1 + γ·v) do, and what does γ control?
= It reduces the dynamic range, so quiet components become visible; larger γ compresses more strongly.

# Chroma features {#chroma}
group: features
tags: ch3, features
source: fmp
requires: log-frequency

A **chromagram** sums the log-frequency spectrogram over octaves into **12 pitch classes**: C(m, c) = Σ of all pitch bands p with p mod 12 = c. Chroma captures harmony and melody while being robust to timbre, instrumentation and octave. It is usually **normalized** per frame (e.g. Euclidean norm), and smoothed and quantized variants such as **CENS** add robustness to tempo and articulation. Key changes become **cyclic shifts** of the 12 chroma bins.

?apply How do you make chroma comparisons work across a transposition?
= Compare with all 12 cyclic shifts of one chromagram and keep the best match (transposition invariance).

?explain Why is chroma good for comparing different performances of a piece?
= It keeps the harmonic content (which pitch classes are active) while throwing away octave, timbre and much of the instrumentation.

# Dynamic time warping {#dtw}
group: alignment
tags: ch3, alignment
source: fmp
requires: chroma

**DTW** aligns two sequences X (length N) and Y (length M) that differ in tempo. Compute a **cost matrix** C(n, m) = c(xₙ, yₘ) (e.g. cosine distance between chroma vectors), then the **accumulated cost** D(n, m) = C(n, m) + min{D(n−1, m−1), D(n−1, m), D(n, m−1)}. Backtracking from D(N, M) gives the optimal **warping path**, which must satisfy the **boundary**, **monotonicity** and **step-size** conditions. Cost O(N·M); **multiscale DTW** and global constraints (Sakoe–Chiba band) speed it up.

?recall What are the three conditions on a DTW warping path?
= Boundary (starts at (1,1), ends at (N,M)), monotonicity (never goes back in time), step size (only (1,0), (0,1), (1,1) steps).

?explain Why is DTW solved with dynamic programming?
= The best path to (n, m) extends a best path to one of its three predecessors, so D can be filled cell by cell instead of trying all paths.

# Music synchronization {#music-synchronization}
group: alignment
tags: ch3, alignment
source: fmp
requires: dtw

**Music synchronization** finds, for each moment in one version (a recording, a score, another performance), the corresponding moment in another. The FMP pipeline: chroma features for both → cost matrix → DTW warping path → a time map. Uses: score following, comparing interpretations' tempo curves, cross-version navigation. Adding **onset-based features** (DLNCO) sharpens the alignment where notes begin.

?apply How do you align a MIDI score to a recording?
= Turn both into chroma features (synthesize or map the MIDI directly), build the cost matrix, run DTW, and read the time map off the warping path.

?recall Name two applications of music synchronization.
= Score following / page turning, comparing tempo curves of different performances, linking video and score, jumping to the same bar across recordings.

# Self-similarity matrices {#self-similarity}
group: structure
tags: ch4, structure
source: fmp
requires: chroma

A **self-similarity matrix** (SSM) S(n, m) = s(xₙ, xₘ) compares a feature sequence with itself. **Paths** parallel to the main diagonal show **repeated** sections (a returning verse); **blocks** show **homogeneous** sections (a stretch with stable harmony or timbre). Enhancements: **path smoothing** along the diagonal, **transposition invariance** (max over 12 chroma shifts), **thresholding**, and tempo-robust smoothing over several slopes.

?compare Paths vs blocks in an SSM?
= Diagonal paths mean repetition (the same sequence occurs twice); blocks mean homogeneity (a section similar to itself throughout).

?explain Why choose different features for an SSM?
= Chroma shows harmonic repetition, MFCC-like features show timbral sections, tempo features show rhythmic sections: structure depends on the musical aspect.

# Novelty-based segmentation and thumbnails {#novelty-structure}
group: structure
tags: ch4, structure
source: fmp
requires: self-similarity

Section boundaries appear as corners between blocks along the SSM's diagonal. Sliding a **checkerboard kernel** (positive on the two diagonal quadrants, negative on the others, often Gaussian-tapered) along the diagonal gives a **novelty function** whose peaks mark boundaries. Repetition-based analysis instead looks for the **audio thumbnail**: the segment whose repetitions best cover the piece, scored by a **fitness** measure that balances coverage against representativeness.

?explain Why does a checkerboard kernel detect boundaries?
= At a boundary, within-section similarity is high (diagonal quadrants) and cross-section similarity low (off-diagonal), so the kernel's correlation peaks there.

?recall What is an audio thumbnail?
= The section that best represents the piece, typically the most repeated one, such as a chorus, found by maximizing a fitness measure.

# Chord recognition with templates {#chord-templates}
group: harmony
tags: ch5, harmony
source: fmp
requires: chroma

Template-based chord recognition compares each chroma frame with **24 binary templates**: 12 major and 12 minor triads (e.g. C major = C, E, G active). The label is the template with the highest similarity (e.g. the inner product of normalized vectors). Problems: harmonics put energy into non-chord pitch classes, passing notes and percussion add noise, and **frame-wise decisions flicker**. Remedies: averaging features over time, templates that model harmonics, and HMM smoothing.

?apply Which pitch classes does the A minor template contain?
= A, C and E.

?explain Why do overtones confuse chord templates?
= A note's 3rd harmonic sounds the fifth an octave up and its 5th harmonic the major third two octaves up, adding chroma energy that the binary template doesn't expect.

# HMM-based chord recognition and evaluation {#chord-hmm}
group: harmony
tags: ch5, harmony
source: fmp
requires: chord-templates

An **HMM** treats chords as hidden **states**, with **transition probabilities** (high self-transition = chords tend to last) and **emission probabilities** (how likely a chroma vector is under each chord). The **Viterbi algorithm** finds the most probable chord sequence by dynamic programming, smoothing out short spurious changes. Evaluation compares frame-wise labels with a reference annotation using **precision, recall and F-measure**, keeping in mind ambiguous annotations and chord vocabularies.

?explain What does a high self-transition probability do in HMM chord recognition?
= It penalizes changing chords from frame to frame, so short noisy deviations are smoothed away.

?recall What does the Viterbi algorithm compute?
= The single most likely hidden state sequence given the observations, by dynamic programming over states and time.

# Onset detection and novelty functions {#onset-detection}
group: rhythm
tags: ch6, rhythm
source: fmp
requires: stft

An **onset** is the start of a note. **Novelty functions** turn audio into a curve whose peaks are onset candidates. **Energy-based** novelty uses the rectified derivative of the local energy (good for percussive notes). **Spectral flux** works better for many signals: Δ(m) = Σₖ |Y(m+1, k) − Y(m, k)|≥0 on a log-compressed spectrogram Y, keeping only increases (**half-wave rectification**). Subtracting a local average and then **peak picking** gives onsets. Phase and complex-domain novelties catch soft onsets.

?explain Why is only the increase in energy (half-wave rectification) kept in spectral flux?
= Onsets are sudden increases; decreases come from notes fading out and would add false peaks.

?explain Why apply log compression before computing spectral flux?
= It boosts weak high-frequency components, where many onsets show up, and makes the novelty depend less on absolute loudness.

# Tempograms {#tempogram}
group: rhythm
tags: ch6, rhythm
source: fmp
requires: onset-detection

A **tempogram** shows local tempo over time by analysing the novelty function in windows. The **Fourier tempogram** compares the novelty with windowed sinusoids at tempo frequencies (BPM/60 Hz): it highlights a tempo and its **harmonics** (2×, 3×). The **autocorrelation tempogram** finds periodic self-similarity: it highlights **subharmonics** (½×, ⅓×). Both suffer **tempo octave** confusions, which can be folded away in a **cyclic tempogram**. **Predominant local pulse** (PLP) combines the best local sinusoids into a pulse curve.

?compare Fourier vs autocorrelation tempogram?
= Fourier tempograms emphasize tempo harmonics (double, triple tempo); autocorrelation tempograms emphasize subharmonics (half, third tempo).

?recall What is a tempo octave error?
= Estimating half or double the annotated tempo, often because both are musically plausible pulse levels.

# Beat tracking with dynamic programming {#beat-tracking}
group: rhythm
tags: ch6, rhythm
source: fmp
requires: tempogram

Given a novelty function Δ and a global tempo estimate (beat period δ̂), beat tracking finds beat positions that both land on strong novelty peaks and are spaced about δ̂ apart. The DP formulation (Ellis) maximizes Σ Δ(bᵢ) + λ·Σ P(bᵢ − bᵢ₋₁), where the penalty P punishes deviation from δ̂; λ trades onset strength against regularity. It finds the global optimum efficiently; expressive tempo changes need local tempo estimates (e.g. from PLP).

?explain What does λ control in DP beat tracking?
= The balance between following onset peaks (small λ) and keeping steady beat spacing (large λ).

?explain Why does a single global tempo make DP beat tracking fail on rubato performances?
= The penalty forces spacing near one period; when the tempo drifts, the tracker must either skip peaks or misplace beats.

# Audio identification (fingerprinting) {#fingerprinting}
group: retrieval
tags: ch7, retrieval
source: fmp
requires: stft

**Audio identification** finds which exact recording a short noisy query comes from (as Shazam does). A **fingerprint** keeps only **spectral peaks** (local maxima in the spectrogram): a **constellation map**, robust to noise, compression and EQ. Pairs of nearby peaks form **hashes** (f₁, f₂, Δt) stored with their time in an inverted index. A match is a large cluster of hash hits sharing the same **time offset** between query and database. Fingerprints identify one recording, not other performances or versions.

?explain Why use pairs of peaks as hashes instead of single peaks?
= A single peak (one frequency) matches countless places; a pair with its time gap is far more specific, while still robust to noise.

?compare Audio identification vs audio matching?
= Identification finds the same recording (copy detection); matching finds musically similar passages, including other performances of the same piece.

# Audio matching and version identification {#matching-versions}
group: retrieval
tags: ch7, retrieval
source: fmp
requires: chroma, dtw

**Audio matching** finds all passages, in any recording, that are musically like a query excerpt. It uses smoothed chroma (**CENS**) at several tempo scales (or subsequence DTW), and transposition invariance. **Version (cover song) identification** works at the level of whole pieces: compare two recordings via a **cross-similarity matrix**, find the best alignment path (e.g. by Smith–Waterman-style local alignment), and score its length. These tasks sit along a specificity axis: identification (high) → matching → version ID → genre (low).

?explain Why use CENS features for audio matching?
= Smoothing and quantizing chroma over time makes the features robust to tempo, articulation and small timing differences between performances.

?recall What does a cross-similarity matrix compare?
= Every frame of one recording with every frame of another; matching sections appear as diagonal paths.

# Harmonic–percussive source separation {#hpss}
group: decomposition
tags: ch8, separation
source: fmp
requires: stft

In a spectrogram, **harmonic** sounds form horizontal lines (stable frequencies) and **percussive** sounds vertical lines (broadband, short). **HPSS** (Fitzgerald) applies a **median filter** along time to enhance harmonic parts and along frequency to enhance percussive parts. Comparing the two gives **masks**, binary or soft (Wiener-like), which are applied to the complex STFT and inverted to get the two signals. Adding a residual component catches sounds that are neither.

?explain Why does a median filter along time enhance harmonic components?
= Harmonic partials stay constant across frames and survive the median, while short percussive spikes in a frequency bin are removed as outliers.

?compare Binary vs soft masks?
= A binary mask gives each time–frequency bin entirely to one source (clean but artefact-prone); a soft mask splits it in proportion (smoother, with more leakage).

# Melody extraction {#melody-extraction}
group: decomposition
tags: ch8, melody
source: fmp
requires: log-frequency

**Melody extraction** estimates the fundamental frequency (F0) trajectory of the predominant voice in polyphonic music. A **salience representation** is computed with **harmonic summation**: the salience of a candidate F0 adds the weighted energy at its harmonics (f, 2f, 3f…), on a fine log-frequency grid (e.g. 10 cents). Then the trajectory is tracked over time (dynamic programming or contour-based tracking) with continuity constraints, and **voicing detection** decides when the melody is present. Uses include score-informed separation and query-by-humming.

?explain Why does harmonic summation help find the melody's F0?
= A real note has energy at several multiples of its F0; summing those boosts the true F0 above stray peaks and its own overtones.

?recall Why is voicing detection needed?
= The melody isn't always sounding; frames without it must be marked unvoiced instead of being given a spurious F0.

# Non-negative matrix factorization {#nmf}
group: decomposition
tags: ch8, nmf
source: fmp
requires: hpss

**NMF** approximates a non-negative magnitude spectrogram V (K × N) as **V ≈ W·H**: W (K × R) holds R spectral **templates**, H (R × N) their **activations** over time. Everything stays non-negative, so sounds only add up, which makes the parts interpretable. **Multiplicative update rules** (Lee & Seung) decrease the error iteratively. **Score-informed NMF** initializes W with harmonic templates for each score pitch and H with zeros outside the score's note times, so each note becomes its own component; masks then separate the notes or instruments.

?recall What are W and H in NMF of a spectrogram?
= W: spectral templates (what each component sounds like); H: activations (when and how strongly each plays).

?explain Why do zeros in the NMF initialization stay zero, and how does score-informed NMF use this?
= Multiplicative updates multiply by a factor, so a zero entry can never become non-zero; setting activations to zero outside each note's score time keeps components tied to those notes.
