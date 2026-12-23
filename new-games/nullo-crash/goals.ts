// The milestones of Nullo Crash, for the page and the server. Each gives a free Shack Pack, like those of the site's other games.
import { FRIENDS } from './rules'

/** What a player did, over all time. */
export interface Progress {
  /** The highest they got out at. A flight they lost never counts. */
  best: number
  /** How many different friends they met. */
  met: number
  /** They found the secret mission. */
  secret: boolean
}

const height = (need: number, tier: string, title: string) => ({ id: `crash-${need}`, tier, title, detail: need < 50 ? `Bail out at ${need}x or higher` : 'Ride all the way to the Moon, at 50x', of: 'best' as const, need })
const crew = (need: number, tier: string, title: string, detail: string) => ({ id: `crash-crew-${need}`, tier, title, detail, of: 'met' as const, need })

/** About 1 flight in 2 gets to 2x, 1 in 5 to 5x, 1 in 10 to 10x, 1 in 20 to 20x, 1 in 30 to 30x, and 1 in 50 to the Moon. */
export const GOALS = [
  height(2, 'uncommon', 'Double'),
  height(5, 'uncommon', 'Edge of Space'),
  crew(5, 'rare', 'Good Company', 'Meet 5 friends on the way up'),
  height(10, 'rare', 'Space Station'),
  height(20, 'epic', 'Asteroid Belt'),
  height(30, 'epic', 'Comet Chaser'),
  height(50, 'lore', 'Brand on the Moon'),
  crew(FRIENDS.length, 'gooner', 'Full Crew', `Meet all ${FRIENDS.length} friends, Sim on the Moon too`),
]
/** The last one, for whoever has all the others. It gives this card too. */
export const LAST = { id: 'crash-card', tier: 'crown', title: 'Brand Card', detail: 'Reach every Nullo Crash milestone', card: 'brand-crash' }

/** Hidden until you find it, like the other secret missions: 500 Goon Coins and a profile picture. */
export const SECRET = { id: 'secret-crash', title: 'Close Call', detail: 'Bailed out at 2x or higher, less than a tenth of a second before the bang', from: 2, ms: 100 }

/** Whole steps, for a bar. */
export const have = (goal: (typeof GOALS)[number], progress: Progress) => Math.min(goal.need, Math.floor(progress[goal.of]))

/** The ids of everything reached. The server checks this again before it gives anything. */
export function reached(progress: Progress): string[] {
  const done: string[] = GOALS.filter((goal) => have(goal, progress) >= goal.need).map((goal) => goal.id)
  return done.length === GOALS.length ? [...done, LAST.id] : done
}
