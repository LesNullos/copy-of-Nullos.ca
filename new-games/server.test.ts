import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import type { Spin } from '../games/blow-the-shack/game'
import type { CrashState, CrewState } from './nullo-crash/game'
import { timeTo } from './nullo-crash/rules'
import type { Drop } from '../games/plinko/game'
import type { MarketState } from '../games/shack-street/game'
import type { ClubState } from '../games/shared/club'
import type { DayView } from './split-the-g/game'
import { createGames } from './server'
import { judge } from './split-the-g/sim'

const NOON = Date.parse('2026-12-23T17:00:00Z')
const HOUR = 3_600_000

/** Left and right in turn: every Plinko ball lands in the middle, where it loses. */
const losing = () => {
  let left = false
  return () => ((left = !left) ? 0 : 0.9)
}

function setup(random = () => 0.5, file?: string, redo = false) {
  const time = { now: NOON }
  const games = createGames({ clock: () => time.now, random, file, redo })
  const as = (id: string) => <Answer>(game: string, call: string, ...args: unknown[]) => games.handle(id, game, call, args) as Answer
  const club = (id: string) => as(id)<ClubState>('club', 'state')
  return { time, games, as, club, ann: as('ann'), bob: as('bob') }
}

test('a drop or spin sent twice moves the coins once', () => {
  const { ann, club } = setup(Math.random)
  const drop = ann<Drop>('plinko', 'drop', 'a', 10)
  expect(ann('plinko', 'drop', 'a', 10)).toEqual(drop)
  expect(club('ann').coins).toBe(1000 - 10 + drop.won)
  const spin = ann<Spin>('blow-the-shack', 'spin', 'a', 20)
  expect(ann('blow-the-shack', 'spin', 'a', 20)).toEqual(spin)
  expect(club('ann').coins).toBe(1000 - 10 + drop.won - 20 + spin.won)
})

test("the same id from someone else is their own play, and coins don't mix", () => {
  const { ann, bob, club } = setup()
  ann('plinko', 'drop', 'a', 10)
  expect(club('bob').coins).toBe(1000)
  bob('plinko', 'drop', 'a', 100)
  expect(club('bob').coins).not.toBe(1000)
})

test('refuses a bet above the balance, and made-up bets', () => {
  const { ann, club } = setup(losing())
  for (let i = 0; i < 100 && club('ann').coins >= 100; i++) ann('plinko', 'drop', `${i}`, 100)
  const { coins } = club('ann')
  expect(() => ann('plinko', 'drop', 'x', 100)).toThrow('more coins')
  expect(() => ann('plinko', 'drop', 'y', -10)).toThrow('Pick one')
  expect(() => ann('plinko', 'drop', 'y', 5)).toThrow('Pick one')
  expect(() => ann('nullo-crash', 'bet', 1, 100)).toThrow('more coins')
  expect(() => ann('shack-street', 'open', 'up', 100)).toThrow('more coins')
  expect(club('ann').coins).toBe(coins)
})

test('refuses calls that do not exist', () => {
  const { ann } = setup()
  expect(() => ann('plinko', 'constructor')).toThrow('Unknown call')
  expect(() => ann('toString', 'call')).toThrow('Unknown call')
})

test('crash: everyone is on the same flight, and a cash-out is paid once', () => {
  const { time, ann, bob, club } = setup(() => 0.9)
  const { round, startAt } = ann<CrashState>('nullo-crash', 'state')
  expect(bob<CrashState>('nullo-crash', 'state')).toMatchObject({ round, startAt })
  ann('nullo-crash', 'bet', round, 100)
  ann('nullo-crash', 'bet', round, 100)
  bob('nullo-crash', 'bet', round, 50)
  expect(club('ann').coins).toBe(900)
  time.now = startAt + 3000
  const seen = ann<CrashState>('nullo-crash', 'cashOut', round)
  ann('nullo-crash', 'cashOut', round)
  const won = seen.players.find((p) => p.mine)!.won!
  expect(won).toBeGreaterThan(100)
  expect(seen.crashedAt).toBeUndefined()
  expect(JSON.stringify(seen)).not.toContain('crashAt')
  expect(club('ann').coins).toBe(900 + won)
  time.now += 10 * 60_000
  ann('nullo-crash', 'state')
  expect(club('ann').coins).toBe(900 + won)
  expect(club('bob').coins).toBe(950)
  expect(club('bob').records['Nullo Crash']).toMatchObject({ streak: 0 })
})

test('crash: reaching the top is paid even if nobody was looking', () => {
  const { time, ann, club } = setup(() => 0.99)
  const { round } = ann<CrashState>('nullo-crash', 'state')
  // A height to get out by itself, as in games/nullo-crash, does nothing here
  ann('nullo-crash', 'bet', round, 100, 2)
  time.now += HOUR
  ann('nullo-crash', 'state')
  expect(club('ann').coins).toBe(5900)
})

test('crash: while testing, he waits for the launch', () => {
  const { time, ann } = setup(() => 0.9, undefined, true)
  const { round, held } = ann<CrashState>('nullo-crash', 'state')
  expect(held).toBe(true)
  ann('nullo-crash', 'bet', round, 100)
  time.now += 5 * HOUR
  expect(ann<CrashState>('nullo-crash', 'state')).toMatchObject({ round, held: true })
  const launched = ann<CrashState>('nullo-crash', 'launch')
  expect(launched.held).toBeUndefined()
  expect(launched.startAt).toBe(time.now + 3000)
  time.now += 10 * 60_000
  // The one after waits again, and nobody missed a flight
  expect(ann<CrashState>('nullo-crash', 'state')).toMatchObject({ round: expect.any(Number), held: true, players: [] })
  expect(ann<CrashState>('nullo-crash', 'state').startAt).toBeGreaterThan(time.now)
})

test('crash: nobody can launch it on the real site', () => {
  const { ann } = setup()
  expect(ann<CrashState>('nullo-crash', 'state').held).toBeUndefined()
  expect(() => ann('nullo-crash', 'launch')).toThrow('testing')
})

test('crash: a landing counts once, also when the next flight is already open, and pays no coins', () => {
  const { time, ann, bob, club } = setup(() => 0.5)
  const { round, startAt } = ann<CrashState>('nullo-crash', 'state')
  ann('nullo-crash', 'bet', round, 100)
  bob('nullo-crash', 'bet', round, 100)
  // It blows up at 1.94x: she gets out just before
  time.now = startAt + timeTo(1.9)
  ann('nullo-crash', 'cashOut', round)
  const { coins } = club('ann')
  expect(ann<CrewState>('nullo-crash', 'land', round, -110).week).toEqual([])
  time.now += 4800
  expect(bob<CrashState>('nullo-crash', 'state').round).toBe(round + 1)
  ann('nullo-crash', 'land', round, -110)
  expect(ann<CrewState>('nullo-crash', 'land', round, -110).week).toMatchObject([{ points: 10, mine: true }])
  // He didn't get out
  expect(bob<CrewState>('nullo-crash', 'land', round, -110).week).toMatchObject([{ points: 10, mine: false }])
  expect(bob<CrashState>('nullo-crash', 'state').landings).toMatchObject([{ x: -110, points: 10, mine: false }])
  expect(club('ann').coins).toBe(coins)
  time.now += 7 * 24 * HOUR
  ann('nullo-crash', 'state')
  expect(ann<CrewState>('nullo-crash', 'crew').week).toEqual([])
})

test('crash: you only meet a friend while you are up there', () => {
  const { time, ann, bob } = setup(() => 0.9)
  const { round, startAt } = ann<CrashState>('nullo-crash', 'state')
  ann('nullo-crash', 'bet', round, 10)
  const met = (friend: string) => ann<CrewState>('nullo-crash', 'meet', round, friend).met
  time.now = startAt + timeTo(1.2)
  expect(met('bk')).toEqual({})
  time.now = startAt + timeTo(2.1)
  expect(met('bk')).toEqual({ bk: 1 })
  expect(met('bk')).toEqual({ bk: 1 })
  expect(bob<CrewState>('nullo-crash', 'meet', round, 'bk').met).toEqual({})
  expect(() => met('sim')).toThrow('Unknown')
  time.now = startAt + timeTo(7.1)
  expect(met('bk')).toEqual({ bk: 1 })
  // It blew up at 9.7x, before Karl
  time.now = startAt + timeTo(10)
  expect(met('karl')).toEqual({ bk: 1 })
})

test('crash: whoever reaches the Moon meets Sim', () => {
  const { time, ann } = setup(() => 0.99)
  const { round } = ann<CrashState>('nullo-crash', 'state')
  ann('nullo-crash', 'bet', round, 10)
  time.now += HOUR
  ann('nullo-crash', 'state')
  expect(ann<CrewState>('nullo-crash', 'crew').met).toEqual({ sim: 1 })
})

test('crash: pumping fills the tank for everyone, and changes nothing else', () => {
  const end = (pumped: boolean) => {
    const { time, ann, bob } = setup(() => 0.8)
    const { round, startAt } = ann<CrashState>('nullo-crash', 'state')
    if (pumped) for (let i = 0; i < 9; i++) ann('nullo-crash', 'pump', round, 1000)
    const { fuel } = bob<CrashState>('nullo-crash', 'state')
    time.now = startAt
    ann('nullo-crash', 'pump', round, 5)
    expect(bob<CrashState>('nullo-crash', 'state').fuel).toBe(fuel)
    time.now = startAt + timeTo(5)
    return { fuel, crashedAt: ann<CrashState>('nullo-crash', 'state').crashedAt }
  }
  expect(end(false).fuel).toBe(0)
  expect(end(true).fuel).toBe(1)
  expect(end(true).crashedAt).toBe(end(false).crashedAt)
  expect(() => setup().ann('nullo-crash', 'pump', 1, -5)).toThrow('taps')
})

test('shack street: same prices for everyone, never the future, and the bell pays once', () => {
  const { time, ann, bob, club } = setup(Math.random)
  time.now = Math.ceil(NOON / 60_000) * 60_000 + 5000
  ann('shack-street', 'open', 'up', 100)
  expect(club('ann').coins).toBe(900)
  const a = ann<MarketState>('shack-street', 'state')
  expect(bob<MarketState>('shack-street', 'state').prices).toEqual(a.prices)
  time.now += 1000
  expect(ann<MarketState>('shack-street', 'state').prices.length).toBeGreaterThan(a.prices.length)
  time.now += 60_000
  const { yesterday } = ann<MarketState>('shack-street', 'state')
  expect(yesterday).toHaveLength(1)
  expect(club('ann').coins).toBe(900 + yesterday[0]!.won!)
  ann('shack-street', 'state')
  expect(club('ann').coins).toBe(900 + yesterday[0]!.won!)
})

test('split the G: one pint a day, and the jackpot is paid once after midnight', () => {
  const { time, ann, bob, club } = setup()
  const { id } = ann<{ id: string }>('split-the-g', 'start')
  expect(() => ann('split-the-g', 'finish', id, 'x')).toThrow()
  expect(() => bob('split-the-g', 'finish', id, [10])).toThrow('gone')
  const gulp = (ticks: number) => Array.from({ length: ticks }, (_, i) => Math.min(1000, 250 + i * 2))
  let stop = 60
  let score = 0
  // Finds a stop that scores, on throwaway servers with the same seed
  while (!score && (stop += 5) < 1000) {
    const trial = setup()
    const pour = trial.ann<{ id: string }>('split-the-g', 'start')
    trial.time.now += 60_000
    score = trial.ann<DayView>('split-the-g', 'finish', pour.id, gulp(stop)).board[0]!.score
  }
  time.now += 60_000
  expect(ann<DayView>('split-the-g', 'finish', id, gulp(stop)).board).toHaveLength(1)
  expect(() => ann('split-the-g', 'start')).toThrow('tomorrow')
  expect(bob<DayView>('split-the-g', 'state').board).toHaveLength(0)
  const { coins, pot } = club('ann')
  time.now += 24 * HOUR
  expect(club('bob').jackpot?.shares).toHaveLength(1)
  expect(club('ann').coins).toBe(coins + pot / 2)
  expect(club('ann').coins).toBe(coins + pot / 2)
  expect(bob<DayView>('split-the-g', 'state').champion?.name).toBe('Guest 1')
})

test('split the G: while testing, you can drink again and the last one counts', () => {
  const { time, ann } = setup(undefined, undefined, true)
  const gulp = (ticks: number) => Array.from({ length: ticks }, (_, i) => Math.min(1000, 350 + i * 2))
  const offs = [120, 160].map((ticks) => {
    const { id } = ann<{ id: string }>('split-the-g', 'start')
    time.now += 60_000
    const day = ann<DayView>('split-the-g', 'finish', id, gulp(ticks))
    expect(day.redo).toBe(true)
    expect(day.board).toHaveLength(1)
    return day.board[0]!.offBy
  })
  expect(offs[1]).toBeLessThan(offs[0]!)
})

test('whoever is short gets back to 1000 the next day, not before', () => {
  const { time, ann, club } = setup(losing())
  ann('plinko', 'drop', 'a', 100)
  const { coins } = club('ann')
  expect(coins).toBeLessThan(1000)
  time.now += HOUR
  expect(club('ann').coins).toBe(coins)
  time.now += 24 * HOUR
  expect(club('ann').coins).toBe(1000)
})

test('everything is still there after a restart', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'games-')), 'saved.json')
  const first = setup(Math.random, file)
  const drop = first.ann<Drop>('plinko', 'drop', 'a', 50)
  const { coins, pot } = first.club('ann')
  first.games.save()
  expect(readFileSync(file, 'utf8')).toContain('ann')
  const second = setup(Math.random, file)
  expect(second.ann('plinko', 'drop', 'a', 50)).toEqual(drop)
  expect(second.club('ann')).toMatchObject({ coins, pot })
})

test('a bonus only sells under its own name, so nobody gets one at the price of the other', () => {
  const { ann, club } = setup()
  for (const buy of [['free'], ['climb'], {}, 1, true]) expect(() => ann('blow-the-shack', 'spin', JSON.stringify(buy), 10, buy)).toThrow('Unknown bonus')
  expect(club('ann').coins).toBe(1000)
})

test('a play sent again is still known after many plays by others', () => {
  const { ann, bob, club } = setup(Math.random)
  const drop = ann<Drop>('plinko', 'drop', 'a', 10)
  const { coins } = club('ann')
  for (let i = 0; i < 600; i++) {
    try {
      bob('plinko', 'drop', `${i}`, 10)
    } catch {
      break
    }
  }
  expect(ann('plinko', 'drop', 'a', 10)).toEqual(drop)
  expect(club('ann').coins).toBe(coins)
})

test('split the G: a gulp that runs past midnight still counts as a personal best', () => {
  const { time, ann, club } = setup()
  time.now = Date.parse('2026-12-24T04:59:50Z')
  const { id, seed, shape } = ann<{ id: string; seed: number; shape: number }>('split-the-g', 'start')
  const gulps = Array.from({ length: 300 }, (_, n) => Array.from({ length: n + 60 }, (_, i) => Math.min(480, 100 + i * 6)))
  const score = (tilts: number[]) => {
    try {
      return judge(seed, tilts, shape).score
    } catch {
      return 0
    }
  }
  const gulp = gulps.find((tilts) => score(tilts) > 0)!
  time.now += 40_000
  expect(ann<DayView>('split-the-g', 'finish', id, gulp).board).toHaveLength(0)
  expect(club('ann').records['Split the G']?.best).toBe(score(gulp))
})

test('the ranking of a game has the best score of each player, best first, and no ids', () => {
  const { ann, bob } = setup(Math.random)
  for (let i = 0; i < 40; i++) {
    ann('plinko', 'drop', `a${i}`, 10)
    bob('plinko', 'drop', `b${i}`, 10)
  }
  const all = ann<Record<string, { name: string; mine: boolean; text: string }[]>>('leaders', 'all')
  expect(Object.keys(all)).toEqual(['split-the-g', 'nullo-crash', 'blow-the-shack', 'shack-street', 'plinko'])
  expect(all['split-the-g']).toEqual([])
  const scores = all.plinko!.map(({ text }) => parseFloat(text))
  expect(scores).toEqual([...scores].sort((a, b) => b - a))
  expect(all.plinko!.filter(({ mine }) => mine)).toHaveLength(1)
  expect(Object.keys(all.plinko![0]!)).toEqual(['name', 'mine', 'text'])
})
