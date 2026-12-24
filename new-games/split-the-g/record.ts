// Server only: what each player did in Split the G, for the milestones. It never starts over.
import type { Progress } from './milestones'
import { shapeAt, START, TARGET, type Verdict } from './sim'

interface Kept extends Omit<Progress, 'shapes'> {
  /** The last day with a pint, counted in days, and how many days in a row that makes. */
  last: number
  streak: number
}
/** By player. */
export type Records = Record<string, Kept>

const fresh = (): Kept => ({ pints: 0, best: 0, splits: 0, row: 0, shares: 0, glasses: [], secret: false, last: 0, streak: 0 })
const of = (records: Records, playerId: string) => (records[playerId] ??= fresh())

/** Call once for every finished pint. `day` is the day it belongs to, such as 2026-12-23. */
export function count(records: Records, playerId: string, day: string, shape: number, { score, offBy, shirt }: Verdict) {
  const mine = of(records, playerId)
  const today = Math.round(Date.parse(day) / 86_400_000)
  mine.pints++
  mine.best = Math.max(mine.best, score)
  if (score >= 99) mine.splits++
  if (!mine.glasses.includes(shape)) mine.glasses.push(shape)
  if (today !== mine.last) mine.streak = today === mine.last + 1 ? mine.streak + 1 : 1
  mine.last = today
  mine.row = Math.max(mine.row, mine.streak)
  const glass = shapeAt(shape)
  if (shirt > (glass.volumeOf(START) - glass.volumeOf(TARGET + offBy)) / 2) mine.secret = true
}
/** Call for everyone who got a part of the jackpot. */
export const share = (records: Records, playerId: string) => void of(records, playerId).shares++

/** `before` is a best from when nothing else was counted yet. */
export function progressOf(records: Records, playerId: string, before = 0): Progress {
  const { last: _, streak: __, ...mine } = Object.hasOwn(records, playerId) ? records[playerId]! : fresh()
  return { ...mine, best: Math.max(mine.best, before), shapes: mine.glasses.length }
}
