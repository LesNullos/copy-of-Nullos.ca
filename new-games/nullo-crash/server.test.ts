import { expect, test } from 'vitest'
import { BET_MS, MAX, PARTY_MS, SHOW_MS, timeTo } from './rules'
import { advance, cashOut, cheer, finished, newRound, placeBet, RETURN, view } from './server'

/** A round where the rocket blows up at `crashAt`, with p1 and p2 in for 10 each. */
function round(crashAt: number) {
  const r = { ...newRound(1, 0, 0), crashAt }
  placeBet(r, 'p1', 'One', 1, 10, 0)
  placeBet(r, 'p2', 'Two', 1, 10, 0)
  return r
}
const at = (multiplier: number) => BET_MS + timeTo(multiplier) + 0.01

test('every cash-out plan returns about the same share', () => {
  const rounds = 100_000
  for (const target of [1.5, 2, 5, 20, MAX]) {
    let won = 0
    for (let i = 0; i < rounds; i++) {
      const r = newRound(1, 0, (i + 0.5) / rounds)
      placeBet(r, 'p', 'P', 1, 50, 0)
      if (target < MAX) cashOut(r, 'p', 1, at(target))
      advance(r, at(MAX), () => 0)
      won += r.bets[0]!.won ?? 0
    }
    expect(Math.abs(won / (rounds * 50) - RETURN)).toBeLessThan(0.02)
  }
})

test('everyone sees the same round, and the fall stays secret until it happens', () => {
  const r = round(3)
  const strip = (s: ReturnType<typeof view>) => ({ ...s, players: s.players.map((p) => ({ ...p, mine: false })) })
  expect(strip(view(r, 'p1', at(2)))).toEqual(strip(view(r, 'p2', at(2))))
  expect(view(r, 'p1', at(2.9))).toMatchObject({ crashedAt: undefined, nextAt: undefined })
  expect(view(r, 'p1', at(3)).crashedAt).toBe(3)
})

test('cashing out before the fall pays, after it does not', () => {
  const r = round(2)
  cashOut(r, 'p1', 1, at(1.9))
  cashOut(r, 'p1', 1, at(1.95))
  cashOut(r, 'p2', 1, at(2))
  expect(r.bets[0]).toMatchObject({ cashedAt: 1.9, won: 19 })
  expect(r.bets[1]!.won).toBeUndefined()
})

test('nobody gets out by themselves before the top', () => {
  const r = round(3)
  advance(r, at(2.9), () => 0)
  advance(r, at(50), () => 0)
  expect(r.bets.map((b) => b.won)).toEqual([undefined, undefined])
})

test('bets close at takeoff, one each', () => {
  const r = round(2)
  placeBet(r, 'p1', 'One', 1, 50, 0)
  expect(r.bets).toHaveLength(2)
  expect(() => placeBet(r, 'p3', 'Three', 1, 10, BET_MS)).toThrow('Too late')
  expect(() => placeBet(r, 'p3', 'Three', 1, 7, 0)).toThrow()
})

test('the next round opens after the result', () => {
  const r = round(2)
  expect(advance(r, at(2) + SHOW_MS - 10, () => 0)).toBe(r)
  expect(advance(r, at(2) + SHOW_MS, () => 0)).toMatchObject({ id: 2, history: [2], bets: [] })
})

test('flights keep going back to back when nobody is watching', () => {
  let n = 0
  const random = () => (n++ % 10) / 10
  const hours = 3 * 3_600_000
  const r = advance(round(2), hours, random)
  expect(r.id).toBeGreaterThan(400)
  expect(r.history).toHaveLength(6)
  // Whatever the moment, a round is on: betting, flying or showing the result.
  expect(r.startAt - BET_MS).toBeLessThanOrEqual(hours)
  expect(r.startAt + timeTo(Math.min(MAX, r.crashAt)) + SHOW_MS).toBeGreaterThan(hours)
  // The next one opens exactly when this one closes.
  const closes = r.startAt + timeTo(Math.min(MAX, r.crashAt)) + SHOW_MS
  expect(advance(r, closes + 1, random).startAt).toBeCloseTo(closes + BET_MS, 3)
})

test('everyone sees a cheer once, and nobody can flood the flight', () => {
  const r = round(3)
  cheer(r, 'p1', 'One', '🔥', 1000)
  cheer(r, 'p1', 'One', '🔥', 1100)
  cheer(r, 'p3', 'Three', '😱', 1100)
  expect(() => cheer(r, 'p2', 'Two', 'hello', 1200)).toThrow('Unknown')
  const [a, b] = view(r, 'p1', 1200).cheers
  expect(a).toMatchObject({ name: 'One', mine: true })
  expect(b).toMatchObject({ name: 'Three', emoji: '😱', mine: false })
  expect(b!.id).toBeGreaterThan(a!.id)
  expect(JSON.stringify(view(r, 'p1', 1200))).not.toContain('playerId')
  expect(view(r, 'p1', 9000).cheers).toEqual([])
})

test('a lost bet is finished only once the rocket blew up', () => {
  const r = round(2)
  cashOut(r, 'p1', 1, at(1.5))
  expect(finished(r, at(1.9)).map((b) => b.playerId)).toEqual(['p1'])
  expect(finished(r, at(2)).map((b) => b.won)).toEqual([15, undefined])
})

test('exactly the top also pays: everyone still in made it', () => {
  const r = round(MAX)
  advance(r, at(MAX), () => 0)
  expect(r.bets.map((b) => b.won)).toEqual([10 * MAX, 10 * MAX])
})

test('the Moon keeps the picture longer than a bang', () => {
  const r = round(MAX)
  const end = r.startAt + timeTo(MAX)
  expect(advance(r, end + PARTY_MS - 10, () => 0)).toBe(r)
  expect(advance(r, end + PARTY_MS, () => 0).id).toBe(r.id + 1)
})
