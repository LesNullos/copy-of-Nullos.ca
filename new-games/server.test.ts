import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import type { Spin } from '../games/blow-the-shack/game'
import type { CrashState, CrewState } from './nullo-crash/game'
import { GOALS, LAST, SECRET } from './nullo-crash/goals'
import { BET_MS, comes, FRIENDS, PARTY_MS, timeTo } from './nullo-crash/rules'
import type { Drop } from '../games/plinko/game'
import type { MarketState } from '../games/shack-street/game'
import { LAST as STREET_LAST, MILESTONES, SECRET as STREET_SECRET } from './shack-street/milestones'
import * as street from './shack-street/record'
import { LAST as ROO_LAST, MILESTONES as ROO_GOALS, SECRET as ROO_SECRET } from './bongaroo/milestones'
import * as roo from './bongaroo/record'
import { LAST as BLOW_LAST, MILESTONES as BLOW_GOALS, SECRET as BLOW_SECRET } from './blow-the-shack/milestones'
import * as blow from './blow-the-shack/record'
import { MILESTONES as PINT_GOALS, SECRET as PINT_SECRET, type Progress as PintProgress } from './split-the-g/milestones'
import * as pints from './split-the-g/record'
import type { ClubState } from '../games/shared/club'
import type { DayView } from './split-the-g/game'
import { createGames } from './server'
// @ts-expect-error Plain JavaScript, for testing mode only
import { testAnswer } from '../testing.mjs'
import { judge, SHAPES } from './split-the-g/sim'

const NOON = Date.parse('2026-12-23T17:00:00Z')
const HOUR = 3_600_000

/** Left and right in turn: every Bongaroo ball lands in the middle, where it loses. */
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
  const drop = ann<Drop>('bongaroo', 'drop', 'a', 10)
  expect(ann('bongaroo', 'drop', 'a', 10)).toEqual(drop)
  expect(club('ann').coins).toBe(1000 - 10 + drop.won)
  const spin = ann<Spin>('blow-the-shack', 'spin', 'a', 20)
  expect(ann('blow-the-shack', 'spin', 'a', 20)).toEqual(spin)
  expect(club('ann').coins).toBe(1000 - 10 + drop.won - 20 + spin.won)
})

test("the same id from someone else is their own play, and coins don't mix", () => {
  const { ann, bob, club } = setup()
  ann('bongaroo', 'drop', 'a', 10)
  expect(club('bob').coins).toBe(1000)
  bob('bongaroo', 'drop', 'a', 100)
  expect(club('bob').coins).not.toBe(1000)
})

test('refuses a bet above the balance, and made-up bets', () => {
  const { ann, club } = setup(losing())
  for (let i = 0; i < 100 && club('ann').coins >= 100; i++) ann('bongaroo', 'drop', `${i}`, 100)
  const { coins } = club('ann')
  expect(() => ann('bongaroo', 'drop', 'x', 100)).toThrow('more coins')
  expect(() => ann('bongaroo', 'drop', 'y', -10)).toThrow('Pick one')
  expect(() => ann('bongaroo', 'drop', 'y', 5)).toThrow('Pick one')
  expect(() => ann('nullo-crash', 'bet', 1, 100)).toThrow('more coins')
  expect(() => ann('shack-street', 'open', 'up', 100)).toThrow('more coins')
  expect(club('ann').coins).toBe(coins)
})

test('refuses calls that do not exist', () => {
  const { ann } = setup()
  expect(() => ann('bongaroo', 'constructor')).toThrow('Unknown call')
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

test('crash: while testing, you choose how high it goes', () => {
  const { time, ann } = setup(() => 0.9, undefined, true)
  for (const [height, crashedAt] of [[1, 1], [3.456, 3.45], [50, 50], [undefined, 9.7]] as const) {
    const { round } = ann<CrashState>('nullo-crash', 'state')
    const { startAt } = ann<CrashState>('nullo-crash', 'launch', height)
    time.now = startAt + timeTo(crashedAt) + 1000
    expect(ann<CrashState>('nullo-crash', 'state')).toMatchObject({ round, crashedAt })
    time.now += PARTY_MS
  }
  // As on the real site: the usual time to bet
  const real = ann<CrashState>('nullo-crash', 'launch', null, true)
  expect(real.startAt).toBe(time.now + BET_MS)
  time.now = real.startAt + HOUR
  for (const height of [0.5, 51, NaN, '5', [5], {}]) expect(() => ann('nullo-crash', 'launch', height)).toThrow('height')
  expect(ann<CrashState>('nullo-crash', 'state').held).toBe(true)
})

test('crash: nobody can launch it on the real site', () => {
  const { ann } = setup()
  expect(ann<CrashState>('nullo-crash', 'state').held).toBeUndefined()
  expect(() => ann('nullo-crash', 'launch')).toThrow('testing')
  expect(() => ann('nullo-crash', 'launch', 50)).toThrow('testing')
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

test('crash: you only meet a friend who came, and while you are up there', () => {
  const { time, ann, bob } = setup(() => 0.9)
  // Each flight blows up at 9.7x, before Karl. One where BK comes, and Thomas doesn't
  let { round, startAt } = ann<CrashState>('nullo-crash', 'state')
  while (!comes(round, 'bk') || comes(round, 'thomas')) {
    time.now = startAt + HOUR
    ;({ round, startAt } = ann<CrashState>('nullo-crash', 'state'))
  }
  ann('nullo-crash', 'bet', round, 10)
  const met = (friend: string) => ann<CrewState>('nullo-crash', 'meet', round, friend).met
  time.now = startAt + timeTo(1.2)
  expect(met('bk')).toEqual({})
  time.now = startAt + timeTo(2.1)
  expect(met('bk')).toEqual({ bk: 1 })
  expect(met('bk')).toEqual({ bk: 1 })
  expect(bob<CrewState>('nullo-crash', 'meet', round, 'bk').met).toEqual({})
  expect(() => met('sim')).toThrow('Unknown')
  time.now = startAt + timeTo(5.1)
  expect(met('thomas')).toEqual({ bk: 1 })
  time.now = startAt + timeTo(10)
  expect(met('karl')).toEqual({ bk: 1 })
})

test('crash: every friend comes as often as their odds say, whatever the others do', () => {
  const flights = Array.from({ length: 20_000 }, (_, i) => i + 1)
  const share = (test: (round: number) => boolean) => flights.filter(test).length / flights.length
  for (const a of FRIENDS) {
    expect(share((n) => comes(n, a.id))).toBeCloseTo(a.chance, 1.5)
    for (const b of FRIENDS) if (a !== b) expect(share((n) => comes(n, a.id) && comes(n, b.id))).toBeCloseTo(a.chance * b.chance, 1.5)
  }
})

test('crash: whoever reaches the Moon meets Sim', () => {
  const { time, ann } = setup(() => 0.99)
  const { round } = ann<CrashState>('nullo-crash', 'state')
  ann('nullo-crash', 'bet', round, 10)
  time.now += HOUR
  ann('nullo-crash', 'state')
  expect(ann<CrewState>('nullo-crash', 'crew').met).toEqual({ sim: 1 })
})

/** One flight that blows up at `crashAt`. Ann gets out at `out`, or stays in. */
function flight(game: ReturnType<typeof setup>, out?: number) {
  const { time, ann } = game
  let state = ann<CrashState>('nullo-crash', 'state')
  while (time.now >= state.startAt || state.players.length) {
    time.now += 1000
    state = ann<CrashState>('nullo-crash', 'state')
  }
  ann('nullo-crash', 'bet', state.round, 10)
  if (out) {
    time.now = state.startAt + timeTo(out) + 1
    ann('nullo-crash', 'cashOut', state.round)
  }
  time.now = state.startAt + timeTo(50) + 20_000
  ann('nullo-crash', 'state')
}
/** What `random` has to give for a flight to blow up at this height. */
const upTo = (height: number) => () => 1 - 0.97 / (height + 0.001)

test('crash: milestones count what you got out at, for good', () => {
  const game = setup(upTo(30.5))
  const done = () => game.games.crashProgress('ann').reached
  flight(game)
  expect(done()).toEqual([])
  flight(game, 5)
  expect(done()).toEqual(['crash-2', 'crash-5'])
  flight(game, 2.5)
  game.time.now += 8 * 24 * HOUR
  game.ann('nullo-crash', 'state')
  expect(done()).toEqual(['crash-2', 'crash-5'])
  expect(game.games.crashProgress('bob')).toEqual({ best: 0, met: 0, secret: false, reached: [] })
})

test('crash: the Moon counts for every height', () => {
  const game = setup(() => 0.99)
  flight(game)
  expect(game.games.crashProgress('ann')).toMatchObject({ best: 50, met: 1, reached: GOALS.filter((g) => g.of === 'best').map((g) => g.id) })
})

test('crash: the secret mission needs 2x, a close call, and the end of the flight', () => {
  const found = (crashAt: number, out: number) => {
    const game = setup(upTo(crashAt))
    flight(game, out)
    return game.games.crashProgress('ann').secret
  }
  expect(found(4, 3.96)).toBe(true)
  expect(found(4, 3.8)).toBe(false)
  expect(found(1.5, 1.49)).toBe(false)
  const { time, ann, games } = setup(upTo(4))
  const { round, startAt } = ann<CrashState>('nullo-crash', 'state')
  ann('nullo-crash', 'bet', round, 10)
  time.now = startAt + timeTo(3.96) + 1
  ann('nullo-crash', 'cashOut', round)
  expect(games.crashProgress('ann').secret).toBe(false)
})

test("crash: the site's own list has the same milestones", () => {
  const site = readFileSync('public/assets/index-BoLM1i0I.js', 'utf8')
  for (const { id, tier, title, detail } of [...GOALS, LAST]) expect(site).toContain(`{id:\`${id}\`,tier:\`${tier}\`,group:\`crash\`,title:\`${title}\`,detail:\`${detail}\``)
  expect(site).toContain(`{id:\`${SECRET.id}\`,game:\`crash\`,title:\`${SECRET.title}\`,detail:\`${SECRET.detail}\``)
  expect(site).toContain(`{id:\`${LAST.card}\``)
  expect(GOALS.at(-1)!.need).toBe(FRIENDS.length)
})

test('while testing, a milestone is only collected once it is reached, and once', async () => {
  const claim = (milestone: unknown, reached: string[]) =>
    testAnswer('POST', 'collection', new URLSearchParams(), () => ({ crash: { best: 0, met: 0, secret: false, reached }, street: { reached: [] }, roo: { reached: [] }, blow: { reached: [] }, split: { reached: [] } }), async () => ({ action: 'claim', milestone }))
  expect(await claim('crash-5', ['crash-2'])).toHaveProperty('refused')
  expect((await claim('crash-2', ['crash-2'])).collection).toMatchObject({ packs: 4, claimed: expect.arrayContaining(['crash-2']) })
  expect(await claim('crash-2', ['crash-2'])).toHaveProperty('refused')
  expect(await claim({}, [])).toBeUndefined()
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
  ann('bongaroo', 'drop', 'a', 100)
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
  const drop = first.ann<Drop>('bongaroo', 'drop', 'a', 50)
  const { coins, pot } = first.club('ann')
  first.games.save()
  expect(readFileSync(file, 'utf8')).toContain('ann')
  const second = setup(Math.random, file)
  expect(second.ann('bongaroo', 'drop', 'a', 50)).toEqual(drop)
  expect(second.club('ann')).toMatchObject({ coins, pot })
})

test('scores from when Bongaroo was called Plinko are kept', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'games-')), 'saved.json')
  const first = setup(() => 0, file)
  first.ann('bongaroo', 'drop', 'a', 10)
  const { records } = first.club('ann')
  first.games.save()
  writeFileSync(file, readFileSync(file, 'utf8').replaceAll('Bongaroo', 'Plinko'))
  const { club } = setup(() => 0, file)
  expect(records.Bongaroo).toBeDefined()
  expect(club('ann').records).toEqual(records)
  expect(club('ann').wins[0]!.game).toBe('Bongaroo')
})

test('a bonus only sells under its own name, so nobody gets one at the price of the other', () => {
  const { ann, club } = setup()
  for (const buy of [['free'], ['climb'], {}, 1, true]) expect(() => ann('blow-the-shack', 'spin', JSON.stringify(buy), 10, buy)).toThrow('Unknown bonus')
  expect(club('ann').coins).toBe(1000)
})

test('a play sent again is still known after many plays by others', () => {
  const { ann, bob, club } = setup(Math.random)
  const drop = ann<Drop>('bongaroo', 'drop', 'a', 10)
  const { coins } = club('ann')
  for (let i = 0; i < 600; i++) {
    try {
      bob('bongaroo', 'drop', `${i}`, 10)
    } catch {
      break
    }
  }
  expect(ann('bongaroo', 'drop', 'a', 10)).toEqual(drop)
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
    ann('bongaroo', 'drop', `a${i}`, 10)
    bob('bongaroo', 'drop', `b${i}`, 10)
  }
  const all = ann<Record<string, { name: string; mine: boolean; text: string }[]>>('leaders', 'all')
  expect(Object.keys(all)).toEqual(['split-the-g', 'nullo-crash', 'blow-the-shack', 'shack-street', 'bongaroo'])
  expect(all['split-the-g']).toEqual([])
  const scores = all.bongaroo!.map(({ text }) => parseFloat(text))
  expect(scores).toEqual([...scores].sort((a, b) => b - a))
  expect(all.bongaroo!.filter(({ mine }) => mine)).toHaveLength(1)
  expect(Object.keys(all.bongaroo![0]!)).toEqual(['name', 'mine', 'text'])
})

test('every game adds to the jackpot, once per play', () => {
  const { time, ann, bob, club } = setup()
  let before = club('ann').pot
  const added = () => {
    const { pot } = club('ann')
    const more = pot - before
    before = pot
    return more
  }
  ann('bongaroo', 'drop', 'a', 100)
  ann('bongaroo', 'drop', 'a', 100)
  expect(added()).toBe(1)
  ann('blow-the-shack', 'spin', 'a', 100)
  expect(added()).toBe(1)

  // A bet counts once the flight is over, or once you bailed out
  const { round } = ann<CrashState>('nullo-crash', 'state')
  ann('nullo-crash', 'bet', round, 100)
  expect(added()).toBe(0)
  time.now += 10 * 60_000
  ann('nullo-crash', 'state')
  bob('nullo-crash', 'state')
  expect(added()).toBe(1)

  // A trade counts when it closes
  time.now = Math.ceil(time.now / 60_000) * 60_000 + 5000
  ann('shack-street', 'open', 'up', 100)
  expect(added()).toBe(0)
  time.now += 2 * 60_000
  ann('shack-street', 'state')
  bob('shack-street', 'state')
  expect(added()).toBe(1)

  const { id } = ann<{ id: string }>('split-the-g', 'start')
  const gulp = Array.from({ length: 300 }, (_, i) => Math.min(1000, 250 + i * 2))
  expect(added()).toBe(0)
  time.now += 60_000
  ann('split-the-g', 'finish', id, gulp)
  ann('split-the-g', 'finish', id, gulp)
  expect(added()).toBe(10)
})

/** Trades of ann, one a day from day 0. `at` is when it closed. */
const trade = (won: number, more = {}) => ({ id: 1, playerId: 'ann', name: 'Ann', side: 'up' as const, amount: 100, price: 100, openedAt: 1, closedAt: 50, closedPrice: 100, won, ...more })
test('street: milestones count what came back after the fee, for good', () => {
  const all: street.Records = {}
  const mine = () => street.progressOf(all, 'ann')
  street.count(all, 0, trade(124))
  expect(mine()).toMatchObject({ gain: 24, short: 0, stocks: 1, row: 1, profit: 24 })
  street.count(all, 6, trade(130, { side: 'down' }))
  // The same stock again, six days later
  expect(mine()).toMatchObject({ gain: 30, short: 30, stocks: 1, row: 2, profit: 54, bell: 0 })
  street.count(all, 1, trade(60))
  street.count(all, 1, trade(100))
  street.count(all, 2, trade(101, { closedAt: 100 }))
  expect(mine()).toMatchObject({ gain: 30, stocks: 2, row: 2, profit: 55, bell: 1 })
  expect(street.progressOf(all, 'bob')).toMatchObject({ gain: 0, profit: 0, tickers: [] })
})

test('street: the secret mission is a sale at a loss, before the price doubles', () => {
  const found = (prices: number[], more = {}) => {
    const all: street.Records = {}
    street.over(all, { day: 0, prices, trades: [trade(70, { closedAt: 2, closedPrice: 80, ...more })] })
    return street.progressOf(all, 'ann').secret
  }
  expect(found([100, 90, 80, 120, 160])).toBe(true)
  expect(found([100, 90, 80, 120, 159])).toBe(false)
  // It was that high before the sale, not after
  expect(found([100, 170, 80, 90, 90])).toBe(false)
  expect(found([100, 90, 80, 120, 160], { won: 100 })).toBe(false)
  expect(found([100, 90, 80, 120, 160], { side: 'down' })).toBe(false)
  expect(found([100, 90, 80, 120, 160], { forced: true })).toBe(false)
})

test('street: a paid trade counts once, and is still there the next day', () => {
  const { ann, games, time } = setup(() => 0)
  time.now = Math.ceil(NOON / 60_000) * 60_000 + 1000
  ann('shack-street', 'open', 'up', 100)
  time.now += 10_000
  const { trades } = ann<MarketState>('shack-street', 'state')
  ann('shack-street', 'close', trades[0]!.id)
  const { profit, reached } = games.streetProgress('ann')
  expect(profit).toBeGreaterThan(0)
  expect(reached).toContain('street-gain-25')
  time.now += 60_000
  ann('shack-street', 'state')
  expect(ann('shack-street', 'progress')).toMatchObject({ profit, row: 1 })
  expect(games.streetProgress('bob').reached).toEqual([])
})

test("street: the site's own list has the same milestones", () => {
  const site = readFileSync('public/assets/index-BoLM1i0I.js', 'utf8')
  for (const { id, tier, title, detail } of [...MILESTONES, STREET_LAST]) expect(site).toContain(`{id:\`${id}\`,tier:\`${tier}\`,group:\`street\`,title:\`${title}\`,detail:\`${detail}\``)
  expect(site).toContain(`{id:\`${STREET_SECRET.id}\`,game:\`street\`,title:\`${STREET_SECRET.title}\`,detail:\`${STREET_SECRET.detail}\``)
})

/** L is left, R is right. */
const way = (path: string, won: number): Drop => ({ path: [...path].map((x) => x === 'R'), won })
test('bongaroo: milestones count cups, big hits and profits in a row, for good', () => {
  const all: roo.Records = {}
  const mine = () => roo.progressOf(all, 'ann')
  roo.count(all, 'ann', 10, way('LLLLLLLLLL', 300))
  expect(mine()).toMatchObject({ drops: 1, best: 30, sixes: 1, thirties: 1, cups: 1, row: 1, slots: [0] })
  roo.count(all, 'ann', 10, way('RRRRRRRRRR', 300))
  // The same cup by another way
  roo.count(all, 'ann', 10, way('RLLLLLLLLL', 60))
  roo.count(all, 'ann', 10, way('LRLLLLLLLL', 60))
  expect(mine()).toMatchObject({ drops: 4, best: 30, sixes: 4, thirties: 2, cups: 3, row: 4 })
  roo.count(all, 'ann', 10, way('LLRRRRRLLL', 3))
  roo.count(all, 'ann', 10, way('LLLRRRLLLL', 12))
  expect(mine()).toMatchObject({ row: 4, cups: 5, secret: false })
  expect(roo.progressOf(all, 'bob')).toMatchObject({ drops: 0, slots: [], secret: false })
})

test('bongaroo: the secret mission is a zigzag from the first cap to the last', () => {
  const found = (path: string) => {
    const all: roo.Records = {}
    roo.count(all, 'ann', 10, way(path, 3))
    return roo.progressOf(all, 'ann').secret
  }
  expect(found('LRLRLRLRLR')).toBe(true)
  expect(found('RLRLRLRLRL')).toBe(true)
  expect(found('LRLRLRLRRL')).toBe(false)
  expect(found('LLLLLLLLLL')).toBe(false)
})

test('bongaroo: a drop sent twice counts once, a refused one never, and it is still there after a restart', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'games-')), 'saved.json')
  const first = setup(() => 0, file)
  first.ann('bongaroo', 'drop', 'a', 10)
  first.ann('bongaroo', 'drop', 'a', 10)
  expect(() => first.ann('bongaroo', 'drop', 'b', 7)).toThrow('Pick one')
  expect(first.games.rooProgress('ann')).toMatchObject({ drops: 1, reached: ['roo-best-6', 'roo-best-30'] })
  first.games.save()
  expect(setup(() => 0, file).ann('bongaroo', 'progress')).toMatchObject({ drops: 1, thirties: 1 })
  expect(first.games.rooProgress('bob').reached).toEqual([])
})

test('bongaroo: a player without coins gets no progress', () => {
  const { ann, games } = setup(losing())
  for (let i = 0; i < 100; i++) {
    try {
      ann('bongaroo', 'drop', `${i}`, 100)
    } catch {
      break
    }
  }
  const { drops } = games.rooProgress('ann')
  expect(() => ann('bongaroo', 'drop', 'more', 100)).toThrow('more coins')
  expect(games.rooProgress('ann').drops).toBe(drops)
})

test("bongaroo: the site's own list has the same milestones", () => {
  const site = readFileSync('public/assets/index-BoLM1i0I.js', 'utf8')
  for (const { id, tier, title, detail } of [...ROO_GOALS, ROO_LAST]) expect(site).toContain(`{id:\`${id}\`,tier:\`${tier}\`,group:\`roo\`,title:\`${title}\`,detail:\`${detail}\``)
  expect(site).toContain(`{id:\`${ROO_SECRET.id}\`,game:\`roo\`,title:\`${ROO_SECRET.title}\`,detail:\`${ROO_SECRET.detail}\``)
  expect(site).toContain(`{id:\`${ROO_LAST.card}\``)
})

/** A spin with these parts of a bonus. */
const shackSpin = (won: number, acts: unknown[] = []) => ({ reels: [], thrown: [], wins: [], acts, won }) as Spin
const houses = (kind: string, frames: number[]) => ({ kind, start: [], won: 0, spins: [{ frames: [] }, { frames }], houses: frames.filter(Boolean).map((_, spot) => ({ spot })) })
test('blow the shack: milestones count spins, houses and climbs, for good', () => {
  const all: blow.Records = {}
  const mine = () => blow.progressOf(all, 'ann')
  blow.count(all, 'ann', 10, shackSpin(120))
  expect(mine()).toMatchObject({ spins: 1, best: 12, houses: 0, climbs: 0, kinds: 0 })
  // Against the price of the bonus, not the bet
  blow.count(all, 'ann', 200, shackSpin(400, [houses('free', [3, 0, 1, 3]), { kind: 'climb', floor: 4, won: 0 }, houses('home', [2, 0]), houses('free', [1])]))
  expect(mine()).toMatchObject({ spins: 2, best: 12, houses: 5, bricks: 2, climbs: 1, kinds: 2, secret: false })
  blow.count(all, 'ann', 10, shackSpin(50, [{ kind: 'climb', floor: 0, won: 50 }]))
  expect(mine()).toMatchObject({ climbs: 2, secret: true })
  expect(blow.progressOf(all, 'bob', 30)).toMatchObject({ spins: 0, best: 30, seen: [] })
})

test('blow the shack: a spin sent twice counts once, a refused one never, and it is still there after a restart', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'games-')), 'saved.json')
  const first = setup(Math.random, file)
  first.ann('blow-the-shack', 'spin', 'a', 10)
  first.ann('blow-the-shack', 'spin', 'a', 10)
  expect(() => first.ann('blow-the-shack', 'spin', 'b', 7)).toThrow('Pick one')
  expect(() => first.bob('blow-the-shack', 'spin', 'b', 100, 'climb')).toThrow('more coins')
  expect(first.games.blowProgress('ann').spins).toBe(1)
  expect(first.games.blowProgress('bob')).toMatchObject({ spins: 0, reached: [] })
  first.games.save()
  expect(setup(Math.random, file).ann('blow-the-shack', 'progress')).toMatchObject({ spins: 1 })
})

test('blow the shack: a bought bonus is announced against its price', () => {
  const { ann, club } = setup(Math.random)
  for (let i = 0; i < 400; i++) {
    const { coins } = club('ann')
    if (coins < 200) break
    const { won } = ann<Spin>('blow-the-shack', 'spin', `${i}`, 10, 'free')
    const [win] = club('ann').wins
    if (won >= 400) expect(win).toMatchObject({ won, text: `${Number((won / 200).toFixed(1))}x` })
  }
})

test('split the g: milestones count pints, days in a row, glasses and shares, for good', () => {
  const all: pints.Records = {}
  const mine = () => pints.progressOf(all, 'ann', '2026-12-23')
  const drink = (day: string, score: number, shape = 0, shirt = 0) => pints.count(all, 'ann', day, shape, { score, offBy: 0, shirt })
  drink('2026-12-30', 99.2)
  drink('2026-12-31', 80, 1)
  drink('2027-01-01', 12, 1)
  expect(mine()).toMatchObject({ pints: 3, best: 99.2, splits: 1, row: 3, shapes: 2, secret: false })
  // A day off starts the row over, and the best row stays
  drink('2027-01-03', 99, 2)
  expect(mine()).toMatchObject({ pints: 4, splits: 2, row: 3, shapes: 3 })
  drink('2027-01-04', 0, 2, 400)
  expect(mine().secret).toBe(true)
  expect(pints.progressOf(all, 'bob', '2026-12-23', 81)).toMatchObject({ pints: 0, best: 81, glasses: [] })
})

test('split the g: a pint counts once, and a share of the jackpot counts at midnight', () => {
  const { time, ann, games } = setup()
  const { id } = ann<{ id: string }>('split-the-g', 'start')
  const gulp = Array.from({ length: 150 }, (_, i) => Math.min(1000, 250 + i * 2))
  time.now += 60_000
  expect(ann<PintProgress>('split-the-g', 'progress').pints).toBe(0)
  ann('split-the-g', 'finish', id, gulp)
  ann('split-the-g', 'finish', id, gulp)
  const { board } = ann<DayView>('split-the-g', 'state')
  expect(ann('split-the-g', 'progress')).toMatchObject({ pints: 1, best: board[0]!.score, row: 1, shares: 0, glasses: [board.length && ann<DayView>('split-the-g', 'state').shape] })
  time.now += 24 * HOUR
  expect(games.splitProgress('ann')).toMatchObject({ pints: 1, shares: board[0]!.score > 0 ? 1 : 0 })
  expect(games.splitProgress('ann').reached).toContain('split-pints-1')
  expect(games.splitProgress('bob').reached).toEqual([])
})

test("blow the shack and split the g: the site's own list has the same milestones", () => {
  const site = readFileSync('public/assets/index-BoLM1i0I.js', 'utf8')
  for (const [group, goals, secret] of [['blow', [...BLOW_GOALS, BLOW_LAST], BLOW_SECRET], ['split', PINT_GOALS, PINT_SECRET]] as const) {
    for (const { id, tier, title, detail } of goals) expect(site).toContain(`{id:\`${id}\`,tier:\`${tier}\`,group:\`${group}\`,title:\`${title}\`,detail:\`${detail}\``)
    expect(site).toContain(`{id:\`${secret.id}\`,game:\`${group}\`,title:\`${secret.title}\`,detail:\`${secret.detail}\``)
  }
  expect(site).toContain(`{id:\`${BLOW_LAST.card}\``)
  expect(PINT_GOALS.find((goal) => goal.of === 'shapes')!.need).toBe(SHAPES.length)
})

test('crash: tapping a friend a moment early never tells whether the rocket gets there', () => {
  /** What the server says to an early tap on Peep, and how often you met Peep in the end. */
  const tap = (crashAt: number) => {
    const { time, ann } = setup(() => 1 - 0.97 / (crashAt + 0.001))
    const state = () => ann<CrashState>('nullo-crash', 'state')
    // On to a flight where Peep comes along, right when it opens
    for (let tries = 0; !comes(state().round, 'peep'); tries++) {
      expect(tries).toBeLessThan(100)
      time.now = state().startAt + timeTo(crashAt) + 1
      time.now = state().nextAt!
    }
    const { round, startAt } = state()
    ann('nullo-crash', 'bet', round, 10)
    time.now = startAt + timeTo(1.4) - 300
    const early = ann<CrewState>('nullo-crash', 'meet', round, 'peep')
    time.now = startAt + timeTo(1.4) + 20
    state()
    return { early, met: ann<CrewState>('nullo-crash', 'crew').met.peep }
  }
  const [bang, flies] = [tap(1.38), tap(3)]
  expect(bang.early).toEqual(flies.early)
  expect(bang.met).toBeUndefined()
  expect(flies.met).toBe(1)
})

test('pick.html has every change of HANDOFF.md, with links and pictures that exist', () => {
  const guide = readFileSync('HANDOFF.md', 'utf8')
  const page = readFileSync('pick.html', 'utf8')
  const top = guide.slice(guide.indexOf('## Pick what you like'), guide.indexOf('### Every change'))
  const inGuide = [...top.matchAll(/^\| (\d+[a-d]?) \|/gm)].map((match) => match[1])
  const rows = [...page.matchAll(/^ {6}\['(\d+[a-d]?)', .*?, '([\w-]*)', '([\w-]+)'(?:, \[|\])/gm)]
  expect(inGuide.length).toBeGreaterThan(18)
  expect(rows.map((row) => row[1])).toEqual(inGuide)
  for (const [, , picture, link] of rows) {
    if (picture) expect(existsSync(`screenshots/${picture}.webp`), picture).toBe(true)
    expect(guide).toContain(`](#${link})`)
  }
})

test('split the g: the row of days still counts the day after, and is over a day later', () => {
  const all: pints.Records = {}
  const verdict = { score: 60, offBy: 1, shirt: 0 } as Parameters<typeof pints.count>[4]
  const on = (day: string) => pints.progressOf(all, 'ann', day)
  expect(on('2026-12-30')).toMatchObject({ streak: 0, drank: false })
  pints.count(all, 'ann', '2026-12-30', 0, verdict)
  pints.count(all, 'ann', '2026-12-31', 0, verdict)
  expect(on('2026-12-31')).toMatchObject({ streak: 2, drank: true, row: 2 })
  expect(on('2027-01-01')).toMatchObject({ streak: 2, drank: false })
  expect(on('2027-01-02')).toMatchObject({ streak: 0, drank: false, row: 2 })
})
