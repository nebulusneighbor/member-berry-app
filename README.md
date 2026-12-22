# Member Berry 🫐

A study app for **learning** new topics and then **keeping** them, built directly on
the learning-science evidence for spaced retrieval practice. It started with computer
science from the [OSSU curriculum](https://github.com/ossu/computer-science) plus
modern machine learning, and now covers the sciences, mathematics, statistics,
premedical subjects, first aid, AI and neural networks, signal processing, music neuroscience, mathematics and technology, conversational Spanish and Hebrew, and advanced English,
each split into graded levels.

It runs as an installable web app (PWA) and is packaged as an **Android APK** by CI.
The app icon is a blueberry (`resources/blueberry.svg`; `scripts/make-icons.sh`
renders the web and Android launcher icons).

| Subject | Levels | Concepts |
|---|---|---|
| Computer Science (OSSU + modern ML) | Intro CS, Systems & OS, DSA, Math for CS, ML & Modern Architectures | 95 |
| Mathematics | 1 Algebra & Trig · 2 Calculus 1 · 3 Calculus 2 · 4 Multivariable & ODEs · 5 Probability & Statistics · 6 Proof & Higher Maths | 114 |
| Statistics | 1 Applied statistics & choosing tests · 2 Experimental design · 3 Study designs & their methods | 52 |
| Linear Algebra | 1 Vectors & systems · 2 Vector spaces & eigenvalues · 3 Spectral theory & applications | 42 |
| Biology | 1 Foundations · 2 Cell & molecular · 3 Genetics, evolution & ecology | 67 |
| Chemistry | 1 Atoms & bonds · 2 Equilibrium & energy · 3 Organic & biochemistry | 59 |
| Physics | 1 Mechanics · 2 Waves, heat, E&M · 3 Modern physics | 53 |
| Physiology | 1 Cells, nerves & muscle · 2 Heart, lungs & kidneys · 3 Digestion, hormones & integration | 47 |
| Neuroscience | 1 Cellular & molecular · 2 Neuroanatomy (**3D brain atlas**) · 3 Sensory & motor · 4 Cognitive & clinical · 5 Molecular signalling & development · 6 Regulation, cognition & lifespan · 7 Measuring the brain (EEG & fNIRS) | 118 |
| Medicine | 1 Foundations · 2 Common diseases by system · 3 Acute care & specialties | 50 |
| First Aid | 1 Assessment, CPR & choking · 2 Injuries & emergencies · 3 Environmental & wilderness · 4 Infant & child | 55 |
| AI & Neural Networks | 1 Foundations of intelligent systems · 2 Neural network fundamentals · 3 Deep networks for vision, sequences & language · 4 Transformers, generative models & modern AI | 54 |
| Music Neuroscience & Psychology | 1 Perception & cognition · 2 Development, learning & performance · 3 The musical brain (perception to pleasure) | 41 |
| Music Technology & AI | 1 Music information retrieval & audio processing (Müller) | 10 |
| Signal Processing | 1 Signals & systems · 2 Digital signal processing in practice | 28 |
| Mathematics of Music | 1 Acoustics, harmonics & tuning · 2 Mathematical music theory | 26 |
| Spanish | A1 · A2 · B1 · B2 (tap bold Spanish to hear it) | 57 |
| Hebrew | A1 · A2 · B1 · B2 (Hebrew script + transliteration, tap to hear) | 51 |
| English Vocabulary | 1 Roots & academic words · 2 Precision & usage · 3 Sophisticated & literary | 36 |
| English Grammar | 1 Core mechanics · 2 Sentence craft · 3 Style, punctuation & usage | 36 |

Decks are grouped by subject on the Today page. **New decks start paused**: switch one
on with its toggle, or set a goal on it, and it joins your sessions. Levels unlock in
order because later levels list earlier concepts as prerequisites. Medicine and First
Aid are study material, not medical advice or a substitute for certified training.

Each concept has a short lesson, links back to the course or book it comes from, and
several prompt variants (`pretest`, `recall`, `explain`, `apply`, `compare`). Lessons
can include tables, **pronunciation** (in language decks, tap a bold word to hear it),
**pictures** (public-domain Gray's Anatomy plates, generated calculus plots)
and **interactive 3D**: a schematic brain you can rotate, X-ray, cut at the midline and
quiz yourself on (`#/atlas`), and solids of revolution with a draggable disk, washer or
shell slice. Tap any concept on a topic page to reread its lesson.

## How a session works

1. **Pretest** — guess before you're taught (errorful generation primes learning).
2. **Learn** — a short explanation or worked example, with a link to the source.
3. **Recall to criterion** — a few cards later you recall it; misses come back in the same session.
4. **Successive relearning** — an item stays in *learning* until you've recalled it
   correctly on 3 separate days (gaps capped at 1d → 3d → 7d).
5. **Maintenance** — then a memory model schedules each review for when predicted
   recall drops to your target (default 90%), rotating question variants.

Sessions **interleave** topics and avoid back-to-back items from the same deck or
group of confusable concepts. Decks can have a **deadline**, which shortens gaps
following Cepeda et al. (2008). The **Progress** tab shows a calibration table:
predicted recall vs. what actually happened. See [docs/LEARNING_SCIENCE.md](docs/LEARNING_SCIENCE.md)
for the research behind each feature.

**Study this topic only** (on a topic page) always works. If nothing there is due, it
goes ahead of schedule: early reviews, weakest memory first, plus up to 3 new concepts.

## Goals, pace and accountability

The **Today** page works out what you need from what you've done recently:

- **Daily and weekly targets**: cards per day and study days per week, a goal streak,
  and a week strip showing which days you hit the target.
- **Topic goals**: "learn" (see every concept) or "master" (every concept kept) a topic
  by a date. Each goal shows where linear pace says you should be today, your recent
  pace and a projected finish date. Sessions put goal topics' new concepts first,
  raise the daily new-concept allowance when a goal needs it, and pull in
  prerequisites from other topics (e.g. Calculus 1 before Calculus 2).
- **Nudges**: a missed daily target, days off in a row, a weekly target slipping out of reach,
  a goal falling behind, a review backlog pausing new learning.
- **Focus**: weak spots (recent misses, "hard" grades, fading recall) with a one-tap
  drill, plus concepts learned in the last three days.
- **Weekly check-in**: rate last week and write what got in the way. A when-and-where
  study plan and your "why" are shown back to you.

## Test: benchmark what you know

The **Test** tab checks a topic (or a whole subject) and sorts it by how well you know it.
Before each answer is shown you say how sure you are (Guessing / Unsure / Sure), then
how you did (Missed / Partly / Got it). Keys 1–3 work for both.

- **Benchmark**: a representative sample, with weak, middling and strong concepts in equal
  measure, so scores can be compared over time. It uses explain/apply/compare variants
  where a concept has them. It shows your score next to what the memory model expected,
  and how often "sure" was right. Optional **placement** mixes in concepts you haven't
  studied. Ones you get right and are sure of go straight into review.
- **In-depth set**: concepts flagged by earlier tests (until a clean review clears the flag),
  then the weakest by predicted recall, with the lesson open after each answer.
- **Spacing check**: strong concepts checked early, so the ones you're sure of are pushed out.

Every answer is a real review: missed → Again, partly or guessed → Hard, right but unsure →
Good, right and sure → Easy. Results list **review in depth** and **more space** (with
each concept's old → new review gap), and offer a one-tap drill of the in-depth set.

## Study time and understanding

The app logs **active study time** per topic: it counts only while the app is visible
and you've touched it in the last two minutes, and credits the topic on screen (the
current card's deck in a session, or the deck or concept page). Time from before
tracking began is estimated from the gaps between your answers.

**Progress** shows a stacked chart of time per day (7 or 30 days) or per week (90 days)
by subject (tap a bar for its breakdown), then a table of subjects with time spent and
a **best-guess understanding**:

- **Recallable now**: the share of the subject you'd likely recall today, from the
  memory model, scaled by how your actual answers on that topic compare with its
  predictions (if you get fewer right than it expects, the estimate goes down).
- Recall of what you've met, concepts met and kept, first-try accuracy over 30 days,
  how long your memories typically last, and how much evidence the guess rests on.
- A level (just begun, developing, solid, strong) and a **refresher** verdict (soon or
  now) with reasons: concepts fading or repeatedly missed, a long break, low accuracy,
  or a topic goal behind pace or close to its date. One tap drills those concepts, with
  a time estimate based on your own pace. With a goal, it also estimates the study time
  left and the minutes per day needed.

Each topic page shows the same breakdown, Today suggests the most urgent refreshers,
and Claude's coach (and the MCP `get_study_progress` tool) sees the time and
understanding summary too.

## Ask Claude

After revealing an answer (or on any concept page), **Ask Claude** opens a chat that
sees the lesson, the question, the answer, what you typed and the lecture links. It
can check your answer, explain why, go deeper or quiz you. **Talk through my progress**
gives Claude your goals and last two weeks so it can coach you and help re-plan.

The chat stays open while you study: move to the next card (or back) and it switches to
that card's own conversation, with each card keeping its thread and a reply that is still
streaming finishing in the background. **📌 Pin** keeps one conversation while you move
around; **▾** shrinks it to a bar so you can read the card.

## Moving around a session

**← Back / Forward →** (or the arrow keys) step through the cards you've already done
this session, read-only: the question, what you typed, the answer, the grade you gave
and the lesson. **🕘 Reviewed** lists them; tap one to jump to it. The end-of-session
summary lists everything too, and **Progress → What I've reviewed** shows the last two
weeks by day, each linking to its concept page.

Two ways to connect (Settings → Claude):

- **Claude Code on this computer** (no key): a small local bridge passes each chat to
  the Claude Code CLI in headless mode (`claude -p`), so it uses the login you already
  have there, such as a Google sign-in to your Claude plan. Install it as a systemd
  user service with `scripts/install-bridge.sh` (`--uninstall` removes it), or run it
  once with `npm run bridge`. It also serves the app at `http://127.0.0.1:8787/`,
  passed through from GitHub Pages so it stays current, and the installer points the
  desktop launcher there. Browsers block public websites from calling localhost, so
  open the app from that address. It listens only on `127.0.0.1`, and chat requests
  are accepted only from the app's own pages. Claude runs with every tool and MCP server turned off,
  so it can only talk. Chats are saved as Claude Code sessions in
  `~/.local/share/member-berry/bridge`, so `cd` there and run `claude --resume` to
  continue one in the terminal. The bridge isn't reachable from your phone.
- **API key** (works anywhere): your own Anthropic API key, created in the Claude
  Console. It's stored only on that device, is never in backups, and is sent only to
  `api.anthropic.com`. If a safety classifier declines, the API's server-side
  fallback retries the request on another model.

**Study alongside a terminal Claude Code session (MCP).** With the bridge running and
the app open at `http://127.0.0.1:8787/`, the app publishes what's on screen, and an MCP
server lets any `claude` session see it and reply into the app:

```sh
claude mcp add --scope user member-berry -- node "$PWD/scripts/member-berry-mcp.mjs"
```

Tools: `get_current_screen` (the card, your typed answer, and the answer and lesson
only after you reveal it), `get_study_progress` (goals, pace, weak spots),
`find_concept` (lessons and lecture links), and `send_to_app` (a note that pops up on
your screen). Ask "what am I stuck on?" in the terminal while you study.

"Auto" uses the bridge when it's running and the key otherwise. Choose the model
(Opus 5.5 by default) and thinking effort in Settings.

## Lecture material

Every concept links to its source course. After a review you can reopen the lesson
inline and follow the lecture links. On any topic or concept page you can add your own
links, such as slides, recordings or notes. Links are part of your backup.

## Get it on your phone

- **APK**: every push to `main` builds `MemberBerry.apk` and attaches it to the
  [`latest` release](../../releases/tag/latest). Download it on the phone and open it.
  Set up a signing key once so updates keep your progress: [docs/ANDROID.md](docs/ANDROID.md).
- **Web / PWA**: every push to `main` deploys to
  <https://nebulusneighbor.github.io/member-berry-app/>. Open it in Chrome and choose
  "Add to Home screen" (phone) or "Install" (desktop).

## Run it on the desktop

The desktop app is the web build opened in an app window, so it updates with every
push. It checks for a new deploy when focused and reloads into it between sessions.
On Omarchy:

```sh
omarchy-webapp-install "Member Berry" https://nebulusneighbor.github.io/member-berry-app/ web/icons/icon-512.png
```

On other systems, open the URL in Chrome or Edge and use *Install app*. Progress is
stored per device (browser storage). Use **Settings → Export** to move it between the
desktop and the phone.

## Develop

```sh
npm install
npm test           # engine + content tests (node:test)
npm run validate   # parse and cross-check all decks
npm run serve      # build and serve dist/ at http://localhost:5173
npm run android:apk  # local APK (needs Android SDK + JDK 21)
```

No framework and no bundler for the app: TypeScript compiles to native ES modules.
Vendored libraries load through an import map: three.js for the 3D viewers, and the
Anthropic SDK, which esbuild bundles once into `dist/vendor/anthropic/sdk.js`.

```
content/decks/*.md   topic decks (Markdown — see docs/CONTENT_FORMAT.md)
src/core/            engine: memory model, scheduler, session policy, goals/pace, parser, stats, storage
src/ui/              mobile-first UI (vanilla TS)
web/                 HTML shell, styles, manifest, service worker, icons
scripts/             content + web build, preview server
tests/               unit tests and real-content tests
```

## Adding a topic

Write a Markdown file in `content/decks/`, add its id to `content/order.json`, and
run `npm run validate`. The format is described in [docs/CONTENT_FORMAT.md](docs/CONTENT_FORMAT.md).

## Status

Early prototype (v0.1). The memory model uses hand-set parameters. Every review is
logged so a personal model can be fitted later. See [docs/ROADMAP.md](docs/ROADMAP.md).

Course material belongs to its authors; this repo links to it. The concept cards are
original summaries. Code is MIT-licensed.
