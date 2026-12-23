import { expect, test } from 'vitest'
import { BREATH_MS, createGlass, DEPTH, endOf, judge, MAX_ANGLE, MAX_TICKS, newGulp, SHAPES, START, step, TARGET, TICK_MS, TILT_STEPS, type Gulp, type Shape } from './sim'

const seeds = Array.from({ length: 60 }, (_, i) => i * 7919)

/** How far to tip it, to have the beer `mm` above the rim. */
function angleOf(shape: Shape, gulp: Gulp, mm: number) {
  let [low, high] = [0, 84]
  for (let i = 0; i < 11; i++) {
    const angle = (low + high) / 2
    if (shape.headOf(shape.surfaceOf(gulp.beer, angle, gulp.middle), angle) < mm) low = angle
    else high = angle
  }
  return high
}

/** Someone who keeps the beer that many mm above the rim, and lets go when `stop` says so. */
function drink(seed: number, mm: number, stop: (gulp: Gulp, shape: Shape) => boolean, index = seed % SHAPES.length) {
  const glass = createGlass(seed, index)
  const gulp = newGulp(glass.shape)
  const tilts: number[] = []
  while (!gulp.over && tilts.length < MAX_TICKS) {
    const tilt = stop(gulp, glass.shape) ? 0 : Math.max(1, Math.min(TILT_STEPS, Math.round((angleOf(glass.shape, gulp, mm) / MAX_ANGLE / glass.grip) * TILT_STEPS)))
    step(glass, gulp, tilt)
    tilts.push(tilt)
  }
  return { gulp, tilts, glass, index, verdict: judge(seed, tilts, index) }
}
/** Knows the level, which nobody can see, and the last mouthful. */
const perfect = (g: Gulp, shape: Shape) => g.beer - g.flow * 0.2 <= shape.volumeOf(TARGET)
const average = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length

test('the server scores exactly what the page played', () => {
  for (const seed of seeds) {
    const { gulp, tilts, index, verdict } = drink(seed, 11, perfect)
    expect(verdict.offBy).toBeCloseTo(gulp.level - TARGET, 1)
    expect(judge(seed, tilts, index)).toEqual(verdict)
  }
})

test('every glass can be split, with breath to spare', () => {
  for (const seed of seeds) {
    const { gulp, verdict } = drink(seed, 11, perfect)
    expect(gulp.breath).toBeLessThan(BREATH_MS * 0.9)
    expect(verdict.score).toBeGreaterThan(95)
  }
})

test('every glass holds a pint, and the beer in it stays the same when it tips', () => {
  for (const shape of SHAPES) {
    expect(shape.volumeOf(100)).toBeCloseTo(577, 0)
    // Something you can hold
    expect(shape.widest).toBeLessThan(5)
    for (let cm = 0; cm <= DEPTH; cm++) expect(shape.radiusAt(cm)).toBeGreaterThan(1.8)
    for (const level of [30, TARGET, START]) expect(shape.levelOf(shape.volumeOf(level))).toBeCloseTo(level, 6)
    // A slow count of what's under the surface, against the quick one
    for (const [level, degrees] of [[TARGET, 58], [START, 20]] as const) {
      const middle = shape.surfaceOf(shape.volumeOf(level), degrees)
      const lean = Math.tan((degrees * Math.PI) / 180)
      let volume = 0
      const d = 0.15
      for (let y = d / 2; y < DEPTH; y += d) for (let x = -4.95; x < 5; x += d) for (let z = -4.95; z < 5; z += d) if (x * x + z * z < shape.radiusAt(y) ** 2 && y < middle + z * lean) volume += d ** 3
      expect(Math.abs(volume - shape.volumeOf(level))).toBeLessThan(8)
    }
  }
})

test('the glass changes how much you have to drink', () => {
  const toDrink = SHAPES.map((shape) => shape.volumeOf(START) - shape.volumeOf(TARGET))
  expect(Math.max(...toDrink) - Math.min(...toDrink)).toBeGreaterThan(50)
  expect(Math.min(...toDrink)).toBeGreaterThan(130)
  expect(Math.max(...toDrink)).toBeLessThan(270)
})

test('what you see lies: the far side of the beer is below the G long before you are done', () => {
  const far = (g: Gulp, shape: Shape) => g.drank > 0 && g.middle - shape.lip * Math.tan((g.angle * Math.PI) / 180) <= (TARGET / 100) * DEPTH
  expect(average(seeds.map((s) => drink(s, 11, far).verdict.offBy))).toBeGreaterThan(8)
})

test('the same thumb movement every day does not work', () => {
  const same = Array.from({ length: 175 }, (_, i) => Math.round(i < 20 ? 1 + 13 * i : 260 + ((i - 20) * 500) / 155))
  const scores = seeds.map((seed) => judge(seed, same).score).sort((a, b) => a - b)
  expect(scores[30]).toBeLessThan(80)
  expect(scores.filter((s) => s > 95).length).toBeLessThan(12)
})

test('a last mouthful goes down after letting go', () => {
  for (const seed of seeds) {
    let atStop = 0
    const { gulp } = drink(seed, 11, (g) => g.level <= 70 && !!(atStop ||= g.level))
    expect(atStop - gulp.level).toBeGreaterThan(0.4)
    expect(atStop - gulp.level).toBeLessThan(6)
  }
})

test('too careful runs out of breath', () => {
  for (const seed of seeds) expect(drink(seed, 2, perfect).verdict.offBy).toBeGreaterThan(5)
})

test('spilling is fine: only where the line ends up counts', () => {
  for (const seed of seeds) {
    const { verdict } = drink(seed, 25, perfect)
    expect(verdict.shirt).toBeGreaterThan(25)
    expect(verdict.score).toBeCloseTo(Math.max(0, 100 - Math.abs(verdict.offBy) * 4), 1)
    expect(verdict.score).toBeGreaterThan(60)
  }
  // All of it, over your head
  const { offBy, score } = judge(1, Array(300).fill(TILT_STEPS))
  expect(offBy).toBeLessThan(-25)
  expect(score).toBe(0)
})

test('it knows why the glass went down', () => {
  const gulp = newGulp(SHAPES[0]!)
  expect(endOf({ ...gulp, breath: BREATH_MS }, true)).toBe('breath')
  expect(endOf({ ...gulp, breath: BREATH_MS - 20 }, false)).toBe('you')
  expect(endOf({ ...gulp, breath: 900, dry: 500 }, true)).toBe('dry')
})

test('it is one gulp: tipping it again after letting go does nothing', () => {
  const { tilts, index, verdict } = drink(3, 11, (g) => g.level <= 80)
  expect(judge(3, [...tilts, ...Array(200).fill(900)], index)).toEqual(verdict)
})

test('the beer never comes back, and it always ends', () => {
  for (const seed of seeds.slice(0, 40)) {
    const glass = createGlass(seed, seed)
    const gulp = newGulp(glass.shape)
    for (let i = 0, before = START; i < 2000; i++, before = gulp.level) {
      step(glass, gulp, (seed * (i >> 4)) % (TILT_STEPS + 1) || 1)
      expect(gulp.level).toBeLessThanOrEqual(before + 1e-9)
      expect(gulp.beer).toBeGreaterThanOrEqual(0)
    }
    if (gulp.drank) expect(gulp.over).toBe(true)
    expect(gulp.breath).toBeLessThan(BREATH_MS + 2000)
  }
})

test('refuses nonsense', () => {
  for (const bad of [[], [1.5], [-1], [TILT_STEPS + 1], ['5'], [NaN], Array(MAX_TICKS + 1).fill(5), 5000, null]) {
    expect(() => judge(1, bad as number[])).toThrow()
  }
  expect(() => judge(1, [0, 0, 0])).toThrow('drop')
  expect(TICK_MS * MAX_TICKS).toBe(30_000)
})
