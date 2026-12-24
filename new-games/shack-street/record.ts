// Server only: what each player did on Shack Street, for the milestones. It never starts over.
import { TICKS } from '../../games/shack-street/rules'
import type { Day, SavedTrade } from '../../games/shack-street/server'
import { tickerOf } from './market'
import { SECRET, type Progress } from './milestones'

interface Kept extends Omit<Progress, 'stocks'> {
  /** Wins in a row right now. */
  streak: number
}
/** By player. */
export type Records = Record<string, Kept>

const fresh = (): Kept => ({ gain: 0, short: 0, tickers: [], bell: 0, row: 0, streak: 0, profit: 0, secret: false })

/** Call once for every trade, when it's paid. */
export function count(records: Records, day: number, { playerId, side, amount, won = 0, closedAt }: SavedTrade) {
  const mine = (records[playerId] ??= fresh())
  const profit = won - amount
  if (profit <= 0) {
    mine.streak = 0
    return
  }
  const gain = Math.floor((profit * 100) / amount)
  mine.gain = Math.max(mine.gain, gain)
  if (side === 'down') mine.short = Math.max(mine.short, gain)
  if (!mine.tickers.includes(tickerOf(day))) mine.tickers.push(tickerOf(day))
  if (closedAt === TICKS) mine.bell++
  mine.row = Math.max(mine.row, ++mine.streak)
  mine.profit += profit
}

/** Call once a day is over, never before: this looks at what the price did after each sale. */
export function over(records: Records, day: Day) {
  for (const { playerId, side, amount, won = 0, closedAt = TICKS, closedPrice = 0, forced } of day.trades) {
    // Only a sale of your own counts, not a trade that was wiped out
    if (forced || side !== 'up' || won >= amount || closedPrice <= 0) continue
    if (Math.max(0, ...day.prices.slice(closedAt + 1)) >= closedPrice * SECRET.times) (records[playerId] ??= fresh()).secret = true
  }
}

export function progressOf(records: Records, playerId: string): Progress {
  const { streak: _, ...mine } = Object.hasOwn(records, playerId) ? records[playerId]! : fresh()
  return { ...mine, stocks: mine.tickers.length }
}
