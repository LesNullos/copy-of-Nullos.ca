// The way down with your own parachute. Everything is measured from the middle of the Shack, in the units of `art.ts`.
import { LAND_MS } from './rules'

export interface Drop {
  /** From 0 at the bail-out to 1 on the ground. */
  t: number
  x: number
  v: number
}
const hash = (n: number) => {
  const v = Math.sin(n * 12.9898 + 4.1) * 43758.5453
  return v - Math.floor(v)
}
const GUSTS = 6
/** From -1, to the left, to 1. The same for everyone on a flight. It only comes from the number of the flight, never from its height. */
export function windAt(round: number, t: number) {
  const at = Math.min(0.9999, Math.max(0, t)) * GUSTS
  const i = Math.floor(at)
  const gust = (n: number) => hash(round * 31 + n) * 2 - 1
  const mix = Math.min(1, (at - i) * 2.5)
  return (i ? gust(i - 1) : 0) * (1 - mix) + gust(i) * mix
}
export const startDrop = (round: number): Drop => ({ t: 0, x: 20 + hash(round * 17 + 5) * 170, v: 0 })

/** `steer` is from -1 to 1. */
export function fall(drop: Drop, round: number, steer: number, ms: number) {
  for (let left = ms; left > 0; left -= 8) {
    const dt = Math.min(8, left) / 1000
    drop.v += (Math.max(-1, Math.min(1, steer)) * 380 + windAt(round, drop.t) * 250 - drop.v * 1.5) * dt
    drop.x = Math.max(-215, Math.min(225, drop.x + drop.v * dt))
    drop.t = Math.min(1, drop.t + (dt * 1000) / LAND_MS)
  }
}
