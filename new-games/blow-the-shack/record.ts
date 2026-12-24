// Server only: what each player did in Blow the Shack, for the milestones. It never starts over.
import type { Spin } from '../../games/blow-the-shack/game'
import { BRICK } from '../../games/blow-the-shack/rules'
import type { Progress } from './milestones'

type Kept = Omit<Progress, 'kinds'>
/** By player. */
export type Records = Record<string, Kept>

const fresh = (): Kept => ({ spins: 0, best: 0, houses: 0, bricks: 0, climbs: 0, seen: [], secret: false })

/** Call once for every spin that was paid, never again for the same `id`. `cost` is the bet, or the price of the bonus. */
export function count(records: Records, playerId: string, cost: number, { acts, won }: Spin) {
  const mine = (records[playerId] ??= fresh())
  mine.spins++
  mine.best = Math.max(mine.best, won / cost)
  for (const act of acts) {
    if (act.kind === 'climb') {
      mine.climbs++
      if (act.floor === 0) mine.secret = true
      continue
    }
    if (!mine.seen.includes(act.kind)) mine.seen.push(act.kind)
    mine.houses += act.houses.length
    mine.bricks += act.spins.at(-1)!.frames.filter((frame) => frame === BRICK).length
  }
}

/** `before` is a best from when nothing else was counted yet. */
export function progressOf(records: Records, playerId: string, before = 0): Progress {
  const mine = Object.hasOwn(records, playerId) ? records[playerId]! : fresh()
  return { ...mine, best: Math.max(mine.best, before), kinds: mine.seen.length }
}
