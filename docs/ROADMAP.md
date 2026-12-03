# Roadmap

Roughly in order of value. Expect this to change as we iterate.

## Near term
- [ ] **Native storage + backups**: move from WebView localStorage to Capacitor
      Preferences/SQLite, and add a share-sheet export (file downloads don't work
      inside the Android WebView).
- [ ] **App icon and splash screen** (`@capacitor/assets`), then commit `android/`.
- [ ] **Daily reminder notification** (Capacitor Local Notifications).
- [ ] **Delayed hidden checks**: occasionally quiz a "kept" item with an unseen variant, as an honest retention measure.
- [ ] **More content**: expand each deck; add OSSU Core programming (SPD, Programming Languages), Networks, Databases, Security.

## Learning engine
- [ ] Fit the memory model to the personal review log (start with per-user FSRS-style parameter fitting, then compare with HLR).
- [ ] Per-topic expertise estimate → fade worked examples into completion problems, then into free generation (expertise reversal).
- [ ] Workload controls: time budget per day, overdue backlog smoothing, topic priority × risk triage (partly in place).
- [ ] Confusable detection from embeddings to drive interleaving and auto-generated `compare` prompts.
- [ ] Skill / procedural items (coding katas, proof practice) with maintenance scheduling.

## Content tooling
- [ ] In-app deck import (paste or open a `.md` deck; the parser already runs in the browser).
- [ ] LLM-assisted card drafting from a source (syllabus, paper, lecture notes) with mandatory human review.
- [ ] Per-concept "open source" button that jumps to the exact lecture or section.

## Research hooks
- [ ] Export the review log as CSV for analysis.
- [ ] Optional A/B toggles (e.g., pretest on/off, interleaving on/off) logged per item, to run self-experiments.
