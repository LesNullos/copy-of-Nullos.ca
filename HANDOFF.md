# Changes to bring to the real nullos.ca

For the developer of nullos.ca, and the Claude that works in the real site's repository.

This repository is a copy of what nullos.ca sent to the browser on December 23, 2026, with changes made on top. The copy only has
the site's **compiled** files. So don't copy anything from `public/` into the real source: **make each change below in the real
source, the way that code already does things.** Names and code from the site quoted here come from the compiled files, and may look
different in the source.

## Pick what you like

**The easy way: open [`pick.html`](pick.html) in your browser** (download this repository, then double-click the file). Tick what you want. It adds what your choices need, lists the
questions to settle first, and writes the prompt for your Claude.

Or choose here: every row can be taken or left, and the numbers go in the [prompt](#prompt-to-start-with).

**Quick fixes.** Small things in the site you already have. Each stands alone.

| # | Change | Effort | Needs |
|---|---|---|---|
| 5 | [Numbers that fit in their box](#5-numbers-that-fit-in-their-box), in BK Bird, Jockey Road and the new games | Tiny: a font size | Nothing |
| 8 | [Your own card count in the binder](#8-your-own-card-count-in-the-binder): a bug fix | Tiny: one line | Nothing |
| 12 | [A menu count with two digits](#12-a-menu-count-with-two-digits): a bug fix | Tiny: one class | Nothing |
| 10 | [Chad Slots: lights that alternate, and a tile that moves](#10-chad-slots-the-lights-and-the-tile) | Tiny for the lights: one line. Small for the tile: one picture and some CSS | Nothing |
| 4 | [Karl's face on the Games tab](#4-karls-face-on-the-games-tab): his photo is lower and centered, he breathes, and the Z's of the name are whole | Tiny: a few lines of CSS | Nothing |

**The menu and the Games page.** For the site you already have, too.

| # | Change | Effort | Needs |
|---|---|---|---|
| 1 | [The menu](#1-the-menu-awards-and-vote-out-games-in): Awards and Vote out, Games in | Tiny: one list of links | Nothing |
| 6 | [A calmer Games page](#6-a-calmer-games-page), with who's first under each game | Small: one page, and 1 read-only server call for the new games | Nothing. The server call only if you take new games |
| 17 | [The next milestone in your own four games, and a friend's score to beat](#17-the-next-milestone-and-a-friends-score-to-beat) | Small: two components, placed in four pages. Nothing on the server | Nothing |

**New games.** Take one, or all of them.

| # | Change | Effort | Needs |
|---|---|---|---|
| 2a | [Bongaroo](#bongaroo-with-jesse): Plinko, renamed and built around Jesse | Small: 1 server call | The shared part |
| 2b | [Blow the Shack](#blow-the-shack-with-max-and-manef): a slot machine with bonuses, with Max and Manef | Small: 1 server call | The shared part |
| 2c | [Nullo Crash](#nullo-crash-with-brand): bail out before Brand's rocket blows up | Large: 4 server calls, one live round for everyone. The [minigames](#the-minigames-around-the-flight) are 4 small calls more, and optional | The shared part |
| 2d | [Shack Street](#shack-street-with-peep): one stock everyone trades, with Peep | Large: 3 server calls, one live market for everyone | The shared part |
| 3 | [Split the G](#3-split-the-g-where-you-drink-the-pint): drink a pint in a living Irish pub, once a day | Medium: 3 server calls (the code is there), and a payout after midnight | Only the files of the shared part: it also works without coins or a jackpot |

**Extras for the new games.** Each one only makes sense with the game in its last column.

| # | Change | Effort | Needs |
|---|---|---|---|
| 13 | [Milestones for Bongaroo](#13-milestones-for-bongaroo), with a new card of Jesse | Small: a few rows in your list of milestones, and one small file on the server | 2a |
| 15 | [Milestones for Blow the Shack](#15-milestones-for-blow-the-shack), with a new card of Manef | Small: a few rows in your list of milestones, and one small file on the server | 2b |
| 9 | [Milestones for Nullo Crash](#9-milestones-for-nullo-crash), with a new card of Brand | Small: a few rows in your list of milestones, and their progress on the server | 2c. Two of them also need the friends in the sky |
| 11 | [Milestones for Shack Street](#11-milestones-for-shack-street), with a new card of Peep | Small: a few rows in your list of milestones, and one small file on the server | 2d |
| 16 | [Milestones for Split the G](#16-milestones-for-split-the-g) | Small: a few rows in your list of milestones, and one small file on the server | 3 |
| 7 | [Every game fills the jackpot](#7-every-game-fills-the-jackpot), the site's own four too | Small: one line where each game pays | 3, and the shared part |
| 14 | [Fixes from the audit](#14-fixes-from-the-audit): a cheat, lost taps, spoilers, and phones on their side | Small. Most of it comes along with the game's files | The new games you take |

- **The shared part** is medium work, done once with the first game: copy `games/shared/`, connect the real Goon Coins, and add 2 server
  calls (`state` and `react`). Every open game then calls `state` every 3 seconds. Bongaroo is the easiest game to test it with.
- **Large** is mostly about traffic: each open phone asks the server 3 to 4 more times a second. Work out what that costs first.
- **The lightest way to get one game:** Split the G without coins. Leave out `app.provide(CLUB, …)`, and the page hides the coins and the
  jackpot by itself. No payout after midnight, and questions 1, 2 and 4 under "Decide first" matter less or not at all.
- **The jackpot** is paid out by Split the G only, and [filled by every game](#7-every-game-fills-the-jackpot).
  - Without Split the G, nobody can win it, but it would still show at the top of every game. Then leave out `feedPot`, and
    the Jackpot button in `games/shared/GameHeader.vue`.
  - With Split the G and no other game, it's the 500 coins the house adds, 10 more for each pint, plus whatever wasn't won.
- Each game was tried alone, with only `games/shared/` next to it: no type errors, and its tests pass.

### Every change, and where it's explained

Checked on December 23, 2026 by comparing each file with the original site. `npm run changes` lists the same files.

| File in `public/` | What was changed | Part |
|---|---|---|
| `assets/index-BoLM1i0I.js` | The menu, a route for each new game, the milestones of the five new games, the cards of Brand, Peep, Jesse and Manef, and the count on the menu button | [1](#1-the-menu-awards-and-vote-out-games-in), [2](#how-to-add-them), [9](#9-milestones-for-nullo-crash), [11](#11-milestones-for-shack-street), [12](#12-a-menu-count-with-two-digits), [13](#13-milestones-for-bongaroo), [15](#15-milestones-for-blow-the-shack), [16](#16-milestones-for-split-the-g) |
| `assets/GamesPage-CnNfreAt.js` | The tiles of the new games, the simpler tiles, and what moves on Chad Slots | [2](#how-to-add-them), [6](#6-a-calmer-games-page), [10](#10-chad-slots-the-lights-and-the-tile) |
| `assets/BaccaratPage-aOpFUXmA.js` | The white Z's next to Karl's portrait are gone, and the next milestone | [4](#4-karls-face-on-the-games-tab), [17](#17-the-next-milestone-and-a-friends-score-to-beat) |
| `assets/BaccaratLogo-6rtP0wR_.css` | The Z's in the name of Sleepy Karl Baccarat | [4](#4-karls-face-on-the-games-tab) |
| `assets/SlotsPage-BAsJNo74.js` | The lights around the sign, the next milestone, and the room for it | [10](#10-chad-slots-the-lights-and-the-tile), [17](#17-the-next-milestone-and-a-friends-score-to-beat) |
| `images/games/slots-reel.webp` (new) | The symbols that roll on the tile | [10](#10-chad-slots-the-lights-and-the-tile) |
| `assets/GamesPage-DBsTm_UL.css` | Karl's photo, the simpler tiles, and what moves on Chad Slots | [4](#4-karls-face-on-the-games-tab), [6](#6-a-calmer-games-page), [10](#10-chad-slots-the-lights-and-the-tile) |
| `assets/FlappyPage-DTt06CQQ.js`, `assets/JockeyPage-Do0Clpvo.js` | The size of the numbers, the next milestone, and a friend's score to beat | [5](#5-numbers-that-fit-in-their-box), [17](#17-the-next-milestone-and-a-friends-score-to-beat) |
| `new-games/site.js` (new) | The two components of change 17, for the four pages above | [17](#17-the-next-milestone-and-a-friends-score-to-beat) |
| `assets/BinderPage-1oXi_aVy.js` | The count next to "You", and the names of the new games above their secret missions | [8](#8-your-own-card-count-in-the-binder), [9](#9-milestones-for-nullo-crash), [11](#11-milestones-for-shack-street), [13](#13-milestones-for-bongaroo), [15](#15-milestones-for-blow-the-shack), [16](#16-milestones-for-split-the-g) |
| `images/cards/alt/brand-crash.webp`, `brand-crash-bg.webp` (new) | Brand's commemorative card | [9](#9-milestones-for-nullo-crash) |
| `images/cards/alt/peep-street.webp`, `peep-street-bg.webp` (new) | Peep's commemorative card | [11](#11-milestones-for-shack-street) |
| `images/cards/alt/jesse-roo.webp`, `jesse-roo-bg.webp` (new) | Jesse's commemorative card | [13](#13-milestones-for-bongaroo) |
| `images/cards/alt/manef-shack.webp`, `manef-shack-bg.webp`, `max-shack.webp` (new) | Manef's commemorative card, and Max's profile picture for the secret mission | [15](#15-milestones-for-blow-the-shack) |
| `assets/AdminPage-DOsPAWTE.js` | No password | [Only for this copy](#only-for-this-copy-dont-bring-these-over) |
| `assets/VoteSteps-DfftCF9F.js` | E-transfer email and password taken out | [Only for this copy](#only-for-this-copy-dont-bring-these-over) |
| `site-options.js` (new) | What the menu hides, and the list of new games | [1](#1-the-menu-awards-and-vote-out-games-in), [2](#how-to-add-them) |
| `new-games/*.webp` (new) | The pictures of the tiles | [2](#how-to-add-them) |
| `new-games/*.js` (new) | What puts the games into compiled code | [Only for this copy](#only-for-this-copy-dont-bring-these-over) |

**Never bring over** the admin page without a password, or anything else under [Only for this copy](#only-for-this-copy-dont-bring-these-over).

## Prompt to start with

[`pick.html`](pick.html) writes this for you. By hand, put the numbers you want in the first line:

> I want these changes from the `copy-of-Nullos.ca` repository: **1, 2a, 3**. Read its `HANDOFF.md`, and `games/CLAUDE.md` if I picked a
> game. Compare them with how our site does things. Before you write code, give me a plan for only those changes, one at a time, and
> ask me the questions under "Decide first" that go with them. Don't bring over anything listed under "Only for this copy".

## Only for this copy: don't bring these over

- **The admin page opens without a password** (`AdminPage-DOsPAWTE.js`). Only for looking around in the copy, which has no real admin
  data. On the real site, keep the password, and keep checking it on the server.
- **Testing mode**, `npm run dev`: a player who is already signed in, with every card and some coins, and made-up players in the leaderboards and the binders (`testing.mjs`). `npm start` has none of it.
  Two games also have code for it, turned on by `redo` in `new-games/server.ts`:
  - **Split the G:** endless replays and a choice of glass. Never pass `redo` or `wanted` to the functions in `split-the-g/server.ts`. The page then
    hides both by itself.
  - **Nullo Crash:** a launch button, a height for the flight, and a button to see the real game. **Whoever can pick the height can win any bet.** Take that code out: step 3 of [Nullo Crash, with Brand](#nullo-crash-with-brand) says where.
- **Guests with 1000 coins**, topped up every day, kept by cookie in `.new-games.json`. The real site has accounts and Goon Coins.
- **The voting texts without the e-transfer email and password** (`VoteSteps-DfftCF9F.js`). They were only taken out because this
  repository is public.
- `server.mjs` and `data/`: they stand in for the real server.
- **Free runs of BK Bird and Jockey Road** with `npm run dev`: `testing.mjs` answers their start and end, pays nothing and keeps nothing.
- `public/new-games/page.js`, `tiles.js`, `site.js` and `app.js`, and `new-games/main.ts`: they squeeze the games into compiled code. In the real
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

| 2a. Bongaroo | 2b. Blow the Shack | 2c. Nullo Crash | 2d. Shack Street |
|---|---|---|---|
| <img src="screenshots/bongaroo.webp" width="200" alt="Little kangaroos hopping down a board of bottle caps, with Jesse next to it"> | <img src="screenshots/blow-the-shack.webp" width="200" alt="A slot machine in a taped-up shack, with Manef in a wolf costume and Max in a hard hat behind the roof"> | <img src="screenshots/nullo-crash.webp" width="200" alt="Brand in his rocket, in front of the northern lights"> | <img src="screenshots/shack-street.webp" width="200" alt="A bull on a rising stock price, and a big button to sell"> |
| Plinko with Jesse: kangaroos hop down into the cups, up to 12 at once. The edges pay 30x. | Max builds the houses, and Manef blows them down. 5 reels, free spins, and a bonus you can buy. | Everyone is on the same flight. Bail out before Brand's rocket blows up. | Everyone trades the same stock. A new day every minute. |
| [This site's own look](#bongaroo-with-jesse) | [This site's own look](#blow-the-shack-with-max-and-manef) | [This site's own version](#nullo-crash-with-brand) | [This site's own look](#shack-street-with-peep) |

### How to add them

- **Also copy `new-games/shared/`** next to `games/shared/`, or into it. It has `NextGoal.vue`: one line with the milestone you're closest to, a bar and the count, which opens the list. Bongaroo, Blow the Shack, Nullo Crash and Split the G
  need it to compile, and import it as `../shared/NextGoal.vue`. Without milestones it shows nothing. Shack Street has its own in the break between two days.
- **Source:** `games/`, an unchanged copy of [LesNullos/new-games](https://github.com/LesNullos/new-games) at commit `8b3dcd5`.
- **The theme:** the games need Vue 3, Tailwind 4, and the site's own colours, font and shadow. `new-games/style.css` has the names they use.
  It also has `lg`, `max-lg` and `flat` for a phone on its side. **Take those together with `isWide` in each `backdrop.ts`, or neither:** with only one of them, the picture is drawn for another layout than the page has. Without them, make `isWide` return `window.innerWidth >= 1024`, and `flat:` does nothing. See [part 14](#14-fixes-from-the-audit).
- **Follow `games/CLAUDE.md`.** It has the steps, the rules for coins, the traps with Firestore, and the checks. `games/shared/README.md`
  covers the coins and the jackpot, and each game has its own README.
- **`playground/` isn't in this repository.** When those guides say to follow `playground/fakeServer.ts`, it's
  [here](https://github.com/LesNullos/new-games/blob/8b3dcd5/playground/fakeServer.ts).
- **Another example of the server part:** `new-games/server.ts`, with its tests in `new-games/server.test.ts`. It connects all five games to one
  bank. It keeps everything in memory and one file, so on the real site each call needs a database transaction instead.
- **Routes,** for the games you take: `/split-the-g`, `/nullo-crash`, `/blow-the-shack`, `/shack-street` and `/bongaroo`, with `meta: { fullscreen: true }`, like the
  site's own games.
- **Tiles on the games page,** in the same style as the original four, in [two groups](#6-a-calmer-games-page). On this copy they already look like [change 6](#6-a-calmer-games-page). The names are in `newGames` in
  `public/site-options.js`, and the pictures are `public/new-games/<id>.webp`.
  Split the G, Nullo Crash, Blow the Shack, Shack Street and Bongaroo also have a moving one, `<id>-moving.webp`: show the still one with `prefers-reduced-motion`, as in `public/new-games/tiles.js`. [See all the tiles](screenshots/games-page.webp).
  **For the real site:** every tile has its own place and colour, so they're easy to tell apart: Blow the Shack is a blue building site, Shack Street a green street of bank towers, and Bongaroo the golden outback. Copying the pictures is enough.

The edits to the site's own code are only these, rewritten from the compiled code:

```diff
  // The routes, before the one that catches every other address. One per game:
+ { path: '/bongaroo', name: 'Bongaroo', component: () => import('…/YourBongarooPage.vue'), meta: { fullscreen: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' },

  <!-- The games page, after the Sleepy Karl Baccarat tile. One per game, built like the other tiles.
       With change 6, use its tile. Without it, copy one of the tiles you have, with its price and play button: -->
+ <RouterLink to="/bongaroo" class="tile group" aria-label="Play Bongaroo">…</RouterLink>
```

`YourBongarooPage.vue` is a small page of your own that shows `BongarooPage` with its `api`, its `header` and your haptics.

What the copy adds around the games, and is worth doing too:

- **The top bar** is the one of the site's own games, in each game's `header` slot, with a Quit button to `/games`. Keep its right side
  free for the sound button. See `new-games/GameBar.vue`.
- **If the server doesn't answer** when a game opens, show why, with a Try again button. Without that, Nullo Crash and Shack Street stay
  blank. See `new-games/GameRoot.vue`.
- **The site's sound setting** also counts for the games, both ways. The games keep theirs in `localStorage`, `nullos.games.muted`, as `1`
  or `0`. See `mount` in `new-games/main.ts`.
- **Haptics:** each game's `feel` event goes to the site's own haptics.
- **iPhone Safari comes first.** Most of it is in the code already; keep to it when you change something:
  - Safari shows the page's own background behind its bars. `backdrop.ts`, in every new game, gives the page the colour of the game while it's open, or you get white bars around a dark picture.
  - Safari cuts off letters that stick out of a box that moves. The site's Tusker font does that, so numbers that pop have extra room on top (`-mt-[0.2em] pt-[0.32em]`).
  - In CSS, animate only `transform` and `opacity`. Canvases are drawn at 2x at most, and coarser if a phone can't keep up.
- **Nullo Crash** needs Brand's `brand` photo, the `spa` photos of the friends in the spa, and the `crew` photos of the friends in the sky. See `BRAND`, `SPA` and
  `CREW` in `new-games/main.ts`. **Shack Street** needs Peep's cut-out photo: `PEEP`, in the same file. **Bongaroo** needs Jesse's: `JESSE`, there too. **Blow the Shack** needs Manef's and Max's: `MANEF` and `MAX`.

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
something new to see at every height: thick clouds (1.5x), northern lights (2x), the Earth (3x), a space station and a nebula (10x), a planet with rings (15x), asteroids (20x) and a
comet (30x). The Moon grows from 6x on, and at 50x he lands on it. After a bang, he floats down on a parachute. On phones the picture fills the screen, with the same three boxes at the top as Split the G.

#### The way up

<img src="screenshots/nullo-crash-10-climb.webp" width="560" alt="Through a ring of light at 2x, then shooting stars and a planet with rings at 15x, then the next ring at 18x">

There's always something to look forward to, but only one big moment at a time:

- **Gates of light at 2x, 5x, 10x, 20x, 30x and 40x** (`GATES` in `rules.ts`). You see each one come down for a second and a half, and Brand flies through it: a push, sparks and a chord, higher each time.
  At 2x, 5x and 10x the flame gets a new colour, together with the Bail out button. Just before 2x he's deep in the clouds, and the gate brings him out under the northern lights.
- **A gold gate at your own record**, while you're aboard, with "Your best" on it and "Past your best!" after it. It's your record from before takeoff, so bailing out can't move it. No record, or one under 1.5x: no gate.
- **Shooting stars:** one here and there, and a whole rain of them on one flight in five (`starry`), chosen by the number of the round.
- **A soft coin sound** each time you win another time your bet, never more than 8 a second.

All of it follows the height or the number of the round, never the bang. With `prefers-reduced-motion` there are no gates, sparks or shooting stars.

#### The minigames around the flight

| Pump the rocket | Friends in the sky | Land your parachute | The crew |
|---|---|---|---|
| <img src="screenshots/nullo-crash-5-pump.webp" width="180" alt="The rocket before takeoff, its tanks filling up with pink fuel"> | <img src="screenshots/nullo-crash-6-friend.webp" width="180" alt="A friend flying next to the rocket"> | <img src="screenshots/nullo-crash-7-landing.webp" width="180" alt="A small figure under a parachute above the Shack"> | <img src="screenshots/nullo-crash-8-crew.webp" width="180" alt="The album with nine friends, some still grey"> |

- **Pump:** before takeoff, everyone taps the rocket to fill the same tank. Full, it gives a longer flame and confetti. It never changes how high the flight goes.
- **Friends:** at 8 heights, a friend may fly next to the rocket for 2.2 seconds. Each has their own odds, on every flight, whatever the others do: Peep 60% (at 1.4x), BK 35% (2x),
  Manef 45% (3x), Thomas 50% (5x), Jesse 55% (7x), Karl 65% (10x), Max 70% (20x) and Charles 75% (32x). Change `chance` in `FRIENDS`, in `rules.ts`. The album shows the odds. Tap them while you're still aboard and they join your album. You always meet Sim by reaching the Moon, which is 1 flight in 50. Meeting someone counts even if you lose the bet.
- **Landing:** after you bail out, you have 5 seconds to steer into the spa (10 points), onto the deck (3) or in the grass (1). A tree or the rocks give nothing. It counts double from
  2x, triple from 5x and five times from 10x. The multiplier of the flight stays on screen, and you see others land. The ranking starts over every Monday.

**Rules to keep**

- **Never give coins for these.** Bets pay back 97%, so even small prizes would make the game pay more than it costs.
- **Nothing may depend on `crashAt`.** Friends come at fixed heights. Who comes (`comes` in `rules.ts`) and the wind are worked out from the number of the round, so everyone aboard sees the same, and the server can check it.
- **Taps for fun are on the picture, taps for coins are in the panel.** A thumb that's still pumping at liftoff must not hit Bail out.
- The page sends where you landed, and the server only works out the points. Someone technical can fake a landing in the spa. That's fine for points, not for prizes.

**Each one is optional.** Leave a call out of `api`, and the page hides that part: `pump`, `land` and `meet`. The last two also need `crew`, which gives the album and the ranking.

**What the look follows.** Players found an earlier version overwhelming, so keep to these:

- **A black outline means: you can touch this.** The rocket, the friends and the buttons have one. Scenery goes through `art.soft`, which leaves only a hint of it.
- **Three things matter in the air:** the number, Brand, and the Bail out button. Only the button changes colour. Confetti is for winning.
- **Big moments are short, with calm in between.** The gates are the only thing that lights up around him.
- **One thing at a time next to the rocket.** `MEET_MS` in `rules.ts` is short enough that a friend is gone before the next one comes.

**The Moon, at 50x,** is a party of 7 seconds. From 38x the stars stretch into lines. Then Brand slams down, with golden rays, a fanfare and fireworks. If you rode all the way, your
winnings count up and it rains coins. The next round waits for it: `PARTY_MS` instead of `SHOW_MS`, in `server.ts`. The lines come from the height only, so they say nothing about the bang.

**The server part** is `air.ts`. Save one `Air` next to the round, start it with `newAir()`, and in the same transaction as the round:

| When | Call |
|---|---|
| Every request, after `advance` | `open(air, round, weekOf(now), now)`, with `weekOf` from `shared/clubServer.ts` |
| When a new round replaces the last one | `over(air, lastRound)`. It finds the secret mission, so only with [change 9](#9-milestones-for-nullo-crash) |
| Once for every bet that's paid | `out(air, round.id, playerId, bet.cashedAt, now)`. It gives the right to one landing |
| `pump`, `land`, `meet` | The function with the same name. `land` still has to work when the next round is already open |
| `state` | Add `view(air, playerId, now)` to what `server.ts` gives |
| `crew`, and the answer of `land` and `meet` | `crew(air, playerId)` |

See `'nullo-crash'` in `new-games/server.ts` for all of it, and its tests in `new-games/server.test.ts`.

**To bring it over**

1. Copy `games/shared/`, unless it's already there, and put `new-games/nullo-crash/` next to it. Don't copy `games/nullo-crash/`.
2. Add [`NextGoal.vue`](#how-to-add-them) to `shared/`. In `NulloCrashPage.vue` and `StatBoxes.vue`, change the imports from `'../../games/shared/…'` to `'../shared/…'`.
3. Write the 4 server calls as in [games/nullo-crash/README.md](games/nullo-crash/README.md), which still applies, except for `peep`
   and `auto`: it's now `bet(roundId, amount)`. Then take out the testing code. **Don't skip this:** `launch` lets a player pick how high the flight goes.
   - `game.ts`: `held` and `launch`.
   - `server.ts`: `held` (in `Round` and in `view`), `HOUR`, `advanceHeld` and `launch`.
   - `NulloCrashPage.vue`: from `goal` to the end of `leaveByItself`, the call to it in `receive`, the `<div>` under "Only while testing", and the `v-else` of the `<div>` right after it.
4. Show `<NulloCrashPage :api="…" :brand="photo" :spa="friends" :crew="crew" milestones :card="card" @feel="yourHaptics" />`, with your top bar in the `header` slot. `photo` is the site's own
   `nullos/site/images/cards/2022/brand.webp` on Cloudinary. The scene is made for that photo: for another one, change `PHOTO` in `scene.ts`.
   `friends` are the 3 card photos listed as `SPA` in `new-games/main.ts`. To put other people in the spa, change them and `BATHERS` in `scene.ts`.
   `card` is Brand's commemorative card, for the end of the list. Leave out both `milestones` and `card` if you don't take [change 9](#9-milestones-for-nullo-crash): the game then never mentions them.
   `crew` has the photo of each friend in the sky, by id: `CREW` in `new-games/main.ts`. Who comes when is `FRIENDS` in `rules.ts`, and what they fly in is `friends.ts`.
5. Add the route, and a tile with `nullo-crash-moving.webp` and `nullo-crash.webp` from `public/new-games/` (Brand on the Moon, with only the Earth behind him, drawn by `showcase.ts`, which the game doesn't use).
6. Run the type check and the tests. This was tried in an empty project, with the launch code taken out, with and without `air.ts`: no type errors, and all its tests pass.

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
| `goals.ts` | The [milestones](#9-milestones-for-nullo-crash) | Copy as is, also without change 9: `air.ts`, the page and the crew sheet need it to compile |
| `landing.ts` | How the parachute falls, and the wind | Copy as is |
| `backdrop.ts` | The colour behind Safari's bars. Split the G has the same file | Copy as is |
| `friends.ts` | The friends in the sky, each in something that flies | Copy as is |
| `CrewSheet.vue` | The album and the landing ranking | Copy as is |
| `MilestoneSheet.vue` | The list of milestones | Copy as is, also without change 9 |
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
- [ ] It runs smoothly on a real iPhone, in Safari. It does in the iPhone simulator, but that uses the power of a computer: **this was never tested on a real phone.**

### Shack Street, with Peep

**For the real site.** The rules, the odds, the 3% fee and the server are those of [games/shack-street/](games/shack-street/README.md), not changed. New are the screen, the names and headlines of the stocks, and, if you want them, the [milestones](#11-milestones-for-shack-street).

| Holding | Peep yells | Sold |
|---|---|---|
| <img src="screenshots/shack-street.webp" width="180" alt="A rising price with a bull on its tip, and a big button to sell"> | <img src="screenshots/shack-street-2-yell.webp" width="180" alt="Peep with a megaphone, yelling BK, sell this shit"> | <img src="screenshots/shack-street-3-sold.webp" width="180" alt="Confetti and coins after a sale"> |

- **Each stock has its own place** behind the chart (`places.ts`). It's quiet at first, gets livelier while you win, and has one big moment when you break through a gold line. It only follows what already happened,
  so it gives no hint about the price.

  | Stock | Place | While you win | At a gold line |
  |---|---|---|---|
  | PEEP | An airport at dusk. Its board says "on time" or "delayed" | Searchlights and more planes | Three jets with coloured smoke |
  | PINT | A brewery, with a pint that fills up with the price | More bubbles, a brighter neon sign | Two mugs say cheers |
  | ROO | A kangaroo race, with a full stand | Confetti and cameras | A golden kangaroo jumps over everyone |
  | WOLF | A demolition site, with a wolf who blows when the price falls | The Moon turns gold | The brick house falls down, then it's built again |
  | SHAK | The Shack, for sale by the river | Northern lights, and "Sold!" from +25% | Fireworks |
  | GOON | A neon city made of candles, with a coin that turns, a blockchain around it, and a whale | Rays of light and diamonds | The coin spins, with rockets and diamonds |

- **GOON is now a cryptocurrency,** "Goon Coin". Each stock also has its own headlines (`market.ts`). The order of the days doesn't change. For a new stock, add it to `STOCKS` in `rules.ts`, and to both files.

  <img src="screenshots/shack-street-4-places.webp" width="760" alt="The six places: an airport, a brewery, a racetrack, a demolition site, the Shack and a neon grid">
- **The picture on the Games page** is its own drawing: Peep rides a bull with round glasses in front of a low sun and yells "BK, buy this!" into a megaphone, and the prices jump with every word. Just copy `shack-street.webp` and
  `shack-street-moving.webp`. `showcase.ts` is what drew them: the game doesn't use it, so you only need it to change the picture.
- **Like the other games:** the chart fills the screen on phones, with the same three boxes, panel and buttons as Nullo Crash.
- **A bull rides the price while it climbs, and a bear while it falls** (`animals.ts`). They turn around only after a move of 2% in about 2 seconds, so they don't flicker, and they only show what already happened.
  Your return is above them, and the line is green when you'd make a profit after the fee, and red when not.
- **Gold lines to break through** at +25%, +50%, double, triple and 5 times. Each has a chord, a shake and a word, and the Sell button gets hotter. After a sale, coins fly to your balance.
  If the price then drops 8% or more, it says "Good call!". It never says what you missed.
- **Your run:** you can trade several times in one day of the market, one trade at a time. "Your run +12 · 2 trades" is what they made or lost together, the open one included, until the closing bell.
  On the chart, each closed trade shows its own result.
- **Peep yells "BK, buy this!" when you buy and "BK, sell this shit!" when you short,** about once in three times (`YELL_ODDS` in `peep.ts`). It's luck, and says nothing about the price: keep it that way, or players will read it as a tip.
- **Peep's mouth is a drawing** on top of the photo, with a shape for each sound (B, EE, TH, AH, SH…), and it glides from one to the next. `mouth.ts` draws it, for the game and for the tile, and `CALLS` in `peep.ts` has the timing, the words and the voice. The photo isn't changed. Keep it a cartoon, never a mouth that looks real: it's a photo of a real person, who never said this.
- With `prefers-reduced-motion`, nothing shakes or flies, the places stand still, and Peep appears without moving.

**To bring it over**

1. Copy `games/shared/`, unless it's already there, and `games/shack-street/` next to it. Then copy everything in `new-games/shack-street/` into that `shack-street/`, over the old page and `scene.ts`.
2. In those files, change the imports from `'../../games/shared/…'` to `'../shared/…'`, and from `'../../games/shack-street/…'` to `'./…'`.
3. Write the 3 server calls as in the [README](games/shack-street/README.md). A fourth one, `progress`, is only for [change 11](#11-milestones-for-shack-street): without it, the game never mentions milestones.
4. Show `<ShackStreetPage :api="…" :peep="photo" :shack="drawing" :card="card" @feel="yourHaptics" />`, with your top bar in the `header` slot. `photo` is `public/new-games/shack-street-peep.webp`, and `drawing` is `shack-street-shack.webp`, next to it. `card` is only for change 11: `public/images/cards/alt/peep-street.webp`. For another photo, move the mouth in `PeepCall.vue`. Without a photo, the game works, and only the megaphone shows.
5. Add the route, and a tile with `shack-street-moving.webp` and `shack-street.webp`.

This was tried in an empty project: no type errors, and its tests pass.

| File in `new-games/shack-street/` | What it does | On the real site |
|---|---|---|
| `ShackStreetPage.vue` | The whole page | Copy it over the old one |
| `scene.ts` | The chart and everything that moves. Plain canvas, no library | Copy it over the old one |
| `places.ts` | The place of each stock | Copy as is |
| `market.ts`, `market.test.ts` | The names and headlines, and a test that every stock has a name, a place and headlines | Copy as is. They replace `news.ts` |
| `animals.ts` | The bull and the bear | Copy as is |
| `peep.ts`, `PeepCall.vue`, `mouth.ts` | What Peep yells, how often, his voice, and his drawn mouth | Copy as is |
| `goals.ts` | The gold lines | Copy as is |
| `api.ts` | The type of the server calls: the 3 of the game, plus `progress` | Copy as is |
| `milestones.ts`, `MilestoneSheet.vue` | The [milestones](#11-milestones-for-shack-street), and their list in the game | Copy as is, also without change 11: the page needs them to compile |
| `record.ts` | What each player did, for the milestones. Server only: never import it in a page | Only with change 11 |
| `StatBoxes.vue`, `StatIcon.vue` | The three boxes and their icons | Use your own `GoonCoin` and lucide icons in `StatIcon.vue` |
| `backdrop.ts` | Gives Safari's bars the colour of the sky | Copy as is |
| `showcase.ts` | Drew the tile and Peep's card | Leave it out, unless you want to change those pictures |

**Done when** two phones see the same price, each stock has its own place, a trade sometimes makes Peep yell with his mouth moving, he never covers the button to close, and everything fits on a phone 320 pixels wide.

### Bongaroo, with Jesse

**For the real site.** It's Plinko with a name and a look of its own. The rules, the odds (95.6% back) and the server call are still those of `games/plinko/`.

| Playing | 30x |
|---|---|
| <img src="screenshots/bongaroo.webp" width="200" alt="Little kangaroos hopping down a board of bottle caps, with Jesse next to it"> | <img src="screenshots/bongaroo-2-30x.webp" width="200" alt="A golden kangaroo jumps over the board"> |

**Why:** every game is about someone of the group. This one comes from Jesse's "Bongaroo" card and the Bongaroo Race of 2026, the relay where partners were tied leg to leg.

**What it should do:**

- A can fills the Bongaroo, which squeezes a little kangaroo out of its tail for every drop. They hop from bottle cap to bottle cap, into party cups with foam.
- **Two drops within 0.7 seconds are partners,** tied together on the way down. If both make a profit, it says "Team win!". It's only for show: each has its own bet and its own result.
- Jesse stands behind the board and jumps when you win. His photo moves and fades out at the bottom, and is otherwise never changed.
- **Once in a while, a small golden kangaroo hops out:** 1 in 40, with a sparkle and a "Golden!". It pays the same as any other, and the rules say so. The page picks it (`GOLDEN` in `BongarooPage.vue`), and the server doesn't know: keep it that way, so it can never touch the odds.
- The background is the same golden outback as on its tile.
- At 30x a big golden kangaroo jumps across the screen. From 3 profits in a row it counts them, and the sound goes up each time.
- On phones the board fills the screen, with the same three boxes at the top as the other games.
- With `prefers-reduced-motion`: no swaying, no rays, no flying foam, and no golden kangaroo.

**How to build it:**

1. Add `games/plinko/` and its server call, `drop`, as in [its README](games/plinko/README.md), with `games/shared/` next to it, and [`NextGoal.vue`](#how-to-add-them) in it.
2. Copy `new-games/bongaroo/` into that folder, without `showcase.ts`. Delete `PlinkoPage.vue` and the old `scene.ts`: the new `scene.ts` takes its place.
3. In the copied files, change `../../games/shared/` to `../shared/`, and `../../games/plinko/` to `./`.
4. Show `<BongarooPage :api="{ drop }" :jesse="photo" :shack="drawing" :card="card" @feel="yourHaptics" />`, with your top bar in the `header` slot. `photo` is the site's own `nullos/site/images/cards/2022/jesse.webp` on Cloudinary,
   and `drawing` is `public/new-games/shack-street-shack.webp`. `card`, and a second call, `progress`, are only for [change 13](#13-milestones-for-bongaroo): without them, the game never mentions milestones.
5. **Save records and big wins under "Bongaroo",** the title in `BongarooPage.vue`: the page looks for its best score there. This copy moves scores from "Plinko" along, with `renamed` in `new-games/server.ts`. The real site
   only needs that if people already played it as Plinko.
6. Add the route, and a tile with `bongaroo-moving.webp` and `bongaroo.webp` from `public/new-games/` (Jesse in the pouch of a hopping kangaroo with the same glasses).
7. Run the type check and the tests. This was tried in an empty project: no type errors, and all its tests pass.

| File | What it is | On the real site |
|---|---|---|
| `BongarooPage.vue` | The page: bets, drops, partners, sounds and messages | Copy |
| `scene.ts` | The board, the outback behind it, and Jesse. `evening` is only for his card | Copy |
| `roo.ts` | The Bongaroo, the kangaroos, the bottle caps and the can | Copy |
| `StatBoxes.vue`, `StatIcon.vue`, `backdrop.ts` | The three boxes, and the colour behind Safari's bars. Almost the same as in Nullo Crash | Share them if you take both games |
| `api.ts` | The type of the server calls: `drop`, plus `progress` | Copy |
| `milestones.ts`, `MilestoneSheet.vue` | The [milestones](#13-milestones-for-bongaroo), and their list in the game | Copy, also without change 13: the page needs them to compile |
| `record.ts` | What each player did, for the milestones. Server only: never import it in a page | Only with change 13 |
| `showcase.ts` | Draws the picture for the Games page, and Jesse's card | Leave out |

**Done when:** a drop costs the bet once, even if it's sent twice; the coins match after 25 automatic drops; and the numbers stay inside the cups on a phone 320 px wide.

### Blow the Shack, with Max and Manef

**For the real site.** The rules, the odds (about 96% back) and the server call are still those of `games/blow-the-shack/`. Only the look and the texts are new.

| Playing | The end of the free spins | The climb |
|---|---|---|
| <img src="screenshots/blow-the-shack.webp" width="200" alt="A slot machine in a taped-up shack, with Manef in a wolf costume and Max in a hard hat behind the roof"> | <img src="screenshots/blow-the-shack-2-houses.webp" width="200" alt="All the houses are gone, the three pigs jump for joy, and Manef says Non merci"> | <img src="screenshots/blow-the-shack-3-climb.webp" width="200" alt="Manef next to a tall mansion, turning down a ham"> |

**Why:** every game is about someone of the group. Max works in construction, so he builds the houses. Manef doesn't eat pork, so he's the only big bad wolf the three little pigs have nothing to fear from.

**What it should do:**

- **Max** is the wild, throws in the extra hats, and praises his own work on the sign during the free spins ("Trust me.", "More tape!"). Everything he builds is held together with tape. A big win is stamped "Approved by Max".
- **Manef** is the symbol that starts the climb. He takes a deep breath when one more would start it, and he blows down the houses after the free spins.
- Every spin starts with a puff from Manef. Coins jump out of the symbols that won, and at 10 times the bet the roof pops up under the stamp. Brick houses shake for half a second before they go.
- With `prefers-reduced-motion`: no flying coins, and the roof stays on.
- Tapping the picture stops the reels, and blows down the next house right away. It never places a bet.
- **Nothing is bet while you read.** Automatic spins wait while the prizes, the rules, the milestones or the club are open. A tap on Spin within 0.3 seconds of a stopped spin does nothing: it was meant for Stop.
- Stopping counts once per spin. In the original page (`games/blow-the-shack/BlowTheShackPage.vue`, `press()`), every tap on Stop puts the landing off again, so tapping fast keeps the reels turning for as long as you tap. Fixed here with `if (hurry) return`.
- A big win shows its coins, the sign says when you were close to a bonus ("5 of 6 hats!"), and a bonus you can't pay for is greyed out, with your coins next to it.
- **The joke:** once every house is gone, the pigs stand there in the open, and he says "Non merci." On the floor where the climb stops, he's offered a ham, and turns it down too. Keep it to that: nothing else about religion.
- The photos themselves stay as they are. The wolf hat and the hard hat are cartoons on top, each drawn for that photo. **Each hat leans with the head under it,** measured from the eyes in the photo: Manef's 5° to the left, Max's 4° to the right (`MANEF_LEAN` and `MAX_LEAN` in `art.ts`).
- The background is the same windy blue building site as on its tile. Manef stands high enough above the roof to see his whole face and his hand.
- **Turbo is on the left,** and how much you're up or down so far on the right, as in Bongaroo.
- On phones the picture fills the screen, with the same three boxes at the top as the other games. Without the photos, a wolf and a pig take their places.

**How to build it:**

1. Add `games/blow-the-shack/` and its server call, `spin`, as in [its README](games/blow-the-shack/README.md), with `games/shared/` next to it. Mind the [free money](#how-to-add-them) line, and add [`NextGoal.vue`](#how-to-add-them) to `shared/`.
2. In that folder, rename `art.ts` to `symbols.ts`, and delete `BlowTheShackPage.vue`, `PrizeSheet.vue`, `SymbolPicture.vue` and `scene.ts`.
3. Copy `new-games/blow-the-shack/` into it, without `showcase.ts`. In the copied files, change `../../games/shared/` to `../shared/`, `../../games/blow-the-shack/art` to `./symbols`, and then `../../games/blow-the-shack/` to `./`.
4. Show `<BlowTheShackPage :api="{ spin, progress }" :card="card" :manef="photo" :max="photo" @feel="yourHaptics" />`, with your top bar in the `header` slot. The photos are the site's own `nullos/site/images/cards/2022/manef.webp` and `2022/max.webp` on Cloudinary.
   `progress` and `card` are only for [change 15](#15-milestones-for-blow-the-shack): leave them out, and the game never mentions milestones.
   `drawManef` and `drawMax` in `art.ts` only fit those two: another photo needs other numbers.
5. Add the route, and a tile with `blow-the-shack-moving.webp` and `blow-the-shack.webp` from `public/new-games/`.
6. Run the type check and the tests. This was tried in an empty project: no type errors, and all its tests pass.

| File | What it is | On the real site |
|---|---|---|
| `BlowTheShackPage.vue` | The page: spins, bonuses, sounds and messages | Copy |
| `scene.ts` | The building site, the reels, the climb and the houses | Copy |
| `art.ts` | Max, Manef, the blueprint and the ham. The other symbols come from the original | Copy |
| `PrizeSheet.vue`, `SymbolPicture.vue` | The prizes and the chances | Copy |
| `StatBoxes.vue`, `StatIcon.vue`, `backdrop.ts` | The three boxes, and the colour behind Safari's bars. Almost the same as in Bongaroo | Share them if you take both games |
| `milestones.ts`, `MilestoneSheet.vue`, `api.ts` | The [milestones](#15-milestones-for-blow-the-shack) | Copy, also without change 15: the page needs them to compile |
| `record.ts` | What the server counts for them. Server only | Copy with change 15 |
| `showcase.ts` | Draws the picture for the Games page, and Manef's card | Leave out |

**Done when** a bought free spins bonus ends with the pigs jumping and "Non merci.", the climb ends with the ham, and "Spin 10" fits on one line on a phone 320 pixels wide.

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
4. Write the 3 server calls: see the example below. A 4th, `progress`, is only for [change 16](#16-milestones-for-split-the-g).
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
| `milestones.ts`, `MilestoneSheet.vue` | The [milestones](#16-milestones-for-split-the-g) | Copy as is, also without change 16: the page needs them to compile |
| `record.ts` | What the server counts for them. Server only | Copy with change 16 |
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
  const again = days.some((day) => day.pours.some((pour) => pour.id === id && pour.verdict))
  const { score } = split.finish(days, playerId, id, tilts, now)
  // The house adds 10 coins to the jackpot for each pint, once
  if (!again) clubs.feedPot(club, 10 / clubs.POT_SHARE)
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
| Trophy | Your best score ever. With [change 16](#16-milestones-for-split-the-g), it also opens the milestones |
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
- [ ] The realistic picture runs smoothly on a real iPhone, from the home screen. It does in the iPhone simulator, in Safari, but **this was never tested on a real phone.**

## 4. Karl's face on the Games tab

**For the real site.** On the tile of Sleepy Karl Baccarat, the logo covered Karl's eyes. His photo is now lower and a bit more to the left, so you see his whole face.

<img src="screenshots/karl-before-after.webp" width="400" alt="The tile before, with the logo over his eyes, and after, with his whole face">

Left: before. Right: after.

In the styles of the games page, `.baccarat-karl` goes from `bottom: 0; left: 50%; width: 105%` to `bottom: -31%; left: 44.5%; width: 116%`. The tile already cuts off what sticks out.

**He also breathes now** (optional), slowly. The photo itself isn't changed, and he lies still with `prefers-reduced-motion`. Take the styles under "Sleepy Karl" at the end of `assets/GamesPage-DBsTm_UL.css`.

**The Z's of the name are easier to see** (optional), on the tile and in the game. The two next to "Sleepy" were small, and the top of the tile cut them off. In the styles of the logo component:

| | `font-size` | `top` | `right` |
|---|---|---|---|
| First Z | `.55em` → `.8em` | `-.35em` → `.2em` | `-.55em` → `-1em` |
| Last Z | `.75em` → `1.15em` | `-.8em` → `-.1em` | `-1.15em` → `-1.45em` |

**The white Z's next to his portrait in the game are gone** (optional), since the name already has some. On the baccarat page, take out the `<span class="zzz">` that shows while he's asleep, and its `.zzz` styles.

**Done when** you see his closed eyes and his smile under the logo, on a phone and on a computer, and both Z's are whole.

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

**In two groups,** for the real site: **Skill games** (BK Bird, Jockey Road, Split the G) come first, then **Gambling** (Chad Slots, Sleepy Karl Baccarat, Nullo Crash, Blow the Shack, Shack Street, Bongaroo).
Each group is an `<h2 class="game-kind">` across the whole width of the same grid. The names are in `gameKinds` and the group of each new game is its `kind`, in `public/site-options.js`. The style is the last
one in `assets/GamesPage-DBsTm_UL.css`.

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
- **Long names:** a name breaks between words, never inside one. With a word of more than 7 letters, such as Bongaroo, it gets smaller letters (`clamp(1.1rem, 6.1vw, 1.7rem)`), or it runs off the tile. See `fitTitle` in `public/new-games/tiles.js`.
- **Today's pint:** until you've drunk it, the Split the G tile says "Drink today's pint!". It goes away after your pint and comes back at midnight. It asks the `state` call of Split the G: you drank if one of the
  entries of `board` is `mine`. With [change 16](#16-milestones-for-split-the-g) it also tells how many days in a row you came. See `checkPint` and `PintReminder` in `public/new-games/tiles.js`, and `.pint-reminder` at the end of the styles. Only with change 3.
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

## 7. Every game fills the jackpot

**For the real site.** Before, only Plinko (now Bongaroo) and Blow the Shack added to the daily jackpot. Now every game does, with `feedPot(club, bet)` of `games/shared/clubServer.ts`, which adds 1% of
what you give it. Players never pay extra. Call it in the same transaction that pays the game, once per play.

| Game | Adds | Where | On this copy |
|---|---|---|---|
| Bongaroo, Blow the Shack | 1% of the bet | in `drop` and `spin` | Yes |
| Nullo Crash | 1% of the bet | where a finished bet is paid, won or lost, next to `recordBet`. Not when it's placed | Yes |
| Shack Street | 1% of the trade | where a closed trade is paid, next to `recordBet` | Yes |
| Split the G | 10 coins, from the house | in `finish`, only the first time: `feedPot(club, 10 / POT_SHARE)` | Yes |
| Chad Slots | 1% of the spin: `feedPot(club, 10)` | where the spin is paid | No: only on the real server |
| Sleepy Karl Baccarat | **0.5%** of the bets on Player and Banker: `feedPot(club, bet / 2)`. Nothing for a bet that's given back | where the hand is paid | No: only on the real server |
| BK Bird, Jockey Road | 10% of the coins earned, from the house: `feedPot(club, coins * 10)` | where the run is paid | No: only on the real server |

- **Why less for baccarat:** the house only keeps about 1% of those bets. A full 1% would give all of it away.
- **Chad Slots:** check first that it keeps more than 1% over time. Its odds aren't in this copy.
- **The numbers of the last three rows are suggestions.** They were never run, because the server of those games isn't in this copy.
- **The text about the jackpot,** `explainPot` in `games/shared/GameHeader.vue`, is now: "Drink your daily pint in Split the G to win it. At midnight, the 3 closest share it. Every game
  you play adds to it." On the real site, change it there. Here, `vite.config.ts` replaces it while building, because `games/` stays an exact copy. Don't bring that over.
- **Done when** one play in each game moves the jackpot once, also if the call is sent twice. See the last test of `new-games/server.test.ts`.

## 8. Your own card count in the binder

**For the real site.** A bug: look at someone else's binder, then open the list of players. "You" had the same number of cards as the person you were looking at.

In `BinderPage`, the first row of that list used the count of the binder on screen. It has to count your own cards. Rewritten from the compiled code, so names will differ:

```diff
  const people = computed(() => [
-   { id: user.uid, name: 'You', cards: shown.value.cards, … },
+   { id: user.uid, name: 'You', cards: cards.value.filter((card) => (mine.value?.cards[card.id] ?? 0) > 0).length, … },
```

`useCollection` already has that number as `found`, so `cards: found.value` works too.

**Done when** the number next to "You" stays the same whoever's binder you look at.

## 9. Milestones for Nullo Crash

| In the binder | In the game |
|---|---|
| <img src="screenshots/milestones-binder.webp" width="200" alt="The Nullo Crash part of the milestones in the binder"> | <img src="screenshots/nullo-crash-9-milestones.webp" width="200" alt="The list of milestones in the game, each with a bar"> |

**For the real site.** The same as for BK Bird, Chad Slots, Jockey Road and Sleepy Karl Baccarat: a free Shack Pack for each, collected in the binder. The group is `crash`, `Nullo Crash`, in `bg-pinky`.

| Id | Title | Reached by | Tier |
|---|---|---|---|
| `crash-2` | Double | bailing out at 2x or higher | uncommon |
| `crash-5` | Edge of Space | 5x | uncommon |
| `crash-crew-5` | Good Company | meeting 5 different friends | rare |
| `crash-10` | Space Station | 10x | rare |
| `crash-20` | Asteroid Belt | 20x | epic |
| `crash-30` | Comet Chaser | 30x | epic |
| `crash-50` | Brand on the Moon | staying in up to 50x: about 1 flight in 50 gets there | lore |
| `crash-crew-9` | Full Crew | meeting all 9, so the Moon too | gooner |
| `crash-card` | Brand Card | all of the above. It also gives the commemorative card `brand-crash` | crown |

**The secret mission,** `secret-crash`, "Close Call": bail out at 2x or higher, less than a tenth of a second before the bang. Like the others, it gives 500 Goon Coins and a profile picture.

**To bring it over**

1. Add the group, the rows and the secret mission to your lists. They're in `new-games/nullo-crash/goals.ts`, with the same texts as here.
2. Add the card to your special cards: `{ id: 'brand-crash', title: 'Moon', year: 2022, player: 'brand', pack: 'games' }`, with `images/cards/alt/brand-crash.webp` and `brand-crash-bg.webp` from `public/`.
   The year is 2022 because Brand has no card in 2025, the year of the other game cards. The site adds the word "Edition" to the title by itself. It has no sound and no moving picture yet.
3. On the server, add `crashAll: { best, met }` to the player's collection, next to `jockeyAll`. `best` is `records['Nullo Crash'].best`, and `met` is how many friends are in `air.met` for that player.
   See `crashProgress` in `new-games/server.ts`. Both are over all time.
4. For the progress, `crash-<n>` compares `best` with `n`, and `crash-crew-<n>` compares `met`. Use whole numbers.
5. When someone collects one, **the server checks it again** with `reached(progress)`, and gives it once. The page never decides.
6. Give the page `milestones`, so the game shows them: the closest one above the bets before takeoff, all of them behind the "best jump" box, and a yellow card when you reach one, never during a flight.
7. Put `secret-crash` in the player's `secrets` and pay the 500 coins, once, when `over(air, round)` finds it.

**Good to know**

- Heights only count when the bet is paid. Riding to 30x and losing gives nothing.
- Landings in the spa and pumping give no milestone on purpose: the page reports those, so they can be faked. Meeting a friend is checked by the server, but a bot could still tap for you.
- The secret is only looked for when the flight is over. Never tell a player sooner, because it would give the bang away.
- On this copy, collecting only works with `npm run dev`, and is forgotten when the server restarts. The 500 coins aren't paid here.

**Done when**

- [ ] Bailing out at 5x reaches Double and Edge of Space, and nothing above.
- [ ] Losing at 30x reaches nothing.
- [ ] A milestone can't be collected before it's reached, or twice.
- [ ] Everything is still there after Monday, when the ranking starts over.

## 10. Chad Slots: the lights and the tile

**For the real site.** Two parts, each optional.

**The lights in the game.** Down the sides, all the lights on the left blinked together, then all those on the right, and the lowest two sat on the gold frame. Now they take turns, as on the arch.

<img src="screenshots/slots-lights.webp" width="560" alt="Before: every light on the left is on, and none on the right. After: they alternate on both sides">

Left: before. Right: after. The list of lights is 13 on the arch, then a left and a right one for each height, so odd and even put a whole side in one group. In the page of Chad Slots (names are from the compiled code):

```diff
- ...[6, 7.4, 8.8, 10.2, 11.6].flatMap((y) => [{ x: '4%', y: `${y}rem` }, { x: '96%', y: `${y}rem` }])
+ ...[5.95, 7.15, 8.35, 9.55, 10.75].flatMap((y) => [{ x: '4%', y: `${y}rem` }, { x: '96%', y: `${y}rem` }])

- i % 2 ? 'bulb-b' : 'bulb-a'
+ (i < 13 ? i : Math.floor((i - 13) / 2) + 1) % 2 ? 'bulb-b' : 'bulb-a'
```

**The tile on the Games page.** The glare that swept over it is gone. Instead, the lights blink, the reels roll and stop one by one on three Golden Peeps, and the window lights up, every 7 seconds.

- Take `slotsDemo` and `LIGHTS` from `public/new-games/tiles.js`, the styles that start with `.slots-` at the end of `assets/GamesPage-DBsTm_UL.css`, and `images/games/slots-reel.webp`.
  Put it where `<span class="shine">` was, right after the picture. `.shine` can go.
- `slots-reel.webp` has the game's own symbols, drawn the same way. Only transforms and opacity move, so it costs a phone very little.
- With `prefers-reduced-motion`, you see the still picture you already have.

**Done when** the lights alternate on both sides, in the game and on the tile, and on the tile the lights sit exactly on those of the picture, in Safari too.

## 11. Milestones for Shack Street

| In the game | In the binder |
|---|---|
| <img src="screenshots/shack-street-5-milestones.webp" width="200" alt="The milestones of Shack Street, each with a bar"> | <img src="screenshots/shack-street-6-binder.webp" width="200" alt="The Shack Street part of the milestones in the binder"> |

**For the real site.** The same as [change 9](#9-milestones-for-nullo-crash), for Shack Street: a free Shack Pack for each. The group is `street`, `Shack Street`, in `bg-yellowy`.

| Id | Title | Reached by | Tier |
|---|---|---|---|
| `street-gain-25` | Stonks | selling at +25% or better: about 1 trade in 2, if you wait for it | uncommon |
| `street-gain-50` | Bull Run | +50%: 1 in 3 | uncommon |
| `street-short-25` | Bear Hug | 25% or more on a short | rare |
| `street-stocks-6` | Portfolio | making money on all 6 stocks. A new stock comes every minute | rare |
| `street-gain-100` | Diamond Hands | doubling: 1 in 6 | rare |
| `street-bell-5` | Closing Bell | winning 5 trades held until the bell | epic |
| `street-row-7` | BK Listened | 7 wins in a row: about 45 trades with "Auto +10%" | epic |
| `street-gain-200` | Wolf of Shack Street | tripling: 1 in 23 | lore |
| `street-profit-5000` | Shack Tycoon | 5000 coins of profit from winning trades. Losses don't count against it | gooner |
| `street-card` | Peep Card | all of the above. It also gives the commemorative card `peep-street` | crown |

**The secret mission,** `secret-street`, "Paper Hands": sell a buy at a loss, then see the price double before the bell. 500 Goon Coins and a profile picture, like the others.

**In the game,** the "best trade" box opens the list, a yellow card says when you reach one (never while you hold a trade), and the closing bell shows the one you're closest to.

**To bring it over**

1. Add the group, the rows and the secret mission to your lists. They're in `new-games/shack-street/milestones.ts`, with the same texts as here.
2. Add the card to your special cards: `{ id: 'peep-street', title: 'Wall Street', year: 2025, player: 'peep', pack: 'games' }`, with `images/cards/alt/peep-street.webp` and `peep-street-bg.webp` from `public/`. It has no sound and no
   moving picture yet.
3. On the server, keep what `record.ts` counts for each player, for good. Call `count(records, day, trade)` once for every trade you pay, and `over(records, day)` once a day is over. See `payTrades` and `marketNow` in `new-games/server.ts`.
4. Add a call `progress`, which gives `progressOf(records, player)` to the page. Without it, the game never mentions milestones.
5. Add `streetAll: { gain, short, stocks, bell, row, profit }` to the player's collection, next to `crashAll`. `street-<name>-<n>` compares that number with `n`.
6. When someone collects one, **the server checks it again** with `reached(progress)`, and gives it once.
7. Put `secret-street` in the player's `secrets` and pay the 500 coins, once, when `over` finds it. Never tell a player before the day is over, because it would give the price away.

**Done when**

- [ ] Selling at +60% reaches Stonks and Bull Run, and nothing else.
- [ ] A trade that gives back exactly what was put in, or less, ends the row of wins.
- [ ] A milestone can't be collected before it's reached, or twice.

On this copy, collecting only works with `npm run dev`, and is forgotten when the server restarts. The 500 coins aren't paid here.

## 12. A menu count with two digits

**For the real site.** The count of milestones on the menu button was a fixed circle, so "14" touched its border. Now it gets wider when it needs to, and one digit is still round.

<img src="screenshots/menu-count.webp" width="220" alt="Before: 14 touches the border. After: 14 has room on both sides">

Top: before. Bottom: after. In the bar at the top of the site:

```diff
- absolute -top-2 -right-2 flex size-5 items-center …
+ absolute -top-2 -right-2 flex h-5 min-w-5 px-1 items-center …
```

## 13. Milestones for Bongaroo

| In the game | In the binder |
|---|---|
| <img src="screenshots/bongaroo-3-milestones.webp" width="200" alt="The milestones of Bongaroo, each with a bar"> | <img src="screenshots/bongaroo-4-binder.webp" width="200" alt="The Bongaroo part of the milestones in the binder"> |

**For the real site.** The same as [change 11](#11-milestones-for-shack-street), for Bongaroo: a free Shack Pack for each. The group is `roo`, `Bongaroo`, in `bg-orangey`.

| Id | Title | Reached by | On average | Tier |
|---|---|---|---|---|
| `roo-drops-100` | Hop Along | 100 drops | 100 drops | uncommon |
| `roo-best-6` | Big Hop | a 6x cup, or better | 46 | uncommon |
| `roo-row-4` | On the Bounce | a profit 4 drops in a row | 110 | rare |
| `roo-sixes-6` | Six Pack | 6x or better, 6 times | 280 | rare |
| `roo-drops-1000` | Bongaroo Race | 1000 drops | 1000 | rare |
| `roo-best-30` | Golden Kangaroo | a 30x cup | 510 | epic |
| `roo-row-6` | Unstoppaboo | a profit 6 drops in a row | 900 | epic |
| `roo-cups-11` | Bottoms Up | landing in all 11 cups. Left and right count apart | 1550 | lore |
| `roo-thirties-5` | King of the Pouch | 30x, 5 times | 2560 | gooner |
| `roo-card` | Jesse Card | all of the above, about 2700 drops. It also gives the commemorative card `jesse-roo` | | crown |

The averages come from 3000 simulated players. At 10 coins a drop, getting them all costs about 1200 coins on average, because the game gives 95.6% back.

**The secret mission,** `secret-roo`, "Dizzy Kangaroo": a kangaroo that goes left, right, left, right, all the way down (or right first). It's luck, 1 in 512. 500 Goon Coins and a profile picture, like the others.

**In the game,** the closest one is on a line above the bets, that line and the "best drop" box open the list, and a yellow card says when you reach one. **The page only asks for the progress when no kangaroo is falling:** the server already knows where each one lands, so asking earlier would give it away.

**To bring it over**

1. Add the group, the rows and the secret mission to your lists. They're in `new-games/bongaroo/milestones.ts`, with the same texts as here.
2. Add the card to your special cards: `{ id: 'jesse-roo', title: 'Joey', year: 2022, player: 'jesse', pack: 'games' }`, with `images/cards/alt/jesse-roo.webp` and `jesse-roo-bg.webp` from `public/`. It has no sound and no moving picture yet.
3. On the server, keep what `record.ts` counts for each player, for good. Call `count(records, player, bet, result)` once for every drop you pay, next to `recordBet`, and never when the same drop is sent again. See `bongaroo` in `new-games/server.ts`.
4. Add a call `progress`, which gives `progressOf(records, player)` to the page. Without it, the game never mentions milestones.
5. Add `rooAll: { drops, best, sixes, thirties, cups, row }` to the player's collection, next to `streetAll`. `roo-<name>-<n>` compares that number with `n`.
6. When someone collects one, **the server checks it again** with `reached(progress)`, and gives it once.
7. Put `secret-roo` in the player's `secrets` and pay the 500 coins, once, when `secret` becomes true.

**Done when**

- [ ] Hitting 30x reaches Big Hop and Golden Kangaroo.
- [ ] A drop sent twice counts once, and a refused bet doesn't count.
- [ ] No milestone shows up before the kangaroo lands.
- [ ] A milestone can't be collected before it's reached, or twice.

On this copy, collecting only works with `npm run dev`, and is forgotten when the server restarts. The 500 coins aren't paid here.

## 14. Fixes from the audit

**For the real site,** with any of the new games. All five were played and measured on December 23, 2026, and Blow the Shack once more after its new look. Where it says "copy as is", the fix comes along with the game's files.

| Fix | Which game | Where | What you do |
|---|---|---|---|
| **A cheat.** A tap on a friend just before their height was answered with whether the rocket would get there. A script using that got back about 1.11 coins for each coin bet, instead of 0.97 | Nullo Crash | `meet` and `catchUp` in `air.ts`, and `greet` in the page | Copy as is, and give `open` the time. An early tap now always gets the same answer, and counts once the flight really got there |
| **Bailing out is never ignored.** A tap during a slow call did nothing, and one lost call lost the bet | Nullo Crash | `cashOut` and `bailOut` in the page | Copy as is. `cashOut` on your server must be safe to call twice, as it is here |
| **No spoilers.** The week's ranking and your big wins updated before the kangaroo landed or the reels stopped | Bongaroo, Blow the Shack | `new-games/club.ts` | Use `createQuietClub` in place of `createClub`. Or put the same lines in `load`, in `games/shared/club.ts` |
| **A call that hangs** froze the game until the phone gave up | All | `patience` in `new-games/main.ts` | Give your own calls a limit: 4 seconds for `state`, 2.5 for `cashOut` (which is then sent again), 8 for the others. Asking again never takes or pays coins twice. In Shack Street a repeated trade gets an error, so just load `state` again |
| **A phone on its side** hid the game behind its buttons | All | `lg`, `max-lg` and `flat` at the end of `new-games/style.css`, and `isWide` in `backdrop.ts` | See below |
| **One finger.** A second one moved the glass, or dropped it, on your only try of the day | Split the G | `finger` in the page | Copy as is |
| **Too few coins** is said when you book the next day, not when it opens | Shack Street | `queue` in the page | Copy as is |
| **The guide's button** was below the edge of small screens | All | `How to play` in `new-games/style.css` | Copy these rules, or put them in `GameHeader.vue` |
| **A lost answer** hid a spin that was already paid. The next one, with the same bet, now asks for that same spin: you see it, and pay once | Blow the Shack | `unanswered` in the page | Copy as is. Your `spin` must give the same result for the same `id` |
| **Automatic spins closed the prizes** in your face, and kept betting while you read | Blow the Shack | `reading` and `runs` in the page | Copy as is |
| **"40x" was really 2x:** big wins of a bought bonus were announced against the bet, not the price of the bonus | Blow the Shack | `brag` for `blow-the-shack` in `new-games/server.ts` | Announce `won / cost`, from 2x for a bought bonus |
| **Escape** closes the open window | All | `onKey` in `new-games/GameRoot.vue` | Only if your windows don't do it yet |

**A phone on its side.** The games already had a layout with the picture next to the buttons, for computers. Now `lg` also means a screen on its side that is at most 30rem high.
That changes `lg` and `max-lg` **everywhere Tailwind makes them**. In the real site, either accept that for every page, or give the games their own names, such as `side` and `max-side`, and replace `lg:` and `max-lg:` in their files.
Below 22.5rem high, which is what Safari leaves on most phones, the letters and buttons are also 12.5% smaller, by the font size of `html`. Only do that while a game is open.
`flat` is only for a phone on its side. `ClubSide.vue` keeps its own rule, so the club's column stays on computers.

**Measured, and fine:** what each game gives back for a coin is 0.96 to 0.97 in Nullo Crash and Shack Street, 0.956 in Bongaroo, and 0.958 in Blow the Shack (0.963 and 0.938 for its bought bonuses).
The server of Blow the Shack was sent 38 odd bets, bonuses and ids: all refused, and nothing charged. After 60,000 spins, the coins still matched exactly.
After half a minute of fast tapping in each of the four, the coins on the screen were the same as on the server.

**Known, and left alone:** the phone reports where you land in Nullo Crash. That can be faked, but gives points only, never coins.

## 15. Milestones for Blow the Shack

| In the game | In the binder | Manef's card, and Max's picture |
|---|---|---|
| <img src="screenshots/blow-the-shack-4-milestones.webp" width="200" alt="The milestones of Blow the Shack, each with a bar"> | <img src="screenshots/blow-the-shack-5-binder.webp" width="200" alt="The Blow the Shack part of the milestones in the binder"> | <img src="screenshots/blow-the-shack-6-card.webp" width="260" alt="Manef in the wolf hat in front of the leaning shack, and Max in the hard hat with a blueprint"> |

**For the real site.** The same as [change 13](#13-milestones-for-bongaroo), for Blow the Shack: a free Shack Pack for each. The group is `blow`, `Blow the Shack`, in `bg-bluey`. (`shack` is already the group of the Shack Packs.)

| Id | Title | Reached by | On average | Tier |
|---|---|---|---|---|
| `blow-best-10` | Huff and Puff | 10x in one spin | 39 spins | uncommon |
| `blow-spins-100` | Under Construction | 100 spins | 100 | uncommon |
| `blow-houses-50` | Demolition | 50 houses blown down | 310 | rare |
| `blow-climbs-5` | Social Climber | 5 climbs | 520 | rare |
| `blow-spins-1000` | Overtime | 1000 spins | 1000 | rare |
| `blow-best-50` | Approved by Max | 50x in one spin | 710 | epic |
| `blow-bricks-15` | Brick by Brick | 15 brick houses blown down | 1180 | epic |
| `blow-kinds-4` | Full Renovation | all 4 kinds of free spins: Free spins, and the three floors of the mansion that give some | 3000 | lore |
| `blow-best-100` | Blown Away | 100x in one spin | 3100 | gooner |
| `blow-card` | Manef Card | all of the above, about 4500 spins. It also gives the commemorative card `manef-shack` | | crown |

The averages are without buying a bonus, worked out from 1.2 million spins. A bought bonus counts too, as one spin, and its multiplier is against what it cost: 400 coins back from a bonus of 200 is 2x.

**The secret mission,** `secret-blow`, "Ground Floor": Manef climbs the mansion and stops on the ground floor. It's luck, about 1 spin in 520. 500 Goon Coins and a profile picture (Max, `max-shack.webp`), like the others.

**In the game,** the closest one is on a line above the bets, that line and the "best spin" box open the list, and a yellow card says when you reach one, between two spins. **The page only asks for the progress when nothing is spinning:** the server already knows how a spin ends.

**To bring it over**

1. Add the group, the rows and the secret mission to your lists. They're in `new-games/blow-the-shack/milestones.ts`, with the same texts as here.
2. Add the card to your special cards: `{ id: 'manef-shack', title: 'Big Bad Wolf', year: 2022, player: 'manef', pack: 'games' }`, with `images/cards/alt/manef-shack.webp` and `manef-shack-bg.webp` from `public/`. It has no sound and no moving picture yet.
3. On the server, keep what `record.ts` counts for each player, for good. Call `count(records, player, cost, result)` once for every spin you pay, next to `recordBet`, and never when the same spin is sent again. See `blow-the-shack` in `new-games/server.ts`.
4. Add a call `progress`, which gives `progressOf(records, player, best)` to the page. `best` is `records['Blow the Shack'].best` of the account, so wins from before still count.
5. Add `blowAll: { spins, best, houses, bricks, climbs, kinds }` to the player's collection, next to `rooAll`. `blow-<name>-<n>` compares that number with `n`.
6. When someone collects one, **the server checks it again** with `reached(progress)`, and gives it once.
7. Put `secret-blow` in the player's `secrets` and pay the 500 coins, once, when `secret` becomes true.

**Done when**

- [ ] A spin sent twice counts once, and a refused bet doesn't count.
- [ ] No milestone shows up before the reels, or the whole bonus, are done.
- [ ] A milestone can't be collected before it's reached, or twice.

On this copy, collecting only works with `npm run dev`, and is forgotten when the server restarts. The 500 coins aren't paid here.

## 16. Milestones for Split the G

<img src="screenshots/split-the-g-4-milestones.webp" width="200" alt="The milestones of Split the G, each with a bar">

**For the real site.** The same again, for Split the G. There's one pint a day, so these count days and good pints instead of hundreds of tries. The group is `split`, `Split the G`, in `bg-greeny`.

| Id | Title | Reached by | Tier |
|---|---|---|---|
| `split-pints-1` | First Round | a pint | uncommon |
| `split-best-80` | Not Bad | 80% | uncommon |
| `split-pints-7` | The Regular | 7 pints | rare |
| `split-best-95` | So Close | 95% | rare |
| `split-shares-3` | Round on Me | a share of the jackpot, 3 times | rare |
| `split-row-7` | Open Tab | a pint 7 days in a row | epic |
| `split-best-99` | Split It! | 99% | epic |
| `split-shapes-8` | Glass Collector | drinking from all 8 glasses. There's another one every day, so 8 days at least | lore |
| `split-splits-5` | Master of the G | 99%, 5 times | gooner |

**Days in a row** are the reason to come back tomorrow, so they show everywhere:

- before the pint, "3 days in a row. Drink today to make it 4!", and after it, "4 days in a row!";
- on the tile of the Games page, "Day 4: drink up!" until you drank, then "4 days in a row" (`checkPint` and `PintReminder` in `public/new-games/tiles.js`).

`progress` gives `streak` and `drank` for it. The day after the last pint, the row still counts: it's only over once a whole day went by without one.

There's no last one with a card, because this game isn't about anyone of the group yet: see "Decide first".

**The secret mission,** `secret-split`, "Bad Aim": more beer on your shirt than in your mouth. 500 Goon Coins and a profile picture (the pint of the tile), like the others.

**To bring it over**

1. Add the group, the rows and the secret mission to your lists. They're in `new-games/split-the-g/milestones.ts`, with the same texts as here.
2. On the server, keep what `record.ts` counts for each player, for good:
   - in `finish`, only the first time: `count(records, player, day.key, pour.shape ?? 0, verdict)`, with the day that has this pint, **not today**: a gulp can end after midnight;
   - after `sharePot`, `share(records, player)` for everyone in `club.jackpot.shares` who won more than 0.
3. Add a call `progress`, which gives `progressOf(records, player, today, best)` to the page. `today` is the key of today, as in `day.key`, and `best` is `records['Split the G'].best` of the account, so scores from before still count.
4. Add `splitAll: { pints, best, splits, row, shares, shapes }` to the player's collection. `split-<name>-<n>` compares that number with `n`.
5. The rest is as in change 15, steps 6 and 7.

**Done when**

- [ ] The same gulp sent twice counts as one pint.
- [ ] A day without a pint starts the row over, and the longest row stays.
- [ ] The day after a pint, the page still shows the row. Two days after, it doesn't.
- [ ] The yellow card comes after the verdict, never before.

## 17. The next milestone, and a friend's score to beat

<img src="screenshots/site-goals.webp" width="760" alt="BK Bird with the next milestone above the Fly button, the list of milestones, a run with 10 more to pass Player 3, and Chad Slots with the next milestone on top">

**For the real site.** For your own four games: BK Bird, Jockey Road, Chad Slots and Sleepy Karl Baccarat. The new games have the same line already. **Nothing changes on the server:** both parts use what the site loads today.

**Why:** the milestones were only in the binder, so nobody knew how close they were while playing. And a friend's name is a better reason for one more run than a number.

**The next milestone**

- One line: "Next: 25 Pipes", a bar, and `12/25`. It's the one you're closest to, by share (`have / need`). The one for the card is left out, because it only counts the others.
- Tap it for all milestones of that game, each with its bar. They're still collected in the binder. Put that list straight on the body (`Teleport`): Baccarat zooms in on its page and has its own letters.
- **It must never move before the result is on screen,** or it gives the spin or the hand away. That's right today: both pages only save the new collection once the reels stopped or the cards are turned. Keep it that way.
- Where: right above the play button in BK Bird and Jockey Road, above the machine in Chad Slots, and above Karl in Baccarat. On a screen less than 760 px high, it goes under the bets in Baccarat, so it doesn't push them down.
- Chad Slots shrinks its machine to fit the screen: leave 62 px instead of 12 for it. On a screen less than 480 px high, a phone on its side, the line is hidden and it stays 12.
- It's hidden when you're signed out, and when they're all done.

**A friend's score to beat,** in BK Bird and Jockey Road

- During the run: "10 more to pass Karl", or "87 km to pass Karl" in Jockey Road. It's the lowest best score that's still above yours, so there's always someone within reach. Then "You passed Karl!" for a second and a half, and the next name.
- After the run, the same line under your score.
- It uses the leaderboard call you already have, once a minute at most, and leaves you out. If the call fails, the line just isn't there.

**To bring it over**

1. Make two components out of `SiteGoals` and `Rival` in `public/new-games/site.js`. It's short, with its styles at the top. The milestones come from the same composable as the binder, filtered by `group`: `bird`, `jockey`, `slots` or `baccarat`.
2. Put `SiteGoals` in the four pages. It's a normal element, so check that the buttons under it still fit.
3. Put `Rival` in BK Bird with the pipes and in Jockey Road with the kilometres: once over the picture while you play, with `pointer-events: none`, and once in the card at the end, with `over`.

**Done when**

- [ ] The line shows the same numbers as the binder.
- [ ] A tap on the friend's name during a run still flaps or hops.
- [ ] You never see your own name.
- [ ] In Chad Slots and Baccarat, the line only changes after the reels or the cards.
- [ ] "Fly", "Play" and "Spin" are still whole on a phone 320 pixels wide, and on its side. ("Deal" in Baccarat is already cut off at 320 on the site today.)

On this copy, Chad Slots and Baccarat can't be played, so there the line was only tried before a bet.

## Decide first

Questions for the owner of the site:

1. **Cheating in Split the G** (change 3)**.** The browser knows how the glass will behave, so someone technical could work out a perfect gulp. Reloading
   halfway also gives the same full glass again, which allows practice. The jackpot is real Goon Coins. Is that fine among friends? If not,
   a started pint could count as drunk, but then a lost connection costs the day's pint. A quick bot tried here scored 67 to 81% within a tenth of a second.
   One person with three accounts can also take all three places.
2. **Coins** (change 3)**.** The house adds 500 coins to every new jackpot, once a day at most (`POT_START`). Is that right for the real economy? With change 7, it also adds 10 for each pint, and 10% of what BK Bird and Jockey Road pay.
3. **The glass says "GOONNESS"** (change 3) with a gold drawing of the real Shack between two ears of barley (`paintShack` in `view.ts`, for the real site too), instead of the logo of a real brand. Keep it?
4. **A text in the shared folder still says "pour"** (change 3): `explainPot` in `games/shared/GameHeader.vue`. Change it to "drink"? This copy already shows a new text: see change 7.
5. **Nullo Crash stars Brand** (change 2c), with his real photo. The rocket and the story are made up. Is Brand fine with it? And Peep, Jesse and Max,
   who sit in the spa with their card photos? BK, Manef, Thomas, Karl, Charles and Sim also show up in the sky, with theirs.
   Shack Street (change 2d) has Peep's photo, with a drawn mouth, yelling "BK, sell this shit!". Are Peep and BK fine with it, and with the swear word on the site?
   Bongaroo (change 2a) has Jesse's photo next to the board and in a kangaroo's pouch on the Games page, and is named after Jesse's card. Is Jesse fine with it?
   Blow the Shack (change 2b) has Max's photo in a cartoon hard hat, and Manef's in a cartoon wolf costume, with a joke about not eating pork. Are both fine with it on the site?
   Nobody of the group is the face of Split the G (change 3), so its milestones end without a card. Who should it be?
6. **The Awards banner on the home page** (change 1) is still there. Should it hide with the menu link?
7. **The Games page without prices and limits** (change 6)**.** You only see what a game costs, and how many runs are left, once you open it. Is that fine? If not, keep the runs left on BK Bird.
8. **Free packs for Nullo Crash** (change 9)**.** Its milestones give up to 9 free Shack Packs to each player, as the other games do, and 500 coins for the secret mission. Is that right, and is Brand fine with his own card? The same goes for Shack Street (change 11): up to 10 more packs, 500 coins, and a card with Peep's photo. And for Bongaroo (change 13): up to 10 more packs, 500 coins, and a card with Jesse's photo. For Blow the Shack (change 15): up to 10 packs, 500 coins, and a card with Manef's photo, plus Max's as a profile picture. For Split the G (change 16): up to 9 packs and 500 coins.

## Check for yourself

```sh
open pick.html    # choose what you want, and get the prompt (or double-click the file)
npm start         # the copy, with every change, on http://localhost:3000
npm run dev       # the same for testing: signed in, Split the G as often as you like, and you choose when and how high Nullo Crash flies
npm run changes   # every file that differs from the original site, and whether it's written down
```

- `original/` has the untouched version of every compiled file that was edited, except the voting page (see above). Compare it with the same file in
  `public/` to see an edit.
- `docs/superpowers/` has an early plan for Split the G. It's out of date, for example about the spill warning: follow this guide instead.
- `CHANGES.md` is the history, file by file.
