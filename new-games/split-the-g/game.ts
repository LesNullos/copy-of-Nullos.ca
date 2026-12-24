import type { Progress } from './milestones'
import type { Verdict } from './sim'

export const game = { id: 'split-the-g', title: 'Split the G', route: '/split-the-g' }

export interface Entry extends Verdict {
  name: string
  mine: boolean
}

/** Today's results. */
export interface DayView {
  /** Such as 2026-12-22. */
  day: string
  /** You may drink again today: for testing. */
  redo: boolean
  /** Today's glass, from `SHAPES`. Once you drank, the one you had. */
  shape: number
  serverNow: number
  /** Midnight, when everyone gets a new pint. */
  resetsAt: number
  /** How many people drank theirs today. */
  poured: number
  /** Best first. Empty until you've drunk yours: where everyone landed is a surprise. */
  board: Entry[]
  /** Yesterday's winner. */
  champion?: { name: string; score: number }
}

/** What the page needs from the server. Throw an Error with a readable message to refuse. */
export interface SplitTheGApi {
  state(): Promise<DayView>
  /** Uses today's pint. If it was started but never finished, gives the same one back. `shape` is the glass you want, only while testing. */
  start(shape?: number): Promise<{ id: string; seed: number; shape: number }>
  /** Scores the gulp, from how far the glass was tipped at each tick. Sending the same one again changes nothing. */
  finish(id: string, tilts: number[]): Promise<DayView>
  /** What you did so far. Without it, the game has no milestones. */
  progress?(): Promise<Progress>
}
