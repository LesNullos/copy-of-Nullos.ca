// The milestones of Split the G, for the page and the server. Each gives a free Shack Pack, like those of the site's other games.
import { SHAPES } from './sim'

/** What a player did, over all time. */
export interface Progress {
  pints: number
  /** The best score, from 0 to 100. */
  best: number
  /** How often they scored 99% or better. */
  splits: number
  /** Their longest row of days with a pint. */
  row: number
  /** The row they're in now. It still counts the day after the last pint, or it's 0. */
  streak: number
  /** Today's pint is in it. */
  drank: boolean
  /** How often they won a share of the jackpot. */
  shares: number
  /** How many different glasses they drank from. */
  shapes: number
  /** They found the secret mission. */
  secret: boolean
  /** The glasses behind `shapes`, by their place in `SHAPES`. */
  glasses: number[]
}

const goal = (of: Exclude<keyof Progress, 'secret' | 'glasses' | 'streak' | 'drank'>, need: number, tier: string, title: string, detail: string) => ({ id: `split-${of}-${need}`, tier, title, detail, of, need })

/** There's one pint a day, so these are days, not hundreds of tries. */
export const MILESTONES = [
  goal('pints', 1, 'uncommon', 'First Round', 'Drink a pint'),
  goal('best', 80, 'uncommon', 'Not Bad', 'Score 80%'),
  goal('pints', 7, 'rare', 'The Regular', 'Drink 7 pints'),
  goal('best', 95, 'rare', 'So Close', 'Score 95%'),
  goal('shares', 3, 'rare', 'Round on Me', 'Win a share of the jackpot 3 times'),
  goal('row', 7, 'epic', 'Open Tab', 'Drink your pint 7 days in a row'),
  goal('best', 99, 'epic', 'Split It!', 'Score 99%'),
  goal('shapes', SHAPES.length, 'lore', 'Glass Collector', `Drink from all ${SHAPES.length} glasses`),
  goal('splits', 5, 'gooner', 'Master of the G', 'Score 99% 5 times'),
]

/** Hidden until you find it, like the other secret missions: 500 Goon Coins and a profile picture. */
export const SECRET = { id: 'secret-split', title: 'Bad Aim', detail: 'More beer on your shirt than in your mouth' }

/** Whole steps, for a bar. */
export const have = (goal: (typeof MILESTONES)[number], progress: Progress) => Math.min(goal.need, Math.floor(progress[goal.of]))

/** The ids of everything reached. The server checks this again before it gives anything. */
export const reached = (progress: Progress): string[] => MILESTONES.filter((goal) => have(goal, progress) >= goal.need).map((goal) => goal.id)
