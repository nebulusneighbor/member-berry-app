---
id: neuroscience-6
title: Neuroscience 7: Measuring the Brain — EEG & fNIRS
subject: Neuroscience
level: 7
start: paused
track: Neuroscience · 7 · Recording methods and signal processing
description: Hands-on neuroimaging methods from your library — Nunez, Nunez & Srinivasan's EEG neurophysics chapter, the iMotions EEG guide, Pinti et al.'s fNIRS pre-processing study and the Homer-based cleaning pipeline in your research folder — the physics of EEG generators and volume conduction, montages and referencing, rhythms, artefacts and ICA, ERPs, spectral and time–frequency analysis, connectivity pitfalls, fNIRS optics and the modified Beer–Lambert law, motion correction and filtering, GLM analysis of haemodynamic responses, hyperscanning, choosing a method, and rhythm/entrainment measures.
---

## Resources
- nunez | [Nunez, Nunez & Srinivasan (2016), Electroencephalography (EEG): neurophysics, experimental methods and signal processing — in Ombao et al. (eds.), Handbook of Neuroimaging Data Analysis](https://www.routledge.com/Handbook-of-Neuroimaging-Data-Analysis/Ombao-Lindquist-Thompson-Aston/p/book/9781482220971) | CRC Press · in your library | paper
- imotions | [iMotions, EEG: The Complete Pocket Guide (and EEG primer)](https://imotions.com/blog/learning/research-fundamentals/eeg/) | iMotions · in your library | notes
- pinti | [Pinti et al. (2019), Current status and issues regarding pre-processing of fNIRS data (Front Hum Neurosci)](https://doi.org/10.3389/fnhum.2018.00505) | Frontiers · in your library | paper
- homer | [Homer3 fNIRS analysis toolbox](https://github.com/BUNPC/Homer3) | Boston University | site
- mne | [MNE-Python tutorials (EEG/MEG analysis)](https://mne.tools/stable/auto_tutorials/index.html) | MNE | site
- slater | [Slater & Tate (2018), Timing deficits in ADHD: insights from the neuroscience of musical rhythm](https://doi.org/10.3389/fncom.2018.00051) | Frontiers · in your library | paper

# Where EEG comes from {#eeg-generators}
group: eeg
tags: EEG, neurophysics
source: nunez
requires: neuroscience-1/passive-properties, neuroscience-3/methods

- Scalp EEG mainly reflects **postsynaptic currents** in **cortical pyramidal neurons**, whose apical dendrites are aligned perpendicular to the surface, so their fields add up. Action potentials are too brief and unaligned to contribute much.
- Each patch of cortex acts like a **current dipole** (a "dipole layer"); a signal is only visible on the scalp when **millions of neurons are synchronously active** over several cm² of cortex.
- **Gyral crowns** (radial dipoles) are seen best; sulcal walls (tangential dipoles) project obliquely; opposing walls can cancel.
- Scalp potentials are microvolts (~10–100 µV), filtered by the low-conductivity **skull**, which smears them spatially.
- **MEG** measures the magnetic field from the same currents; it is blind to radial sources but less distorted by the skull.

?explain Why does EEG mostly reflect synchronous pyramidal-cell activity?
= Pyramidal neurons are aligned in parallel, so synchronous synaptic currents sum into dipole layers strong enough to reach the scalp; asynchronous or randomly oriented activity cancels out.

?compare EEG versus MEG sensitivity?
= EEG sees radial and tangential sources but is spatially smeared by the skull; MEG is insensitive to radial sources (gyral crowns) but sees tangential (sulcal) sources with less distortion.

# Volume conduction and spatial resolution {#volume-conduction}
group: eeg
tags: EEG, signal processing
source: nunez
requires: eeg-generators

- **Volume conduction**: currents spread through brain, CSF, skull and scalp, so each electrode records a weighted mix of many sources (each electrode sees ~10–100 cm² of cortex).
- The **inverse problem** (inferring sources from scalp data) has **no unique solution**; source localization needs constraints (head models, minimum-norm, beamformers, LORETA) and gives approximate answers.
- **High-resolution methods**: the **surface Laplacian** (current source density) acts as a spatial high-pass filter that emphasizes local, superficial sources and is reference-free.
- Practical consequence: neighbouring electrodes are highly correlated, and apparent "connectivity" between nearby electrodes may just be shared sources.

?recall Why is the EEG inverse problem ill-posed?
= Infinitely many source configurations inside the head can produce the same scalp potentials, so constraints are needed to choose one.

?explain What does the surface Laplacian do?
= It estimates the local current flowing through the skull at each electrode, sharpening spatial resolution and removing the reference dependence, at the cost of reducing deep or broad sources.

# Electrodes, montages and referencing {#eeg-montage}
group: eeg
tags: EEG, methods
source: imotions
requires: eeg-generators

- **10–20 system**: electrodes placed at 10% or 20% distances between nasion, inion and preauricular points; labels: F (frontal), C (central), P (parietal), O (occipital), T (temporal), Fp (frontopolar); **odd = left, even = right, z = midline** (Cz, Pz). Higher densities: 10–10 (64 channels), 10–5 (128+).
- **Electrodes**: wet (gel, Ag/AgCl, low impedance, ideally < 5–10 kΩ for passive systems), saline sponge, dry (convenient, noisier); active electrodes amplify at the scalp.
- EEG always measures **potential differences**; the **reference** choice changes every waveform. Options: linked mastoids/earlobes, Cz, **average reference** (good with dense, whole-head coverage), REST.
- **Sampling rate** ≥ 2× the highest frequency of interest (Nyquist); typically 250–1000 Hz. Anti-alias filters before sampling.
- Record impedances, event markers (triggers) with precise timing, and a lab notebook of bad channels.

?recall What do Cz, F3 and P4 denote?
= Cz: central midline; F3: left frontal; P4: right parietal.

?explain Why does the reference matter in EEG?
= Every channel is a voltage difference from the reference, so activity at the reference site appears (inverted) in all channels and changes amplitudes, topographies and apparent connectivity.

# EEG rhythms {#eeg-rhythms}
group: eeg
tags: EEG, oscillations
source: imotions
requires: eeg-montage

| band | range | associations |
|---|---|---|
| delta | 0.5–4 Hz | deep (N3) sleep; pathology when awake |
| theta | 4–8 Hz | drowsiness; frontal-midline theta in working memory and focused attention; hippocampal theta |
| alpha | 8–13 Hz | relaxed wakefulness, eyes closed, posterior; drops with visual attention (event-related desynchronization); inhibition of task-irrelevant regions |
| mu | 8–13 Hz over sensorimotor cortex | suppressed by movement, imagined movement and action observation |
| beta | 13–30 Hz | active concentration, motor maintenance (suppressed at movement onset, rebounds after) |
| gamma | > 30 Hz | local processing, binding, attention (beware muscle artefacts) |

- **Berger** (1929) first recorded human EEG and alpha.
- **Individual alpha frequency** varies (~8–12 Hz) and slows with age.
- Rhythms reflect **thalamocortical** and cortical circuit dynamics; their power and phase index states and processing.

?recall What happens to posterior alpha when someone opens their eyes or attends visually?
= It decreases (alpha blocking / event-related desynchronization).

?apply Which rhythm would you analyse to study motor imagery for a brain–computer interface?
= Mu (and beta) rhythms over sensorimotor cortex, which desynchronize during real or imagined movement.

# Artefacts and preprocessing {#eeg-artifacts}
group: eeg
tags: EEG, preprocessing
source: nunez
requires: eeg-rhythms

**Artefacts** (often larger than brain signals):
- **Ocular**: blinks (large frontal deflections), saccades (horizontal EOG).
- **Muscle (EMG)**: broadband high-frequency noise (jaw, neck, forehead) — contaminates beta/gamma; a big issue when recording musicians performing.
- **Cardiac** (ECG/pulse), **sweat** (slow drifts), **movement** and cable sway, **line noise** (50/60 Hz) and electrode pops.

**Pipeline** (typical):
1. Inspect raw data; mark bad channels.
2. **Filter**: high-pass ~0.1–1 Hz (drifts), low-pass ~40 Hz for ERPs; notch or CleanLine for mains. Use zero-phase (forward–backward) filtering and beware filter distortion of ERPs.
3. **Re-reference** and interpolate bad channels.
4. **Independent component analysis (ICA)**: decompose into statistically independent sources; remove blink, eye-movement and heart components (ICLabel helps classify).
5. Epoch around events; reject epochs exceeding thresholds; baseline-correct.

?explain How does ICA remove blink artefacts?
= It separates the multichannel signal into statistically independent components; blinks form a distinct component with a frontal topography and characteristic time course, which is removed before reconstructing the channels.

?apply Your gamma-band effect appears at temporal electrodes during a singing task. What should you suspect?
= Muscle (EMG) artefact from jaw and temporalis activity, which is broadband and strongest at temporal sites.

# Event-related potentials {#erps}
group: eeg
tags: EEG, ERPs
source: imotions
requires: eeg-artifacts

**ERPs** are voltage changes time-locked to events, extracted by **averaging** many trials: random background EEG averages toward zero, and the signal-to-noise ratio improves with **√N**.
- **Components** (polarity + latency):
  - **P1/N1**: early sensory processing; N1 is enhanced by attention.
  - **Mismatch negativity (MMN)**: ~100–250 ms after a deviant in a sequence of standards, even without attention — used heavily in music research (pitch, timbre, rhythm deviants).
  - **P3a/P3b (P300)**: novelty (P3a) and task-relevant target detection/context updating (P3b); the basis of P300 spellers.
  - **N400**: semantic incongruity ("I take my coffee with cream and dog"); also for musical meaning.
  - **ERAN** (early right anterior negativity): violations of musical syntax (unexpected chords); **P600** for syntactic reanalysis in language and music.
  - **ERN**: error-related negativity after mistakes.
- Measure mean amplitude in a pre-defined window (avoid "double dipping" by choosing windows from the same data).

?apply How many trials are needed to double the signal-to-noise ratio of an ERP that currently uses 25 trials?
= SNR grows with √N, so 4× the trials: 100.

?recall Which ERP indexes violations of musical syntax?
= The ERAN (early right anterior negativity), with a later P600-like positivity.

# Spectral and time–frequency analysis {#time-frequency}
group: eeg
tags: signal processing
source: nunez
requires: eeg-rhythms, music-tech-1/fourier

- **Power spectrum** (Fourier/Welch's method): power per frequency over a stationary segment; frequency resolution = 1/window length.
- **Time–frequency** decomposition shows how power changes after events: **short-time Fourier transform**, **Morlet wavelets** (trade time vs frequency precision through the number of cycles), multitapers, Hilbert transform of band-passed signals.
- **ERSP / event-related (de)synchronization**: power relative to baseline (dB or % change); **evoked** (phase-locked, survives averaging) vs **induced** (not phase-locked; average power per trial instead).
- **Inter-trial phase coherence (ITC)**: consistency of phase across trials — high for steady-state responses.
- **Steady-state evoked potentials** (SSVEP, ASSR) and **frequency tagging**: a stimulus at f produces a spectral peak at f; used to measure **beat entrainment** to rhythm (peaks at beat and metre frequencies).
- **Aperiodic (1/f) component**: separate it from oscillatory peaks (e.g. FOOOF/specparam) before claiming band changes.

?compare Evoked versus induced activity?
= Evoked activity is phase-locked to the event and survives averaging of raw trials; induced activity is time-locked but not phase-locked, so it is only seen by averaging power computed per trial.

?recall How is frequency tagging used in music neuroscience?
= Presenting rhythms with a known beat or metre frequency and measuring EEG spectral peaks at those frequencies to quantify neural entrainment.

# Connectivity and its pitfalls {#eeg-connectivity}
group: eeg
tags: connectivity, hyperscanning
source: nunez
requires: time-frequency, volume-conduction

- **Functional connectivity** measures statistical dependence: **coherence** (frequency-domain correlation), **phase-locking value (PLV)**, amplitude-envelope correlation; **effective connectivity** asks about direction (Granger causality, DCM, transfer entropy).
- **Volume conduction** creates spurious zero-lag coupling; use measures insensitive to it — **imaginary coherence**, **weighted phase-lag index (wPLI)** — or compute in source space or after a Laplacian.
- Also beware common reference, unequal signal-to-noise between conditions, and small trial numbers biasing PLV.
- **Hyperscanning**: recording two or more brains at once (EEG or fNIRS) during interaction — joint music making, conversation, co-presence — to compute **inter-brain synchrony**; control for shared stimuli and movements that produce synchrony without interaction (use pseudo-pairs).

?explain Why can coherence between neighbouring electrodes be misleading?
= Both electrodes pick up the same sources through volume conduction, producing high zero-lag coherence without any interaction between brain regions.

?apply Two musicians' EEG shows inter-brain synchrony while playing together. What control helps show it reflects interaction?
= Compare with pseudo-pairs (musicians who didn't play together, or shuffled segments) exposed to the same sounds and movements; real pairs should exceed them.

# fNIRS principles {#fnirs-principles}
group: fnirs
tags: fNIRS, optics
source: pinti
requires: neuroscience-4/brain-energy

**Functional near-infrared spectroscopy** shines near-infrared light (~650–950 nm, the "optical window" where tissue absorbs weakly) into the head and measures how much returns.
- **Haemoglobin** absorbs differently at two (or more) wavelengths: **oxygenated (HbO)** and **deoxygenated (HbR)**. Measuring at e.g. 760 and 850 nm gives both concentration changes.
- **Modified Beer–Lambert law**: ΔOD = ε · Δc · d · **DPF** (extinction coefficient × concentration change × source–detector distance × differential pathlength factor, ~6 in adults, age- and wavelength-dependent).
- Light follows a **banana-shaped** path; penetration depth ≈ half the source–detector distance; **~3 cm** separation reaches ~1.5 cm (outer cortex). **Short channels** (~0.8 cm) sample only scalp blood flow.
- Activation: **HbO rises, HbR falls** (neurovascular coupling), peaking ~5–8 s after onset.
- Strengths: portable, tolerant of movement, silent (good for music and natural interaction), cheap. Limits: only outer cortex, ~cm resolution, systemic (scalp, blood pressure, breathing) contamination.

?recall Which law converts light attenuation into haemoglobin concentration changes, and what is the DPF?
= The modified Beer–Lambert law; the differential pathlength factor corrects for light's longer, scattered path through tissue.

?explain Why use short-separation channels in fNIRS?
= They measure mostly scalp (extracerebral) haemodynamics, which can be regressed out of long channels to isolate the cortical signal.

# fNIRS preprocessing {#fnirs-preprocessing}
group: fnirs
tags: fNIRS, preprocessing
source: pinti
requires: fnirs-principles

A standard pipeline (as in the Homer-based cleaning script in your research folder):
1. **Visual/quality check** of raw intensity (time and frequency domains); prune channels with low signal or no cardiac pulse (scalp-coupling index).
2. **Intensity → optical density** (hmrIntensity2OD).
3. **Motion-artefact correction**: **wavelet** filtering (hmrMotionCorrectWavelet; outlier coefficients beyond an inter-quartile-range threshold, e.g. 1.5, are zeroed), spline interpolation, TDDR, or CBSI.
4. **Band-pass filter** to keep the haemodynamic band and remove drifts and cardiac (~1 Hz) and some respiratory noise, e.g. **0.01–0.5 Hz**; FIR (high order, linear phase) or Butterworth (check stability), applied zero-phase with filtfilt.
5. **OD → concentration** (hmrOD2Conc) with the DPF (e.g. 6).
6. Remove systemic physiology: short-channel regression, PCA, or modelling heart rate/respiration/blood pressure (Mayer waves ~0.1 Hz overlap task frequencies — design tasks not at 0.1 Hz).

**Pinti et al. (2019)** compared filtering choices within a GLM framework and showed that results depend strongly on preprocessing; they recommend reporting every step and parameter, choosing filter cut-offs according to the task's frequency, and avoiding filtering that removes task-related signal.

?recall Put these fNIRS steps in order: OD→concentration, band-pass filter, intensity→OD, motion correction.
= Intensity→OD, motion correction, band-pass filter, OD→concentration.

?explain Why should block length avoid ~10-second cycles in fNIRS designs?
= Mayer waves (~0.1 Hz blood-pressure oscillations) would overlap the task frequency and can't then be filtered out without removing the task response.

# Analysing haemodynamic responses {#fnirs-glm}
group: fnirs
tags: fNIRS, GLM, statistics
source: pinti
requires: fnirs-preprocessing, statistics-1/multiple-regression

- **Block averaging**: average HbO/HbR time courses across repetitions of each condition (simple, intuitive, sensitive to overlap).
- **General linear model**: model each channel's signal as a weighted sum of regressors = task boxcars (or events) **convolved with a canonical haemodynamic response function** + nuisance regressors (short channels, drifts, motion); estimate β per condition; contrast βs across conditions; account for **serial correlation** (pre-whitening, AR-IRLS).
- **Group level**: mixed-effects models over participants; **multiple-comparison correction** across channels (FDR).
- Look for the **canonical pattern**: HbO up and HbR down; HbO-only increases may be systemic.
- **Designs**: block designs (strong signal), event-related (jittered intervals) or naturalistic (continuous performance); for music, rest periods must let the haemodynamics return to baseline.
- Register optode positions (digitizer or photogrammetry) and project to the cortex to report regions (e.g. rostral PFC).

?explain Why are task regressors convolved with a haemodynamic response function?
= The haemodynamic response is slow and delayed (peaking seconds after neural activity), so the expected signal is the task timing filtered by that response; the convolved regressor matches the data shape.

?recall Why check that HbR decreases when HbO increases?
= A true functional activation shows HbO up with HbR down; parallel increases suggest systemic or motion artefacts rather than neural activity.

# Choosing a method {#method-comparison}
group: methods
tags: neuroimaging
source: imotions
requires: fnirs-glm, erps

| method | measures | temporal | spatial | portability |
|---|---|---|---|---|
| EEG | postsynaptic currents (electrical) | ms | cm (smeared) | high (wearable) |
| MEG | magnetic fields of the same currents | ms | mm–cm | low (shielded room) |
| fMRI (BOLD) | blood oxygenation | ~1–2 s (slow response) | mm, whole brain | none, loud |
| fNIRS | HbO/HbR in outer cortex | ~0.1 s sampling (slow response) | ~1–3 cm, surface only | high, quiet |
| PET | metabolism, receptor ligands | minutes | mm | none, radiation |
| ECoG / intracranial | local field potentials, spikes | sub-ms | mm | clinical only |
| TMS / tDCS | stimulation (causal tests) | — | cm | moderate |

Choose by question: timing of processes → EEG/MEG; deep structures → fMRI; naturalistic movement, music performance, children, social interaction → fNIRS or mobile EEG; causality → TMS, lesions. **Multimodal** recordings (EEG + fNIRS) combine fast electrical and haemodynamic measures.

?apply You want to study brain activity of two guitarists improvising together in a rehearsal room. Which method(s)?
= fNIRS hyperscanning (tolerant of movement, silent) possibly combined with mobile EEG, with careful artefact control.

?recall Which method offers millisecond timing and whole-head coverage but poor spatial resolution?
= EEG.

# Rhythm, entrainment and timing {#rhythm-entrainment}
group: methods
tags: rhythm, music, ADHD
source: slater
requires: time-frequency, neuroscience-2/basal-ganglia-function

- **Neural entrainment**: oscillations align their phase to rhythmic input (delta/beta to the beat); beta power fluctuates in anticipation of beats, involving auditory and motor regions.
- The **beat-based timing** network: basal ganglia (putamen), SMA/pre-SMA, premotor cortex, cerebellum (absolute, duration-based timing).
- **Slater & Tate (2018)**: ADHD involves timing deficits (sensorimotor synchronization variability, duration discrimination) and dysfunction in the same fronto-striato-cerebellar circuits; rhythm-based interventions and music training might strengthen timing and attention.
- Measures: tapping synchronization (mean asynchrony, variability), frequency tagging, beat-related beta modulation, ERP responses to omitted beats.
- Clinical uses of rhythm: Parkinson's gait cueing (rhythmic auditory stimulation), stroke rehabilitation, developmental dyslexia (rhythm and phonology).

?recall Which brain structures form the core beat-based timing network?
= The basal ganglia (putamen) with SMA/pre-SMA and premotor cortex; the cerebellum supports duration-based timing.

?explain Why might rhythm training help people with ADHD, according to Slater & Tate?
= ADHD shows timing deficits rooted in fronto-striato-cerebellar circuits that also support rhythm; rhythmic training engages and may strengthen these circuits, improving timing and attention.
