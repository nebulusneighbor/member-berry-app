# Member Berry 🫐

A study app for **learning** new topics and then **keeping** them, built directly on
the learning-science evidence for spaced retrieval practice. It started with computer
science from the [OSSU curriculum](https://github.com/ossu/computer-science) plus
modern machine learning, and now also covers neuroanatomy and calculus.

It runs as an installable web app (PWA) and is packaged as an **Android APK** by CI.

| Topic deck | Source material | Concepts |
|---|---|---|
| Intro CS & Programming | OSSU Intro CS (MIT 6.100L) + Missing Semester | 13 |
| Computer Systems & OS | OSSU Core systems (Nand2Tetris, OSTEP, Kurose & Ross) | 19 |
| Data Structures & Algorithms | OSSU Core theory (Roughgarden, Algorithms 1–2) | 18 |
| Math for CS | OSSU Core math (MIT 6.042J, 18.01) + linear algebra, Stat 110 | 19 |
| ML & Modern Architectures | OSSU ML Specialization + supplementary (d2l, CS224N, key papers) | 26 |
| Neuroanatomy | OpenStax A&P, Neuroscience Online, Gray's Anatomy plates + **3D brain atlas** | 26 |
| Calculus 1 | OpenStax Calculus Vol. 1, MIT 18.01SC, Paul's Notes | 21 |
| Calculus 2 | OpenStax Calculus Vol. 2, Paul's Notes, 3Blue1Brown (**3D solids of revolution**) | 23 |

Each concept has a short lesson, links back to the course or book it comes from, and
several prompt variants (`pretest`, `recall`, `explain`, `apply`, `compare`). Lessons
can include **pictures** (public-domain Gray's Anatomy plates, generated calculus plots)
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

## Ask Claude

After revealing an answer (or on any concept page), **Ask Claude** opens a chat that
sees the lesson, the question, the answer, what you typed and the lecture links. It
can check your answer, explain why, go deeper or quiz you. **Talk through my progress**
gives Claude your goals and last two weeks so it can coach you and help re-plan.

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
