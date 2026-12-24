// Server only: what you can do around a flight. Points and an album, never coins, and nothing here changes how high a flight goes.
import type { CrewState } from './game'
import { SECRET } from './goals'
import { bonusOf, comes, FRIENDS, LAND_MS, MAX, MEET_MS, PUMPS, spotAt, tankOf, timeTo } from './rules'
import type { Round } from './server'

export interface Air {
  week: string
  /** Points for landings, this week. */
  points: { playerId: string; name: string; points: number }[]
  /** How often each player met each friend. These never start over. */
  met: Record<string, Record<string, number>>
  /** Who got out, and may land once. Kept apart from the round: the next one can open while you're still in the air. */
  jumps: Record<string, { round: number; at: number; height: number }>
  /** Friends met on the flight of `round`, so that a second tap doesn't count. */
  taps: { round: number; met: string[]; pumps: Record<string, number>; /** Taps from just before the friend's height. */ early?: { playerId: string; friend: string }[] }
  landings: { id: number; playerId: string; name: string; x: number; points: number; at: number }[]
  /** Who found the secret mission. Older files don't have it. */
  secret?: string[]
}
export const newAir = (): Air => ({ week: '', points: [], met: {}, jumps: {}, taps: { round: 0, met: [], pumps: {} }, landings: [] })

/** Early taps count once the flight really got there. */
function catchUp(air: Air, round: Round, now: number) {
  if (air.taps.round !== round.id || !air.taps.early?.length) return
  const waiting = air.taps.early
  air.taps.early = []
  // 1 ms later, so rounding never makes it early again
  for (const tap of waiting) {
    const { at } = FRIENDS.find((f) => f.id === tap.friend)!
    if (now < round.startAt + timeTo(at)) air.taps.early.push(tap)
    else meet(air, round, tap.playerId, round.id, tap.friend, round.startAt + timeTo(at) + 1)
  }
}

/** Call before every request, with the Monday of this week. */
export function open(air: Air, round: Round, week: string, now: number) {
  if (air.week !== week) Object.assign(air, { week, points: [] })
  if (air.taps.round !== round.id) air.taps = { round: round.id, met: [], pumps: {} }
  catchUp(air, round, now)
}

const add = (air: Air, playerId: string, id: string) => {
  const mine = (air.met[playerId] ??= {})
  mine[id] = (mine[id] ?? 0) + 1
}

/** Before takeoff. `count` is how often they tapped since the last time. Too late does nothing. */
export function pump(air: Air, round: Round, playerId: string, roundId: number, count: number, now: number) {
  if (!Number.isInteger(count) || count < 1) throw new Error('That is no number of taps.')
  if (roundId !== round.id || now >= round.startAt) return
  air.taps.pumps[playerId] = Math.min(PUMPS.each, (air.taps.pumps[playerId] ?? 0) + Math.min(count, PUMPS.once))
}

/** Call once for every bet that is paid. Whoever reached the Moon meets the friend who lives there. */
export function out(air: Air, roundId: number, playerId: string, height: number, now: number) {
  if (height >= MAX) for (const f of FRIENDS) f.at === MAX && add(air, playerId, f.id)
  else air.jumps[playerId] = { round: roundId, at: now, height }
}

/** Call once a flight is over, never before: this looks at when it blew up. */
export function over(air: Air, round: Round) {
  catchUp(air, round, Infinity)
  // The Moon is no bang
  if (round.crashAt >= MAX) return
  for (const { playerId, cashedAt } of round.bets) {
    if (cashedAt === undefined || cashedAt < SECRET.from || timeTo(round.crashAt) - timeTo(cashedAt) >= SECRET.ms) continue
    const found = (air.secret ??= [])
    if (!found.includes(playerId)) found.push(playerId)
  }
}

/** Where they came down, measured from the Shack. Once for every jump. */
export function land(air: Air, playerId: string, name: string, roundId: number, x: number, now: number) {
  if (!Number.isFinite(x)) throw new Error('That is no place to land.')
  const jump = air.jumps[playerId]
  if (!jump || jump.round !== roundId || now - jump.at < LAND_MS * 0.8) return
  delete air.jumps[playerId]
  const points = spotAt(x).points * bonusOf(jump.height)
  const mine = air.points.find((p) => p.playerId === playerId)
  if (mine) mine.points += points
  else air.points.push({ playerId, name, points })
  const id = (air.landings.at(-1)?.id ?? 0) + 1
  air.landings = [...air.landings, { id, playerId, name, x: Math.round(Math.max(-250, Math.min(250, x))), points, at: now }].slice(-20)
}

/** You have to be aboard at that height, and the flight has to be there. Being late by a moment is fine. */
export function meet(air: Air, round: Round, playerId: string, roundId: number, friend: string, now: number) {
  const who = FRIENDS.find((f) => f.id === friend)
  if (!who || who.at >= MAX) throw new Error('Unknown friend.')
  const bet = round.bets.find((b) => b.playerId === playerId)
  if (!bet || roundId !== round.id || !comes(round.id, friend) || (bet.cashedAt !== undefined && bet.cashedAt < who.at)) return
  const since = now - round.startAt - timeTo(who.at)
  if (since < -400 || since > MEET_MS + 1500) return
  if (since < 0) {
    // Never say now whether it counts: that would tell if the rocket gets that far
    const early = (air.taps.early ??= [])
    if (!early.some((t) => t.playerId === playerId && t.friend === friend)) early.push({ playerId, friend })
    return
  }
  const end = round.startAt + timeTo(Math.min(MAX, round.crashAt))
  if (round.crashAt <= who.at || now > end + 600) return
  const key = `${playerId} ${friend}`
  if (air.taps.met.includes(key)) return
  air.taps.met.push(key)
  add(air, playerId, friend)
}

/** Sent with every state, so it stays small. */
export const view = (air: Air, playerId: string, now: number) => ({
  fuel: tankOf(Object.values(air.taps.pumps)),
  landings: air.landings.filter((l) => now - l.at < 9000).map(({ id, name, x, points, playerId: who }) => ({ id, name, x, points, mine: who === playerId })),
})
export const crew = (air: Air, playerId: string): CrewState => ({
  met: air.met[playerId] ?? {},
  secret: !!air.secret?.includes(playerId),
  week: [...air.points].sort((a, b) => b.points - a.points).map(({ name, points, playerId: who }) => ({ name, points, mine: who === playerId })),
})
