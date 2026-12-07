# nuomici-last-train

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/honeyboo7/nuomici-last-train/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/honeyboo7/nuomici-last-train/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**末班车站的糯米糍站长 · The Last Train at Nuomici Station** — a hand-drawn point-and-click adventure. On a rainy night, twelve minutes before the last train, a mochi-cat stationmaster helps a little ghost recover the letter it never sent — buried under the sakura tree by its friend. Three painted SVG scenes (platform, waiting room, sakura tree), a five-phase state machine, an inventory with two real combinations (a glass marble held to the lamplight reveals the letter's hidden line; the little umbrella shields the photo from the rain so the writing on its back — “等我回来。——写给站台的人” — can be read, and the ending remembers it), one dialogue choice the ending remembers, a per-phase objective line, speaker portraits, and a 23:59 departure.

**The loop:** read the scene → click the glowing hotspots → pick up the glass marble and the little umbrella → find the brass key and the note in the waiting room's lost-and-found box → dig under the third stone at the sakura tree → hold the marble to the lamplight to read the letter's hidden line → shield the photo with the umbrella to read its back → catch the last train at 23:59.

**Look & tech:** low-saturation pink + cream against deep night blue, one warm station lamp as the visual anchor; the big station clock stopped at 23:59, the last train's light far down the track, and the letter's faint gold glow recur in every scene. Plain static HTML/CSS/JS modules, no libraries, no network requests, mouse + keyboard.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Screenshots in `screenshots/` are staged from real gameplay states via `?shot=main|waiting|tree|end` (see `shots.json`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=rmp6pr0y&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
