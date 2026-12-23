# What was changed from the original nullos.ca

This is the history, file by file. **To build these changes into the real site, start with [HANDOFF.md](HANDOFF.md).**

The original is nullos.ca as it was on December 23, 2026. `original/checksums.json` has the fingerprint of each of its files, and
`original/` has the untouched version of every file that was edited, except the voting page (see the end).

- `npm run changes` lists every file in `public/` that is different, and complains about any that isn't written down here.
- To undo an edit, copy the file back from `original/` to `public/`.
- Before editing another original file, copy it to `original/` first, then add it here.

## Newest first

### December 23, 2026: Split the G always has its bubbles, also on the games page

- The bubbles in the beer always sink, just as strongly before and after you grab the pint, so the beer never changes colour. They stand
  still for people who asked their device for less motion. The glass is turned a bit, so your hand doesn't hide the word (`view.ts`,
  `SplitTheGPage.vue`). Rebuilt `new-games/app.js`.
- On the games page, the picture of the game moves: added `new-games/split-the-g-moving.webp`, a loop of 3 seconds (145 KB), made from the game's own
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
