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
const GROWTH = 0.00015

/** Who you meet on the way, and how high. They're there on every flight, so they say nothing about the bang. */
export const FRIENDS = [
  { id: 'peep', name: 'Peep', at: 1.5 },
  { id: 'bk', name: 'BK', at: 2 },
  { id: 'manef', name: 'Manef', at: 3 },
  { id: 'thomas', name: 'Thomas', at: 5 },
  { id: 'jesse', name: 'Jesse', at: 7 },
  { id: 'karl', name: 'Karl', at: 10 },
  { id: 'max', name: 'Max', at: 20 },
  { id: 'charles', name: 'Charles', at: 32 },
  // On the Moon: you meet him by getting there
  { id: 'sim', name: 'Sim', at: MAX },
] as const
/** How long a friend stays next to the rocket. */
export const MEET_MS = 2800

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

export const timeTo = (multiplier: number) => Math.log(multiplier) / GROWTH
