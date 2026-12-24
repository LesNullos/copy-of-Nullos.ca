# What was changed from the original nullos.ca

This is the history, file by file. **To build these changes into the real site, start with [HANDOFF.md](HANDOFF.md).**

The original is nullos.ca as it was on December 23, 2026. `original/checksums.json` has the fingerprint of each of its files, and
`original/` has the untouched version of every file that was edited, except the voting page (see the end).

- `npm run changes` lists every file in `public/` that is different, and complains about any that isn't written down here.
- To undo an edit, copy the file back from `original/` to `public/`.
- Before editing another original file, copy it to `original/` first, then add it here.

## Newest first

### December 23, 2026: the next milestone in every game, a friend to beat, and no more purple in two games

- **The next milestone,** on one line you can tap, in every game. New `new-games/shared/NextGoal.vue`, used by the pages of Bongaroo, Blow the Shack, Nullo Crash and Split the G. For the site's own four games: new `public/new-games/site.js`, and edited
  `assets/FlappyPage-DTt06CQQ.js`, `assets/JockeyPage-Do0Clpvo.js`, `assets/SlotsPage-BAsJNo74.js` and `assets/BaccaratPage-aOpFUXmA.js`.
- **Nullo Crash** has a list of milestones of its own: new `MilestoneSheet.vue`, and edited `CrewSheet.vue`, `StatBoxes.vue` and `NulloCrashPage.vue` in `new-games/nullo-crash/`, and `new-games/main.ts`.
- **A friend's score to beat** in BK Bird and Jockey Road: `Rival` in `site.js`, and the same two pages. `testing.mjs` now lets you play both as free runs, and gives the test player some progress.
- **Split the G: days in a row.** Edited `record.ts`, `milestones.ts` and `SplitTheGPage.vue` in `new-games/split-the-g/`, `new-games/server.ts` and its tests, `public/new-games/tiles.js` and the last line of `assets/GamesPage-DBsTm_UL.css`.
- **Bongaroo:** a rare golden kangaroo, only for show, and the outback of the tile behind the board. No drop before your coins are loaded. Edited `BongarooPage.vue`, `scene.ts` and `roo.ts` in `new-games/bongaroo/`.
- **Blow the Shack:** the blue building site of the tile, Manef higher above the roof, hats that lean with their heads, Turbo on the left and the tally on the right. Edited `BlowTheShackPage.vue`, `scene.ts` and `art.ts` in `new-games/blow-the-shack/`.
  Drawn again with the new hats: `new-games/blow-the-shack.webp`, `new-games/blow-the-shack-moving.webp`, `images/cards/alt/manef-shack.webp`, `images/cards/alt/manef-shack-bg.webp` and `images/cards/alt/max-shack.webp`.
- `new-games/GameBar.vue`: long names get smaller letters on phones less than 360 px wide, instead of being cut off.
- To undo it, put these files back from Git (d9c37d1), delete the three new ones, and build. To undo only the line in the site's own games, put the four pages back from Git.

### December 23, 2026: achievements for the last two games, an audit of Blow the Shack, and a page to pick changes

- **Milestones for Blow the Shack.** New `milestones.ts`, `record.ts`, `api.ts` and `MilestoneSheet.vue`, and edited `BlowTheShackPage.vue`, `StatBoxes.vue` and `showcase.ts` (it draws the card too), in `new-games/blow-the-shack/`.
- **Milestones for Split the G.** New `milestones.ts`, `record.ts` and `MilestoneSheet.vue`, and edited `SplitTheGPage.vue`, `StatBoxes.vue` and `game.ts`, in `new-games/split-the-g/`.
- For both: `new-games/server.ts` and its tests, `new-games/main.ts`, `server.mjs` and `testing.mjs`. In `public/`: `assets/index-BoLM1i0I.js` (two groups, their rows, two secret missions and a card), `assets/BinderPage-1oXi_aVy.js` (their names above the
  secret missions), and new `images/cards/alt/manef-shack.webp`, `images/cards/alt/manef-shack-bg.webp` and `images/cards/alt/max-shack.webp`.
- **Fixed in Blow the Shack** (`BlowTheShackPage.vue`): a spin whose answer got lost is shown on the next try instead of vanishing; automatic spins wait while you read, and no longer close the prizes; one tap too many on Stop doesn't bet; two chains of automatic spins
  can't run at once; big numbers have separators. In `new-games/server.ts`, a bought bonus is announced against its price.
- **`pick.html`:** the developer of the real site ticks changes and gets a prompt. The table in `HANDOFF.md` is in the same groups.
- **Peep's uncut photo** isn't in this repository, on purpose (`.gitignore`). The game only needs `public/new-games/shack-street-peep.webp`.
- To undo it, put all these files back from Git (daa342a), delete the new ones, and build.

### December 23, 2026: a place of its own for three tiles

- Blow the Shack, Shack Street and Bongaroo no longer share the purple sunset on the Games page: a windy blue building site, a street of green bank towers with ticker tape, and the Australian outback. Only the tiles changed, not the games or the cards.
- Edited `showcase.ts` in `new-games/blow-the-shack/`, `new-games/shack-street/` and `new-games/bongaroo/`, and new pictures in `public/new-games/`: `<id>.webp` and `<id>-moving.webp` for each.
- To undo only this, take `drawPlace` in those three files (and `tape` in Shack Street's) and the pictures back from Git (b2de321). For Blow the Shack, that also brings back the old hats on the tile.

### December 23, 2026: Blow the Shack, with Max and Manef

- New folder `new-games/blow-the-shack/`: the page, the scenes, the prizes, the drawings, and `showcase.ts`, which draws the tile. Max builds the houses, and Manef is the wolf who blows them down, but doesn't eat pork. It replaces the page in
  `games/blow-the-shack/`, which stays untouched and still has the rules, the odds, the server part and most symbols.
- Edited `new-games/main.ts` (the page and the two photos) and `public/site-options.js` (its tile moves now). `new-games/style.css` lost its rule for the notch next to the old page.
- **Then, better hats and a smoother game:** a wolf hat and a hard hat drawn for each photo (`art.ts`), taps on the picture, the coins of a big win, near misses, and bonuses greyed out when you're short (`BlowTheShackPage.vue`). Tapping Stop fast no longer keeps the reels turning. To undo only this, put `new-games/blow-the-shack/` and the two pictures of the tile back from Git (b2de321), and build.
- In `public/`: another `new-games/blow-the-shack.webp`, and new `new-games/blow-the-shack-moving.webp`.
- To undo it, put these files back from Git (10d8fa3), delete the new ones, and build.

### December 23, 2026: an audit of the five new games

- **Nullo Crash: a way to peek at the crash is closed.** Edited `air.ts` in `new-games/nullo-crash/`, and `new-games/server.ts` (`open` now also gets the time). Tested in `server.test.ts`.
- **Bailing out is never ignored:** the tap waits for a slow call, and a lost call is sent again. Edited `NulloCrashPage.vue`, which also waits for a friend's height before it sends your tap.
- **No spoilers:** new `new-games/club.ts` and `club.test.ts`, used by `main.ts`.
- **A call that hangs** is given up after 4 seconds (`state`), 2.5 (bailing out, which is then sent again) or 8 (the others), in `main.ts`.
- **A phone on its side** gets the picture next to the buttons. Edited `style.css`, `GameBar.vue`, `backdrop.ts` in four games, and the pages of Split the G, Nullo Crash, Shack Street and Bongaroo, and `StatBoxes.vue` in the last two.
- **Smaller ones:** a second finger can't move or drop the glass (`SplitTheGPage.vue`), Shack Street says right away that you're short on coins (`ShackStreetPage.vue`), the button of the guide is always in reach (`style.css`), and Escape closes a window (`GameRoot.vue`).
- `new-games/built/server.mjs` and `public/new-games/app.js` are built from these. To undo all of it, put the files back from Git (bbbb426), delete `club.ts` and `club.test.ts`, and build.

### December 23, 2026: milestones for Bongaroo, and a better mouth for Peep

- **Milestones for Bongaroo.** New `milestones.ts`, `record.ts`, `api.ts` and `MilestoneSheet.vue`, and edited `BongarooPage.vue`, `StatBoxes.vue` and `showcase.ts` (it draws the card too), in `new-games/bongaroo/`.
  Edited `new-games/server.ts`, `new-games/server.test.ts`, `new-games/main.ts`, `server.mjs` and `testing.mjs`. In `public/`: the rows, the card and the secret mission in `assets/index-BoLM1i0I.js`, the name of the game in
  `assets/BinderPage-1oXi_aVy.js`, and new `images/cards/alt/jesse-roo.webp` and `images/cards/alt/jesse-roo-bg.webp`.
- **Peep's mouth** glides from sound to sound, with teeth, a tongue and a bigger shout. New `mouth.ts` in `new-games/shack-street/` draws it for the game and for the tile, and edited `peep.ts`, `PeepCall.vue` and `showcase.ts` there.
- **The tile of Shack Street is polished:** a low sun behind Peep, and a bull with round glasses that throws its head up at every shout. New `new-games/shack-street.webp` and `new-games/shack-street-moving.webp`.
- To undo one of these, put its files back from Git (40b5e9b), delete the new ones, and build. Bongaroo came in the same commit (38afb6a) as its milestones, so 40b5e9b still has Plinko. To keep Bongaroo without milestones, leave `progress` out of `new-games/server.ts`, and take the `roo` group, rows, card and secret mission out of `index-BoLM1i0I.js`.

### December 23, 2026: Plinko becomes Bongaroo, with Jesse, and a calmer Moon

- **Bongaroo.** New folder `new-games/bongaroo/`: the page, the scene, the drawings, and `showcase.ts`, which draws the tile (Jesse in the pouch of a hopping kangaroo with the same glasses). It replaces the page in `games/plinko/`, which stays untouched and still has the rules, the odds and the server part.
  Edited `new-games/main.ts`, `new-games/server.ts` (the name, and `renamed`, which moves scores saved under "Plinko" along), `new-games/server.test.ts` and `public/site-options.js`. The address is now `/bongaroo`.
  In `public/`: `new-games/plinko.webp` is gone, and new `new-games/bongaroo.webp` and `new-games/bongaroo-moving.webp`.
- **Long names on the tiles** get smaller letters: `fitTitle` in `public/new-games/tiles.js`.
- **A simpler tile for Shack Street:** Peep rides the bull and yells into his megaphone, and the prices jump. Edited `showcase.ts` in `new-games/shack-street/`, and new `new-games/shack-street.webp` and
  `new-games/shack-street-moving.webp`. The street of shacks is now only on Peep's card.
- **The tile of Nullo Crash is calmer:** no trophy, no flag and no signs to the Shack anymore. Edited `new-games/nullo-crash/showcase.ts`, and new `new-games/nullo-crash.webp` and `new-games/nullo-crash-moving.webp`.
- To undo it, put these files back from Git (40b5e9b), delete the new ones, and build. Scores already moved to "Bongaroo" then have to be renamed back in `.new-games.json`.

### December 23, 2026: milestones for Shack Street, Brand on the Moon, and the count on the menu button

- **Milestones for Shack Street.** New `milestones.ts`, `record.ts`, `api.ts` and `MilestoneSheet.vue`, and edited `ShackStreetPage.vue`, `StatBoxes.vue`, `market.ts` and `showcase.ts` (it draws the card too), in `new-games/shack-street/`.
  Edited `new-games/server.ts`, `new-games/server.test.ts`, `new-games/main.ts`, `server.mjs` and `testing.mjs`. In `public/`: the rows, the card and the secret mission in `assets/index-BoLM1i0I.js`, the name of the game in
  `assets/BinderPage-1oXi_aVy.js`, and new `images/cards/alt/peep-street.webp` and `images/cards/alt/peep-street-bg.webp`.
- **The tile of Nullo Crash is on the Moon.** New `new-games/nullo-crash/showcase.ts` draws it, and `scene.ts` there exports two lists for it. New `new-games/nullo-crash.webp` and `new-games/nullo-crash-moving.webp` in `public/`.
- **The count on the menu button** has room for two digits: `size-5` became `h-5 min-w-5 px-1` in `assets/index-BoLM1i0I.js`.
- To undo one of these, put its files back from Git, delete the new ones, and build. `index-BoLM1i0I.js` has parts of all three.

### December 23, 2026: livelier places, a new Goon Coin city, and a new picture for Shack Street

- Reworked `places.ts` (all six places follow your trade, and GOON is a neon city), and edited `scene.ts`, in `new-games/shack-street/`. New `showcase.ts` there: it draws the picture for the Games page, and the game
  doesn't use it. New `shack-street.webp` and `shack-street-moving.webp` in `public/new-games/`. To undo it, put these files back from Git, delete `showcase.ts`, and build.

### December 23, 2026: a place for each stock of Shack Street, and GOON is crypto

- New `places.ts` (the pictures behind the chart), `market.ts` (names and headlines, instead of those in `games/`) and `market.test.ts`, and edited `scene.ts` and `ShackStreetPage.vue`, in `new-games/shack-street/`.
  Edited `new-games/main.ts`. New `new-games/shack-street-shack.webp`, the Shack as drawn for Nullo Crash, and another picture for the tile. To undo it, put `scene.ts`, `ShackStreetPage.vue` and `main.ts` back from Git, and build.

### December 23, 2026: a bull and a bear on the line of Shack Street

- They replace Peep's face: the bull while the price climbs, the bear while it falls. New `animals.ts`, and edited `scene.ts` and `ShackStreetPage.vue`, in `new-games/shack-street/`. New pictures for the tile:
  `new-games/shack-street.webp` and `new-games/shack-street-moving.webp`. To undo it, put these files back from Git (598a45b), and build.

### December 23, 2026: Peep also yells when you buy

- In Shack Street, buying can now make Peep yell "BK, buy this!", as often as shorting. Edited in `new-games/shack-street/`: `peep.ts`, `PeepCall.vue` and `ShackStreetPage.vue`. To undo it, call `peepYells` only for
  `'down'` in `open`, and build.

### December 23, 2026: Shack Street with Peep, a party on the Moon, odds for each friend, and groups of games

- **Shack Street** has this site's own screen: new folder `new-games/shack-street/`. The rules and the server still come from `games/`. New `new-games/shack-street-peep.webp` (Peep's photo without its background) and
  `new-games/shack-street-moving.webp`, and another `new-games/shack-street.webp`. It shows what all your trades of the day made or lost together (`run`). To undo it all, import the page from `../games/shack-street/` again in `new-games/main.ts`, delete the folder, and build.
- **Nullo Crash, at 50x:** hyperspace, a hard landing, rays, fireworks, and coins that count up. The Moon stays for 7 seconds (`PARTY_MS`). Edited in `new-games/nullo-crash/`: `rules.ts`, `server.ts`, `scene.ts`,
  `NulloCrashPage.vue` and `server.test.ts`.
- **Nullo Crash, the friends:** each one now has their own odds of showing up (`chance` in `rules.ts`), also checked by the server (`air.ts`), and shown in `CrewSheet.vue`. To undo it, set every `chance` to 1.
- **The Split the G tile** says "Drink today's pint!" until you did. Edited `new-games/tiles.js` and `assets/GamesPage-DBsTm_UL.css` (`.pint-reminder`).
- **The Games page** has two groups: Skill games first, then Gambling. Edited `assets/GamesPage-CnNfreAt.js`, `assets/GamesPage-DBsTm_UL.css`, `new-games/tiles.js` and `site-options.js` (`gameKinds` and `kind`).

### December 23, 2026: Sleepy Karl sleeps on his tile, and the Z's of his name

- On the Games page, Karl breathes slowly. Edited `assets/GamesPage-DBsTm_UL.css`. To undo it, take out its last styles, from "Sleepy Karl: he breathes".
- The two Z's of the game's name are bigger and a little lower, on the tile and in the game. Edited `assets/BaccaratLogo-6rtP0wR_.css`. To undo it, copy the file back from `original/assets/`.
- In the game, the white Z's next to his portrait are gone. Edited `assets/BaccaratPage-aOpFUXmA.js`. To undo it, copy the file back from `original/assets/`.

### December 23, 2026: made for iPhone Safari

- Tried in Safari on the iPhone simulator, every game. Split the G and Nullo Crash no longer have white bars above and below them (new `backdrop.ts` in both), numbers that pop aren't cut off at the top
  anymore, and Nullo Crash gets a coarser picture on a phone that can't keep up.
- Edited `new-games/nullo-crash/NulloCrashPage.vue` and `new-games/split-the-g/SplitTheGPage.vue`. To undo it, put them back from Git, delete the two `backdrop.ts` and run `npm run build`.

### December 23, 2026: the lights of Chad Slots, and its tile

- In the game, the lights down the sides now take turns, and none sits on the gold frame. It was like that on the original site. Edited `assets/SlotsPage-BAsJNo74.js`.
- On the Games page, the glare is gone from its tile. The lights blink, and the reels roll and stop on three Golden Peeps. Edited `assets/GamesPage-CnNfreAt.js`, `assets/GamesPage-DBsTm_UL.css`
  and `new-games/tiles.js`. New `images/games/slots-reel.webp`.
- To undo it: copy `SlotsPage-BAsJNo74.js` back from `original/assets/`. For the tile, take out `slotsDemo` in the two scripts and the styles that start with `.slots-`, put
  ``r[11]||=O(`span`,{class:`shine`,"aria-hidden":`true`},null,-1)`` back where `slotsDemo()` was, and delete the picture.

### December 23, 2026: a more exciting way up in Nullo Crash

- Gates of light at 2x, 5x, 10x, 20x, 30x and 40x, and a gold one at your own record. A new flame at 2x, thicker clouds right before it, a nebula, a planet with rings, shooting stars, chords, and a soft
  coin sound. On the ground, nothing changed.
- Edited in `new-games/nullo-crash/`: `rules.ts`, `scene.ts`, `art.ts`, `NulloCrashPage.vue`. The chances and the coins didn't change. To undo it, put those back from Git and run `npm run build`.
- The profile picture of the secret mission shows Brand bigger: one word in `assets/index-BoLM1i0I.js` (`fit`).

### December 23, 2026: more testing buttons in Nullo Crash

- Only with `npm run dev`. Next to "Launch", type how high the rocket goes: from 1 to 50 (the Moon), or empty for a random flight. "See the real game" hides these buttons and lets
  the flights follow each other with the usual countdown, as with `npm start`. Reload the page to get the buttons back. With `npm start`, the server refuses all of it.
- In `new-games/nullo-crash/` (`server.ts`, `game.ts`, `NulloCrashPage.vue`), `new-games/server.ts` and its tests. To undo it, put those back from Git and run `npm run build`.

### December 23, 2026: milestones for Nullo Crash

- Nullo Crash has milestones like the site's other games: 8, a last one with a new commemorative card of Brand, and a secret mission.
- New `new-games/nullo-crash/goals.ts`: what they are. `air.ts` remembers the secret mission, `new-games/server.ts` gives a player's progress (`crashProgress`), and `game.ts`,
  `NulloCrashPage.vue` and `CrewSheet.vue` show them in the game, with `milestones` in `new-games/main.ts`.
- Edited `assets/index-BoLM1i0I.js`: the group, the milestones, their progress, the secret mission and the card. Edited `assets/BinderPage-1oXi_aVy.js`: the name of the game above its secret mission.
- New `images/cards/alt/brand-crash.webp` and `images/cards/alt/brand-crash-bg.webp`. Edited `new-games/page.js`: the site looks at your progress again when you leave a game.
- Edited `testing.mjs` and `server.mjs`: with `npm run dev`, you can collect milestones, until the server restarts. With `npm start`, nothing can be collected, as before.
- To undo it: delete the two pictures, take the parts with `crash-`, `crashAll` and `brand-crash` out of the two edited files in `assets/`, put the other files back from Git, and run `npm run build`.

### December 23, 2026: a calmer look for Nullo Crash

- A black outline now means "you can touch this": the rocket, the friends and the buttons. The Shack, the spa, the trees, the rocks and everything in the sky lost theirs, their colours are closer
  together, and a light evening haze lies over them.
- In the air: only the button changes colour, no more texts for most heights, less shaking, thinner northern lights and lamp light, one trail of smoke, and no more geese and plane.
  The three emojis are behind one button on phones. Peep now comes at 1.4x, and friends stay 2.2 seconds, so there's only one at a time. Only friends you don't have yet ask for a tap.
- Edited in `new-games/nullo-crash/`: `scene.ts`, `art.ts`, `rules.ts`, `NulloCrashPage.vue`. New pictures: `new-games/nullo-crash.webp`, `new-games/nullo-crash-moving.webp` and in `screenshots/`.
- To undo it, put those back from Git and run `npm run build`.

### December 23, 2026: your own card count in the binder's player list

- A bug of the original site: while you looked at someone else's binder, the list of players showed their number of cards next to "You".
- Edited `assets/BinderPage-1oXi_aVy.js`. To undo it, copy the file back from `original/assets/`.
- Edited `testing.mjs`: with `npm run dev`, there are two made-up players with a binder, to see it.

### December 23, 2026: every game adds to the daily jackpot

- Edited `new-games/server.ts`: Nullo Crash and Shack Street add 1% of each bet, like Plinko and Blow the Shack already did, and the house adds 10 coins for each pint in Split the G. One new
  test in `new-games/server.test.ts`.
- Edited `vite.config.ts`: the text that explains the jackpot is replaced while building, because `games/` stays an exact copy. Rebuilt `new-games/app.js` and `new-games/built/server.mjs`.
- The site's own four games can't do it here, since their server isn't in this copy: see change 7 in `HANDOFF.md`.
- To undo it: put those files back from Git.

### December 23, 2026: the handoff, updated for the Games page, the minigames and the pub

- Only documents: `HANDOFF.md` has the exact edit for the Games page, and every way to bring over the new Nullo Crash was tried again. To undo it, put `HANDOFF.md` back from Git.

### December 23, 2026: a calmer Games page, with who's first under each game

- Each tile is now the picture, and one line with who's first. The picture starts the game, and the line opens the leaderboard. The prices, limits, play buttons and Leaderboard buttons
  are gone. The five new games have a leaderboard too.
- Edited `assets/GamesPage-CnNfreAt.js`, `assets/GamesPage-DBsTm_UL.css`, `new-games/tiles.js` and `site-options.js` (the texts that no longer show are out).
- Edited `new-games/server.ts` (the call `leaders`) and `new-games/server.test.ts`. Rebuilt `new-games/built/server.mjs`.
- Edited `testing.mjs`: with `npm run dev`, the site's four games have made-up players, so there's something to see.
- New `screenshots/games-page-before.webp` and `games-page-leaderboard.webp`, and `games-page.webp` again.
- To undo it: put those files back from Git, and run `npm run build`.

### December 23, 2026: Games above the line in the menu

- Edited `assets/index-BoLM1i0I.js`: the dashed line of the menu is now under Games instead of under My Binder. New `screenshots/menu-after.webp`.
- To undo it: put both files back from Git.

### December 23, 2026: three minigames in Nullo Crash

- **Pump** the rocket before takeoff, **meet friends** in the sky while you're aboard, and **land your parachute** at the Shack after you bail out. Only points and an album, no coins. The
  odds are the same.
- New in `new-games/nullo-crash/`: `air.ts` (server), `landing.ts`, `friends.ts` and `CrewSheet.vue`. Edited there: `rules.ts`, `game.ts`, `scene.ts`, `art.ts`, `NulloCrashPage.vue`
  and `StatIcon.vue`. Also `new-games/server.ts` (4 calls: `pump`, `land`, `meet`, `crew`), `new-games/server.test.ts` (4 tests) and `new-games/main.ts` (9 photos).
- Rebuilt `new-games/app.js` and `new-games/built/server.mjs`. New `screenshots/nullo-crash-5-pump.webp` to `nullo-crash-8-crew.webp`.
- To undo it: put those files back from Git, delete the four new ones, and run `npm run build`. Each minigame can also be left out alone: see `HANDOFF.md`.

### December 23, 2026: a living pub behind the pint in Split the G

- New `new-games/split-the-g/pub.ts`, used by `view.ts`: guests, musicians, a bartender, a fire, flags, lamps and a neon shamrock, out of focus. They lift their glasses when you grab
  your pint, and you hear them cheer from 80%.
- New `new-games/split-the-g/session.ts`, used by `SplitTheGPage.vue`: a quiet jig and people talking, made in code. The rules and the beer's colour didn't change.
- On the games page, the tile shows the living pub too: new `new-games/split-the-g-moving.webp` and `new-games/split-the-g.webp`, with the glass a bit smaller. The
  effervescence in the beer moves as in the game, a bit stronger so you see it at that size.
- Rebuilt `new-games/app.js`, and new `screenshots/split-the-g-*.webp`. To undo it: put `view.ts` and the two tile pictures back from Git, `SplitTheGPage.vue` too, delete `pub.ts` and `session.ts`, and run `npm run build`.

### December 23, 2026: the handoff, checked against every changed file

- Only documents: `HANDOFF.md` has a table of every changed file, before and after pictures for changes 4 and 5, and how to take the launch button out of
  Nullo Crash. Added `screenshots/karl-before-after.webp` and `screenshots/boxes-before-after.webp`. To undo it, put `HANDOFF.md` back from Git and delete both.

### December 23, 2026: numbers that fit in their box

- `public/assets/FlappyPage-DTt06CQQ.js` and `public/assets/JockeyPage-Do0Clpvo.js`: the numbers in the three boxes at the top get smaller on narrow phones, so
  `610 km` doesn't touch the sides. To undo it, copy both files back from `original/assets/`.
- `StatBoxes.vue` of Split the G and Nullo Crash: the size follows the length of the number. To undo it, put them back from Git and run `npm run build`.

### December 23, 2026: Karl's face on the Games tab

- `public/assets/GamesPage-DBsTm_UL.css`: on the Sleepy Karl Baccarat tile, his photo is lower, a bit more to the left and slightly bigger (`.baccarat-karl`: `bottom`, `left` and `width`), so the
  logo doesn't cover his eyes. To undo it, copy the file back from `original/assets/`.

### December 23, 2026: Nullo Crash waits for you while testing

- Only with `npm run dev`: Brand stays on the platform until you press "Launch", then takes off after a count of 3. With `npm start`,
  flights still follow each other by themselves, and the server refuses to launch.
- In `new-games/nullo-crash/` (`server.ts`, `game.ts`, `NulloCrashPage.vue`) and `new-games/server.ts`. To undo it, put those back from Git and
  run `npm run build`.

### December 23, 2026: Nullo Crash is about Brand

- New `new-games/nullo-crash/`, used instead of `games/nullo-crash/`, which didn't change. Brand flies a homemade rocket from the shore in front of the Shack (its deck, spa with Peep, Jesse and Max, clothesline, stone path and woods), with the photo and
  the headlamp of his Nullos 22 card. All new: the scene, full screen on phones, three boxes at the top, sounds, a parachute after the bang, and a landing
  on the Moon at 50x, which used to look like a crash.
- The auto bail-out is gone, from the page and from the server: you always have to tap yourself. The odds are the same. One fix in `server.ts`: a flight of exactly 50.00x now pays everyone still in. It has a test.
- `new-games/main.ts` and `new-games/server.ts` use the new folder, and `main.ts` has Brand's photo instead of Peep's, plus the 3 photos for the spa.
- On the games page: a new picture, `new-games/nullo-crash.webp`, and a moving one, `new-games/nullo-crash-moving.webp` (`moving` in `site-options.js`):
  the rocket shakes on the pad, about to launch. It repeats every 2.5 seconds, without a visible cut.
- Rebuilt `new-games/app.js` and `new-games/built/server.mjs`. New `screenshots/`.
- To undo it: point the imports in `main.ts` and `server.ts` back to `../games/nullo-crash/`, put `PEEP` back in `main.ts` from Git, remove `moving` for
  this game, and run `npm run build`.

### December 23, 2026: every card in the binder while testing

- Only with `npm run dev`: the test player now owns every card, also the special ones, instead of most of the yearly ones (`testing.mjs`).
  Nothing in `public/` changed. To undo it, put `testing.mjs` back from Git.

### December 23, 2026: an easier handoff for Split the G

- Only `HANDOFF.md`: a table of the files, the code for the 3 server calls, what each box shows, and the fixes for the bugs in `games/`.

### December 23, 2026: a new shack on the glass in Split the G

- The thin little house above "GOONNESS" is now a gold emblem of the real Shack, between two ears of barley. On the left, the first part: a gable, a deck,
  and a door between two windows. On the right, the longer part that was added later, with two windows, and the stovepipe behind its roof. It's drawn in code, by
  `paintShack` in `new-games/split-the-g/view.ts`. New `new-games/split-the-g.webp`, `new-games/split-the-g-moving.webp` and `screenshots/`, and a rebuilt
  `new-games/app.js`. To undo it, put those files back from Git.

### December 23, 2026: Split the G: spilling is fine, a more realistic split, and stats like the other games

All in `new-games/split-the-g/`. To undo it, put that folder, `public/new-games/app.js`, `new-games/built/server.mjs` and `screenshots/` back from Git.

- **Rules** (`sim.ts`, `RULES` is now 5, so older scores stop counting): beer on your shirt doesn't end the gulp or cost points anymore. Only where the
  line ends up counts. The result says how much you spilled. The warning is gone, and so are `spill.ts` and its tests.
- **The split** (`view.ts`): foam sticks to the glass in torn patches, the head is round, and the beer rocks and settles when the glass lands.
- **Stats** (new `StatBoxes.vue` and `StatIcon.vue`, `SplitTheGPage.vue`): three boxes at the top and a white card with a green button, as in BK Bird and
  Jockey Road. The boxes show the jackpot, your best ever, and your place today. The last one opens the club.

### December 23, 2026: Split the G fills the phone, and three coin bugs are fixed

**The screen** (`SplitTheGPage.vue`, `view.ts`, `scene.ts` in `new-games/split-the-g/`)

- On phones, the pint fills the whole screen and is bigger. The bar, the text and the button lie on the picture, and the bar goes away while you
  drink. Only the result has a white card. Computers look the same as before.

**The coins** (`new-games/server.ts`, `new-games/split-the-g/server.ts`, each with a new test in `new-games/server.test.ts`)

- Blow the Shack: sending `['free']` instead of `'free'` bought the climb (22 bets) for the price of free spins (20 bets), and won more than it cost
  over time. Now only the name itself is accepted.
- A gulp that ran past midnight counted for the jackpot, but not as your personal best.
- The 500 last plays were remembered for everyone together, so many plays by others could make a retry count as a new bet. Now it's 100 for each player.

Rebuilt `new-games/app.js` and `new-games/built/server.mjs`. To undo it, put those files back from Git.

### December 23, 2026: Split the G always has its bubbles, also on the games page

- The bubbles in the beer always sink, just as strongly before and after you grab the pint, so the beer never changes colour. They stand
  still for people who asked their device for less motion. The glass is turned a bit, so your hand doesn't hide the word (`view.ts`,
  `SplitTheGPage.vue`). Rebuilt `new-games/app.js`.
- On the games page, the picture of the game moves: added `new-games/split-the-g-moving.webp`, a loop of 3 seconds, made from the game's own
  picture. People who asked their device for less motion see the still one, `new-games/split-the-g.webp`.
- Edited `new-games/tiles.js` and `site-options.js` (`moving`). To undo only that, remove `moving: true` from `site-options.js`.

### December 23, 2026: Split the G has a better hand, and warns before you spill

Only in `new-games/split-the-g/`. The rules (`sim.ts`) and the server didn't change, so older scores still count.

- **The hand** is new (`view.ts`): a thumb with a joint and a nail, four separate fingers, skin, and a knitted sleeve with a cuff. It holds the
  glass a little tighter as you lift. It fits all eight glasses.
- **Tipping too far** ended the gulp without a word, which felt like a bug. Now beer runs over the rim, and a sound, a buzz and "Too fast! Ease off"
  warn you, about half a second before the end. The new `spill.ts` looks 0.3 seconds ahead for that, with the rules of `sim.ts`.
- When the game ends the gulp, it says why: too much on your shirt, out of breath, or it stopped running.
- The rim doesn't fall apart into black dashes anymore. On the result, the whole word shows, and the lines don't cross the names (`scene.ts`).
- New picture `new-games/split-the-g.webp`, and new `screenshots/`. Rebuilt `new-games/app.js`.
- The design and the plan are in `docs/superpowers/`.
- To undo it: put `new-games/split-the-g/`, `public/new-games/` and `screenshots/` back from Git, and delete `spill.ts` and `spill.test.ts`.

### December 23, 2026: only Games is marked in the menu on the games page

- Edited `assets/index-BoLM1i0I.js`: `games` is out of My Binder's pattern. Before, `/games` marked both My Binder and Games as the current page.
- To undo it, put `games|` back after `shop|` in that pattern.

### December 23, 2026: testing has its own command

`npm run dev` is for testing, and `npm start` now works like the real site. Nothing in `public/` changed.

- With `npm run dev`, Split the G can be played again and again, with the glass you choose. **With `npm start`, it's now one pint a day.**
- With `npm run dev`, you're signed in as a test player, with sample cards and coins, so no page asks for a login. The new `testing.mjs`
  stands in for Firebase, so no real account is used or made. What the real server does (opening packs, trades, and playing the four
  original games) is still refused.
- Testing saves in its own file, `.new-games.testing.json`.
- Edited `server.mjs`, `package.json`, `.gitignore` and `new-games/server.ts`, where the `REDO` setting is gone. Rebuilt `new-games/built/server.mjs`.
- To undo it: put those files back from Git, and delete `testing.mjs`.

### December 23, 2026: a handoff you can pick from

Only the documents: nothing on the site changed. To undo it, delete `screenshots/` and go back to the older `HANDOFF.md`, `README.md` and `CHANGES.md` in Git.

- `HANDOFF.md`: each game can be taken alone, with its effort and what it needs. It has pictures, and the edits to the site's own code as before and after.
- Added `screenshots/`, taken from this copy at the size of a phone. Split the G is shown without its testing buttons.

### December 23, 2026: Games in the menu

- Edited `assets/index-BoLM1i0I.js`: a Games link in the menu, after My Binder, with the gamepad icon of the bottom bar.

### December 23, 2026: Split the G, now you drink it

Only this site has it: `new-games/split-the-g/`. The pouring version is still in `games/split-the-g/`, unchanged. To go back to it,
point the imports in `new-games/main.ts`, `new-games/server.ts` and `new-games/server.test.ts` to `games/split-the-g/`, undo the
Split the G part of `server.ts`, and build.

- You see a realistic pint through your own eyes: hold and slide up to tip it, let go to stop. `view.ts` draws it, and `pov.ts` and
  `scene.ts` draw a simpler one on devices that can't.
- As in real life: the glass holds a pint, beer that stays level when the glass tips, 3 or more swallows to get to the G,
  the black line counts and the foam doesn't, and the G is out of sight while you drink. The numbers are in `sim.ts`.
- **Another glass every day**, the same for everyone: eight real pint shapes, in `LINES` in `sim.ts`. Each holds a pint, but the beer
  drops at its own speed.
- Your breath runs out, too fast ends up on your shirt, and every glass tips a bit differently.
- The server plays the whole gulp again to score it.
- While testing, with `npm run dev`, you can drink again and choose your glass.
- When the rules change, raise `RULES` in `sim.ts`: older scores stay saved, but don't count.
- New picture `new-games/split-the-g.webp`, and its button says Drink (`site-options.js`).

### December 23, 2026: the new games fit the site better

- A game that can't reach its server says why, with a Try again button, instead of staying blank.
- Their top bar looks like the site's own games, and they follow the site's sound setting.
- `npm start` restarts by itself when the server's code changes, and shows the address for a phone. It really needs no `npm install` now: the built server asked for
  `vue` before.

### December 23, 2026: Awards and Vote hidden from the menu

They're seasonal. Their pages still work by address (`/awards`, `/vote`), and so do the links on the home page.

- **To bring one back:** remove it from `hiddenFromMenu` in `public/site-options.js`.
- Edited `assets/index-BoLM1i0I.js`: the menu leaves out what's in that list.
- Added `site-options.js`.

### December 23, 2026: five new games

Split the G, Nullo Crash, Blow the Shack, Shack Street and Plinko, from [LesNullos/new-games](https://github.com/LesNullos/new-games)
at commit `8b3dcd5`. How they fit in is in the README.

- Edited `assets/index-BoLM1i0I.js`: a page for each game in `site-options.js`.
- Edited `assets/GamesPage-CnNfreAt.js`: their tiles, after the original four.
- Added `new-games/page.js` and `new-games/tiles.js` (written by hand), `new-games/app.js` (made by `npm run build`).
- Added the tile pictures: `new-games/split-the-g.webp`, `new-games/nullo-crash.webp`, `new-games/blow-the-shack.webp`,
  `new-games/shack-street.webp` and `new-games/plinko.webp`.

### December 23, 2026: the admin page needs no password

- Edited `assets/AdminPage-DOsPAWTE.js`: it starts unlocked, and the password can be left empty.
- **Only for this copy.** The real site must keep its password.

## Not from the original

nullos.ca's own server isn't public. `server.mjs` stands in for it, with the public data saved in `data/`.
The e-transfer email and password in the voting texts were taken out of `data/` and
`assets/VoteSteps-DfftCF9F.js`, because this repository is public. That's the one edited file without its original in `original/`.
