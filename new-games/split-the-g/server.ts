// Server only.
import type { DayView } from './game'
import { judge, RULES, SHAPES, TICK_MS, type Verdict } from './sim'

const ZONE = 'America/Toronto'

export interface Day {
  key: string
  /** Its jackpot was shared out, so no gulp can change it anymore. */
  closed?: boolean
  pours: { id: string; playerId: string; name: string; seed: number; startedAt: number; verdict?: Verdict; rules?: number; shape?: number }[]
}

/** The date in Toronto, such as 2026-12-22. */
export const dayOf = (now: number) => new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, dateStyle: 'short' }).format(now)

/** The next midnight in Toronto, summer or winter time. */
export function resetsAt(now: number): number {
  const [y, m, d] = dayOf(now).split('-').map(Number) as [number, number, number]
  const midnight = Date.UTC(y, m - 1, d + 1)
  const hourIn = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, hour: 'numeric', hourCycle: 'h23' })
  // Toronto is 4 hours behind UTC in summer, 5 in winter.
  const summer = midnight + 4 * 3_600_000
  return Number(hourIn.format(summer)) === 0 ? summer : midnight + 5 * 3_600_000
}

/** Everyone gets the same glass, and another one the next day. */
export const glassOf = (day: string) => Math.round(Date.parse(day) / 86_400_000) % SHAPES.length

/** One pint a day each, or as many as you like with `redo`: the last one counts. `id` and `seed` are only used for a new one. */
export function start(day: Day, playerId: string, name: string, id: string, seed: number, now: number, redo = false, wanted?: number | null) {
  // Scores of older rules are kept, but don't count. With `redo`, you choose the glass, or get the next one
  const before = day.pours.find((p) => p.playerId === playerId && p.rules === RULES)?.shape
  const chosen = redo && wanted != null
  if (chosen && !(Number.isInteger(wanted) && wanted >= 0 && wanted < SHAPES.length)) throw new Error("We don't have that glass.")
  const shape = chosen ? wanted : redo && before !== undefined ? (before + 1) % SHAPES.length : glassOf(day.key)
  if (redo) day.pours = day.pours.filter((p) => p.playerId !== playerId || p.rules !== RULES || (!p.verdict && (!chosen || p.shape === wanted)))
  let pour = day.pours.find((p) => p.playerId === playerId && p.rules === RULES)
  if (pour?.verdict) throw new Error("You already drank today's pint. Come back tomorrow!")
  if (!pour) {
    pour = { id, playerId, name, seed, startedAt: now, rules: RULES, shape }
    day.pours.push(pour)
  }
  return { id: pour.id, seed: pour.seed, shape: pour.shape ?? 0 }
}

/** Pass today and yesterday, so a gulp that runs past midnight still counts for its own day. */
export function finish(days: Day[], playerId: string, id: string, tilts: number[], now: number): Verdict {
  const pour = days.flatMap((d) => (d.closed ? [] : d.pours)).find((p) => p.id === id && p.playerId === playerId)
  if (!pour) throw new Error('That pint is gone. Start a new one.')
  if (pour.verdict) return pour.verdict
  const verdict = judge(pour.seed, tilts, pour.shape)
  if (tilts.length * TICK_MS > now - pour.startedAt) throw new Error('That gulp took longer than possible.')
  pour.verdict = verdict
  return verdict
}

function ranking(day: Day | undefined) {
  const done = (day?.pours ?? []).flatMap((p) => (p.verdict && p.rules === RULES ? [{ ...p, verdict: p.verdict }] : []))
  return done.sort((a, b) => b.verdict.score - a.verdict.score || Math.abs(a.verdict.offBy) - Math.abs(b.verdict.offBy))
}

/** Gulps still running at midnight get this long to finish. */
export const LATE_MS = 120_000

/**
 * Closes a day that is over. Gives the ids of who drank, closest first, only the first time. Pass them to `sharePot`.
 * A hopeless gulp (0%) wins nothing.
 */
export function closeDay(day: Day, now: number): string[] | undefined {
  if (day.closed || dayOf(now - LATE_MS) <= day.key) return
  day.closed = true
  return ranking(day).flatMap((p) => (p.verdict.score > 0 ? [p.playerId] : []))
}

export function view(today: Day, yesterday: Day | undefined, playerId: string, now: number, redo = false): DayView {
  const best = ranking(yesterday)[0]
  const done = ranking(today)
  const played = done.some((p) => p.playerId === playerId)
  return {
    day: today.key,
    redo,
    shape: done.find((p) => p.playerId === playerId)?.shape ?? glassOf(today.key),
    serverNow: now,
    resetsAt: resetsAt(now),
    poured: done.length,
    board: played ? done.map((p) => ({ ...p.verdict, name: p.name, mine: p.playerId === playerId })) : [],
    champion: best && { name: best.name, score: best.verdict.score },
  }
}
