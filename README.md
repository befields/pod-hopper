<div align="center">

<img src="docs/screenshots/crossing.webp" alt="Pod Hopper mid-game: a pixel hero in a red hat waits on the pavement below a road of outage trucks, data packets, drones and bugs and a river of log and container rafts, heading for four answer gates labelled Vault, Facts, Inventory and Galaxy under the question Your Ansible passwords must be kept in Git, encrypted. Which Ansible feature does that?" width="720">

# Pod Hopper

**An open source crossing quiz. Hop across the road and the river, then jump into the gate with the right answer.**

[![Play in your browser](https://img.shields.io/badge/play-in_your_browser-0066cc)](https://befields.github.io/arcade-remix/#play=pod-hopper)
[![Licence: Apache-2.0](https://img.shields.io/badge/licence-Apache--2.0-blue)](LICENSE)
[![One HTML file](https://img.shields.io/badge/one-HTML_file-555)](index.html)
[![Works offline](https://img.shields.io/badge/works-offline-2e7d32)](#-run-it-build-it-check-it)
[![CI](https://github.com/befields/pod-hopper/actions/workflows/ci.yml/badge.svg)](https://github.com/befields/pod-hopper/actions/workflows/ci.yml)
[![CodeQL](https://github.com/befields/pod-hopper/actions/workflows/codeql.yml/badge.svg)](https://github.com/befields/pod-hopper/actions/workflows/codeql.yml)
[![Security](https://github.com/befields/pod-hopper/actions/workflows/security.yml/badge.svg)](https://github.com/befields/pod-hopper/actions/workflows/security.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/befields/pod-hopper/badge)](https://scorecard.dev/viewer/?uri=github.com/befields/pod-hopper)

### [▶ Play now](https://befields.github.io/arcade-remix/#play=pod-hopper)

</div>

## What it is

A retro pixel crossing quiz with chiptune music. Hop your hero across a busy road and a river of floating logs and containers. Then jump into the gate with the right answer to a Red Hat or open source tech question. A round takes about 5 minutes, for one player, with keyboard, touch or a gamepad.

Pick **Arcade** (12 questions), **Daily Five** (the same 5 for everyone today) or **Survival** (until your third wrong answer).

New to Red Hat tech? Start with [Cluster Crossing](https://github.com/befields/cluster-crossing), the beginner tier of this quiz. Pod Hopper asks the applied questions.

## What you'll learn

You'll learn to:

- **pick the right tool or product** for a job or a customer problem,
- **name the open source project** behind a product, and
- **tell which command printed** a line of output.

The game has four levels, and each one opens with a card that says what it teaches:

| Level | Name | You'll learn to |
| --- | --- | --- |
| 1 | What it's for | Pick the right tool for a job: containers, RHEL, Kubernetes, Ansible. Say why the other choices do not fit. |
| 2 | Where it comes from | Name the open source project behind a Red Hat product. Know the new name of a renamed product. |
| 3 | Read the output | Tell which command printed a line of output. Know what to run to check a service, a pod, the disk or the clock. |
| 4 | The customer says | Match a customer's problem to the Red Hat product that solves it. Spot the odd one out in a product family. |

The bank has 64 questions, 16 per level; half of them are applied (*Customer says*, *Name that output*, *Odd one out*). After every answer, play stops and a large fact card says why, with a docs or man page to try; after a wrong answer it also says what your pick really is. A missed question comes back later in the same run for a second try. The end screen, win, lose or quit, lists what you can now do, every miss with your pick, the answer and why, and where to go next. Every fact has a source in [`docs/facts.md`](docs/facts.md).

## 🎮 How to play

| Action | Keyboard | Touch | Gamepad |
| --- | --- | --- | --- |
| Hop | Arrow keys or WASD | On-screen pad, or swipe | D-pad or left stick |
| Start and confirm | Enter or Space | OK | A |
| Pause | P or Esc (Q quits from pause) | Pause button | Start |
| Music on/off | M | Music icon, top right | |
| Sound effects on/off | N | Sound icon, top right | |

- On the title screen, **Up/Down** picks the mode: Arcade (12 questions), Daily Five (the same 5 for everyone today) or Survival (until your first wrong answer). **Left/Right** flips between the title, the Hall of Fame and How to Play.
- **P** pauses; from pause, **H** (or left/right) shows How to play, and **Q** ends the run on the review screen.
- Music and sound settings are remembered.

**The goal:** cross the road (traffic is a hazard), cross the river by riding the logs and containers (the water isn't safe, and some containers sink), and hop into the gate with the right answer before the 30-second crossing timer runs out. A crash, the water or the timer costs a life; you start with 3. A wrong gate costs 100 points instead, and that question comes back later. Pick up tokens for points, a clock for more time, a shield against one hit, or a hint that closes one wrong gate. Every 3 questions the level goes up and everything moves faster. All the numbers are in [`MECHANICS.md`](MECHANICS.md).

### High scores at an event

- When a game ends you see your score, your rating, what you can now do, the review pages (left/right) and a name entry (type a name, or pick letters with up/down).
- Scores are saved in that browser on that device, with a top 10 for each mode.
- On the Hall of Fame screen:
  - **E** saves all scores to a `.json` file (to upload or combine later).
  - Online upload isn't available yet, so the Upload option stays hidden. When a score website exists, set `uploadUrl` near the top of `index.html` and **U** will appear.
  - **Shift+Delete twice** clears that mode's table, for a fresh start at a new event.

## 📸 Screenshots

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/title.webp" alt="The Pod Hopper title screen in the general edition: the pixel-font logo, An open source crossing quiz, what you will learn in three lines (pick the right tool or product, name the open source project behind a product, tell which command printed a line of output), the Arcade mode with 12 questions and 3 lives, and the controls"><br><sub>The title screen says what you'll learn</sub></td>
    <td align="center" width="50%"><img src="docs/screenshots/fact-card.webp" alt="The fact card after a wrong answer: Not quite, minus 100. You picked Buildah, which builds OCI container images with no daemon. Answer: Skopeo. skopeo copy moves an image straight from registry to registry, and skopeo inspect reads a remote image without pulling it. Go deeper: man skopeo-copy. This question comes back later for a second try."><br><sub>Every answer stops play for a fact card: your pick, the answer, why, and where to read more</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/all-clear.webp" alt="The All clear end screen: score 005780, 9 of 12 right first time (75%), rating Pro, a clear bonus of 1500, three You can now lines naming the tools, upstreams and commands from the run, and next steps: Operator Force or $ exit 0, Cluster Crossing as the beginner tier, and docs.redhat.com"><br><sub>The end screen: what you can now do and where to go next</sub></td>
    <td align="center" width="50%"><img src="docs/screenshots/review.webp" alt="A review page: two missed questions, each with the question, your pick and what it really is, the answer, why, the docs page, and how the second try went"><br><sub>The review: every miss, with the answer and why</sub></td>
  </tr>
</table>

## Two editions

- `index.html` is the Red Hat edition: the title and name-entry screens show the official Red Hat logo, unaltered.
- `index-open.html` is the general edition: the same game with the game's own pixel-font name in place of the logo. The hero keeps its red hat, and quiz questions about Red Hat products stay.
- Edit only `index.html`, then run `python3 tools/brand.py` to rebuild `index-open.html`. `python3 tools/brand.py --check` tells you if it is out of date.

The screenshots above are from the general edition.

## 🛠 Run it, build it, check it

**Play it anywhere:**

- The whole game is **one file: `index.html`**. Copy it to a laptop, kiosk or USB stick and double-click it. It opens in any modern browser (Chrome, Edge, Firefox, Safari) and needs no internet.
- To put it on a website later, upload the same file.

**Rebuild the general edition** after editing `index.html`:

```bash
python3 tools/brand.py           # writes index-open.html
python3 tools/brand.py --check   # fails if index-open.html is out of date
```

**Checks:** these run the game in a headless Chrome.

```bash
python3 main.py --self-test out.json   # scripted checks (move, act, HUD), results as JSON
python3 main.py --screenshot out.png   # a screenshot of the game
python3 main.py                        # opens the game in your browser
npm ci && npm test                     # browser tests for both editions
```

`npm test` plays both editions in headless Chrome (set `CHROME_PATH` if Chrome isn't at `/usr/bin/google-chrome`): each must load with no page errors and no network requests, respond to real key presses (choose a mode, start on the level card, hop left, right and up, pause, How to play from pause, music and sound effects, Q to the end screen and its review page), pass every self-test step, and draw the play and results screens.

The self-test also checks the learning rules: every question fits its gates, has a gloss for every choice and never contains its own answer; picking gates by position, label length or matching words never reaches a passing rating (a full Arcade run played that way); a level card holds play; a wrong gate costs no life, the fact card holds for 5 s with the road stopped, and the question comes back; and the end screen teaches after losing every life before answering, after Q from pause, and after a Survival run.

CI runs everything on every pull request: the general-edition build (and a check that the committed `index-open.html` matches it), the self-test, the browser tests, CodeQL, a dependency review and a gitleaks secret scan. An OWASP ZAP scan of the game runs on pushes to main and weekly.

### Changing questions or settings

Open `index.html` in a text editor. Near the top are:

- `GAME_CONFIG`: the number of questions, lives and the upload address.
- `QUESTIONS`: each line has a level, a kind, the question, the right answer, three wrong answers, a short fact and a docs or man page. A gate label is one or two lines of up to 15 characters. Every label also needs a line in `GLOSS`, and every fact a source in `docs/facts.md`. The self-test checks these.

## How it's made

Plain HTML, CSS and JavaScript in one file, with no libraries. The art is drawn in code on a 640 × 376 canvas scaled up with sharp pixels, the 5×7 pixel font is the game's own, and the two chiptune loops and all the sound effects are played live by the browser's Web Audio synthesizer. Scores live in the browser's local storage.

| Path | What |
| --- | --- |
| `index.html` | The Red Hat edition: the whole game (edit this one) |
| `index-open.html` | The general edition, built from `index.html` by `tools/brand.py`; don't edit it by hand |
| `tools/brand.py` | Writes `index-open.html`; `--check` says if it is out of date |
| `main.py` | Opens the game, or runs the headless self-test and screenshot |
| `package.json`, `tests/browser.cjs` | The pinned test tools and the headless browser tests |
| `.github/workflows/` | CI, CodeQL, security scans and OpenSSF Scorecard |
| `MECHANICS.md`, `mechanics.json` | Every gameplay value (speeds, timers, scoring, pickups) and the constant that holds it |
| `docs/facts.md` | The source and date checked for every fact the game shows |
| `CREDITS.md` | Credits and the licence exceptions |
| `docs/screenshots/` | The screenshots in this README |

## 🤝 Contribute

Pull requests are welcome; small ones with one idea each are easiest to review. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) first for the house rules (one offline file, every fact checked against the official documentation, original work only, both editions kept working).

**Help wanted:**

- Questions (one line each)
- Pixel art sprites
- Chiptune tracks
- New modes

**Found a bug or a wrong answer?** [Open an issue](https://github.com/befields/pod-hopper/issues) with the browser, the device, the mode and what you expected to happen. For a quiz fact, include the documentation page that says otherwise.

## Part of the Red Hat Arcade Remix

Pod Hopper is one of the games in the [Red Hat Arcade Remix](https://befields.github.io/arcade-remix/), a collection of small open source games about Red Hat and open source technology that you can play in the browser. The arcade's source is at [github.com/befields/arcade-remix](https://github.com/befields/arcade-remix).

## Licence

Apache License 2.0 for the code and original content (see `LICENSE`); the exceptions are listed in `CREDITS.md`. Not covered by it, and keeping its own terms:

- the official Red Hat logo shown on the title and name-entry screens (a Red Hat trademark).

Product and project names in the quiz (RHEL, OpenShift, Ansible, Podman and so on) are used only as quiz text and belong to their owners. To help, see `CONTRIBUTING.md`.
