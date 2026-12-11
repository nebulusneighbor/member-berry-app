---
id: music-psych-1
title: Music Psychology 1: Perception & Cognition
subject: Music Neuroscience & Psychology
level: 1
start: paused
track: Music · 1 · How the mind hears music
description: The perception and cognition chapters of the Oxford Handbook of Music Psychology (2nd ed.) in your library, with Leman's Music and Schema Theory and the Springer Handbook of Systematic Musicology — the history of the field, pitch perception, absolute pitch, timbre, tonal cognition and key, melodic contour, musical time (rhythm, metre, tempo), the neuroscience of rhythm, memory for music, music and language, universals and entrainment, music and meaning and emotion, peak experiences, and music's evolutionary origins.
---

## Resources
- oxhmp | [Hallam, Cross & Thaut (eds.), The Oxford Handbook of Music Psychology, 2nd ed. (2016)](https://academic.oup.com/edited-volume/28122) | Oxford University Press · chapters in your library | book
- springersm | [Bader (ed.), Springer Handbook of Systematic Musicology (2018)](https://link.springer.com/book/10.1007/978-3-662-55004-5) | Springer · in your library | book
- leman | [Leman, Music and Schema Theory: Cognitive Foundations of Systematic Musicology (1995)](https://link.springer.com/book/10.1007/978-3-642-85213-8) | Springer · in your library | book
- mme | [Lesaffre, Maes & Leman (eds.), The Routledge Companion to Embodied Music Interaction](https://www.routledge.com/The-Routledge-Companion-to-Embodied-Music-Interaction/Lesaffre-Maes-Leman/p/book/9781138657403) | Routledge · in your library | book

# The field of music psychology {#field-history}
group: foundations
tags: history
source: oxhmp

Oxford Handbook ch. "History and research":
- Roots in **psychophysics** (Helmholtz, *On the Sensations of Tone*, 1863: resonance theory, consonance from beating partials), **Stumpf** (*Tonpsychologie*, tonal fusion), **Seashore** (tests of musical talent, 1919).
- **Gestalt** psychology: grouping and melody as a whole ("the melody survives transposition").
- **Cognitive revolution**: Deutsch, Krumhansl (tonal hierarchies), Lerdahl & Jackendoff (*A Generative Theory of Tonal Music*, 1983), Bregman (*Auditory Scene Analysis*, 1990), Sloboda (*The Musical Mind*, 1985).
- **Neuroscience** of music (since the 1990s: Peretz, Zatorre, Koelsch), **developmental**, **social** and **embodied** approaches (Leman), **computational** modelling (schema theory, self-organizing maps of tonality, IDyOM statistical learning).
- Methods: psychophysics, probe-tone ratings, tapping, reaction times, EEG/fMRI/fNIRS, corpus and cross-cultural studies.

?recall What did Helmholtz propose about consonance?
= That dissonance arises from beating/roughness between nearby partials, so consonant intervals are those whose harmonics coincide or are far apart.

?recall What is Bregman's contribution?
= Auditory scene analysis: how the auditory system groups sounds into streams by cues such as pitch proximity, timbre and timing.

# Pitch perception {#pitch}
group: perception
tags: pitch, psychoacoustics
source: oxhmp
requires: field-history, neuroscience-2/audition

Oxford Handbook ch. "The perception of pitch".
- **Pitch** is a percept, mostly tied to **fundamental frequency (F0)**; range of musical pitch ~30 Hz–5 kHz.
- **Place coding** (tonotopy along the basilar membrane) and **temporal coding** (phase-locking up to ~4–5 kHz). Missing-fundamental (residue) pitch: harmonics 200, 300, 400 Hz are heard at 100 Hz → pitch is computed from periodicity/harmonic pattern.
- **Pitch height vs pitch chroma**: octave equivalence (notes an octave apart share chroma), modelled by Shepard's helix; **Shepard tones** create endlessly rising illusions.
- **Just-noticeable difference** ~0.5% (about 5–10 cents) at mid frequencies; musicians are finer.
- **Streaming**: rapid alternation of distant pitches splits into two streams (van Noorden).
- **Pitch-sensitive cortex**: lateral Heschl's gyrus; right auditory cortex is specialized for fine spectral (pitch) resolution, left for temporal resolution. **Congenital amusia** ("tone deafness"): impaired fine pitch discrimination with reduced right fronto-temporal connectivity.

?explain What does the missing fundamental show?
= That pitch is computed from the harmonic pattern or periodicity of the sound, not only from energy at the fundamental frequency.

?compare Pitch height versus chroma?
= Height is how high or low a tone sounds (increasing with frequency); chroma is the pitch class (C, D…) shared by tones an octave apart.

# Absolute pitch {#absolute-pitch}
group: perception
tags: pitch, development
source: oxhmp
requires: pitch, neuroscience-4/critical-periods

Oxford Handbook ch. "Absolute pitch".
- **Absolute (perfect) pitch (AP)**: naming or producing a note without a reference; rare (~1 in 10,000 in Western populations), far more common among early-trained musicians and **tone-language** speakers (Mandarin, Vietnamese).
- **Development**: music training **before ~6–7 years** strongly predicts AP — a **sensitive period**; genetic contributions (familial aggregation) interact with early exposure.
- Most people have **latent absolute pitch memory** (they sing familiar recordings close to the original key) but lack note labels.
- Neural correlates: enhanced left planum temporale asymmetry, involvement of the left posterior dorsolateral prefrontal cortex (labelling).
- Not always an advantage: AP possessors can struggle with transposed music, and AP is more common in autism and blindness.
- **Relative pitch** (intervals) is what most musical tasks require.

?recall What are the main predictors of absolute pitch?
= Early musical training (before about age 6–7), speaking a tone language, and genetic predisposition.

?explain What is "latent" absolute pitch in non-musicians?
= Ordinary people remember the absolute pitch of familiar songs well (singing them near the recorded key) even though they can't name notes.

# Timbre {#timbre}
group: perception
tags: timbre
source: oxhmp
requires: pitch

Oxford Handbook ch. "The perception of musical timbre".
- **Timbre** = the quality distinguishing sounds of equal pitch, loudness and duration (the ANSI "negative" definition); in practice it is multidimensional and also helps identify sources.
- **Acoustic correlates** from multidimensional scaling of dissimilarity ratings (Grey, McAdams): **spectral centroid** (brightness), **attack time**, spectral flux (change over time), and spectral irregularity (e.g. odd/even harmonics of a clarinet).
- **Onset transients** are crucial: removing attacks makes instruments hard to identify.
- **Source identification** vs **timbre as a musical parameter** (orchestration, blend, Klangfarbenmelodie).
- Timbre is perceived categorically for instrument identity but continuously for qualities like brightness; it interacts with pitch.
- Computational descriptors (MFCCs, spectral centroid) are used in music information retrieval.

?recall Which acoustic dimensions emerge from timbre MDS studies?
= Spectral centroid (brightness), attack (rise) time, and spectral flux or irregularity.

?explain Why does cutting off the onset of a note make instruments hard to identify?
= Much identifying information lies in the attack transient (noise, rise time, partial onsets) rather than the steady-state spectrum.

# Tonal cognition {#tonal-cognition}
group: cognition
tags: tonality, harmony
source: oxhmp
requires: pitch

Oxford Handbook ch. "Tonal cognition" and Leman's *Music and Schema Theory*.
- **Tonal hierarchy** (Krumhansl & Kessler **probe-tone** studies): in a major-key context, listeners rate the tonic highest, then dominant and mediant, then other diatonic tones, then non-diatonic tones; the profile correlates with note frequencies in music.
- **Key-finding** algorithms correlate a passage's pitch distribution with key profiles (Krumhansl–Schmuckler).
- **Harmonic expectancy**: listeners anticipate chord progressions (cadences); violations evoke the ERAN.
- **Learned implicitly** by exposure — statistical learning; cultures with different scales (Indian raga, gamelan) produce different hierarchies.
- **Leman's schema theory**: tonal schemas self-organize from auditory images of music (Kohonen self-organizing maps learn a circle-of-fifths-like topology without music theory).
- Tension and relaxation (Lerdahl's tonal pitch space) shape musical expectation and emotion.

?recall What does the probe-tone method measure?
= How well each pitch fits a given tonal context, revealing the tonal hierarchy (tonic highest, then dominant, mediant, etc.).

?explain How does Leman's schema theory explain tonal knowledge?
= Tonal schemas emerge through self-organization: exposure to music's auditory images trains neural maps that come to represent keys and their relationships (like the circle of fifths) without explicit rules.

# Melodic processing: contour and intervals {#melodic-contour}
group: cognition
tags: melody
source: oxhmp
requires: tonal-cognition

Oxford Handbook ch. "Tonality and contour in melodic processing".
- **Contour**: the pattern of ups and downs. It is encoded early and robustly — infants and novel melodies rely on it; contour violations are easy to detect.
- **Interval** information (exact sizes) is encoded with familiarity and tonal context; transposed melodies with altered intervals but the same contour are confused when unfamiliar (Dowling).
- **Implication–realization** (Narmour): after a large interval, expect a reversal (gap-fill); small intervals imply continuation. Huron's *Sweet Anticipation* (ITPRA) frames expectation's links to emotion.
- **Gestalt grouping**: proximity, similarity, good continuation; **phrase boundaries** at long notes, large leaps and rests.
- **Statistical learning** (Saffran-style): listeners learn transitional probabilities of tones; **IDyOM** models expectation as information content.

?compare Contour versus interval encoding?
= Contour (direction of pitch changes) is encoded quickly and robustly even for new melodies; exact interval sizes are encoded more slowly and depend on familiarity and tonal context.

?recall What does Narmour's implication–realization model predict after a large leap?
= A change of direction and smaller intervals (gap-fill).

# Musical time: rhythm, metre and tempo {#musical-time}
group: time
tags: rhythm, metre
source: oxhmp
requires: field-history

Oxford Handbook ch. "Musical time".
- **Rhythm**: the pattern of durations/onsets. **Beat (pulse)**: the regular perceived periodicity, inferred even when not physically present (syncopation). **Metre**: hierarchical grouping of beats into strong and weak (duple, triple).
- **Preferred tempo** ~100–120 bpm (inter-onset ~500–600 ms); beat perception works between ~200 ms and ~1.8 s.
- **Grouping** (phrases) and metre are separate hierarchies (Lerdahl & Jackendoff).
- **Dynamic attending theory** (Jones, Large): internal oscillators entrain to the beat, focusing attention at expected times.
- **Expressive timing**: performers lengthen notes at phrase ends (rubato); listeners tolerate and expect these deviations.
- **Cultural learning**: Western infants accept complex Balkan metres that Western adults struggle with (Hannon & Trehub); enculturation narrows metric categories.
- **Groove**: the pleasurable urge to move; peaks with moderate syncopation (inverted U).

?compare Beat versus metre?
= The beat is the regular pulse listeners feel; metre organizes beats hierarchically into recurring patterns of strong and weak beats.

?explain What does dynamic attending theory propose?
= Attention is an oscillation that entrains to rhythmic regularities, peaking at expected beat times so that events there are processed better.

# The neuroscience of rhythm {#rhythm-neuroscience}
group: time
tags: rhythm, brain
source: oxhmp
requires: musical-time, neuroscience-6/rhythm-entrainment

Oxford Handbook ch. "The neuroscience of rhythm".
- Listening to a beat **engages motor areas** even without movement: **basal ganglia** (putamen), **SMA**, premotor cortex and the cerebellum. Patients with Parkinson's disease show impaired beat-based timing.
- **Auditory–motor coupling** is unusually strong for sound (compared with vision); most humans spontaneously synchronize to beats; among animals, vocal learners (some parrots like Snowball) can entrain.
- **Sensorimotor synchronization**: tapping to a beat shows **negative mean asynchrony** (taps slightly anticipate) and error correction (phase and period correction).
- **Neural resonance**: EEG frequency-tagged responses enhanced at metre frequencies even for imagined metre.
- Applications: **rhythmic auditory stimulation** improves gait in Parkinson's disease and stroke (Thaut), rhythm training for dyslexia and ADHD.

?recall What is negative mean asynchrony?
= When tapping along with a metronome, taps tend to occur slightly (tens of ms) before the beats.

?explain Why does rhythmic auditory stimulation help gait in Parkinson's disease?
= An external beat provides timing cues through auditory–motor pathways that partly bypass the impaired basal-ganglia internal timing, improving stride regularity and speed.

# Memory for music {#music-memory}
group: cognition
tags: memory
source: oxhmp
requires: melodic-contour

Oxford Handbook ch. "Memory for music".
- Memory for music is **schematic** (tonal and metric structures guide encoding) and remarkably **veridical** for familiar recordings (tempo and pitch).
- **Short-term**: tonal sequences in working memory are susceptible to interference from other tones (Deutsch); the **phonological loop** vs a separate tonal loop debate.
- **Long-term**: recognition by contour for new melodies, by intervals for familiar ones; lyrics and melody are integrated (better recall when sung).
- **Involuntary musical imagery** ("earworms"): catchy, repetitive, recently heard songs.
- **Musical memory is often spared in Alzheimer's disease** (supported by brain regions — caudal anterior cingulate and pre-SMA — relatively preserved), used in music therapy.
- **Musicians' expert memory** for performance uses chunking, structural (conceptual), auditory and motor (kinesthetic) memory; experts combine them deliberately.

?recall Why can people with Alzheimer's disease often still recognize familiar music?
= Long-term musical memory relies partly on regions relatively spared until late in the disease, so familiar music remains recognizable after other memories fade.

?apply A pianist relies only on finger memory and blanks on stage. What does memory research suggest?
= Build redundant memory: structural/analytical knowledge of the score, auditory imagery and visual memory alongside motor memory, so retrieval has several routes.

# Music and language {#music-language}
group: cognition
tags: language
source: oxhmp
requires: music-memory, neuroscience-3/language

Oxford Handbook ch. "The relationship between music and language".
- Both are rule-governed, hierarchical sound systems learned implicitly, but music lacks precise propositional semantics.
- **Shared resources**: Patel's **shared syntactic integration resource hypothesis (SSIRH)** — distinct representations, shared frontal processing resources (Broca's area responds to harmonic violations; ERAN vs ELAN; P600 to both).
- **OPERA hypothesis** (Patel): music training benefits speech processing when it demands **o**verlap, **p**recision, **e**motion, **r**epetition and **a**ttention.
- **Prosody**: emotional and phrasal cues shared; tone languages and pitch processing interact.
- **Dissociations**: aphasia without amusia and vice versa show separable components.
- Musical training improves pitch tracking in speech (brainstem frequency-following response), speech-in-noise perception, and phonological awareness (dyslexia link via rhythm).

?recall What does Patel's SSIRH propose?
= Music and language have separate syntactic representations but share neural resources for integrating structure, which explains interference effects and overlapping frontal activity.

?explain What does the OPERA hypothesis say about music training and speech?
= Music training improves speech processing when it engages overlapping networks with greater precision, along with emotion, repetition and focused attention.

# Universals and entrainment across cultures {#music-universals}
group: culture
tags: universals, culture
source: oxhmp
requires: musical-time, tonal-cognition

Oxford Handbook ch. "Universals in music processing: entrainment, acquiring expectations, and learning".
- **Candidate universals**: discrete pitches and small scale-step sizes, octave equivalence (mostly), preference for small-integer ratio intervals in many traditions, **isochronous beat** in much (not all) music, lullabies and dance songs recognizable across cultures (Mehr et al. 2019), repetition, use with movement and social bonding.
- **Learned**: specific scales, tunings, metres; consonance preferences are partly enculturated (Tsimané people showed no preference for consonance).
- **Entrainment** as a biological capacity underlying synchrony between people.
- Expectation is acquired by **statistical learning** from one's musical environment.
- Caution against Western-centric assumptions; ethnomusicology and cross-cultural experiments correct them.

?explain What did studies with the Tsimané show about consonance?
= Listeners with little exposure to Western music did not prefer consonant over dissonant chords, suggesting consonance preference is largely culturally learned.

?recall Name two widely shared features of music across cultures.
= Discrete pitch scales with small steps, and regular beats supporting movement and synchrony (also lullabies and repetition).

# Music, meaning and emotion {#music-meaning}
group: culture
tags: emotion, meaning
source: oxhmp
requires: music-language

Oxford Handbook ch. "Music and meaning".
- **Kinds of meaning**: intra-musical (structural expectation), extra-musical (iconic resemblance to movement or speech, indexical associations, symbolic conventions), and personal/social meaning.
- **Emotion mechanisms** (Juslin's **BRECVEMA**): **b**rainstem reflexes, **r**hythmic entrainment, **e**valuative conditioning, **c**ontagion (mimicking expressive cues), **v**isual imagery, **e**pisodic memory ("they're playing our song"), **m**usical expectancy, and **a**esthetic judgement.
- **Perceived vs felt** emotion; sad music can be enjoyed (being moved, nostalgia).
- Cues: tempo, mode, loudness, timbre, articulation map onto emotions much as in speech prosody (Juslin & Laukka).
- **Neural reward**: **chills** involve dopamine release in the caudate (anticipation) and nucleus accumbens (peak) (Salimpoor et al. 2011).
- **Floating intentionality** (Cross): music's meaning is flexible, supporting social bonding without conflict.

?recall Name four of Juslin's BRECVEMA mechanisms.
= Brainstem reflexes, rhythmic entrainment, evaluative conditioning, emotional contagion, visual imagery, episodic memory, musical expectancy, aesthetic judgement (any four).

?explain What did Salimpoor et al. (2011) show about musical chills?
= Dopamine is released in the caudate while anticipating the peak and in the nucleus accumbens during the peak emotional moment, linking music to the brain's reward system.

# Peak experiences and evolution of music {#music-evolution}
group: culture
tags: evolution, experience
source: oxhmp
requires: music-meaning, music-universals

Oxford Handbook chs. "Peak experiences in music" and "The nature of music and its evolution".
- **Peak experiences** (Maslow; Gabrielsson's *Strong Experiences with Music*): intense, often transcendent moments with physical reactions, altered perception of time, strong emotions and lasting personal significance; triggered by performance context, personal state and the music.
- **Flow** (Csikszentmihalyi) in performance: balance of challenge and skill, absorption.
- **Evolutionary accounts**:
  - **adaptation** for **social bonding** and group cohesion (synchrony increases cooperation and endorphin release), **mother–infant** communication (lullabies, motherese), **sexual selection** (Darwin, Miller), coalition signalling;
  - **by-product** ("auditory cheesecake", Pinker) exploiting language and auditory systems;
  - **transformative technology of the mind** (Patel) — invented but with biological effects.
- Cross argues music is a **communicative medium** with floating intentionality suited to managing social uncertainty.

?compare Adaptationist versus by-product accounts of music's origins?
= Adaptationist accounts say music evolved because it conferred benefits (bonding, courtship, infant care); by-product accounts say it exploits capacities evolved for other purposes (language, auditory scene analysis) without being selected for itself.

?recall What are typical features of peak experiences in music?
= Intense emotion and bodily reactions (chills, tears), absorption and altered sense of time and self, feelings of transcendence, and lasting personal meaning.
