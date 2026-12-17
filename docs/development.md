# Developing Pod Hopper

How the game is built, checked and laid out. To play, open `index.html`; the [README](../README.md) has the short version.

## Two editions

Edit only `index.html`, then rebuild the general edition:

```bash
python3 tools/brand.py           # writes index-open.html
python3 tools/brand.py --check   # fails if index-open.html is out of date
```

## Checks

These run the game in a headless Chrome.

```bash
python3 main.py --self-test out.json   # scripted checks (move, act, HUD), results as JSON
python3 main.py --screenshot out.png   # a screenshot of the game
python3 main.py                        # opens the game in your browser
npm ci && npm test                     # browser tests for both editions
```

`npm test` plays both editions in headless Chrome (set `CHROME_PATH` if Chrome isn't at `/usr/bin/google-chrome`): each must load with no page errors and no network requests, respond to real key presses (choose a mode, start on the level card, hop left, right and up, pause, How to play from pause, music and sound effects, Q to the end screen and its review page), pass every self-test step, and draw the play and results screens.

The self-test also checks the learning rules: every question fits its gates, has a gloss for every choice and never contains its own answer; picking gates by position, label length or matching words never reaches a passing rating (a full Arcade run played that way); a level card holds play; a wrong gate costs no life, the fact card holds for 5 s with the road stopped, and the question comes back; and the end screen teaches after losing every life before answering, after Q from pause, and after a Survival run.

CI runs everything on every pull request: the general-edition build (and a check that the committed `index-open.html` matches it), the self-test, the browser tests, CodeQL, a dependency review and a gitleaks secret scan. An OWASP ZAP scan of the game runs on pushes to main and weekly.

## Changing questions or settings

Open `index.html` in a text editor. Near the top are:

- `GAME_CONFIG`: the number of questions, lives and the upload address.
- `QUESTIONS`: each line has a level, a kind, the question, the right answer, three wrong answers, a short fact and a docs or man page. A gate label is one or two lines of up to 15 characters. Every label also needs a line in `GLOSS`, and every fact a source in `docs/facts.md`. The self-test checks these.

## README screenshots

`node tools/readme-shots.cjs [out-dir]` captures the four README screenshots from `index.html` at 1280 × 752: the live title screen, then the `?shot=play`, `?shot=fact` and `?shot=results` states, as PNG files in `shots/` by default. Convert each one with `magick shots/<name>.png -resize 1280x -strip -quality 82 docs/screenshots/<name>.webp`.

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
| `docs/screenshots/` | The screenshots in the README |
| `docs/playing.md` | The full rules and event high scores |
| `docs/development.md` | This page |
| `tools/readme-shots.cjs` | Captures the README screenshots |
