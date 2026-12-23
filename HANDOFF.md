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
| 2c | [Nullo Crash](#nullo-crash-with-brand): bail out before Brand's rocket blows up | Large: 4 server calls, one live round for everyone. The [minigames](#the-minigames-around-the-flight) are 4 small calls more, and optional | The shared part |
| 2d | [Shack Street](#the-games-one-by-one): one stock everyone trades | Large: 3 server calls, one live market for everyone | The shared part |
| 3 | [Split the G](#3-split-the-g-where-you-drink-the-pint): drink a pint in a living Irish pub, once a day | Medium: 3 server calls (the code is there), and a payout after midnight | Only the files of the shared part: it also works without coins or a jackpot |
| 4 | [Karl's face on the Games tab](#4-karls-face-on-the-games-tab): his photo is lower and centered | Tiny: one line of CSS | Nothing |
| 5 | [Numbers that fit in their box](#5-numbers-that-fit-in-their-box), in BK Bird, Jockey Road and the new games | Tiny: a font size | Nothing |
| 6 | [A calmer Games page](#6-a-calmer-games-page), with who's first under each game | Small: one page, and 1 read-only server call for the new games | Nothing. The server call only if you take new games |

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

### Every change, and where it's explained

Checked on December 23, 2026 by comparing each file with the original site. `npm run changes` lists the same files.

| File in `public/` | What was changed | Part |
|---|---|---|
| `assets/index-BoLM1i0I.js` | The menu, and a route for each new game | [1](#1-the-menu-awards-and-vote-out-games-in), [2](#how-to-add-them) |
| `assets/GamesPage-CnNfreAt.js` | The tiles of the new games, and the simpler tiles | [2](#how-to-add-them), [6](#6-a-calmer-games-page) |
| `assets/GamesPage-DBsTm_UL.css` | Karl's photo, and the simpler tiles | [4](#4-karls-face-on-the-games-tab), [6](#6-a-calmer-games-page) |
| `assets/FlappyPage-DTt06CQQ.js`, `assets/JockeyPage-Do0Clpvo.js` | The size of the numbers | [5](#5-numbers-that-fit-in-their-box) |
| `assets/AdminPage-DOsPAWTE.js` | No password | [Only for this copy](#only-for-this-copy-dont-bring-these-over) |
| `assets/VoteSteps-DfftCF9F.js` | E-transfer email and password taken out | [Only for this copy](#only-for-this-copy-dont-bring-these-over) |
| `site-options.js` (new) | What the menu hides, and the list of new games | [1](#1-the-menu-awards-and-vote-out-games-in), [2](#how-to-add-them) |
| `new-games/*.webp` (new) | The pictures of the tiles | [2](#how-to-add-them) |
| `new-games/*.js` (new) | What puts the games into compiled code | [Only for this copy](#only-for-this-copy-dont-bring-these-over) |

**Never bring over** the admin page without a password, or anything else under [Only for this copy](#only-for-this-copy-dont-bring-these-over).

## Prompt to start with

Put the numbers you want in the first line:

> I want these changes from the `copy-of-Nullos.ca` repository: **1, 2a, 3**. Read its `HANDOFF.md`, and `games/CLAUDE.md` if I picked a
> game. Compare them with how our site does things. Before you write code, give me a plan for only those changes, one at a time, and
> ask me the questions under "Decide first" that go with them. Don't bring over anything listed under "Only for this copy".

## Only for this copy: don't bring these over

- **The admin page opens without a password** (`AdminPage-DOsPAWTE.js`). Only for looking around in the copy, which has no real admin
  data. On the real site, keep the password, and keep checking it on the server.
- **Testing mode**, `npm run dev`: a player who is already signed in, with every card and some coins, and made-up players in the leaderboards (`testing.mjs`). `npm start` has none of it.
  Two games also have code for it, turned on by `redo` in `new-games/server.ts`:
  - **Split the G:** endless replays and a choice of glass. Never pass `redo` or `wanted` to the functions in `split-the-g/server.ts`. The page then
    hides both by itself.
  - **Nullo Crash:** a launch button. Take that code out: step 3 of [Nullo Crash, with Brand](#nullo-crash-with-brand) says where.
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
- **Add:** Games, to `/games`, after My Binder and above the dashed line, in `bg-pinky`, with the gamepad icon the bottom bar already uses. It's marked as the current
  page on `/games`. The menu is then: Lobby, My Binder, Games, Leaderboard, Shacks, Nullos, Admin.
- **Move the dashed line:** it's the bottom border of My Binder's `<li>`. Put those classes on the `<li>` of Games instead, `short:col-span-2` too.
- **Change My Binder too:** it's a separate link with its own pattern, which includes `games`. Take `games` out of it, or both links are marked
  as the current page on `/games`.
- **Not changed:** the pages and their routes, `/awards/:slug` too, and the links to them on the home page.
- **Done when:** Awards and Vote aren't in the menu but still open by their address, Games is above the line, and only Games is marked on `/games`.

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

  // In the template, the dashed line goes from My Binder to Games
- <li>                                    <!-- each link of the list -->
+ <li :class="link.to === '/games' ? 'border-b-[3px] border-dashed border-black/20 pb-2 short:col-span-2' : ''">
- <li v-if="index === 0" class="border-b-[3px] border-dashed border-black/20 pb-2 short:col-span-2">   <!-- My Binder -->
+ <li v-if="index === 0">
```

## 2. The new games

Take the ones you like. What's in this part also goes for Split the G, which has [its own part](#3-split-the-g-where-you-drink-the-pint) below.

### The games, one by one

| 2a. Plinko | 2b. Blow the Shack | 2c. Nullo Crash | 2d. Shack Street |
|---|---|---|---|
| <img src="screenshots/plinko.webp" width="200" alt="Balls falling down the Plinko board"> | <img src="screenshots/blow-the-shack.webp" width="200" alt="The slot machine in a shack"> | <img src="screenshots/nullo-crash.webp" width="200" alt="Brand in his rocket, in front of the northern lights"> | <img src="screenshots/shack-street.webp" width="200" alt="A stock price falling"> |
| Drop balls down the pegs, up to 12 at once. The edges pay 30x. | 5 reels, free spins, and a bonus you can buy. Up to 500x. | Everyone is on the same flight. Bail out before Brand's rocket blows up. | Everyone trades the same stock. A new day every minute. |
| [README](games/plinko/README.md) | [README](games/blow-the-shack/README.md) | [This site's own version](#nullo-crash-with-brand) | [README](games/shack-street/README.md) |

### How to add them

- **Source:** `games/`, an unchanged copy of [LesNullos/new-games](https://github.com/LesNullos/new-games) at commit `8b3dcd5`.
- **The theme:** the games need Vue 3, Tailwind 4, and the site's own colours, font and shadow. `new-games/style.css` has the names they use.
- **Follow `games/CLAUDE.md`.** It has the steps, the rules for coins, the traps with Firestore, and the checks. `games/shared/README.md`
  covers the coins and the jackpot, and each game has its own README.
- **`playground/` isn't in this repository.** When those guides say to follow `playground/fakeServer.ts`, it's
  [here](https://github.com/LesNullos/new-games/blob/8b3dcd5/playground/fakeServer.ts).
- **Another example of the server part:** `new-games/server.ts`, with its tests in `new-games/server.test.ts`. It connects all five games to one
  bank. It keeps everything in memory and one file, so on the real site each call needs a database transaction instead.
- **Routes,** for the games you take: `/split-the-g`, `/nullo-crash`, `/blow-the-shack`, `/shack-street` and `/plinko`, with `meta: { fullscreen: true }`, like the
  site's own games.
- **Tiles on the games page,** after the original four and in the same style. On this copy they already look like [change 6](#6-a-calmer-games-page). The names are in `newGames` in
  `public/site-options.js`, and the pictures are `public/new-games/<id>.webp`.
  Split the G and Nullo Crash also have a moving one, `<id>-moving.webp`: show the still one with `prefers-reduced-motion`, as in `public/new-games/tiles.js`. [See all the tiles](screenshots/games-page.webp).

The edits to the site's own code are only these, rewritten from the compiled code:

```diff
  // The routes, before the one that catches every other address. One per game:
+ { path: '/plinko', name: 'Plinko', component: () => import('…/YourPlinkoPage.vue'), meta: { fullscreen: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' },

  <!-- The games page, after the Sleepy Karl Baccarat tile. One per game, built like the other tiles.
       With change 6, use its tile. Without it, copy one of the tiles you have, with its price and play button: -->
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
- **Nullo Crash** needs Brand's `brand` photo, the `spa` photos of the friends in the spa, and the `crew` photos of the friends in the sky. See `BRAND`, `SPA` and
  `CREW` in `new-games/main.ts`.

**Bugs in `games/` to know about.** They were found by attacking the coin system here. `games/` is an exact copy, so it still has them:

- **Free money in Blow the Shack.** `spin(bet, random, buy)` accepts a list: `['free']` costs 20 bets, but plays the climb, which is worth about 20.6.
  Add this at the top of `spin` in `games/blow-the-shack/server.ts`:
  ```ts
  if (buy != null && typeof buy !== 'string') throw new Error('Unknown bonus.')
  ```
- **A retry can cost a second bet.** If you only keep the last results, keep them for each player, not the last ones of everyone together.
- **A flight of exactly 50.00x pays nobody** who is still in, in `games/nullo-crash/server.ts`: `crashAt > MAX` must be `>=`. Very rare. Fixed in
  this site's own version.
- **Win streaks in Nullo Crash are easy to fake:** cashing out right away at 1.01x counts as a win. Don't give rewards for that streak.
- **Reactions don't reach "my biggest win"** once the club was saved and loaded: `account.best` is then a copy of the win in `wins`. Only for show.

**Done when:** the checklist at the end of `games/CLAUDE.md` passes.

### Nullo Crash, with Brand

| Before takeoff | In the air | The bang | The Moon, at 50x |
|---|---|---|---|
| <img src="screenshots/nullo-crash-1-takeoff.webp" width="180" alt="Brand in a homemade rocket next to the Shack, at dusk"> | <img src="screenshots/nullo-crash.webp" width="180" alt="Brand in front of the northern lights"> | <img src="screenshots/nullo-crash-3-bang.webp" width="180" alt="Brand hanging from a parachute, with bits of rocket below"> | <img src="screenshots/nullo-crash-4-moon.webp" width="180" alt="The rocket on the Moon, between a cup and a flag"> |

For the real site. The idea is that each game is about one member of the group. This one was about Peep, and is now about Brand. It **replaces**
`games/nullo-crash/`, so don't build that one first. Same route and same 4 server calls, plus 4 optional ones for the minigames. The odds didn't change. One rule did:
**there's no auto bail-out anymore**, you always have to tap yourself. Only at 50x is everyone still in paid by itself.

**What's new:** Brand's cut-out photo from his Nullos 22 card, in a rocket made from a wooden tub. He takes off from the
real place, seen from the shore of the St. Lawrence: the Shack on its posts with solar panels and open plank stairs at each end of the porch, the deck with the long table and chairs, the round spa on its left with Peep, Jesse and Max in it, swimsuits drying on a line between two trees, a stone path to the launch platform,
the homemade launch pad, the woods all around it, the long grass, and the rocks of the U-shaped bay, with Brand at the end of its right arm. His headlamp lights the way as it gets dark. There's
something new to see at every height: clouds (1.5x), northern lights (2x), the Earth (3x), a space station (10x), asteroids (20x) and a
comet (30x). The Moon grows from 6x on, and at 50x he lands on it. After a bang, he floats down on a parachute. On phones the picture fills the screen, with the same three boxes at the top as Split the G.

#### The minigames around the flight

| Pump the rocket | Friends in the sky | Land your parachute | The crew |
|---|---|---|---|
| <img src="screenshots/nullo-crash-5-pump.webp" width="180" alt="The rocket before takeoff, its tanks filling up with pink fuel"> | <img src="screenshots/nullo-crash-6-friend.webp" width="180" alt="A friend flying next to the rocket"> | <img src="screenshots/nullo-crash-7-landing.webp" width="180" alt="A small figure under a parachute above the Shack"> | <img src="screenshots/nullo-crash-8-crew.webp" width="180" alt="The album with nine friends, some still grey"> |

- **Pump:** before takeoff, everyone taps the rocket to fill the same tank. Full, it gives a longer flame and confetti. It never changes how high the flight goes.
- **Friends:** at 8 heights, a friend flies next to the rocket for about 3 seconds: Peep (1.5x), BK (2x), Manef (3x), Thomas (5x), Jesse (7x), Karl (10x), Max (20x) and
  Charles (32x). Tap them while you're still aboard and they join your album. You meet Sim by reaching the Moon. Meeting someone counts even if you lose the bet.
- **Landing:** after you bail out, you have 5 seconds to steer into the spa (10 points), onto the deck (3) or in the grass (1). A tree or the rocks give nothing. It counts double from
  2x, triple from 5x and five times from 10x. The multiplier of the flight stays on screen, and you see others land. The ranking starts over every Monday.

**Rules to keep**

- **Never give coins for these.** Bets pay back 97%, so even small prizes would make the game pay more than it costs.
- **Nothing may depend on `crashAt`.** Friends come at fixed heights, and the wind comes from the number of the round.
- **Taps for fun are on the picture, taps for coins are in the panel.** A thumb that's still pumping at liftoff must not hit Bail out.
- The page sends where you landed, and the server only works out the points. Someone technical can fake a landing in the spa. That's fine for points, not for prizes.

**Each one is optional.** Leave a call out of `api`, and the page hides that part: `pump`, `land` and `meet`. The last two also need `crew`, which gives the album and the ranking.

**The server part** is `air.ts`. Save one `Air` next to the round, start it with `newAir()`, and in the same transaction as the round:

| When | Call |
|---|---|
| Every request, after `advance` | `open(air, round, weekOf(now))`, with `weekOf` from `shared/clubServer.ts` |
| Once for every bet that's paid | `out(air, round.id, playerId, bet.cashedAt, now)`. It gives the right to one landing |
| `pump`, `land`, `meet` | The function with the same name. `land` still has to work when the next round is already open |
| `state` | Add `view(air, playerId, now)` to what `server.ts` gives |
| `crew`, and the answer of `land` and `meet` | `crew(air, playerId)` |

See `'nullo-crash'` in `new-games/server.ts` for all of it, and its tests in `new-games/server.test.ts`.

**To bring it over**

1. Copy `games/shared/`, unless it's already there, and put `new-games/nullo-crash/` next to it. Don't copy `games/nullo-crash/`.
2. In `NulloCrashPage.vue` and `StatBoxes.vue`, change the imports from `'../../games/shared/…'` to `'../shared/…'`.
3. Write the 4 server calls as in [games/nullo-crash/README.md](games/nullo-crash/README.md), which still applies, except for `peep`
   and `auto`: it's now `bet(roundId, amount)`. Then take out the launch button, which is only for testing here:
   - `game.ts`: `held` and `launch`.
   - `server.ts`: `held` (in `Round` and in `view`), `HOUR`, `advanceHeld` and `launch`.
   - `NulloCrashPage.vue`: the "Launch (testing)" button, and the `v-else` of the `<div>` right after it.
4. Show `<NulloCrashPage :api="…" :brand="photo" :spa="friends" :crew="crew" @feel="yourHaptics" />`, with your top bar in the `header` slot. `photo` is the site's own
   `nullos/site/images/cards/2022/brand.webp` on Cloudinary. The scene is made for that photo: for another one, change `PHOTO` in `scene.ts`.
   `friends` are the 3 card photos listed as `SPA` in `new-games/main.ts`. To put other people in the spa, change them and `BATHERS` in `scene.ts`.
   `crew` has the photo of each friend in the sky, by id: `CREW` in `new-games/main.ts`. Who comes when is `FRIENDS` in `rules.ts`, and what they fly in is `friends.ts`.
5. Add the route, and a tile with `nullo-crash-moving.webp` and `nullo-crash.webp` from `public/new-games/`.
6. Run the type check and the tests. This was tried in an empty project, with the launch code taken out, with and without `air.ts`: no type errors, and all 15 tests pass.

| File | What it is | On the real site |
|---|---|---|
| `rules.ts` | The bets and the speed, as in `games/` without `AUTOS`, and the numbers of the minigames | Copy as is |
| `server.ts` | The rounds. Server only: it knows when the rocket blows up | Copy, take out the launch code. Different from `games/`: no `auto`, the 50x fix, and a text |
| `game.ts` | The types, and what the page needs from the server | Copy, take out the launch code |
| `NulloCrashPage.vue` | The whole screen | Copy, change the imports, take out the launch button |
| `StatBoxes.vue`, `StatIcon.vue` | The three boxes: your coins, your best jump, your place this week (opens the club) | Copy, then use your own coin and icons |
| `scene.ts` | Everything that moves. Plain canvas, no library | Copy as is |
| `art.ts` | Everything that doesn't: the Shack, its deck and spa, the rocks, the rocket. Drawn once, then reused | Copy as is |
| `air.ts` | The minigames. Server only | Copy as is, or leave it out with the minigames |
| `landing.ts` | How the parachute falls, and the wind | Copy as is |
| `friends.ts` | The friends in the sky, each in something that flies | Copy as is |
| `CrewSheet.vue` | The album and the landing ranking | Copy as is |
| `server.test.ts` | The tests | Copy if the site has tests |

**Good to know**

- What you see depends only on the height. Never add a sign that the bang is coming: the page doesn't know, and players would look for a pattern.
- Without the photo, or if it doesn't load, a simple Brand is drawn instead. A friend whose photo doesn't load just isn't in the spa.
- With `prefers-reduced-motion`, nothing shakes, flashes or streaks by. The minigames still work.

**Done when**

- [ ] Two phones show the same number and the same flight, and see each other bail out.
- [ ] After the bang, the Bet button waits a moment, so a late tap on Bail out doesn't place a bet.
- [ ] The three boxes fade during the flight and come back after, on phones.
- [ ] Tapping the rocket fast through liftoff never bails you out.
- [ ] If the rocket blows up right after you bail out, your landing still counts, once, and no coins move.
- [ ] A friend can only be added while you're aboard, and once per flight.
- [ ] It runs smoothly on a real iPhone. **This was never tested on a real phone.**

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
2. In `SplitTheGPage.vue`, `StatBoxes.vue` and `session.ts`, change the imports from `'../../games/shared/…'` to `'../shared/…'`.
3. Run the type check and the tests. This was tried in an empty project: no type errors, and all tests pass (28 alone, 53 with the other four games).
4. Write the 3 server calls: see the example below.
5. Add the route, and a tile with `split-the-g-moving.webp` and `split-the-g.webp` from `public/new-games/`. These two pictures you can copy.
6. Go through "Done when" at the end of this part.

| File | What it is | On the real site |
|---|---|---|
| `sim.ts` | All the rules and numbers, for the page and the server | Copy as is |
| `server.ts` | The day, the scores and the ranking. Server only: never import it in a page | Copy as is, and call it from your server calls |
| `game.ts` | The types, and what the page needs from the server | Copy as is |
| `SplitTheGPage.vue` | The whole screen. Give it `api`, a `header` slot and `@feel` for haptics | Copy, change the imports |
| `StatBoxes.vue`, `StatIcon.vue` | The three boxes at the top, and their icons | Copy, then use your own coin and icons |
| `view.ts` | The realistic picture (WebGL), with the hand, the foam and the Shack logo | Copy as is |
| `pub.ts` | What moves in the pub behind the glass | Copy as is |
| `session.ts` | The music and the talking | Copy, change the import |
| `pov.ts`, `scene.ts` | A cartoon where WebGL doesn't work, and the names on the result | Copy as is |
| `*.test.ts` | The tests | Copy if the site has tests |

**The server calls.** Each one is a single transaction: load, run this, save, return. `club` and `days` are what you saved, `days` with today and
yesterday. Without coins, leave out every line with `club`, and pass the player's name yourself.

```ts
import { randomInt, randomUUID } from 'node:crypto'
import * as clubs from '../shared/clubServer'
import * as split from './server'

/** Call first, in every call: starts today, and pays the jackpot of a day that's over, once. */
function open(club: clubs.Club, days: split.Day[], now: number) {
  clubs.roll(club, now)
  const key = split.dayOf(now)
  if (days[0]?.key !== key) days.unshift({ key, pours: [] })
  for (const day of days) {
    const players = split.closeDay(day, now)
    if (players) clubs.sharePot(club, day.key, players, now)
  }
  return days[0]!
}
/** Yesterday, only for the name of its winner. */
const before = (days: split.Day[], now: number) => {
  const noon = new Date(`${split.dayOf(now)}T12:00:00Z`).getTime()
  return days.find((day) => day.key === new Date(noon - 86_400_000).toISOString().slice(0, 10))
}

export function state(club: clubs.Club, days: split.Day[], playerId: string, now: number) {
  return split.view(open(club, days, now), before(days, now), playerId, now)
}
export function start(club: clubs.Club, days: split.Day[], playerId: string, name: string, now: number) {
  return split.start(open(club, days, now), playerId, name, randomUUID(), randomInt(2 ** 32), now)
}
export function finish(club: clubs.Club, days: split.Day[], playerId: string, id: string, tilts: number[], now: number) {
  open(club, days, now)
  const { score } = split.finish(days, playerId, id, tilts, now)
  clubs.recordScore(club, playerId, 'Split the G', score, `${score.toFixed(2)}%`)
  return state(club, days, playerId, now)
}
```

Take `playerId` and `name` from the login, never from the request. Only drop a day from `days` once it's `closed`.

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

### How it should behave

**Spilling is fine:** what you can't swallow (over 60 ml a second) runs down your shirt, but only where the line ends up counts. The verdict has `shirt`,
in ml, only to show it.

**The stats** look like those of BK Bird and Jockey Road: three boxes (`StatBoxes.vue`) and a white card. On the real site, use your own `GoonCoin`,
icons and `CartoonButton` in place of `StatIcon.vue` and the plain buttons. The row of coins in `GameHeader` is hidden here, so the last box opens the club.

| Box | Shows |
|---|---|
| Yellow | What's in the jackpot now |
| Trophy | Your best score ever |
| Crown | Before your pint, how many people drank theirs today. After it, your place, such as "#2 of 4 today" |

**The result** looks like a real pint: foam in torn patches on the glass, and the beer rocks a moment when the glass lands. It's still by the time the
score is in.

**The bubbles** in the beer always sink, equally strongly before and after you grab the pint, so the beer never changes colour. With
`prefers-reduced-motion` they stand still. This is for the real site too.

**The pub is alive** (`pub.ts`): people at the bar take a sip now and then, a fiddler and a drummer play, a bartender pulls pints, someone walks by, a fire burns, lamps and flags move,
and a neon shamrock flickers. When you grab your pint, everyone lifts theirs: "Sláinte!" From 80% you hear them cheer and clink glasses, louder from 95%. It's all out of
focus and dark, so the glass stays the star. It's drawn very small, about 20 times a second. The glass keeps mirroring the empty room, so nobody changes the colour of the beer.
With `prefers-reduced-motion` they sit still. The moving tile on the games page shows the same pub, in a loop of 3 seconds, with the same effervescence as in the game, a bit stronger to see it at that size.

**The pub is heard** (`session.ts`): quiet talking and a jig, "The Irish Washerwoman", an old traditional tune. It's made of notes in code, so there are no files. It starts after the first tap, gets
quieter while you drink, and follows the sound button.

**The screen:** on phones, the picture fills the whole screen. The bar and the text lie on it, and the bar goes away while you drink. `cover` in
`SplitTheGPage.vue` measures what they cover, so the glass stays clear of them. From 1024 pixels wide, there's a panel on the right as before.

**A gulp that ends after midnight** still counts for the day it was started. So give `recordScore` what `split.finish` returns: today's board doesn't have it.

**Done when**

- [ ] One pint a day: no replay button and no list of glasses, also after a reload.
- [ ] Two accounts get the same glass today, and another one tomorrow.
- [ ] Sending the same gulp twice changes nothing.
- [ ] The jackpot goes to the 3 closest after midnight, once.
- [ ] Tipping all the way spills, but the gulp goes on until you let go, and still gets a score.
- [ ] On a phone, the pint fills the screen, and the three boxes show the jackpot, your best, and your place.
- [ ] With less motion turned on, the tile and the bubbles stand still.
- [ ] The realistic picture runs smoothly on a real iPhone, from the home screen. **This was never tested on a real phone.**

## 4. Karl's face on the Games tab

**For the real site.** On the tile of Sleepy Karl Baccarat, the logo covered Karl's eyes. His photo is now lower and a bit more to the left, so you see his whole face.

<img src="screenshots/karl-before-after.webp" width="400" alt="The tile before, with the logo over his eyes, and after, with his whole face">

Left: before. Right: after.

In the styles of the games page, `.baccarat-karl` goes from `bottom: 0; left: 50%; width: 105%` to `bottom: -31%; left: 44.5%; width: 116%`. The tile already cuts off what sticks out.

**Done when** you see his closed eyes and his smile under the logo, on a phone and on a computer.

## 5. Numbers that fit in their box

**For the real site.** In the three boxes at the top of a game, a long number touched the sides, such as `1,000` coins. On a small phone, `610 km` broke onto two lines.

<img src="screenshots/boxes-before-after.webp" width="600" alt="Jockey Road on a small phone, before and after">

Left: before. Right: after.

- **BK Bird and Jockey Road:** the numbers are `min(1.5rem, 6vw)` instead of always `text-2xl`. The distance in Jockey Road, such as `610 km`, is
  `min(1.3rem, 5.3vw)`, with `whitespace-nowrap` and a line height of `1.8rem`.
- **Split the G and Nullo Crash:** the size follows the length of the number and the width of the box. See `fit` in their `StatBoxes.vue`. If you
  make one shared box for all the games, use that one: it also works for coins in the millions.

**Done when** `1,234,567` has some space on both sides, on a phone 320 pixels wide.

## 6. A calmer Games page

**For the real site.** Every tile had a name, a picture, a price, a second line, a play button and a separate Leaderboard button. Now it has the picture and one line: who's first, and
their score. That line is the leaderboard button.

| Before | After | The leaderboard |
|---|---|---|
| <img src="screenshots/games-page-before.webp" width="220" alt="Tiles with prices, play buttons and Leaderboard buttons"> | <img src="screenshots/games-page.webp" width="220" alt="Tiles with only a picture and who's first"> | <img src="screenshots/games-page-leaderboard.webp" width="220" alt="The leaderboard that opens"> |

- **The tile** is one card with two parts: a link around the picture, and under it a button that opens the popup you already have. Don't put the
  button inside the link.
- **The line** shows a crown, the first name of the ranking and the score: the best run in BK Bird and Jockey Road, the coins up or down in Chad Slots and Sleepy Karl Baccarat.
  It says "No score yet" when nobody played, and "Sign in to see" goes to `/account`.
- **Gone from the page:** the prices, the daily limits, the runs left and your own best. Each game shows its own when you open it.
- **Loading:** the same call as the popup, once when the page opens and once when the popup opens. If it reads every account, keep its answer for a minute or so on the server: the page is
  opened far more often than the popup was.
- **The new games** have a leaderboard too, with everyone's best score ever. The numbers were already saved, in `records` of each account. See `leaders` in `new-games/server.ts`: it gives
  names, never ids. In the popup, they say "Best ever" instead of "All time / Today".
- **Can be left out:** `flappy` and `jockey` of today (runs, coins and best) aren't used on this page anymore, nor are the play icon and the coin.
- **Where on the copy:** `public/new-games/tiles.js` (`loadBoards`, `LeaderLine`), and the styles at the end of `assets/GamesPage-DBsTm_UL.css`. Locked games keep their
  "Locked" picture.
- **Done when** the picture starts the game, the line opens that game's leaderboard, and long names are cut off with "…" while the score stays whole, also on a phone 320 pixels wide.

One tile, rewritten from the compiled code, so names will differ. The other three change the same way:

```diff
- <div class="flex flex-col gap-2">
-   <RouterLink to="/bk-bird" class="tile group" aria-label="Play BK Bird">
+ <div class="tile">
+   <RouterLink to="/bk-bird" class="relative block" aria-label="Play BK Bird">
      <span class="screen bg-[#5ec8ff]">…</span>            <!-- the picture, the name and "Locked": not changed -->
-     <span class="info">…</span>                          <!-- the price, the limits and the play button -->
    </RouterLink>
-   <button v-if="user" type="button" class="board" aria-label="BK Bird leaderboard" @click="open = 'bird'">Leaderboard</button>
+   <LeaderLine game="bird" title="BK Bird" :leader="leaderOf('bird')" @open="open = 'bird'" />
  </div>
```

`.tile` keeps its styles and now goes on the `<div>`. `.info`, `.line`, `.play` and `.board` can go. `LeaderLine` is a small new component:

```vue
<RouterLink v-if="!user" to="/account" class="leader">…Sign in to see</RouterLink>
<button v-else type="button" class="leader" :aria-label="`${title} leaderboard`" @click="$emit('open')">
  <Crown /> <span class="leader-name">{{ leader?.name ?? 'No score yet' }}</span>
  <span v-if="leader" class="leader-score">{{ leader.score }}</span>
</button>
```

| Game | Who's first | Shown as |
|---|---|---|
| BK Bird, Jockey Road | the highest `best`, above 0 | `42` |
| Chad Slots, Sleepy Karl Baccarat | the first of the list, by `net` | `+340` |
| The new games | the highest `records[title].best`, above 0 | its `text`, such as `12x` |

## Decide first

Questions for the owner of the site:

1. **Cheating in Split the G** (change 3)**.** The browser knows how the glass will behave, so someone technical could work out a perfect gulp. Reloading
   halfway also gives the same full glass again, which allows practice. The jackpot is real Goon Coins. Is that fine among friends? If not,
   a started pint could count as drunk, but then a lost connection costs the day's pint. A quick bot tried here scored 67 to 81% within a tenth of a second.
   One person with three accounts can also take all three places.
2. **Coins** (change 3)**.** The house adds 500 coins to every new jackpot, once a day at most (`POT_START`). Is that right for the real economy?
3. **The glass says "GOONNESS"** (change 3) with a gold drawing of the real Shack between two ears of barley (`paintShack` in `view.ts`, for the real site too), instead of the logo of a real brand. Keep it?
4. **A text in the shared folder still says "pour"** (change 3): `explainPot` in `games/shared/GameHeader.vue`. Change it to "drink"?
5. **Nullo Crash stars Brand** (change 2c), with his real photo. The rocket and the story are made up. Is Brand fine with it? And Peep, Jesse and Max,
   who sit in the spa with their card photos? BK, Manef, Thomas, Karl, Charles and Sim also show up in the sky, with theirs.
6. **The Awards banner on the home page** (change 1) is still there. Should it hide with the menu link?
7. **The Games page without prices and limits** (change 6)**.** You only see what a game costs, and how many runs are left, once you open it. Is that fine? If not, keep the runs left on BK Bird.

## Check for yourself

```sh
npm start         # the copy, with every change, on http://localhost:3000
npm run dev       # the same for testing: signed in, Split the G as often as you like, and a launch button in Nullo Crash
npm run changes   # every file that differs from the original site, and whether it's written down
```

- `original/` has the untouched version of every compiled file that was edited, except the voting page (see above). Compare it with the same file in
  `public/` to see an edit.
- `docs/superpowers/` has an early plan for Split the G. It's out of date, for example about the spill warning: follow this guide instead.
- `CHANGES.md` is the history, file by file.
