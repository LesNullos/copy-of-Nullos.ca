# Changes to bring to the real nullos.ca

For the developer of nullos.ca, and the Claude that works in the real site's repository.

This repository is a copy of what nullos.ca sent to the browser on December 23, 2026, with changes made on top. The copy only has
the site's **compiled** files. So don't copy anything from `public/` into the real source: **make each change below in the real
source, the way that code already does things.** Names and code from the site quoted here come from the compiled files, and may look
different in the source.

## Prompt to start with

> Read `HANDOFF.md` in the `copy-of-Nullos.ca` repository, then `games/CLAUDE.md` there. Compare them with how our site does things.
> Before you write code, give me a plan for changes 1 to 3, one at a time, and ask me about everything under "Decide first". Don't
> bring over anything listed under "Only for this copy".

## Overview

| # | Change | For the real site? |
|---|---|---|
| 1 | The menu: Awards and Vote out, Games in | Yes |
| 2 | Five new games, with their club and jackpot | Yes |
| 3 | A new Split the G, where you drink the pint | Yes, instead of the one in change 2 |
| – | Admin page without a password | **No, never** |
| – | Everything else under "Only for this copy" | **No** |

## Only for this copy: don't bring these over

- **The admin page opens without a password** (`AdminPage-DOsPAWTE.js`). Only for looking around in the copy, which has no real admin
  data. On the real site, keep the password, and keep checking it on the server.
- **Testing mode of Split the G**: endless replays and choosing the glass. It's `REDO = true` in `new-games/server.ts`. On the real
  site, never pass `redo` or `wanted` to the functions in `split-the-g/server.ts`. The page then hides both by itself.
- **Guests with 1000 coins**, topped up every day, kept by cookie in `.new-games.json`. The real site has accounts and Goon Coins.
- **The voting texts without the e-transfer email and password** (`VoteSteps-DfftCF9F.js`). They were only taken out because this
  repository is public.
- `server.mjs` and `data/`: they stand in for the real server.
- `public/new-games/page.js`, `tiles.js` and `app.js`, and `new-games/main.ts`: they squeeze the games into compiled code. In the real
  source, the games are normal Vue pages.

## 1. The menu: Awards and Vote out, Games in

Awards and Vote are seasonal. They should be easy to bring back when their season starts. Games is there for quick access.

- **Where:** the list of links in the `NavMenu` component. In the original: Lobby, Vote, Leaderboard, Shacks, Nullos, Awards, Admin.
- **What:** leave out `/vote` and `/awards`. On the copy, that's one list to change, `hiddenFromMenu` in `public/site-options.js`:
  `[...links].filter((link) => !hiddenFromMenu.includes(link.to))`. Do something as simple.
- **Add:** Games, to `/games`, after My Binder, in `bg-pinky`, with the gamepad icon the bottom bar already uses. It's marked as the current
  page on `/games`. The menu is then: Lobby, My Binder, Games, Leaderboard, Shacks, Nullos, Admin.
- **Not changed:** the pages and their routes, `/awards/:slug` too, and the links to them on the home page.
- **Done when:** Awards and Vote aren't in the menu but still open by their address, and Games is.

## 2. Five new games

Split the G, Nullo Crash, Blow the Shack, Shack Street and Plinko.

- **Source:** `games/`, an unchanged copy of [LesNullos/new-games](https://github.com/LesNullos/new-games) at commit `8b3dcd5`.
- **Follow `games/CLAUDE.md`.** It has the steps, the rules for coins, the traps with Firestore, and the checks. `games/shared/README.md`
  covers the coins and the jackpot, and each game has its own README.
- **An example of the server part:** `new-games/server.ts`, with its tests in `new-games/server.test.ts`. It connects all five games to one
  bank. It keeps everything in memory and one file, so on the real site each call needs a database transaction instead.
- **Routes:** `/split-the-g`, `/nullo-crash`, `/blow-the-shack`, `/shack-street` and `/plinko`, with `meta: { fullscreen: true }`, like the
  site's own games.
- **Tiles on the games page,** after the original four and in the same style. The texts and colours are in `newGames` in
  `public/site-options.js`, and the pictures are `public/new-games/<id>.webp`.

What the copy adds around the games, and is worth doing too:

- **The top bar** is the one of the site's own games, in each game's `header` slot, with a Quit button to `/games`. Keep its right side
  free for the sound button. See `new-games/GameBar.vue`.
- **If the server doesn't answer** when a game opens, show why, with a Try again button. Without that, Nullo Crash and Shack Street stay
  blank. See `new-games/GameRoot.vue`.
- **The site's sound setting** also counts for the games, both ways. The games keep theirs in `localStorage`, `nullos.games.muted`, as `1`
  or `0`. See `mount` in `new-games/main.ts`.
- **Haptics:** each game's `feel` event goes to the site's own haptics.
- **Nullo Crash** needs a `peep` picture. See `PEEP` in `new-games/main.ts`.

**Done when:** the checklist at the end of `games/CLAUDE.md` passes.

## 3. Split the G, where you drink the pint

This **replaces** `games/split-the-g/`, where you pour. Same route, same place in the jackpot, still one free try a day.

You see a realistic pint through your own eyes. Hold and slide up to tip it, and let go when the black line will cross the middle of
the G. You can't see the G while you drink. There's another glass shape every day, the same for everyone.

**To bring it over**

1. Copy `games/`, then replace its `split-the-g/` folder with `new-games/split-the-g/`.
2. In `SplitTheGPage.vue`, change the imports from `'../../games/shared/…'` to `'../shared/…'`.
3. Run the type check and the tests. This was tried in an empty project: no type errors, and all 50 tests pass.

**What's different from `games/split-the-g/README.md`** (the rest of it still applies)

| Call | Now |
|---|---|
| `start()` | returns `{ id, seed, shape }`. `shape` is the glass, picked by `start` in `server.ts` from the date |
| `finish(id, tilts)` | gets a list of whole numbers from 0 to 1000, at most 1500, instead of `stopMs`: about 8 KB |
| `state()` | also has `shape`, and `redo`, which must be `false` |

- Each saved pint also has `shape` and `rules`. `tilts` doesn't need saving, only the verdict.
- The server scores by playing the whole gulp again. The page and the server must run the same `sim.ts`, so release them together.
- After changing a number in `sim.ts` that affects scores, raise `RULES`. Older scores then stop counting.
- Only add glasses at the end of `LINES`: saved pints point to their place in that list.

**The files:** `sim.ts` has all the rules and numbers. `view.ts` draws the realistic picture with WebGL, and gets less sharp on slow phones.
`pov.ts` and `scene.ts` draw a cartoon where WebGL doesn't work. `server.ts` is for the server only.

**Done when**

- [ ] One pint a day: no replay button and no list of glasses, also after a reload.
- [ ] Two accounts get the same glass today, and another one tomorrow.
- [ ] Sending the same gulp twice changes nothing.
- [ ] The jackpot goes to the 3 closest after midnight, once.
- [ ] The realistic picture runs smoothly on a real iPhone, from the home screen. **This was never tested on a real phone.**

## Decide first

Questions for the owner of the site:

1. **Cheating in Split the G.** The browser knows how the glass will behave, so someone technical could work out a perfect gulp. Reloading
   halfway also gives the same full glass again, which allows practice. The jackpot is real Goon Coins. Is that fine among friends? If not,
   a started pint could count as drunk, but then a lost connection costs the day's pint.
2. **Coins.** The house adds 500 coins to every new jackpot, once a day at most (`POT_START`). Is that right for the real economy?
3. **The glass says "GOONNESS"** with a small shack, instead of the logo of a real brand. Keep it?
4. **A text in the shared folder still says "pour"**: `explainPot` in `games/shared/GameHeader.vue`. Change it to "drink" along with change 3.
5. **The Awards banner on the home page** is still there. Should it hide with the menu link?

## Check for yourself

```sh
npm start         # the copy, with every change, on http://localhost:3000
npm run changes   # every file that differs from the original site, and whether it's written down
```

- `original/` has the untouched version of three of the compiled files that were edited: the menu and the routes (`index-BoLM1i0I.js`), the
  games page (`GamesPage-CnNfreAt.js`) and the admin page (`AdminPage-DOsPAWTE.js`). The only other edited file is the voting page (see above).
- `CHANGES.md` is the history, file by file.
