# Contributing to Pod Hopper

Thanks for helping. Small pull requests are easiest to review: one idea per pull request.

## Good ways to help

- Questions (one line each)
- Pixel art sprites
- Chiptune tracks
- New modes

## Build and test

Open `index.html` in a browser to play. `python3 main.py --self-test out.json` runs the scripted checks in headless Chrome, and `npm ci && npm test` runs the browser tests for both editions. CI runs them and the security scans on every pull request. What they check, and how to change questions: [`docs/development.md`](docs/development.md).

## Two editions

Edit only `index.html`, then run `python3 tools/brand.py` to rebuild the general edition, `index-open.html`. Both editions must keep working: the Red Hat edition shows the official logos, the general one shows none.

## House rules

- One offline file. No network calls, no tracking, no external scripts.
- Every fact is checked against the official documentation. Add the page you checked to the pull request.
- Original art, music, levels and ideas only. No characters, art or levels from other games, and nothing generated from someone else's work.
- Keyboard, touch and gamepad, light and dark modes, and Pause motion must keep working. Light mode is a palette of its own (text at least 4.5:1, never dark text on red), and Pause motion stops decoration, not the game.
- Official logos and fonts are used unaltered.

## Found a bug or a wrong answer?

[Open an issue](https://github.com/befields/pod-hopper/issues) with the browser, the device, the mode and what you expected to happen. For a quiz fact, include the documentation page that says otherwise.

## Licence

By sending a pull request you agree that your contribution is licensed under the Apache License 2.0, the same as the rest of this repository (see `LICENSE`).
