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

No framework and no bundler: TypeScript compiles to native ES modules. The only
dev dependencies are TypeScript and Capacitor.

```
content/decks/*.md   topic decks (Markdown — see docs/CONTENT_FORMAT.md)
src/core/            engine: memory model, scheduler, session policy, parser, stats, storage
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
