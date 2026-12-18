# Playing Pod Hopper

The full rules. The short version is in the [README](../README.md#how-to-play).

## Levels

The game has four levels, and each one opens with a card that says what it teaches:

| Level | Name | You'll learn to |
| --- | --- | --- |
| 1 | What it's for | Pick the right tool for a job: containers, RHEL, Kubernetes, Ansible. Say why the other choices do not fit. |
| 2 | Where it comes from | Name the open source project behind a Red Hat product. Know the new name of a renamed product. |
| 3 | Read the output | Tell which command printed a line of output. Know what to run to check a service, a pod, the disk or the clock. |
| 4 | The customer says | Match a customer's problem to the Red Hat product that solves it. Spot the odd one out in a product family. |

The bank has 64 questions, 16 per level; half of them are applied (*Customer says*, *Name that output*, *Odd one out*). After every answer, play stops and a large fact card says why, with a docs or man page to try; after a wrong answer it also says what your pick really is. A missed question comes back later in the same run for a second try. The end screen, win, lose or quit, lists what you can now do, every miss with your pick, the answer and why, and where to go next. Every fact has a source in [`facts.md`](facts.md).

## How to play

| Action | Keyboard | Touch | Gamepad |
| --- | --- | --- | --- |
| Hop | Arrow keys or WASD | On-screen pad, or swipe | D-pad or left stick |
| Start and confirm | Enter or Space | OK | A |
| Pause | P or Esc (Q quits from pause) | Pause button | Start |
| Music on/off | M | Music icon, top right | |
| Sound effects on/off | N | Sound icon, top right | |
| Light or dark | L | LIGHT MODE button on the title and pause screens | |
| Pause motion on/off | R | PAUSE MOTION button on the title and pause screens | |

- On the title screen, **Up/Down** picks the mode: Arcade (12 questions), Daily Five (the same 5 for everyone today) or Survival (until your third wrong answer). **Left/Right** flips between the title, the Hall of Fame and How to Play.
- **Demo:** leave the title screen alone for 20 seconds and the game plays itself for about 36 seconds, like an arcade cabinet: the autopilot crosses the road and the river and hops into the gate with the right answer, with a **DEMO - PRESS ANY KEY** label at the bottom (**TAP TO PLAY** on a touch screen). Any key, click, tap or gamepad button ends it at once and takes you back to the title; that press does nothing else. The demo is silent and saves nothing (no scores, no settings). It never starts by itself with Pause motion on or when your system asks for reduced motion.
- **P** pauses; from pause, **H** (or left/right) shows How to play, and **Q** ends the run on the review screen.
- The title screen and the pause menu have a button for each setting (music, sound effects, light mode, Pause motion); click or tap one to switch it.
- **Light mode (L):** the game starts dark. L switches to a daytime palette: a light HUD, cards and menus with dark text, and a brighter road and river. On a first visit the game follows your system's light or dark setting.
- **Pause motion (R):** stops the decoration while the game stays playable: the road behind the title screen stands still and the idle demo doesn't start, and there is no screen shake, confetti, flashing or blinking, no rippling water, bobbing pick-ups or spinning virus. The traffic, the logs and the containers still move, because that is the game; a container about to sink turns steady white instead of flashing. It is on from the start if your system asks for reduced motion. (M was already the music key, so Pause motion is on R.)
- Music, sound, light mode and Pause motion are remembered in that browser.

**The goal:** cross the road (traffic is a hazard), cross the river by riding the logs and containers (the water isn't safe, and some containers sink), and hop into the gate with the right answer before the 30-second crossing timer runs out. A crash, the water or the timer costs a life; you start with 3. A wrong gate costs 100 points instead, and that question comes back later. Pick up tokens for points, a clock for more time, a shield against one hit, or a hint that closes one wrong gate. Every 3 questions the level goes up and everything moves faster. All the numbers are in [`MECHANICS.md`](../MECHANICS.md).

## High scores at an event

- When a game ends you see your score, your rating, what you can now do, the review pages (left/right) and a name entry (type a name, or pick letters with up/down).
- Scores are saved in that browser on that device, with a top 10 for each mode.
- On the Hall of Fame screen:
  - **E** saves all scores to a `.json` file (to upload or combine later).
  - Online upload isn't available yet, so the Upload option stays hidden. When a score website exists, set `uploadUrl` near the top of `index.html` and **U** will appear.
  - **Shift+Delete twice** clears that mode's table, for a fresh start at a new event.
