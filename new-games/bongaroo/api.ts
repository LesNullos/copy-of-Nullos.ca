import type { PlinkoApi } from '../../games/plinko/game'
import type { Progress } from './milestones'

/** The server call of `games/plinko/`, plus what this version adds. */
export interface RooApi extends PlinkoApi {
  /** What you did so far. Without it, the game has no milestones. */
  progress?(): Promise<Progress>
}
