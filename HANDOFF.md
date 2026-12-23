# Changes to bring to the real nullos.ca

For the developer of nullos.ca, and the Claude that works in the real site's repository.

This repository is a copy of what nullos.ca sent to the browser on December 23, 2026, with changes made on top. The copy only has
the site's **compiled** files. So don't copy anything from `public/` into the real source: **make each change below in the real
source, the way that code already does things.** Names and code from the site quoted here come from the compiled files, and may look
different in the source.

## Pick what you like

Every row can be taken or left. Nothing here is all or nothing.

| # | Change | Effort | Needs |
|---|---|---|---|
| 1 | [The menu](#1-the-menu-awards-and-vote-out-games-in): Awards and Vote out, Games in | Tiny: one list of links | Nothing |
| 2a | [Plinko](#the-games-one-by-one): drop balls down the pegs | Small: 1 server call | The shared part |
| 2b | [Blow the Shack](#the-games-one-by-one): a slot machine with bonuses | Small: 1 server call | The shared part |
| 2c | [Nullo Crash](#the-games-one-by-one): cash out before Peep falls | Large: 4 server calls, one live round for everyone | The shared part |
| 2d | [Shack Street](#the-games-one-by-one): one stock everyone trades | Large: 3 server calls, one live market for everyone | The shared part |
| 3 | [Split the G](#3-split-the-g-where-you-drink-the-pint): drink a pint, once a day | Medium: 3 server calls, and a payout after midnight | Only the files of the shared part: it also works without coins or a jackpot |

- **The shared part** is medium work, done once with the first game: copy `games/shared/`, connect the real Goon Coins, and add 2 server
  calls (`state` and `react`). Every open game then calls `state` every 3 seconds. Plinko is the easiest game to test it with.
- **Large** is mostly about traffic: each open phone asks the server 3 to 4 more times a second. Work out what that costs first.
- **The lightest way to get one game:** Split the G without coins. Leave out `app.provide(CLUB, …)`, and the page hides the coins and the
  jackpot by itself. No payout after midnight, and questions 1, 2 and 4 under "Decide first" matter less or not at all.
- **The jackpot** is paid out by Split the G only, and filled by Plinko and Blow the Shack.
  - Without Split the G, nobody can win it, but it would still show at the top of every game. Then leave out `feedPot`, and
    the Jackpot button in `games/shared/GameHeader.vue`.
  - With Split the G but neither of the other two, it's the 500 coins the house adds, plus whatever wasn't won.
- Each game was tried alone, with only `games/shared/` next to it: no type errors, and its tests pass.

**Never bring over** the admin page without a password, or anything else under [Only for this copy](#only-for-this-copy-dont-bring-these-over).

## Prompt to start with

Put the numbers you want in the first line:

> I want these changes from the `copy-of-Nullos.ca` repository: **1, 2a, 3**. Read its `HANDOFF.md`, and `games/CLAUDE.md` if I picked a
> game. Compare them with how our site does things. Before you write code, give me a plan for only those changes, one at a time, and
> ask me the questions under "Decide first" that go with them. Don't bring over anything listed under "Only for this copy".

## Only for this copy: don't bring these over

- **The admin page opens without a password** (`AdminPage-DOsPAWTE.js`). Only for looking around in the copy, which has no real admin
  data. On the real site, keep the password, and keep checking it on the server.
- **Testing mode**, `npm run dev`: a player who is already signed in, with sample cards and coins (`testing.mjs`), and Split the G with
  endless replays and a choice of glass (`redo` in `new-games/server.ts`). `npm start` has none of it. On the real site, never pass `redo` or `wanted` to the functions in `split-the-g/server.ts`. The page then hides both by itself.
- **Guests with 1000 coins**, topped up every day, kept by cookie in `.new-games.json`. The real site has accounts and Goon Coins.
- **The voting texts without the e-transfer email and password** (`VoteSteps-DfftCF9F.js`). They were only taken out because this
  repository is public.
- `server.mjs` and `data/`: they stand in for the real server.
- `public/new-games/page.js`, `tiles.js` and `app.js`, and `new-games/main.ts`: they squeeze the games into compiled code. In the real
  source, the games are normal Vue pages.

## 1. The menu: Awards and Vote out, Games in

| Before | After |
|---|---|
| <img src="screenshots/menu-before.webp" width="260" alt="The menu with Vote and Awards"> | <img src="screenshots/menu-after.webp" width="260" alt="The menu with Games, without Vote and Awards"> |

Awards and Vote are seasonal. They should be easy to bring back when their season starts. Games is there for quick access.

- **Where:** the list of links in the `NavMenu` component. In the original: Lobby, Vote, Leaderboard, Shacks, Nullos, Awards, Admin.
- **What:** leave out `/vote` and `/awards`. On the copy, that's one list to change, `hiddenFromMenu` in `public/site-options.js`:
  `[...links].filter((link) => !hiddenFromMenu.includes(link.to))`. Do something as simple.
- **Add:** Games, to `/games`, after My Binder, in `bg-pinky`, with the gamepad icon the bottom bar already uses. It's marked as the current
  page on `/games`. The menu is then: Lobby, My Binder, Games, Leaderboard, Shacks, Nullos, Admin.
- **Change My Binder too:** it's a separate link with its own pattern, which includes `games`. Take `games` out of it, or both links are marked
  as the current page on `/games`.
- **Not changed:** the pages and their routes, `/awards/:slug` too, and the links to them on the home page.
- **Done when:** Awards and Vote aren't in the menu but still open by their address, Games is, and only Games is marked on `/games`.

The whole edit, rewritten from the compiled code, so names will differ. My Binder isn't in this list: it's drawn after the first link.

```diff
  const links = computed(() => [
    { to: '/', label: 'Lobby', icon: HomeIcon, color: 'bg-yellowy' },
+   { to: '/games', label: 'Games', icon: GamepadIcon, color: 'bg-pinky', match: /^\/games/ },
    { to: '/vote', label: 'Vote', … },
    …
    { to: '/admin', label: 'Admin', … },
- ])
+ ].filter((link) => !hiddenFromMenu.includes(link.to)))   // hiddenFromMenu = ['/vote', '/awards']

  // My Binder is no longer the current page on /games
- const binder = { to: '/binder', match: /^\/(binder|packs|trade|shop|games|slots|bk-bird|jockey)/ }
+ const binder = { to: '/binder', match: /^\/(binder|packs|trade|shop|slots|bk-bird|jockey)/ }
```

## 2. The new games

Take the ones you like. What's in this part also goes for Split the G, which has [its own part](#3-split-the-g-where-you-drink-the-pint) below.

### The games, one by one

| 2a. Plinko | 2b. Blow the Shack | 2c. Nullo Crash | 2d. Shack Street |
|---|---|---|---|
| <img src="screenshots/plinko.webp" width="200" alt="Balls falling down the Plinko board"> | <img src="screenshots/blow-the-shack.webp" width="200" alt="The slot machine in a shack"> | <img src="screenshots/nullo-crash.webp" width="200" alt="Peep flying at 1.53x"> | <img src="screenshots/shack-street.webp" width="200" alt="A stock price falling"> |
| Drop balls down the pegs, up to 12 at once. The edges pay 30x. | 5 reels, free spins, and a bonus you can buy. Up to 500x. | Everyone is on the same flight. Cash out before Peep falls. | Everyone trades the same stock. A new day every minute. |
| [README](games/plinko/README.md) | [README](games/blow-the-shack/README.md) | [README](games/nullo-crash/README.md) | [README](games/shack-street/README.md) |

### How to add them

- **Source:** `games/`, an unchanged copy of [LesNullos/new-games](https://github.com/LesNullos/new-games) at commit `8b3dcd5`.
- **Follow `games/CLAUDE.md`.** It has the steps, the rules for coins, the traps with Firestore, and the checks. `games/shared/README.md`
  covers the coins and the jackpot, and each game has its own README.
- **`playground/` isn't in this repository.** When those guides say to follow `playground/fakeServer.ts`, it's
  [here](https://github.com/LesNullos/new-games/blob/8b3dcd5/playground/fakeServer.ts).
- **Another example of the server part:** `new-games/server.ts`, with its tests in `new-games/server.test.ts`. It connects all five games to one
  bank. It keeps everything in memory and one file, so on the real site each call needs a database transaction instead.
- **Routes,** for the games you take: `/split-the-g`, `/nullo-crash`, `/blow-the-shack`, `/shack-street` and `/plinko`, with `meta: { fullscreen: true }`, like the
  site's own games.
- **Tiles on the games page,** after the original four and in the same style. The texts and colours are in `newGames` in
  `public/site-options.js`, and the pictures are `public/new-games/<id>.webp`.
  Split the G also has a moving one, `split-the-g-moving.webp`: show the still one with `prefers-reduced-motion`, as in `public/new-games/tiles.js`. [See all the tiles](screenshots/games-page.webp).

The edits to the site's own code are only these, rewritten from the compiled code:

```diff
  // The routes, before the one that catches every other address. One per game:
+ { path: '/plinko', name: 'Plinko', component: () => import('…/YourPlinkoPage.vue'), meta: { fullscreen: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' },

  <!-- The games page, after the Sleepy Karl Baccarat tile. One per game, built like the other tiles: -->
+ <RouterLink to="/plinko" class="tile group" aria-label="Play Plinko">…</RouterLink>
```

`YourPlinkoPage.vue` is a small page of your own that shows `PlinkoPage` with its `api`, its `header` and your haptics.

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

| Before you drink | While you drink | The result |
|---|---|---|
| <img src="screenshots/split-the-g-1-start.webp" width="220" alt="A full pint held in a hand"> | <img src="screenshots/split-the-g-2-drinking.webp" width="220" alt="The foam seen from above while drinking"> | <img src="screenshots/split-the-g-3-result.webp" width="220" alt="Where the beer line landed against the G, and the ranking"> |

This **replaces** `games/split-the-g/`, where you pour, so don't build that one first. Same route, same place in the jackpot, still
one free try a day. It also needs what's under [How to add them](#how-to-add-them).

You see a realistic pint through your own eyes. Hold and slide up to tip it, and let go when the black line will cross the middle of
the G. You can't see the G while you drink. There's another glass shape every day, the same for everyone.

**To bring it over**

1. Copy `games/shared/`, unless it's already there from another game, and put `new-games/split-the-g/` next to it. Don't copy `games/split-the-g/`.
2. In `SplitTheGPage.vue`, change the imports from `'../../games/shared/…'` to `'../shared/…'`.
3. Run the type check and the tests. This was tried in an empty project: no type errors, and all tests pass (30 alone, 54 with the other four games).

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

**When you tip too far,** the game ends the gulp after 25 ml on your shirt, only about 0.3 seconds after the first spill. That's on purpose, but it has to
be explained, or it feels like a bug. So `spill.ts` looks ahead and warns first, and the page says why a gulp ended.

**The bubbles** in the beer always sink, equally strongly before and after you grab the pint, so the beer never changes colour. With
`prefers-reduced-motion` they stand still. This is for the real site too.

**The files:** `sim.ts` has all the rules and numbers. `spill.ts` has the warning, for the page only. `view.ts` draws the realistic picture with WebGL, and gets less sharp on slow phones.
`pov.ts` and `scene.ts` draw a cartoon where WebGL doesn't work. `server.ts` is for the server only.

**Done when**

- [ ] One pint a day: no replay button and no list of glasses, also after a reload.
- [ ] Two accounts get the same glass today, and another one tomorrow.
- [ ] Sending the same gulp twice changes nothing.
- [ ] The jackpot goes to the 3 closest after midnight, once.
- [ ] Tipping all the way shows "Too fast! Ease off" before the gulp ends, and then says why it ended.
- [ ] The realistic picture runs smoothly on a real iPhone, from the home screen. **This was never tested on a real phone.**

## Decide first

Questions for the owner of the site:

1. **Cheating in Split the G** (change 3)**.** The browser knows how the glass will behave, so someone technical could work out a perfect gulp. Reloading
   halfway also gives the same full glass again, which allows practice. The jackpot is real Goon Coins. Is that fine among friends? If not,
   a started pint could count as drunk, but then a lost connection costs the day's pint.
2. **Coins** (change 3)**.** The house adds 500 coins to every new jackpot, once a day at most (`POT_START`). Is that right for the real economy?
3. **The glass says "GOONNESS"** (change 3) with a small shack, instead of the logo of a real brand. Keep it?
4. **A text in the shared folder still says "pour"** (change 3): `explainPot` in `games/shared/GameHeader.vue`. Change it to "drink"?
5. **The Awards banner on the home page** (change 1) is still there. Should it hide with the menu link?

## Check for yourself

```sh
npm start         # the copy, with every change, on http://localhost:3000
npm run dev       # the same for testing: signed in, and Split the G as often as you like
npm run changes   # every file that differs from the original site, and whether it's written down
```

- `original/` has the untouched version of three of the compiled files that were edited: the menu and the routes (`index-BoLM1i0I.js`), the
  games page (`GamesPage-CnNfreAt.js`) and the admin page (`AdminPage-DOsPAWTE.js`). The only other edited file is the voting page (see above).
- `CHANGES.md` is the history, file by file.
