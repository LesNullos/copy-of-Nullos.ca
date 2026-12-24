import type { ShackApi } from '../../games/blow-the-shack/game'
import type { Progress } from './milestones'

/** The server call of `games/blow-the-shack/`, plus what this version adds. */
export interface BlowApi extends ShackApi {
  /** What you did so far. Without it, the game has no milestones. */
  progress?(): Promise<Progress>
}
