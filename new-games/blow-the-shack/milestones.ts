// The milestones of Blow the Shack, for the page and the server. Each gives a free Shack Pack, like those of the site's other games.
import type { FeatureKind } from '../../games/blow-the-shack/rules'

/** What a player did, over all time. */
export interface Progress {
  spins: number
  /** The most a spin gave back, times what it cost: 12 for 12x. */
  best: number
  /** Houses that Manef blew down. */
  houses: number
  /** The brick ones. */
  bricks: number
  climbs: number
  /** How many of the four kinds of free spins they had. */
  kinds: number
  /** They found the secret mission. */
  secret: boolean
  /** The kinds behind `kinds`. */
  seen: FeatureKind[]
}

/** Every kind of free spins, in the order of the sheet. */
export const KINDS: FeatureKind[] = ['free', 'touchUp', 'home', 'mansions']

const goal = (of: Exclude<keyof Progress, 'secret' | 'seen'>, need: number, tier: string, title: string, detail: string) => ({ id: `blow-${of}-${need}`, tier, title, detail, of, need })

/** How long they take without buying a bonus is in HANDOFF.md: from 40 spins to about 3000. */
export const MILESTONES = [
  goal('best', 10, 'uncommon', 'Huff and Puff', 'Win 10x in one spin'),
  goal('spins', 100, 'uncommon', 'Under Construction', 'Play 100 spins'),
  goal('houses', 50, 'rare', 'Demolition', 'Blow down 50 houses'),
  goal('climbs', 5, 'rare', 'Social Climber', 'Climb the mansion 5 times'),
  goal('spins', 1000, 'rare', 'Overtime', 'Play 1000 spins'),
  goal('best', 50, 'epic', 'Approved by Max', 'Win 50x in one spin'),
  goal('bricks', 15, 'epic', 'Brick by Brick', 'Blow down 15 brick houses'),
  goal('kinds', KINDS.length, 'lore', 'Full Renovation', 'Play all 4 kinds of free spins'),
  goal('best', 100, 'gooner', 'Blown Away', 'Win 100x in one spin'),
]
/** The last one, for whoever has all the others. It gives this card too. */
export const LAST = { id: 'blow-card', tier: 'crown', title: 'Manef Card', detail: 'Reach every Blow the Shack milestone', card: 'manef-shack' }

/** Hidden until you find it, like the other secret missions: 500 Goon Coins and a profile picture. */
export const SECRET = { id: 'secret-blow', title: 'Ground Floor', detail: 'Manef went up the mansion and stopped on the ground floor' }

/** Whole steps, for a bar. */
export const have = (goal: (typeof MILESTONES)[number], progress: Progress) => Math.min(goal.need, Math.floor(progress[goal.of]))

/** The ids of everything reached. The server checks this again before it gives anything. */
export function reached(progress: Progress): string[] {
  const done: string[] = MILESTONES.filter((goal) => have(goal, progress) >= goal.need).map((goal) => goal.id)
  return done.length === MILESTONES.length ? [...done, LAST.id] : done
}
