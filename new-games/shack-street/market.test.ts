import { expect, test } from 'vitest'
import { STOCKS } from '../../games/shack-street/rules'
import { headline, nameOf, tickerOf } from './market'
import { PLACES } from './places'

test('every stock has a name, a place, and only its own headlines', () => {
  STOCKS.forEach(({ ticker }, i) => {
    const day = 29_000 * STOCKS.length + i
    expect(tickerOf(day)).toBe(ticker)
    expect(nameOf(day)).toBeTruthy()
    expect(PLACES[ticker]).toBeDefined()
    for (let tick = 0; tick <= 100; tick++) for (const up of [true, false]) expect(headline(day, tick, up)).toMatch(new RegExp(`^${ticker} [^\\s]`))
  })
  expect(nameOf(5)).toContain('crypto')
})
