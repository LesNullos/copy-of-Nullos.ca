// The milestones of Bongaroo, for the page and the server. Each gives a free Shack Pack, like those of the site's other games.
import { SLOTS } from '../../games/plinko/rules'

/** What a player did, over all time. */
export interface Progress {
  drops: number
  /** The most a cup paid them, such as 6 for 6x. */
  best: number
  /** How often they hit 6x or better. */
  sixes: number
  /** How often they hit 30x. */
  thirties: number
  /** In how many different cups they landed. Left and right count apart. */
  cups: number
  /** Their longest row of drops that paid more than the bet. */
  row: number
  /** They found the secret mission. */
  secret: boolean
  /** The cups behind `cups`, from 0 on the left. */
  slots: number[]
}

const goal = (of: Exclude<keyof Progress, 'secret' | 'slots'>, need: number, tier: string, title: string, detail: string) => ({ id: `roo-${of}-${need}`, tier, title, detail, of, need })

/**
 * How long they take, on average: 6x comes once in 51 drops and 30x once in 512. 4 profits in a row take about 110 drops and 6 about 930,
 * and every cup about 1500. All of them together are a grind of thousands of drops.
 */
export const MILESTONES = [
  goal('drops', 100, 'uncommon', 'Hop Along', 'Drop 100 kangaroos'),
  goal('best', 6, 'uncommon', 'Big Hop', 'Land in a 6x cup'),
  goal('row', 4, 'rare', 'On the Bounce', 'Make a profit 4 drops in a row'),
  goal('sixes', 6, 'rare', 'Six Pack', 'Hit 6x or better 6 times'),
  goal('drops', 1000, 'rare', 'Bongaroo Race', 'Drop 1000 kangaroos'),
  goal('best', 30, 'epic', 'Golden Kangaroo', 'Land in a 30x cup'),
  goal('row', 6, 'epic', 'Unstoppaboo', 'Make a profit 6 drops in a row'),
  goal('cups', SLOTS.length, 'lore', 'Bottoms Up', `Land in all ${SLOTS.length} cups`),
  goal('thirties', 5, 'gooner', 'King of the Pouch', 'Hit 30x 5 times'),
]
/** The last one, for whoever has all the others. It gives this card too. */
export const LAST = { id: 'roo-card', tier: 'crown', title: 'Jesse Card', detail: 'Reach every Bongaroo milestone', card: 'jesse-roo' }

/** Hidden until you find it, like the other secret missions: 500 Goon Coins and a profile picture. */
export const SECRET = { id: 'secret-roo', title: 'Dizzy Kangaroo', detail: 'One went left, right, left, right, all the way down' }

/** Whole steps, for a bar. */
export const have = (goal: (typeof MILESTONES)[number], progress: Progress) => Math.min(goal.need, Math.floor(progress[goal.of]))

/** The ids of everything reached. The server checks this again before it gives anything. */
export function reached(progress: Progress): string[] {
  const done: string[] = MILESTONES.filter((goal) => have(goal, progress) >= goal.need).map((goal) => goal.id)
  return done.length === MILESTONES.length ? [...done, LAST.id] : done
}
