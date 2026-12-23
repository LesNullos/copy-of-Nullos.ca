export const game = { id: 'nullo-crash', title: 'Nullo Crash', route: '/nullo-crash' }

export interface CrashPlayer {
  name: string
  bet: number
  mine: boolean
  /** Set once they're out safely. */
  cashedAt?: number
  won?: number
}

/** An emoji someone threw at the flight. */
export interface Cheer {
  /** Always higher than the ones before. */
  id: number
  name: string
  emoji: string
  mine: boolean
}

/** One round, the same for everyone on the site. */
export interface CrashState {
  /** The server's clock, so every phone shows the same height at the same moment. */
  serverNow: number
  round: number
  /** Bets close and Brand takes off. */
  startAt: number
  /** He waits until someone calls `launch`: only while testing. */
  held?: boolean
  players: CrashPlayer[]
  /** Only once the rocket blew up. Never send it earlier. */
  crashedAt?: number
  /** When the next round opens. Only once the rocket blew up. */
  nextAt?: number
  /** How high the last rounds went, newest first. */
  history: number[]
  /** The ones from the last few seconds. */
  cheers: Cheer[]
  /** How far the tank was pumped up for this flight, from 0 to 1. Only for show. */
  fuel?: number
  /** Who came down in the last few seconds. */
  landings?: Landing[]
}

export interface Landing {
  id: number
  name: string
  /** Measured from the middle of the Shack. */
  x: number
  points: number
  mine: boolean
}

/** Your album, and this week's landings. */
export interface CrewState {
  /** How often you met each of `FRIENDS`, by id. */
  met: Record<string, number>
  /** You found the secret mission of `goals.ts`. */
  secret: boolean
  /** Best first. */
  week: { name: string; points: number; mine: boolean }[]
}

/** What the page needs from the server. Throw an Error with a readable message to refuse. */
export interface CrashApi {
  state(): Promise<CrashState>
  bet(round: number, amount: number): Promise<CrashState>
  cashOut(round: number): Promise<CrashState>
  /** Only while testing: take off now, and blow up at `height` if you give one. `real` gives the usual time to bet. The real site must never have this. */
  launch(height?: number, real?: boolean): Promise<CrashState>
  /** `emoji` is one of `CHEERS`. Everyone sees it. */
  cheer(emoji: string): Promise<void>
  // The minigames. Each one can be left out: the page then hides it
  /** Taps on the rocket before takeoff, a few at a time. */
  pump?(round: number, count: number): Promise<void>
  /** Where you came down, after you bailed out of `round`. Needs `crew`. */
  land?(round: number, x: number): Promise<CrewState>
  /** You tapped the friend you flew past. Needs `crew`. */
  meet?(round: number, friend: string): Promise<CrewState>
  crew?(): Promise<CrewState>
}
