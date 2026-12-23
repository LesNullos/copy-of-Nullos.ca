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
}

/** What the page needs from the server. Throw an Error with a readable message to refuse. */
export interface CrashApi {
  state(): Promise<CrashState>
  bet(round: number, amount: number): Promise<CrashState>
  cashOut(round: number): Promise<CrashState>
  /** Only while testing: take off now. The real site doesn't need it. */
  launch(): Promise<CrashState>
  /** `emoji` is one of `CHEERS`. Everyone sees it. */
  cheer(emoji: string): Promise<void>
}
