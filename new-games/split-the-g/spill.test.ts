import { expect, test } from 'vitest'
import { BREATH_MS, createGlass, MOUTH, newGulp, SHAPES, SHIRT, step, TARGET, TILT_STEPS, type Gulp } from './sim'
import { dangerOf, endOf } from './spill'

/** Drinks with `tiltAt`, and gives the gulp at each tick. Stops when the glass goes down. */
function drink(seed: number, shape: number, tiltAt: (tick: number, gulp: Gulp) => number) {
  const glass = createGlass(seed, shape)
  const gulp = newGulp(glass.shape)
  const tilts: number[] = []
  const ticks: { danger: number; shirt: number }[] = []
  for (let i = 0; i < 1400 && gulp.letGo === undefined; i++) {
    const tilt = Math.max(1, Math.min(TILT_STEPS, Math.round(tiltAt(i, gulp))))
    tilts.push(tilt)
    step(glass, gulp, tilt)
    ticks.push({ danger: dangerOf(glass, gulp, tilts), shirt: gulp.shirt })
  }
  return { gulp, ticks }
}
const everyGlass = SHAPES.flatMap((_, shape) => [3, 88, 4021, 70001].map((seed) => [seed, shape] as const))

test('it warns before the first drop on your shirt, and ends at 1', () => {
  for (const [seed, shape] of everyGlass) {
    const { gulp, ticks } = drink(seed, shape, (i) => (i / 40) * TILT_STEPS)
    const warned = ticks.findIndex((t) => t.danger > 0)
    expect(warned).toBeGreaterThanOrEqual(0)
    const lead = (ticks.findIndex((t) => t.shirt > 0) - warned) * 0.02
    expect(lead).toBeGreaterThanOrEqual(0.2)
    expect(ticks.at(-1)!.danger).toBe(1)
    expect(endOf(gulp, true)).toBe('shirt')
  }
})

test("a good gulp isn't nagged", () => {
  for (const [seed, shape] of everyGlass) {
    // Eases off a little when it runs well, as a careful player does
    let tilt = 300
    const { ticks } = drink(seed, shape, (_, gulp) => (gulp.level <= TARGET ? 1 : (tilt += gulp.flow > MOUTH * 0.55 ? -6 : 3)))
    expect(ticks.filter((t) => t.danger > 0).length / ticks.length).toBeLessThan(0.1)
  }
})

test('looking ahead changes nothing', () => {
  const glass = createGlass(7, 2)
  const gulp = newGulp(glass.shape)
  for (let i = 0; i < 40; i++) step(glass, gulp, 700)
  const before = { ...gulp }
  dangerOf(glass, gulp, [1000])
  expect(gulp).toEqual(before)
})

test('it knows why the glass went down', () => {
  const gulp = newGulp(SHAPES[0]!)
  expect(endOf({ ...gulp, breath: BREATH_MS }, true)).toBe('breath')
  expect(endOf({ ...gulp, breath: BREATH_MS - 20 }, false)).toBe('you')
  expect(endOf({ ...gulp, breath: 900, dry: 500 }, true)).toBe('dry')
  expect(endOf({ ...gulp, shirt: SHIRT }, true)).toBe('shirt')
})
