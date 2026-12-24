// The milestones of Shack Street, for the page and the server. Each gives a free Shack Pack, like those of the site's other games.
import { STOCKS } from '../../games/shack-street/rules'

/** What a player did, over all time. */
export interface Progress {
  /** Their best sale, in percent, after the fee. */
  gain: number
  /** The same, for shorts only. */
  short: number
  /** On how many different stocks they made money. */
  stocks: number
  /** Trades they held until the closing bell, and won. */
  bell: number
  /** Their longest row of wins. */
  row: number
  /** The coins of all their winning trades together. What they lost doesn't count against it. */
  profit: number
  /** They found the secret mission. */
  secret: boolean
  /** The tickers behind `stocks`. */
  tickers: string[]
}

const goal = (of: Exclude<keyof Progress, 'secret' | 'tickers'>, need: number, tier: string, title: string, detail: string) => ({ id: `street-${of}-${need}`, tier, title, detail, of, need })

/**
 * How hard they are, for someone who holds on until they get there: about 1 trade in 2 makes 25%, 1 in 3 makes 50%, 1 in 6 doubles, and
 * 1 in 23 triples. 1 in 3 is won at the bell, and 7 wins in a row take about 45 trades with "Auto +10%".
 */
export const MILESTONES = [
  goal('gain', 25, 'uncommon', 'Stonks', 'Sell at +25% or better'),
  goal('gain', 50, 'uncommon', 'Bull Run', 'Sell at +50% or better'),
  goal('short', 25, 'rare', 'Bear Hug', 'Make 25% or more on a short'),
  goal('stocks', STOCKS.length, 'rare', 'Portfolio', `Make money on all ${STOCKS.length} stocks`),
  goal('gain', 100, 'rare', 'Diamond Hands', 'Double your coins in one trade'),
  goal('bell', 5, 'epic', 'Closing Bell', 'Win 5 trades that you hold until the bell'),
  goal('row', 7, 'epic', 'BK Listened', 'Win 7 trades in a row'),
  goal('gain', 200, 'lore', 'Wolf of Shack Street', 'Triple your coins in one trade'),
  goal('profit', 5000, 'gooner', 'Shack Tycoon', 'Make 5000 coins with winning trades'),
]
/** The last one, for whoever has all the others. It gives this card too. */
export const LAST = { id: 'street-card', tier: 'crown', title: 'Peep Card', detail: 'Reach every Shack Street milestone', card: 'peep-street' }

/** Hidden until you find it, like the other secret missions: 500 Goon Coins and a profile picture. */
export const SECRET = { id: 'secret-street', title: 'Paper Hands', detail: 'Sold at a loss, then the price doubled before the bell', times: 2 }

/** Whole steps, for a bar. */
export const have = (goal: (typeof MILESTONES)[number], progress: Progress) => Math.min(goal.need, Math.floor(progress[goal.of]))

/** The ids of everything reached. The server checks this again before it gives anything. */
export function reached(progress: Progress): string[] {
  const done: string[] = MILESTONES.filter((goal) => have(goal, progress) >= goal.need).map((goal) => goal.id)
  return done.length === MILESTONES.length ? [...done, LAST.id] : done
}
