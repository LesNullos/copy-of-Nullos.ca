// Small settings for this copy of nullos.ca. Change them here, then reload the page.

/** Pages left out of the menu. They still open by their address. Remove one from the list to bring it back. */
export const hiddenFromMenu = ['/vote', '/awards']

/**
 * The games from LesNullos/new-games: each has a page at `/<id>` and a tile on the games page. With `moving`, the tile shows
 * `new-games/<id>-moving.webp`, or its still picture for people who asked their device for less motion.
 */
export const newGames = [
  { id: 'split-the-g', title: 'Split the\u00a0G', moving: true },
  { id: 'nullo-crash', title: 'Nullo Crash', moving: true },
  { id: 'blow-the-shack', title: 'Blow the Shack' },
  { id: 'shack-street', title: 'Shack Street' },
  { id: 'plinko', title: 'Plinko' },
]
