---
id: music-neuro-1
title: Music Neuroscience: From Perception to Pleasure
subject: Music Neuroscience & Psychology
level: 3
start: paused
track: Music · 3 · The musical brain (Zatorre and beyond)
description: The neuroscience of music, built around Robert Zatorre's research programme (summarized in his book From Perception to Pleasure) and the music-neuroscience chapters of Miranda's Handbook of AI for Music and the Oxford Handbook — the auditory pathway for music, hemispheric specialization, pitch and melody networks, auditory–motor interactions, musical imagery, the musician's brain and training-induced plasticity, amusia, musical reward and dopamine, predictive coding and pleasure, musical anhedonia, the neuroscience of improvisation, emotion networks, development, and clinical applications.
---

## Resources
- zatorrebook | [Zatorre, From Perception to Pleasure: The Neuroscience of Music and Why We Love It (Oxford, 2024)](https://global.oup.com/academic/product/from-perception-to-pleasure-9780197558287) | Oxford University Press | book
- zatorre2007 | [Zatorre, Chen & Penhune (2007), When the brain plays music: auditory–motor interactions (Nat Rev Neurosci)](https://doi.org/10.1038/nrn2152) | Nature Reviews Neuroscience | paper
- salimpoor2011 | [Salimpoor et al. (2011), Dopamine release during anticipation and experience of peak emotion to music (Nat Neurosci)](https://doi.org/10.1038/nn.2726) | Nature Neuroscience | paper
- salimpoor2013 | [Salimpoor et al. (2013), Interactions between the nucleus accumbens and auditory cortices predict music reward value (Science)](https://doi.org/10.1126/science.1231059) | Science | paper
- ferreri | [Ferreri et al. (2019), Dopamine modulates the reward experiences elicited by music (PNAS)](https://doi.org/10.1073/pnas.1811878116) | PNAS | paper
- mirandahb | [Miranda (ed.), Handbook of Artificial Intelligence for Music (Springer, 2021)](https://link.springer.com/book/10.1007/978-3-030-72116-9) | Springer · in your library | book
- oxhmp3 | [Hallam, Cross & Thaut (eds.), The Oxford Handbook of Music Psychology, 2nd ed.](https://academic.oup.com/edited-volume/28122) | Oxford University Press · in your library | book
- limb | [Limb & Braun (2008), Neural substrates of spontaneous musical performance: an fMRI study of jazz improvisation (PLoS ONE)](https://doi.org/10.1371/journal.pone.0001679) | PLoS ONE | paper

# The auditory pathway for music {#music-auditory-pathway}
group: perception
tags: auditory system
source: zatorrebook
requires: neuroscience-2/audition, music-psych-1/pitch

- Cochlea → auditory nerve → cochlear nucleus → superior olive → inferior colliculus → **medial geniculate** → **primary auditory cortex (Heschl's gyrus)**, tonotopically organized; belt and parabelt areas extend along the superior temporal gyrus.
- **Two cortical streams** (Zatorre's framework, after Rauschecker): a **ventral stream** (anterior superior temporal → inferior frontal) for identifying *what* — melodies, timbres, sound categories; a **dorsal stream** (posterior temporal → parietal → premotor/dorsolateral frontal) for *how/where* — sequencing, auditory–motor transformation, and working memory manipulation (e.g. mentally transposing a melody).
- **Subcortical encoding**: the brainstem **frequency-following response** tracks pitch periodicity; it is sharper in musicians (Kraus).
- Music engages far more than auditory cortex: motor, limbic, reward and memory systems — this deck follows that arc "from perception to pleasure".

?compare Ventral versus dorsal auditory streams?
= The ventral stream (anterior temporal to inferior frontal) recognizes and categorizes sounds and melodies; the dorsal stream (posterior temporal to parietal and premotor) handles sequencing, sensorimotor transformation and manipulating sounds in working memory.

?recall What is the frequency-following response?
= A brainstem EEG response that phase-locks to the periodicity of a sound, reflecting the fidelity of subcortical pitch encoding.

# Hemispheric specialization for music {#hemispheric-specialization}
group: perception
tags: lateralization
source: zatorrebook
requires: music-auditory-pathway

- Zatorre's lesion studies (patients with temporal lobectomies) and imaging showed **right auditory cortex** is critical for **fine pitch** discrimination, pitch direction and melody, while the **left** is better for rapid **temporal** changes (speech consonants).
- **Spectrotemporal trade-off** (Zatorre, Belin & Penhune 2002): left auditory cortex has finer **temporal** resolution, right finer **spectral** resolution — an efficient division since speech relies on fast temporal cues and music on spectral detail.
- **Albouy et al. (2020, Science)**: degrading **spectral** modulations of sung sentences impaired *melody* recognition (right-lateralized), degrading **temporal** modulations impaired *speech* comprehension (left-lateralized) — same stimuli, opposite hemispheres.
- Not absolute: music is bilateral and expertise shifts lateralization (musicians recruit left-hemisphere networks for analytic processing).

?explain What does the spectrotemporal trade-off hypothesis propose?
= Left and right auditory cortices are optimized for different resolutions: left for fast temporal changes (important for speech), right for fine spectral/pitch detail (important for music).

?recall What did Albouy et al. (2020) demonstrate?
= With the same sung sentences, removing spectral detail impaired melody perception (right hemisphere) while removing temporal detail impaired speech (left hemisphere), confirming the spectral–temporal division.

# Pitch, melody and tonal networks {#melody-networks}
group: perception
tags: pitch, melody
source: zatorrebook
requires: hemispheric-specialization, music-psych-1/tonal-cognition

- A **pitch centre** in **lateral Heschl's gyrus** responds to pitch regardless of how it's produced (including missing-fundamental stimuli).
- **Melodic and tonal processing**: right superior temporal gyrus + **right inferior frontal gyrus** (pitch working memory, tonal expectations). **Fronto-temporal interactions** maintain and compare tones in working memory.
- **Tonality** is represented in **rostromedial prefrontal cortex** that tracks movement through key space (Janata 2002).
- **Harmonic syntax**: unexpected chords evoke the **ERAN** and activate the inferior frontal gyrus (Broca's area and its right homologue; Koelsch).
- **Predictive coding**: auditory cortex continually predicts upcoming notes; violations produce prediction-error signals (MMN) scaled by statistical surprise — the bridge to musical reward.

?recall Where is the "pitch centre" of auditory cortex?
= In lateral Heschl's gyrus, responding to pitch per se, including the missing fundamental.

?explain Why do right inferior frontal regions matter for melody?
= They support tonal working memory and expectation, interacting with right auditory cortex to hold and compare pitches and to detect tonal violations.

# Auditory–motor interactions {#auditory-motor}
group: action
tags: sensorimotor
source: zatorre2007
requires: melody-networks, music-psych-1/rhythm-neuroscience

**Zatorre, Chen & Penhune (2007)** reviewed how music performance couples auditory and motor systems:
- **Feedforward**: auditory input drives motor planning — **listening to rhythms activates premotor cortex, SMA and cerebellum** even without movement (Chen, Penhune & Zatorre 2008), more strongly as metrical saliency increases.
- **Feedback**: performers constantly monitor sound to correct actions; **delayed or altered auditory feedback** disrupts performance (pitch errors with altered feedback, timing with delays).
- **Dorsal premotor cortex** links sounds to action selection; **ventral premotor** maps sounds to actions in a mirror-like way.
- Musicians show **co-activation**: listening to a trained piece activates motor areas, and playing a silent keyboard activates auditory cortex (Bangert et al.).
- **Training effects**: nonmusicians learning to play a melody show new auditory–motor coupling within days (Lahav et al. 2007).

?recall What did Chen, Penhune & Zatorre show about listening to rhythm?
= Simply listening to rhythms (without moving) recruits motor regions — dorsal premotor cortex, SMA and cerebellum — and the effect grows with metrical saliency.

?explain Why does delayed auditory feedback disrupt playing?
= Performance relies on tight auditory–motor feedback loops; a mismatch between expected and heard sound at the wrong time interferes with motor planning and timing.

# Musical imagery {#musical-imagery}
group: action
tags: imagery
source: zatorrebook
requires: auditory-motor

- **Imagining music** ("hearing a tune in your head") activates **secondary auditory cortex** (superior temporal gyrus), plus SMA and frontal regions, but generally not primary auditory cortex (Zatorre & Halpern 1993, 2005).
- **Halpern & Zatorre**: imagined pitch comparisons follow the same patterns as perception (judging pitch relations in imagined familiar songs takes longer the farther apart the lyrics are); right temporal lobectomy impairs both perception and imagery of melody.
- **Mental transposition** of an imagined melody recruits the dorsal stream (intraparietal sulcus) — the brain manipulates pitch like mental rotation.
- **Anticipatory imagery**: in silent gaps of familiar music, auditory cortex activates as if the music continued (Kraemer et al.).
- Musicians use imagery for practice and memorization; **mental practice** produces measurable motor and performance gains.

?recall Which areas are active during musical imagery?
= Secondary auditory cortex (superior temporal gyrus), with SMA and frontal regions; primary auditory cortex is usually not strongly engaged.

?explain What does mental transposition of melodies tell us about the dorsal stream?
= Transposing an imagined melody engages the intraparietal sulcus, the same area used for mental rotation, suggesting the dorsal stream performs abstract transformations on sound representations.

# The musician's brain and training plasticity {#musician-brain}
group: plasticity
tags: plasticity, expertise
source: oxhmp3
requires: auditory-motor, neuroscience-4/critical-periods

Oxford Handbook ch. "Music training and nonmusical abilities" and Zatorre/Penhune's work:
- **Structural differences**: musicians have larger/more responsive auditory cortex, more grey matter in motor and auditory regions, larger anterior corpus callosum (bimanual coordination), enlarged hand representation in motor cortex (string players' left hand; Elbert 1995).
- **Early training**: starting **before age 7** is linked to larger effects (Penhune's "sensitive period" studies: early-trained musicians perform better on rhythm synchronization and have differences in the corpus callosum and ventral premotor cortex, even matched for total practice).
- **Causality**: longitudinal studies (Hyde et al. 2009: 15 months of keyboard lessons in children changed motor and auditory areas) show training causes some differences; others reflect predispositions (Zatorre's work on pre-existing auditory cortex features predicting learning speed).
- **Transfer**: enhanced speech-in-noise perception and auditory working memory; effects on general IQ and academic skills are small or absent when well controlled (meta-analyses, Sala & Gobet).

?explain How can we tell training causes brain differences in musicians rather than reflecting who chooses music?
= Longitudinal randomized or prospective studies (e.g. Hyde et al. 2009) show changes after training begins; pre-training brain measures that predict learning reveal predispositions too.

?recall What did Penhune's studies show about early training?
= Musicians who began before about age 7 outperform later starters with equal practice on rhythm tasks and show distinct white-matter and premotor differences, suggesting a sensitive period.

# Congenital amusia {#amusia}
group: plasticity
tags: disorders, pitch
source: zatorrebook
requires: melody-networks

- **Congenital amusia** ("tone deafness") affects ~1.5–4% of people: poor detection of out-of-key notes and pitch changes smaller than ~1 semitone, with normal hearing, intelligence and education (Peretz; Montreal Battery of Evaluation of Amusia).
- **Neural basis**: reduced right **fronto-temporal connectivity** (arcuate fasciculus; Loui, Peretz) and abnormalities in right inferior frontal gyrus and auditory cortex grey/white matter (Hyde, Zatorre & Peretz).
- **Awareness deficit**: auditory cortex registers pitch changes (MMN/N1 present) but they don't reach awareness — the problem lies in feedforward/feedback interactions with frontal cortex.
- Often heritable; speech prosody mostly spared (larger pitch cues), but subtle deficits appear (especially in tone languages).
- **Acquired amusia** after right-hemisphere stroke; **musical anhedonia** (no pleasure) is a different, reward-based condition.

?recall What network abnormality characterizes congenital amusia?
= Reduced right fronto-temporal connectivity (e.g. arcuate fasciculus) and anomalies in right inferior frontal and auditory cortex.

?explain Why is amusia called a disorder of awareness rather than of encoding?
= Auditory cortex still responds to small pitch changes (MMN/N1), but amusics can't consciously report them, implicating impaired communication with frontal regions.

# Musical reward and dopamine {#musical-reward}
group: reward
tags: reward, dopamine
source: salimpoor2011
requires: music-psych-1/music-meaning, neuroscience-5/reward-prediction-error

Zatorre's lab asked why something abstract like music is pleasurable.
- **Early imaging** (Blood & Zatorre 2001): music giving "**chills**" increased blood flow in ventral striatum, midbrain, insula, orbitofrontal cortex and decreased it in the amygdala — the reward system responds to music.
- **Salimpoor et al. (2011)**: **PET with [¹¹C]raclopride** showed **dopamine release** in the striatum when listening to self-selected chill-inducing music. fMRI in the same people showed a dissociation in time:
  - **Caudate** (dorsal striatum) during the **anticipation** phase leading up to the peak;
  - **Nucleus accumbens** (ventral striatum) at the **peak** emotional moment (chills).
- Psychophysiological markers (skin conductance, heart rate, respiration) tracked the chills.
- **Ferreri et al. (2019)**: **levodopa** increased and **risperidone** decreased pleasure and the money people were willing to spend on music — dopamine is causal, not just correlated.
- Takeaway: an aesthetic, non-biological reward engages the same mesolimbic machinery as food, sex and drugs.

?compare What did Salimpoor et al. (2011) find in the caudate versus the nucleus accumbens?
= Caudate dopamine/activity rose during anticipation before the musical peak; nucleus accumbens activity occurred at the peak experience itself.

?recall What evidence shows dopamine causes musical pleasure?
= Ferreri et al. (2019): levodopa increased and risperidone decreased musical pleasure ratings and willingness to pay.

# Valuing new music: accumbens–auditory interactions {#music-value}
group: reward
tags: reward, prediction
source: salimpoor2013
requires: musical-reward

- **Salimpoor et al. (2013, Science)**: participants heard **unfamiliar** music excerpts in an fMRI scanner and could buy them in an auction with their own money.
- **Nucleus accumbens** activity predicted how much they bid. Crucially, the **functional connectivity** between the accumbens and **auditory cortices** (superior temporal gyrus), plus amygdala, inferior frontal gyrus and vmPFC, increased with value.
- Interpretation: auditory cortex holds **templates of musical structure** learned from a lifetime of listening; the accumbens evaluates how the unfolding music meets or violates these **expectations** — reward arises from prediction, not the sounds themselves.
- Explains **individual differences**: different musical histories mean different templates and preferences.
- Links with Huron's ITPRA theory and Meyer's *Emotion and Meaning in Music* (1956): emotion from expectations delayed, fulfilled or violated.

?explain Why did connectivity between the nucleus accumbens and auditory cortex predict how much people paid for new music?
= Auditory cortex stores learned expectations about musical structure; reward value arises when the accumbens evaluates how the music fulfils or violates them, so stronger coupling marked more rewarding music.

?recall Which classic theory anticipated this expectation-based account of musical emotion?
= Leonard Meyer's *Emotion and Meaning in Music* (1956) — and Huron's later ITPRA theory of expectation.

# Predictive coding, surprise and pleasure {#predictive-pleasure}
group: reward
tags: prediction, learning
source: zatorrebook
requires: music-value

- **Predictive coding**: the brain generates predictions about upcoming notes and chords; mismatches yield **prediction errors** that update models.
- **Cheung et al. (2019, Current Biology)**: modelled 80,000 pop-song chords with a statistical learning model; pleasure depended on an **interaction of uncertainty and surprise** — high pleasure for surprising chords in predictable contexts and for expected chords in uncertain contexts; the amygdala, hippocampus and auditory cortex tracked this interaction.
- **Reward prediction errors in music**: Gold et al. (2019) showed musical RPEs drive ventral striatum activity and support **learning** (music as a reinforcer: people learn choices that led to pleasant music).
- **Zatorre's synthesis** (*From Perception to Pleasure*): pleasure emerges from the interplay of **cortical predictive systems** (auditory–frontal loops that model structure) and **subcortical reward systems** that value prediction errors, plus **top-down control** (dlPFC; TMS studies by Mas-Herrero et al. 2018 show exciting left dlPFC enhances musical pleasure, inhibiting it reduces it).
- Explains why familiarity and novelty both matter (inverted-U preference with exposure).

?recall What did Cheung et al. (2019) find about chord pleasure?
= Pleasure depended on an interaction: surprising chords were pleasant when the context was predictable, and expected chords were pleasant when the context was uncertain.

?explain How did TMS studies show top-down control of musical reward?
= Exciting the left dorsolateral prefrontal cortex increased musical pleasure, willingness to pay and striatal responses, while inhibiting it decreased them (Mas-Herrero et al. 2018).

# Musical anhedonia {#musical-anhedonia}
group: reward
tags: reward, individual differences
source: zatorrebook
requires: music-value

- **Specific musical anhedonia** (Mas-Herrero, Zatorre, Rodriguez-Fornells, Marco-Pallarés 2014): healthy people (~3–5%) who get **no pleasure from music** yet respond normally to **monetary rewards** and can perceive music and recognize its emotions.
- Measured with the **Barcelona Music Reward Questionnaire (BMRQ)**: five facets — musical seeking, emotion evocation, mood regulation, sensory-motor, social reward.
- **Neural basis**: reduced **functional connectivity** between **right auditory cortex and nucleus accumbens** during music (Martínez-Molina et al. 2016) and reduced white-matter connectivity along this pathway (Loui et al. 2017 case study).
- Evidence that musical pleasure depends on **specific connections** between perceptual and reward systems, not on a global reward deficit.
- Contrast: **musical hyperhedonia** (very high BMRQ) shows stronger connectivity.

?compare Musical anhedonia versus amusia?
= Musical anhedonia is a lack of pleasure from music despite normal perception (auditory–reward disconnection); amusia is a perceptual deficit in pitch processing, often with intact enjoyment.

?recall Which questionnaire measures individual differences in music reward?
= The Barcelona Music Reward Questionnaire (BMRQ).

# The neuroscience of improvisation {#improvisation-neuro}
group: creativity
tags: improvisation, creativity
source: limb
requires: auditory-motor, neuroscience-5/default-mode-network

Miranda's *Handbook of AI for Music* ch. 5 (Loui: neuroscience of musical improvisation), the Oxford Handbook ch. "Musical improvisation", and Berkowitz's *The Improvising Mind* in your library.
- **Limb & Braun (2008)**: jazz pianists improvising in fMRI showed **deactivation of dorsolateral prefrontal** (self-monitoring) and lateral orbitofrontal cortex with **activation of medial prefrontal** (self-expression, DMN-related) — a state of reduced self-censorship.
- **Interactive improvisation** ("trading fours", Donnay et al. 2014) recruits language areas (Broca's), treating musical exchange like conversation.
- **Network view**: creativity arises from cooperation between the **default mode network** (idea generation), **executive control network** (evaluation) and **salience network** (switching) (Beaty et al.).
- **Expertise effects**: experienced improvisers show more efficient, less effortful network patterns; **flow** states.
- **Berkowitz**: improvisation draws on learned vocabularies and rules — procedural knowledge of formulas recombined in real time, like language production.
- **EEG/fNIRS** methods allow studying improvisation in natural, interactive settings (and hyperscanning between players).

?recall What did Limb & Braun (2008) find in improvising jazz pianists?
= Deactivation of dorsolateral prefrontal cortex (self-monitoring) and activation of medial prefrontal cortex (self-expression), suggesting reduced inhibition during spontaneous creation.

?explain Which large-scale networks interact during musical creativity?
= The default mode network generates ideas, the executive control network evaluates and shapes them, and the salience network switches between the two.

# Emotion networks in music {#music-emotion-brain}
group: emotion
tags: emotion
source: oxhmp3
requires: musical-reward, neuroscience-3/emotion

- **Koelsch's** model: music modulates activity in core emotion structures — **amygdala** (dissonance, unpleasant or threatening music; also joyful music), **hippocampus** (tender, attachment-related emotions), nucleus accumbens (pleasure), orbitofrontal cortex, insula and cingulate.
- **Dissonance** activates parahippocampal gyrus and amygdala (Blood et al. 1999); pleasant consonant music engages ventral striatum.
- **Sad music paradox**: enjoyed partly through prolactin/empathy and "being moved"; aesthetic distance makes sadness pleasurable.
- **Physiology**: chills raise skin conductance and heart rate; tempo and arousal influence breathing and heart rate (entrainment).
- **Mechanisms** connect to BRECVEMA (music-psych-1) and to autonomic regulation (stress reduction, cortisol lowering in some studies).

?recall Which brain structure did Blood et al. (1999) link to unpleasant dissonance?
= The parahippocampal gyrus (with amygdala involvement); pleasant music engaged reward and orbitofrontal regions.

?explain Why can sad music be enjoyable?
= It is experienced at a safe aesthetic distance and can evoke being moved, empathy, nostalgia and possibly prolactin-related comfort, so negative perceived emotion coexists with positive felt reward.

# Development and the infant musical brain {#music-development-brain}
group: development
tags: development, infants
source: oxhmp3
requires: music-psych-1/music-universals

- **Prenatal**: hearing functions from ~25 weeks of gestation; fetuses respond to and remember music and voices heard in utero (heart-rate changes, newborn preferences).
- **Newborns** detect beat violations (Winkler et al. 2009, MMN) and show right auditory cortex responses to pitch.
- **Infants** prefer consonance in some studies, are sensitive to contour, and are "universal" listeners for metre and scales before enculturation narrows perception (~12 months).
- **Infant-directed singing** (lullabies, play songs) regulates arousal and bonding; mothers' singing reduces infant stress.
- **Childhood**: tonal knowledge (key, harmony) develops through age ~10; music training interacts with maturation (see musician brain).

?recall What evidence shows newborns perceive the beat?
= MMN-like brain responses when a downbeat is omitted from a rhythm (Winkler et al. 2009).

?explain What is perceptual narrowing in musical development?
= Young infants perceive rhythmic and scale structures of many cultures, but by about 12 months their perception tunes to their own culture's music, like phoneme narrowing in language.

# Clinical applications: music as medicine {#music-clinical}
group: clinical
tags: therapy, rehabilitation
source: oxhmp3
requires: music-clinical-base

- **Neurologic Music Therapy** (Thaut): **rhythmic auditory stimulation** for gait in Parkinson's disease and stroke; **melodic intonation therapy** for non-fluent aphasia (singing engages right-hemisphere language homologues and the arcuate fasciculus).
- **Dementia**: familiar music evokes autobiographical memories and reduces agitation; musical memory relatively preserved.
- **Pain and anxiety**: music lowers perioperative anxiety and analgesic use (meta-analyses); mechanisms include distraction, reward and opioid involvement.
- **Mood**: music therapy modestly reduces depressive symptoms; music listening regulates emotion (BMRQ mood regulation).
- **Developmental**: rhythm training for dyslexia, ADHD timing (Slater & Tate); music for autism social engagement.
- **Brain–computer interfaces for music** (Miranda): enable people with severe motor impairments to make music via EEG.
- Evidence quality varies: look for randomized trials with active controls.

?recall What is melodic intonation therapy used for?
= Non-fluent (Broca's) aphasia: patients intone phrases with rhythm and melody, recruiting right-hemisphere and preserved pathways to support speech.

?apply A Parkinson's patient shuffles and freezes when walking. What music-based intervention has evidence?
= Rhythmic auditory stimulation: walking to a metronome or music with a clear beat set near (or slightly above) their preferred cadence.

# Why music matters to the brain: synthesis {#music-clinical-base}
group: clinical
tags: synthesis
source: zatorrebook
requires: predictive-pleasure, auditory-motor

Zatorre's central argument in *From Perception to Pleasure*:
1. **Perception**: specialized auditory cortical systems (right-lateralized spectral processing, ventral and dorsal streams) build representations of pitch, melody and rhythm.
2. **Prediction**: through statistical learning, auditory–frontal loops form internal models of musical structure and constantly generate expectations.
3. **Action**: the dorsal stream couples sound to movement, giving rhythm its pull to move (groove) and supporting performance.
4. **Reward**: the striatal dopamine system values the outcomes of these predictions — anticipation (caudate), peak pleasure (nucleus accumbens) — modulated by frontal control.
5. **Individual differences** arise from different learned models and different strengths of auditory–reward connectivity (anhedonia to hyperhedonia).

This is why music can motivate, regulate emotion, bond groups and support therapy: it recruits evolutionarily old reward and motor systems through uniquely human predictive and perceptual machinery.

?explain Summarize Zatorre's account of why music is pleasurable.
= Auditory–frontal networks learn the statistics of music and predict what comes next; the dopaminergic reward system evaluates how those predictions are met or violated, producing anticipation and pleasure.

?recall Which two systems must communicate for music to be rewarding?
= Auditory cortical (perceptual/predictive) systems and the mesolimbic reward system (nucleus accumbens), as shown by connectivity studies and musical anhedonia.
