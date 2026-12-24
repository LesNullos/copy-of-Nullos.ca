// Small settings for this copy of nullos.ca. Change them here, then reload the page.

/** Pages left out of the menu. They still open by their address. Remove one from the list to bring it back. */
export const hiddenFromMenu = ['/vote', '/awards']

/** The two groups on the games page, by the names people see. */
export const gameKinds = { skill: 'Skill games', gambling: 'Gambling' }

/**
 * The games from LesNullos/new-games: each has a page at `/<id>` and a tile on the games page. `kind` is its group. With `moving`, the tile shows
 * `new-games/<id>-moving.webp`, or its still picture for people who asked their device for less motion.
 */
export const newGames = [
  { id: 'split-the-g', kind: 'skill', title: 'Split the\u00a0G', moving: true },
  { id: 'nullo-crash', kind: 'gambling', title: 'Nullo Crash', moving: true },
  { id: 'blow-the-shack', kind: 'gambling', title: 'Blow the Shack', moving: true },
  { id: 'shack-street', kind: 'gambling', title: 'Shack Street', moving: true },
  { id: 'bongaroo', kind: 'gambling', title: 'Bongaroo', moving: true },
]
