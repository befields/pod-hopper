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

- On the title screen, **Up/Down** picks the mode: Arcade (12 questions), Daily Five (the same 5 for everyone today) or Survival (until your third wrong answer). **Left/Right** flips between the title, the Hall of Fame and How to Play.
- **P** pauses; from pause, **H** (or left/right) shows How to play, and **Q** ends the run on the review screen.
- Music and sound settings are remembered.

**The goal:** cross the road (traffic is a hazard), cross the river by riding the logs and containers (the water isn't safe, and some containers sink), and hop into the gate with the right answer before the 30-second crossing timer runs out. A crash, the water or the timer costs a life; you start with 3. A wrong gate costs 100 points instead, and that question comes back later. Pick up tokens for points, a clock for more time, a shield against one hit, or a hint that closes one wrong gate. Every 3 questions the level goes up and everything moves faster. All the numbers are in [`MECHANICS.md`](../MECHANICS.md).

## High scores at an event

- When a game ends you see your score, your rating, what you can now do, the review pages (left/right) and a name entry (type a name, or pick letters with up/down).
- Scores are saved in that browser on that device, with a top 10 for each mode.
- On the Hall of Fame screen:
  - **E** saves all scores to a `.json` file (to upload or combine later).
  - Online upload isn't available yet, so the Upload option stays hidden. When a score website exists, set `uploadUrl` near the top of `index.html` and **U** will appear.
  - **Shift+Delete twice** clears that mode's table, for a fresh start at a new event.
