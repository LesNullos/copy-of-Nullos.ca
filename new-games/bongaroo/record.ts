// Server only: what each player did in Bongaroo, for the milestones. It never starts over.
import type { Drop } from '../../games/plinko/game'
import { SLOTS, slotOf } from '../../games/plinko/rules'
import type { Progress } from './milestones'

interface Kept extends Omit<Progress, 'cups'> {
  /** Profits in a row right now. */
  streak: number
}
/** By player. */
export type Records = Record<string, Kept>

const fresh = (): Kept => ({ drops: 0, best: 0, sixes: 0, thirties: 0, row: 0, streak: 0, slots: [], secret: false })

/** Call once for every drop that was paid, never again for the same `id`. */
export function count(records: Records, playerId: string, bet: number, { path, won }: Drop) {
  const mine = (records[playerId] ??= fresh())
  const slot = slotOf(path)
  const pays = SLOTS[slot]!
  mine.drops++
  mine.best = Math.max(mine.best, pays)
  if (pays >= 6) mine.sixes++
  if (pays >= 30) mine.thirties++
  if (!mine.slots.includes(slot)) mine.slots.push(slot)
  mine.streak = won > bet ? mine.streak + 1 : 0
  mine.row = Math.max(mine.row, mine.streak)
  if (path.every((right, i) => !i || right !== path[i - 1])) mine.secret = true
}

export function progressOf(records: Records, playerId: string): Progress {
  const { streak: _, ...mine } = Object.hasOwn(records, playerId) ? records[playerId]! : fresh()
  return { ...mine, cups: mine.slots.length }
}
