# Working in this copy of nullos.ca

This is a copy of a live site, with changes that its real developer will rebuild in the real source. So every change must be easy to find.

- **Write every change down, in the same turn:** in `CHANGES.md` (which files, how to undo) and in `HANDOFF.md` (what the real site should
  do, and why). In `HANDOFF.md`, say if it's for the real site or only for this copy.
- `public/` is compiled code from the real site. Before editing one of its files, copy the untouched one to `original/`. Then run `npm run changes`.
- Don't edit `games/`: it's an exact copy of LesNullos/new-games. This site's own versions go in `new-games/`.
- After changing `games/` or `new-games/`: `npm run check`, `npm test`, then `npm run build`.
- Never make the copy contact nullos.ca's own server.
