<div align="center">

<img src="docs/screenshots/crossing.webp" alt="Pod Hopper mid-game: a pixel hero in a red hat dodges outage trucks, drones and bugs on a road below a river of log and container rafts, heading for four answer gates labelled Collection, Vault, Inventory and Facts under the question What bundles Ansible roles, modules and plugins for easy sharing?" width="720">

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

A retro pixel crossing quiz with chiptune music. Hop your hero across a busy road and a river of floating logs and containers. Then jump into the gate with the right answer to a Red Hat or open source tech question. A game takes about 3 minutes, for one player, with keyboard, touch or a gamepad.

Pick **Arcade** (12 questions), **Daily Five** (the same 5 for everyone today) or **Survival** (until your first wrong answer).

## What you'll learn

- **Upstream projects:** which open source project a product is built from.
- **Red Hat products:** what RHEL, OpenShift, Ansible, Quarkus and friends are for.
- **The commands behind them:** which command does what, and what its output looks like.

The bank has 64 questions in six kinds: *Know the tech*, *Customer says*, *Upstream match*, *Then and now*, *Odd one out* and *Name that output*. After each answer the game shows a short fact, and the results screen lists the answers worth reviewing.

## 🎮 How to play

| Action | Keyboard | Touch | Gamepad |
| --- | --- | --- | --- |
| Hop | Arrow keys or WASD | On-screen pad, or swipe | D-pad or left stick |
| Start and confirm | Enter or Space | OK | A |
| Pause | P or Esc (Q quits from pause) | Pause button | Start |
| Music on/off | M | Music icon, top right | |
| Sound effects on/off | N | Sound icon, top right | |

- On the title screen, **Up/Down** picks the mode: Arcade (12 questions), Daily Five (the same 5 for everyone today) or Survival (until your first wrong answer). **Left/Right** flips between the title, the Hall of Fame and How to Play.
- Music and sound settings are remembered.

**The goal:** cross the road (traffic is a hazard), cross the river by riding the logs and containers (the water isn't safe, and some containers sink), and hop into the gate with the right answer before the 30-second crossing timer runs out. A wrong gate, a crash, the water or the timer costs a life; you start with 3. Pick up tokens for points, a clock for more time, a shield against one hit, or a hint that closes two wrong gates. Every 3 questions the level goes up and everything moves faster. All the numbers are in [`MECHANICS.md`](MECHANICS.md).

### High scores at an event

- When a game ends you see your score, the answers worth reviewing, and a name entry (type a name, or pick letters with up/down).
- Scores are saved in that browser on that device, with a top 10 for each mode.
- On the Hall of Fame screen:
  - **E** saves all scores to a `.json` file (to upload or combine later).
  - Online upload isn't available yet, so the Upload option stays hidden. When a score website exists, set `uploadUrl` near the top of `index.html` and **U** will appear.
  - **Shift+Delete twice** clears that mode's table, for a fresh start at a new event.

## 📸 Screenshots

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/title.webp" alt="The Pod Hopper title screen in the general edition: the pixel-font logo, An open source crossing quiz, the Arcade mode with 12 questions and 3 lives, and the controls, over the road and river playfield"><br><sub>The title screen: pick Arcade, Daily Five or Survival</sub></td>
    <td align="center" width="50%"><img src="docs/screenshots/all-clear.webp" alt="The All clear results screen: score 005780, 9 of 12 right answers, best streak 5, level 4, a clear bonus of 1500, and three facts worth a review about Ansible, SELinux and Quarkus"><br><sub>The results: your score and the facts worth a review</sub></td>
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

`npm test` plays both editions in headless Chrome (set `CHROME_PATH` if Chrome isn't at `/usr/bin/google-chrome`): each must load with no page errors and no network requests, respond to real key presses (choose a mode, start, hop left, right and up, pause, music and sound effects), pass every self-test step, and draw the play and results screens.

CI runs everything on every pull request: the general-edition build (and a check that the committed `index-open.html` matches it), the self-test, the browser tests, CodeQL, a dependency review and a gitleaks secret scan. An OWASP ZAP scan of the game runs on pushes to main and weekly.

### Changing questions or settings

Open `index.html` in a text editor. Near the top are:

- `GAME_CONFIG`: the number of questions, lives and the upload address.
- `QUESTIONS`: each line has a kind, the question, the right answer, three wrong answers and a short fact. Keep answers to 15 characters or fewer so they fit on a gate.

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
