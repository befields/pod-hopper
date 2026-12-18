<div align="center">

<img src="docs/screenshots/title.webp" alt="Pod Hopper title screen, Red Hat edition: the red pixel-font logo over the road and river, An open source crossing quiz, what you'll learn in three lines, the Arcade mode with 12 questions and 3 lives, the controls, and the Red Hat logo" width="800">

# Pod Hopper

**An open source crossing quiz. Hop across the road and the river, then jump into the gate with the right answer.**

[![Play in your browser](https://img.shields.io/badge/play-in_your_browser-0066cc)](https://befields.github.io/arcade-remix/#play=pod-hopper)
[![Licence: Apache-2.0](https://img.shields.io/badge/licence-Apache--2.0-blue)](LICENSE)
[![One HTML file](https://img.shields.io/badge/one-HTML_file-555)](index.html)
[![Works offline](https://img.shields.io/badge/works-offline-2e7d32)](#run-build-test)

### [▶ Play now](https://befields.github.io/arcade-remix/#play=pod-hopper)

</div>

## What it is

A retro pixel crossing quiz with chiptune music. Dodge outage trucks, ride log and container rafts, and hop into the gate that answers a Red Hat or open source question. Pick the wrong one and a fact card tells you why, and the question comes back for a second try. New to Red Hat tech? Start with [Cluster Crossing](https://github.com/befields/cluster-crossing), the beginner tier.

## What you'll learn

- **Pick the right tool or product** for a job or a customer problem.
- **Name the open source project** behind a product, and a renamed product's new name.
- **Tell which command printed** a line of output.
- **Match a customer's problem** to the Red Hat product that solves it.

Four levels, 64 questions, and every fact has a source in [`docs/facts.md`](docs/facts.md).

## How to play

| Do this | Keyboard | Touch | Gamepad |
| --- | --- | --- | --- |
| Hop | Arrow keys or WASD | On-screen pad, or swipe | D-pad or left stick |
| Start and confirm | Enter or Space | OK | A |
| Pause (Q quits from pause) | P or Esc | Pause button | Start |
| Music, sound effects | M, N | Icons, top right; buttons on the title and pause screens | |
| Light or dark | L | LIGHT MODE button on the title and pause screens | Select (View or Back) |
| Pause motion | R | PAUSE MOTION button on the title and pause screens | Y (triangle) |

**The goal:** cross the road and the river and hop into the right gate before the 30-second timer runs out. A crash, the water or the timer costs a life; a wrong gate costs 100 points. **Modes:** Arcade (12 questions), Daily Five (the same 5 for everyone today) and Survival (until your third wrong answer). Dark is the default; light mode and Pause motion follow your system settings until you pick, and are remembered. Full rules and event high scores: [`docs/playing.md`](docs/playing.md); every number: [`MECHANICS.md`](MECHANICS.md).

**Demo:** leave the title alone for 20 seconds and the game plays itself for about 36 seconds: it hops clear of the trucks, rides the logs and containers, and goes into the gate with the right answer, fact cards and all, then the title comes back. Any key, click, tap or gamepad button ends it (that press does nothing else). It saves nothing, makes no sound, and never starts by itself with reduced motion on (your system's setting, or Pause motion). `index.html?demo=1` starts it after 2 seconds and loops it; `&label=0` hides the DEMO label.

## Screenshots

<table>
  <tr>
    <td align="center" width="33%"><img src="docs/screenshots/gameplay.webp" alt="Mid-game: the pixel hero in a red hat waits below a road of outage trucks, packets, drones and bugs and a river of log and container rafts, heading for four gates labelled Vault, Facts, Inventory and Galaxy under the question Your Ansible passwords must be kept in Git, encrypted. Which Ansible feature does that?"><br><sub>Cross, then pick your gate</sub></td>
    <td align="center" width="33%"><img src="docs/screenshots/learning.webp" alt="The fact card after a wrong answer: Not quite, minus 100. You picked Buildah, which builds OCI container images with no daemon. Answer: Skopeo, which copies an image from registry to registry without pulling it. Go deeper: man skopeo-copy. This question comes back later for a second try."><br><sub>Every answer stops for a fact card</sub></td>
    <td align="center" width="33%"><img src="docs/screenshots/results.webp" alt="The All clear end screen: score 005780, 9 of 12 right first time, rating Pro, three You can now lines naming the tools, upstreams and commands from the run, the next steps, and a review of the 3 misses"><br><sub>The end screen: what you can now do</sub></td>
  </tr>
</table>

## Editions

The Red Hat edition (`index.html`) shows the official Red Hat logo; the general edition (`index-open.html`) has none. The hero keeps its red hat, and the questions about Red Hat products stay in both.

## Run, build, test

The whole game is one file: open `index.html` in any modern browser, no internet needed. To change it, edit `index.html` and rebuild the general edition:

```bash
python3 tools/brand.py                 # index.html → index-open.html (--check: is it out of date?)
python3 main.py --self-test out.json   # scripted checks in headless Chrome, results as JSON
npm ci && npm test                     # browser tests for both editions
python3 main.py                        # opens the game in your browser
```

Changing questions, what the tests check and the repo layout: [`docs/development.md`](docs/development.md). To help, read [`CONTRIBUTING.md`](CONTRIBUTING.md); to report a security problem, see [`SECURITY.md`](SECURITY.md).

## Part of the Arcade Remix

One of the games in the [Red Hat Arcade Remix](https://befields.github.io/arcade-remix/): small open source games about Red Hat and open source tech that you play in the browser.

## Credits and license

Created by Benny Fields, with the help of AI tools.

Apache License 2.0 for the code and original content (see [`LICENSE`](LICENSE)). The code, pixel art, the 5×7 pixel font, the chiptune music and the sound effects were all made for this game. These keep their own terms (details in [`CREDITS.md`](CREDITS.md)):

- the official Red Hat logo on the title and name-entry screens (a Red Hat trademark), in the Red Hat edition only.

Product and project names in the quiz (RHEL, OpenShift, Ansible, Podman and so on) are used only as quiz text and belong to their owners.
