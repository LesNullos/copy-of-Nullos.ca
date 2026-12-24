# Copy of nullos.ca

A copy of what nullos.ca sends to the browser, taken on December 23, 2026, with changes on top.

**Are you the developer of the real site?** Open [HANDOFF.md](HANDOFF.md): it shows every change with pictures, so you can
pick the ones you like. **Quicker still: open `pick.html` in your browser,** tick what you want, and copy the prompt for your Claude.

```sh
npm start     # then open http://localhost:3000 (nothing to install, needs Node 22 or newer)
npm run dev   # the same, for testing
```

**For testing**, `npm run dev` signs you in as a test player with every card and some coins, and lets you play Split the G as often as you
like, with the glass you choose. Nullo Crash only takes off when you press **Launch**, to the height you type next to it, and
**See the real game** hides those buttons until you reload. Both commands use the same address, so stop one before starting the other.

**On a phone:** connect it to the same Wi-Fi as the computer, and open the phone address that `npm start` shows. To get it as an app on
an iPhone, use Safari's Share button, then Add to Home Screen. The computer has to stay on, with `npm start` running.

- `public/`: the site's own built files. This is compiled code, not the original source. **Every edit is listed in
  [CHANGES.md](CHANGES.md)**, and `npm run changes` checks that list.
- `public/site-options.js`: which pages the menu hides, and the list of new games.
- `data/`: the site's public data (seasons, awards, players, cards), saved from its server.
- `screenshots/`: the pictures in `HANDOFF.md`.
- `pick.html`: where the developer of the real site chooses what to take. A new change in `HANDOFF.md` has to be added there too: `npm test` checks it.
- `testing.mjs`: the test player of `npm run dev`.
- `server.mjs`: serves all of it. It never contacts nullos.ca. `npm start` restarts it by itself when its code changes.

## The new games

The games from [LesNullos/new-games](https://github.com/LesNullos/new-games) are on the games page.

- `games/`: an exact copy of that repository's folder. Copy a newer version over it, then run `npm run build`.
- `new-games/split-the-g/`: this site's own Split the G, where you drink a realistic pint yourself. It replaces the one in `games/`, which
  stays untouched. `sim.ts` has every number that makes it harder or easier, `view.ts` draws what you see, `pub.ts` the people behind it, and
  `session.ts` plays the music. `milestones.ts` has the achievements.
- `new-games/nullo-crash/`: this site's own Nullo Crash, about Brand instead of Peep, and without the auto bail-out. It has three minigames: pump the rocket, meet
  friends in the sky, and land your parachute. `rules.ts` has their numbers, and `art.ts`, `friends.ts` and `scene.ts` draw it.
- `new-games/shack-street/`: this site's own screen for Shack Street, with Peep. The rules, the news and the server still come from `games/`. `peep.ts` has what he yells and how often, `places.ts` the place behind each stock, and `milestones.ts` the achievements.
- `new-games/blow-the-shack/`: this site's own look for the slot machine, with Max and Manef. The rules, the odds and the server still come from `games/blow-the-shack/`. `art.ts` draws the two of them, `scene.ts` the rest, and `milestones.ts` has the achievements.
- `new-games/bongaroo/`: Plinko with a name and a look of its own, around Jesse. The rules, the odds and the server still come from `games/plinko/`. `roo.ts` draws the kangaroos, `scene.ts` the board, and `milestones.ts` has the achievements.
- `new-games/shared/`: the line with the next milestone, used by four of them.
- `public/new-games/site.js`: the same line for the site's own four games, and the friend's score to beat.
- `new-games/`: what connects them to this site. `server.ts` decides every result and moves the coins, `main.ts` shows the game.
- After changing either, run `npm install` once, then `npm test`, `npm run check` and `npm run build`. The built files are kept
  in the repository, so `npm start` needs none of that.
- Coins, the jackpot and results are saved in `.new-games.json`, or `.new-games.testing.json` with `npm run dev`. Delete it to start over.
- There are no accounts here, so each browser is its own guest with 1000 coins. These are not Goon Coins. Whoever has less than
  1000 gets back to 1000 the next day.

## What is different from the real site

- The data is a snapshot, so it doesn't follow the real site. The e-transfer email and password in the voting texts were taken out.
- Only the new games save anything. Votes, bets, trades, packs and Goon Coins are refused with a message.
- `/admin` opens without a password. Its bets, users and game stats are
  empty, because that data isn't public.
- With `npm start`, pages that need an account only show their signed-out screen, for the same reason. With `npm run dev`, they show a
  test player. BK Bird and Jockey Road can be played as free runs, but nothing is paid or kept. Opening packs, trading, Chad Slots and
  Sleepy Karl Baccarat are still refused: only the real server can do that.
- With `npm start`, the sign-in form still talks to the real Firebase project, `nullos-ca`: creating an account here creates a real one, and
  after signing in, your cards and coins still will not load.
- Many pictures and sounds still load from the real site's Cloudinary account, as they do on nullos.ca.
