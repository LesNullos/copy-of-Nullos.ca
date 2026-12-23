# What was changed from the original nullos.ca

This is the history, file by file. **To build these changes into the real site, start with [HANDOFF.md](HANDOFF.md).**

The original is nullos.ca as it was on December 23, 2026. `original/checksums.json` has the fingerprint of each of its files, and
`original/` has the untouched version of every file that was edited.

- `npm run changes` lists every file in `public/` that is different, and complains about any that isn't written down here.
- To undo an edit, copy the file back from `original/` to `public/`.
- Before editing another original file, copy it to `original/` first, then add it here.

## Newest first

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
  drops at its own speed. While testing, you choose the glass.
- Your breath runs out, too fast ends up on your shirt, and every glass tips a bit differently.
- The server plays the whole gulp again to score it.
- **While testing, everyone can drink again and choose their glass.** Set `REDO` to `false` in `new-games/server.ts` and run `npm run build` for one a day.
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
