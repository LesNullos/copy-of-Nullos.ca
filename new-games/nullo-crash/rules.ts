// Shared by the page and the server.

export const BETS = [10, 20, 50, 100]
/** What friends can throw at the flight, and how long to wait between two. */
export const CHEERS = ['🔥', '😱', '🐔']
export const CHEER_MS = 400
/** The top: everyone still in is cashed out here and the round ends. */
export const MAX = 50
/** Time to bet before each flight. */
export const BET_MS = 5000
/** Time to see the result before the next round. */
export const SHOW_MS = 2500
/** The Moon gets a real party, about one flight in 50. */
export const PARTY_MS = 7000
/** Fireworks on the Moon: when, in seconds after 50x, and where, from 0 to 1 across the sky. The last ones go off together. */
export const FIREWORKS = [
  { at: 1.45, x: 0.2, y: 0.3, color: '255,213,74' },
  { at: 1.85, x: 0.8, y: 0.22, color: '255,130,214' },
  { at: 2.3, x: 0.42, y: 0.1, color: '112,220,255' },
  { at: 2.75, x: 0.86, y: 0.5, color: '120,240,190' },
  { at: 3.1, x: 0.13, y: 0.55, color: '255,162,75' },
  { at: 3.55, x: 0.62, y: 0.12, color: '190,140,255' },
  { at: 3.95, x: 0.25, y: 0.16, color: '255,110,120' },
  { at: 4.75, x: 0.15, y: 0.34, color: '255,213,74' },
  { at: 4.87, x: 0.85, y: 0.34, color: '255,213,74' },
  { at: 5.0, x: 0.35, y: 0.1, color: '255,130,214' },
  { at: 5.1, x: 0.67, y: 0.1, color: '112,220,255' },
] as const
/** When the rocket touches the Moon, in seconds after 50x. */
export const TOUCH = 0.95
const GROWTH = 0.00015

/** Who you may meet on the way, how high, and how often they come: each on their own, whatever the others do. */
export const FRIENDS = [
  { id: 'peep', name: 'Peep', at: 1.4, chance: 0.6 },
  { id: 'bk', name: 'BK', at: 2, chance: 0.35 },
  { id: 'manef', name: 'Manef', at: 3, chance: 0.45 },
  { id: 'thomas', name: 'Thomas', at: 5, chance: 0.5 },
  { id: 'jesse', name: 'Jesse', at: 7, chance: 0.55 },
  { id: 'karl', name: 'Karl', at: 10, chance: 0.65 },
  { id: 'max', name: 'Max', at: 20, chance: 0.7 },
  { id: 'charles', name: 'Charles', at: 32, chance: 0.75 },
  // On the Moon: you meet him by getting there
  { id: 'sim', name: 'Sim', at: MAX, chance: 1 },
] as const
/**
 * Does this friend come on this flight? From the round number only, so everyone aboard sees the same, and it says nothing about
 * the bang.
 */
export function comes(round: number, id: string): boolean {
  const i = FRIENDS.findIndex((f) => f.id === id)
  if (i < 0) return false
  let n = Math.imul(round, 0x9e3779b1) ^ Math.imul(i + 1, 0x85ebca6b)
  n = Math.imul(n ^ (n >>> 16), 0x21f0aaad)
  n = Math.imul(n ^ (n >>> 15), 0x735a2d97)
  return ((n ^ (n >>> 15)) >>> 0) / 2 ** 32 < FRIENDS[i]!.chance
}
/** How long a friend stays next to the rocket: gone before the next one comes. */
export const MEET_MS = 2200

/** Taps on the rocket before takeoff: at most `each` by one player, `once` in one call, and `full` for a full tank, plus `more` for every extra pumper. */
export const PUMPS = { each: 60, once: 20, full: 20, more: 8 }
/** How full the tank is, from 0 to 1. */
export const tankOf = (pumps: number[]) =>
  pumps.length ? Math.min(1, pumps.reduce((a, b) => a + b, 0) / (PUMPS.full + PUMPS.more * (pumps.length - 1))) : 0

/** The time to come down with a parachute. */
export const LAND_MS = 4800
/** What you can land on, from left to right: `to` is where it ends, measured from the middle of the Shack. */
export const SPOTS = [
  { to: -156, points: 0, text: 'Stuck in a tree!' },
  { to: -70, points: 10, text: 'In the spa!' },
  { to: 106, points: 3, text: 'On the deck!' },
  { to: 165, points: 1, text: 'In the grass!' },
  { to: Infinity, points: 0, text: 'On the rocks!' },
] as const
export const spotAt = (x: number) => SPOTS.find((s) => x < s.to) ?? SPOTS[4]
/** Points count more after a jump from higher up. */
export const bonusOf = (height: number) => (height >= 10 ? 5 : height >= 5 ? 3 : height >= 2 ? 2 : 1)

/** The exact, smooth height. Only for drawing: coins use `multiplierAt`. */
export const climbAt = (ms: number) => GROWTH * Math.max(0, ms)

/** 1.00 at takeoff, 2x after about 5 seconds, 10x after about 15. */
export function multiplierAt(ms: number): number {
  return Math.min(MAX, Math.floor(Math.exp(climbAt(ms)) * 100 + 1e-9) / 100)
}

/** The gates of light on the way up, and their colour. The rocket shifts up a gear at each one. */
export const GATES = [
  { at: 2, color: '255,233,39' },
  { at: 5, color: '255,162,75' },
  { at: 10, color: '255,130,214' },
  { at: 20, color: '176,120,255' },
  { at: 30, color: '112,190,254' },
  { at: 40, color: '255,255,255' },
] as const
/** Your own record has a gold gate, instead of any other gate right next to it. */
export const sameGate = (a: number, b: number) => Math.abs(Math.log(a / b)) < 0.1
/** One flight in five has a rain of shooting stars. From the round number, so everyone sees it, and it says nothing about the bang. */
export const starry = (round: number) => round % 5 === 3

export const timeTo = (multiplier: number) => Math.log(multiplier) / GROWTH
