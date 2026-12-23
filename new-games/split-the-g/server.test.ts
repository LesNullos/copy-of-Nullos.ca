import { expect, test } from 'vitest'
import { closeDay, dayOf, finish, glassOf, LATE_MS, resetsAt, start, view, type Day } from './server'

/** Tips the glass a bit more all the time, and lets go after `ticks`. */
const gulp = (ticks: number) => Array.from({ length: ticks }, (_, i) => Math.min(1000, 250 + i * 2))

const day = (key = '2026-12-22'): Day => ({ key, pours: [] })

test('a day closes once, a little after midnight', () => {
  const d = day()
  const midnight = resetsAt(Date.UTC(2026, 11, 22, 17))
  for (const [id, stop] of [['p1', 120], ['p2', 150], ['p3', 0], ['p4', 160]] as const) {
    start(d, id, id, id, 11, midnight - 2e6)
    if (id !== 'p4') finish([d], id, id, id === 'p3' ? Array(100).fill(1000) : gulp(stop), midnight - 1)
  }
  expect(closeDay(d, midnight + LATE_MS - 1)).toBeUndefined()
  finish([d], 'p4', 'p4', gulp(160), midnight + 1000)
  const board = view(d, undefined, 'p1', midnight).board
  const names = board.filter((e) => e.score > 0).map((e) => e.name)
  expect(names.length).toBeGreaterThan(0)
  expect(names).not.toContain('p3')
  expect(closeDay(d, midnight + LATE_MS)).toEqual(names)
  expect(closeDay(d, midnight + LATE_MS)).toBeUndefined()
  start(d, 'p5', 'p5', 'p5', 11, midnight - 9000)
  expect(() => finish([d], 'p5', 'p5', gulp(150), midnight + LATE_MS)).toThrow('gone')
})

test('one pint a day, and leaving halfway gives the same one back', () => {
  const d = day()
  const first = start(d, 'p1', 'One', 'a', 11, 0)
  expect(start(d, 'p1', 'One', 'b', 22, 50)).toEqual(first)
  finish([d], 'p1', 'a', gulp(150), 9000)
  expect(() => start(d, 'p1', 'One', 'c', 33, 9999)).toThrow('already drank')
})

test('sending a gulp again, or a different one, changes nothing', () => {
  const d = day()
  start(d, 'p1', 'One', 'a', 11, 0)
  finish([d], 'p1', 'a', gulp(150), 9000)
  const before = view(d, undefined, 'p1', 9000)
  finish([d], 'p1', 'a', gulp(170), 9000)
  expect(view(d, undefined, 'p1', 9000)).toEqual(before)
})

test('refuses other people\'s pints and impossible times', () => {
  const d = day()
  start(d, 'p1', 'One', 'a', 11, 1000)
  expect(() => finish([d], 'p2', 'a', gulp(150), 9000)).toThrow()
  expect(() => finish([d], 'p1', 'a', gulp(150), 2000)).toThrow()
})

test('the board is best first and only shows finished pints', () => {
  const d = day()
  for (const [i, ms] of [120, 150, 170].entries()) {
    start(d, `p${i}`, `P${i}`, `${i}`, 5, 0)
    finish([d], `p${i}`, `${i}`, gulp(ms), 9000)
  }
  start(d, 'late', 'Late', 'z', 5, 0)
  const { board } = view(d, d, 'p1', 9000)
  expect(board).toHaveLength(3)
  expect(board.map((e) => e.score)).toEqual(board.map((e) => e.score).sort((a, b) => b - a))
  expect(board.filter((e) => e.mine).map((e) => e.name)).toEqual(['P1'])
  expect(view(d, d, 'p1', 9000).champion?.name).toBe(board[0]!.name)
})

test('results stay hidden until you have drunk yours', () => {
  const d = day()
  start(d, 'p1', 'One', 'a', 11, 0)
  finish([d], 'p1', 'a', gulp(150), 9000)
  start(d, 'p2', 'Two', 'b', 22, 0)
  expect(view(d, undefined, 'p2', 9000)).toMatchObject({ poured: 1, board: [] })
  finish([d], 'p2', 'b', gulp(150), 9000)
  expect(view(d, undefined, 'p2', 9000).board).toHaveLength(2)
})

test('days change at midnight in Toronto, all year', () => {
  expect(dayOf(Date.parse('2026-12-23T04:59:00Z'))).toBe('2026-12-22')
  const next = (iso: string) => new Date(resetsAt(Date.parse(iso))).toISOString()
  expect(next('2026-12-22T22:00:00Z')).toBe('2026-12-23T05:00:00.000Z')
  expect(next('2026-07-01T12:00:00Z')).toBe('2026-07-02T04:00:00.000Z')
  expect(next('2027-03-14T12:00:00Z')).toBe('2027-03-15T04:00:00.000Z')
  expect(next('2026-11-01T12:00:00Z')).toBe('2026-11-02T05:00:00.000Z')
})

test('everyone gets the same glass, and another one the next day', () => {
  const d = day()
  expect(start(d, 'p1', 'One', 'a', 11, 0).shape).toBe(glassOf(d.key))
  expect(start(d, 'p2', 'Two', 'b', 22, 0).shape).toBe(glassOf(d.key))
  const week = Array.from({ length: 8 }, (_, i) => glassOf(`2026-12-${20 + i}`))
  expect(new Set(week).size).toBe(8)
})

test('while testing, the next pint comes in the next glass', () => {
  const d = day()
  const shapes = ['a', 'b', 'c'].map((id) => {
    const { shape } = start(d, 'p1', 'One', id, 11, 0, true)
    finish([d], 'p1', id, gulp(150), 9000)
    expect(view(d, undefined, 'p1', 9000, true).shape).toBe(shape)
    return shape
  })
  expect(new Set(shapes).size).toBe(3)
})

test('while testing, you can choose the glass, also for a pint you left', () => {
  const d = day()
  expect(start(d, 'p1', 'One', 'a', 11, 0, true, 5)).toMatchObject({ id: 'a', shape: 5 })
  expect(start(d, 'p1', 'One', 'b', 11, 0, true, 5)).toMatchObject({ id: 'a', shape: 5 })
  expect(start(d, 'p1', 'One', 'c', 11, 0, true, 6)).toMatchObject({ id: 'c', shape: 6 })
  finish([d], 'p1', 'c', gulp(150), 9000)
  expect(start(d, 'p1', 'One', 'd', 11, 0, true, 6)).toMatchObject({ id: 'd', shape: 6 })
  for (const bad of [8, -1, 1.5, '2']) expect(() => start(d, 'p1', 'One', 'e', 11, 0, true, bad as number)).toThrow('glass')
  // Not when it's for real
  expect(start(d, 'p2', 'Two', 'f', 11, 0, false, 6).shape).toBe(glassOf(d.key))
})
