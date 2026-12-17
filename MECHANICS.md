# Pod Hopper: mechanics sheet

Every value here is a design choice. They're marked "estimated" (design choice, tuned by playtest), and each one names the constant in `index.html` that holds it. `mechanics.json` has the same values.

## Screen and grid
| Value | Number | Source |
|---|---|---|
| Internal resolution | 640 x 376 px, scaled to fit the window with sharp pixels | `W`, `H` (estimated) |
| Tile size | 32 px; 20 columns x 10 rows of playfield | `T` (estimated) |
| Top bar (score, question, timer) | 56 px | `HUD` (estimated) |
| Rows (top to bottom) | 0 goal wall with 4 answer gates, 1-3 river, 4 grass ("staging", safe), 5-8 road, 9 pavement start ("dev") | `GOAL_ROW`...`START_ROW` (estimated) |
| Gates | 4 gates, 96 px wide, at x = 32, 192, 352, 512 | `GATES` (estimated) |

## Movement and controls
| Value | Number | Source |
|---|---|---|
| Hop distance | 1 tile (32 px) in any of 4 directions | `tryHop` (estimated) |
| Hop duration | 0.12 s, 7 px arc | `MECH.hopTime` (estimated) |
| Hold to keep hopping | one hop every 0.22 s while held | `MECH.holdRepeat` (estimated) |
| Input buffer | 1 hop queued while in the air | `G.buffer` (estimated) |
| Player hitbox | 20 px wide (half-width 10) | `MECH.hitHalf` (estimated) |
| Keys | Arrows or WASD to hop; Enter/Space to confirm; P or Esc to pause; M music on/off; N sound effects on/off; Q quits from pause | `KEYMAP` (estimated) |
| Gamepad | D-pad or left stick to hop, A confirm, B back, Start pause | `pollGamepad` (estimated) |
| Touch | On-screen D-pad + OK + pause; swipe to hop; tap = hop up / confirm | `#touch` (estimated) |
| Gate walls | Hopping up into the wall between gates just bumps you (no death) | `tryHop` (estimated) |

## Lanes (level 1 speeds; px/s, + = to the right)
| Row | Thing | Speed | Size | Count |
|---|---|---|---|---|
| 1 | log (rideable) | +44 | 3 tiles | 4 |
| 2 | container group (rideable, some sink) | -54 | 3 tiles | 4 |
| 3 | log (rideable) | +30 | 4 tiles | 3 |
| 5 | drone (hazard) | +118 | 1 tile | 2 |
| 6 | outage truck (hazard) | -46 | 2.5 tiles | 3 |
| 7 | data-packet car (hazard) | +72 | 1 tile | 3 |
| 8 | bug (hazard) | -36 | 1 tile | 4 |
Source: `LANE_DEFS` (estimated). Objects wrap over a 960 px loop (`LOOP`).

- Sinking containers: 7 s cycle, afloat 0-4 s, blinking/sinking 4-4.8 s (still safe), under water 4.8-6.6 s (not safe), rising 6.6-7 s. Level 1-2: 1 group sinks; from level 3: 2 groups. `MECH.dive*` (estimated)
- Riding: on a log or container you move with it. Being carried off the screen edge costs a life. Water with nothing under you costs a life.
- Virus: from level 3 it patrols the grass row at 50 px/s and bounces off the edges. `MECH.virusLevel`, `MECH.virusSpeed` (estimated)

## Levels
| Value | Number | Source |
|---|---|---|
| Level up | every 3 questions answered | `MECH.levelEvery` (estimated) |
| Speed per level | +15% per level, capped at 1.6x | `MECH.speedStep`, `MECH.maxSpeedMult` (estimated) |
| Music tempo | +4% per level | `applyLevel` (estimated) |

## Lives, time and death
| Value | Number | Source |
|---|---|---|
| Starting lives | 3 (max 5) | `GAME_CONFIG.startLives`, `maxLives` (estimated) |
| Extra life | once, at 5000 points | `MECH.extraLifeAt` (estimated) |
| Crossing timer | 30 s per crossing, resets on respawn and on each new question | `MECH.crossTime` (estimated) |
| Lose a life | hit by road traffic or the virus, falling in the water, carried off screen, timer reaches 0. A wrong gate costs points, not a life | `die` (estimated) |
| Death animation / respawn delay | 1.2 s, then respawn at the start | `MECH.dieAnim` (estimated) |
| Invulnerable after respawn | 1.0 s | `MECH.invAfterSpawn` (estimated) |

## Questions and modes
| Mode | Rules | Source |
|---|---|---|
| Arcade | 12 questions, 3 from each level in order, 3 lives; ends when every question (and every comeback) is answered, or at 0 lives | `GAME_CONFIG.arcadeQuestions`, `pickQuestions` (estimated) |
| Daily Five | 5 questions picked from today's date (one per level plus one from level 3 or 4), so everyone gets the same set and gate order | `GAME_CONFIG.dailyQuestions` (estimated) |
| Survival | endless; the third wrong answer ends the run (second tries don't count); crashes still cost lives | `MECH.survivalMisses` (estimated) |

- Question bank: 64 questions in 4 levels of 16, in 7 kinds. Level 1 *What it's for* (Pick the tool), level 2 *Where it comes from* (Upstream match, Then and now), level 3 *Read the output* (Name that output), level 4 *The customer says* (Customer says, Odd one out). Half the bank (32) is the applied kinds: Customer says, Name that output, Odd one out. `QUESTIONS`, `LEVELS`
- Questions come in level order, so they get harder as the traffic speeds up. Each level opens with a card that names it and says what you'll learn; play waits until Enter (or 15 s). `setupQuestion`, `MECH.cardAuto`
- After each answer, play stops and a large fact card shows the answer, the fact, a docs or man page, and after a wrong answer what your pick really is (`GLOSS`). It holds until Enter (allowed after 0.6 s for a right answer, 1.5 s for a wrong one), or moves on by itself after 7 s (right) or 20 s (wrong). `MECH.revealOk`, `MECH.revealWrong`, `MECH.revealOkMin`, `MECH.revealWrongMin`
- A wrong answer costs 100 points (never below 0) and the question comes back 3 questions later, with the gates in a new order, for one second try worth 125 points. `MECH.pts.wrong`, `MECH.comebackGap`, `MECH.pts.comeback`
- The end screen (after a clear, a game over, or Q from pause) shows the score, right first time, a rating (Expert 90%+, Pro 75%+, On your way 50%+, Keep practising), "You can now" lines, the next step, and review pages with every miss: the question, your pick, the answer, the fact, the docs page and how the second try went. If the run ended mid-question, that question is on the review too. `endInfo`, `drawReview`
- How to play is in the title pages and in the pause menu (H, or left/right). `pauseHelp`

## Scoring
| Event | Points | Source |
|---|---|---|
| New furthest row in a crossing | +10 per row | `MECH.pts.hop` (estimated) |
| Right answer | +250 | `MECH.pts.correct` (estimated) |
| Time bonus | +10 per second left (rounded up) | `MECH.pts.timeBonus` (estimated) |
| Streak bonus | +50 x (streak - 1) | `MECH.pts.streak` (estimated) |
| Token pickup | +50 | `MECH.pts.token` (estimated) |
| Clock / shield pickup | +25 | `MECH.pts.power` (estimated) |
| Right second try | +125 instead of +250 | `MECH.pts.comeback` (estimated) |
| Wrong gate | -100 (never below 0) | `MECH.pts.wrong` (estimated) |
| Clear bonus (Arcade/Daily, rating Pro or better) | +500 per life left | `MECH.pts.lifeBonus`, `MECH.passPct` (estimated) |
| Perfect run (no misses) | +1000 | `MECH.pts.perfect` (estimated) |

## Pickups
Every 7-11 s (random), up to 2 at a time, each lasting 9 s (blinking for the last 2 s). 45% appear on the grass, 30% ride on a log, 25% sit on the road. `MECH.pickupEvery`, `MECH.pickupLife`
| Pickup | Chance | Effect |
|---|---|---|
| Token | 45% | +50 points |
| Clock | 20% | +10 s on the timer (max 45 s) |
| Shield | 20% | blocks one road or virus hit, then 1.5 s invulnerable; cleared on each new question |
| Hint | 15% | closes 1 wrong gate (once per question) |

## Computer player (attract demo and self-test)
`autopilot()` aims at the right gate (the self-test can aim it at another, `G.aim`), looks ahead at the lanes. It hops up when the next row will stay safe for about 0.5 s, lines up with the right gate on the safe rows, and on the top river row hops sideways or drifts toward the gate. If its spot is about to turn dangerous, it dodges down or sideways.

## High scores
- Saved on the device (browser localStorage key `podhopper.scores`); up to 1000 entries. A top-10 Hall of Fame is shown for each mode.
- Name: up to 10 characters, typed or picked arcade-style.
- Export (E on the Hall of Fame screen) saves a JSON file: `{game, format:1, exportedAt, device, scores:[{id,name,score,mode,correct,answered,level,bestStreak,date,daily,device,uploaded}]}`.
- Upload: not available yet (confirmed by the person). The U key and upload text stay hidden while `GAME_CONFIG.uploadUrl` is empty; once it's set, U POSTs the same JSON there.
- Shift+Delete twice on the Hall of Fame screen clears that mode's table (for resetting between events).

## Audio
- Music and sound effects play on separate volume channels: M toggles music only, N toggles effects only. Both settings are remembered.
- Music: 2 original chiptune loops (title 104 BPM, 8 bars; game 140 BPM, 16 bars) with a square lead, triangle bass, 25% pulse arpeggio, and noise drums.
- Effects: hop, bump, splash, crash, time up, token, power-up, shield, correct, wrong, timer tick (last 6 s), level up, extra life, game over, all clear, and menu sounds.
