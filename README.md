# Pod Hopper: an open source crossing quiz

Hop your hero across a busy road and a river of floating logs and containers. Then jump into the gate with the right answer to a Red Hat or open source tech question. A game takes about 3 minutes.

## Play it anywhere
- The whole game is **one file: `index.html`**. Copy it to a laptop, kiosk or USB stick and double-click it. It opens in any modern browser (Chrome, Edge, Firefox, Safari) and needs no internet.
- To put it on a website later, upload the same file.
- The title and name-entry screens show the official Red Hat logo, unaltered.

## Two editions
- `index.html` is the Red Hat edition: the title and name-entry screens show the official Red Hat logo.
- `index-open.html` is the general edition: the same game with the game's own pixel-font name in place of the logo. The hero keeps its red hat, and quiz questions about Red Hat products stay.
- Edit only `index.html`, then run `python3 tools/brand.py` to rebuild `index-open.html`. `python3 tools/brand.py --check` tells you if it is out of date.

## Controls
- **Hop:** arrow keys or WASD, a gamepad D-pad or stick, or on a touchscreen the on-screen pad or a swipe.
- **Enter / Space / gamepad A / OK:** start and confirm. **P or Esc:** pause (Q quits from pause).
- **M:** music on/off. **N:** sound effects on/off. You can also click the two icons at the top right. Both settings are remembered.
- On the title screen, **Up/Down** picks the mode: Arcade (12 questions), Daily Five (the same 5 for everyone today) or Survival (until your first wrong answer). **Left/Right** flips between the title, the Hall of Fame and How to Play.

## High scores at an event
- When a game ends you see your score, the answers worth reviewing, and a name entry (type a name, or pick letters with up/down).
- Scores are saved in that browser on that device, with a top 10 for each mode.
- On the Hall of Fame screen:
  - **E** saves all scores to a `.json` file (to upload or combine later).
  - Online upload isn't available yet, so the Upload option stays hidden. When a score website exists, set `uploadUrl` near the top of `index.html` and **U** will appear.
  - **Shift+Delete twice** clears that mode's table, for a fresh start at a new event.

## Changing questions or settings
Open `index.html` in a text editor. Near the top are:
- `GAME_CONFIG`: the number of questions, lives and the upload address.
- `QUESTIONS`: each line has a kind, the question, the right answer, three wrong answers and a short fact. Keep answers to 15 characters or fewer so they fit on a gate.

## Checks
`python3 main.py --screenshot out.png` and `python3 main.py --self-test out.json` run the game in a headless Chrome. `python3 main.py` on its own opens the game in your browser.

## Licence

Apache License 2.0 for the code and original content (see `LICENSE`); the exceptions are listed in `CREDITS.md`. To help, see `CONTRIBUTING.md`.
