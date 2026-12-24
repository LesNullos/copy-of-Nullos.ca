import type { MarketApi } from '../../games/shack-street/game'
import type { Progress } from './milestones'

/** The market of `games/shack-street/`, plus what this version adds. */
export interface StreetApi extends MarketApi {
  /** What you did so far. Without it, the game has no milestones. */
  progress?(): Promise<Progress>
}
