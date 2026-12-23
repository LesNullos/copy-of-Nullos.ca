// Small settings for this copy of nullos.ca. Change them here, then reload the page.

/** Pages left out of the menu. They still open by their address. Remove one from the list to bring it back. */
export const hiddenFromMenu = ['/vote', '/awards']

/**
 * The games from LesNullos/new-games: each has a page at `/<id>` and a tile on the games page. With `moving`, the tile shows
 * `new-games/<id>-moving.webp`, or its still picture for people who asked their device for less motion.
 */
export const newGames = [
  { id: 'split-the-g', title: 'Split the\u00a0G', cost: 'Free, once a day', note: 'Top 3 share the jackpot', play: 'Drink', color: 'bg-yellowy', moving: true },
  { id: 'nullo-crash', title: 'Nullo Crash', cost: '10 to 100 a flight', note: 'Everyone, same flight', play: 'Bet', color: 'bg-bluey', moving: true },
  { id: 'blow-the-shack', title: 'Blow the Shack', cost: '10 to 100 a spin', note: 'Up to 500x', play: 'Spin', color: 'bg-pinky' },
  { id: 'shack-street', title: 'Shack Street', cost: '20 to 200 a trade', note: 'New day every minute', play: 'Trade', color: 'bg-greeny' },
  { id: 'plinko', title: 'Plinko', cost: '10 to 100 a ball', note: 'Edges pay 30x', play: 'Drop', color: 'bg-orangey' },
]
