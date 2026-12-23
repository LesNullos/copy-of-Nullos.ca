// The rules only: no drawing, no clock, no Math.random. The page plays with this, and the server replays it to score.
// Everything is in centimetres, millilitres and seconds, as in real pint glasses: 15 cm deep, about 8 cm wide, 568 ml.

/** Goes up when a change makes old scores unfair: each version has its own board. */
export const RULES = 5
export const DEPTH = 15
/** Levels are how high the black beer stands once the glass is upright, in percent of its depth. This is the middle of the G. */
export const TARGET = 62
/** The black line of a fresh pint. The rest, up to the rim, is the head. */
export const START = 88.7
/** The rules go in steps of this long. The page sends how far the glass was tipped at each one. */
export const TICK_MS = 20
/** The longest a gulp may take, with getting the glass to your lips. */
export const MAX_TICKS = 1500
/** How far the thumb can tip the glass, in steps, and in degrees for an average hand. */
export const TILT_STEPS = 1000
export const MAX_ANGLE = 80
const STEEPEST = 84
export const BREATH_MS = 7000
/** The most you can swallow, in ml a second. What's over it runs down your chin. */
export const MOUTH = 60
/** Once you let go, the glass stays at your lips this long: the last mouthful. */
const LAST_MOUTHFUL_MS = 180
/** Not drinking for this long ends the gulp: it's a single one. */
const DRY_MS = 500
/** Points lost for each 1% of the glass (1.5 mm) you're off by. */
const PENALTY = 4

export interface Glass {
  shape: Shape
  /** How easily it tips today, around 1. Yesterday's thumb movement gives another result. */
  grip: number
  /** How far you open your mouth, around 1. */
  thirst: number
  /** The rhythm of the swallows. */
  rhythm: number
  phase: number
  /** An unsteady hand, in degrees. */
  sway: number
  swayRhythm: number
}

export interface Gulp {
  ticks: number
  /** Beer in the glass, in ml, without the head. */
  beer: number
  /** The same as a level. */
  level: number
  /** Where the beer's surface crosses the middle of the tipped glass, in cm from the bottom. */
  middle: number
  /** How thick the head is, in cm. */
  foam: number
  /** Degrees. It follows the thumb a little late. */
  angle: number
  /** Ml a second, right now. */
  flow: number
  drank: number
  shirt: number
  /** Milliseconds since the first drop. */
  breath: number
  dry: number
  /** Milliseconds since the glass started to go down. */
  letGo?: number
  over: boolean
}

export interface Verdict {
  /** 0 to 100, two decimals. Higher is better. */
  score: number
  /** Percent of the glass above (+) or below (-) the middle of the G. */
  offBy: number
  /** Ml that ran down your shirt. Only for show: where the line ends up is all that counts. */
  shirt: number
}

const smooth = (from: number, to: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - from) / (to - from)))
  return t * t * (3 - 2 * t)
}
/**
 * The line of a glass, from 0 at the bottom to 1 at the rim, inside and in cm: `base`, plus `cone` all the way up, plus a curve of
 * `belly` between two heights, one of `neck` between two others, and a `ring` that is `wide` around its own height.
 * `view.ts` has the same formula for the drawing.
 */
interface Line {
  name: string
  base: number
  cone?: number
  belly?: [size: number, from: number, to: number]
  neck?: [size: number, from: number, to: number]
  ring?: [size: number, at: number, wide: number]
}
/** Real pint glasses. All of them hold a pint, but the beer doesn't go down equally fast. Only add at the end: saved gulps point here. */
const LINES: Line[] = [
  { name: 'Tulip', base: 2.7, belly: [1.35, 0.04, 0.8], neck: [-0.2, 0.8, 1] },
  { name: 'Nonic', base: 2.75, cone: 0.95, ring: [0.42, 0.8, 0.075] },
  { name: 'Weizen', base: 3, belly: [1.35, 0.25, 0.8], neck: [-0.4, 0.8, 1], ring: [-0.7, 0.22, 0.2] },
  { name: 'Shaker', base: 2.95, cone: 1.35 },
  { name: 'Craft', base: 2.4, belly: [1.75, 0.28, 0.62], neck: [-0.75, 0.68, 1] },
  { name: 'Stein', base: 3.5 },
  { name: 'Pilsner', base: 2.1, cone: 2.4 },
  { name: 'Becher', base: 2.7, belly: [1.15, 0, 0.7], neck: [-0.6, 0.7, 1] },
]
const PINT = 577

const SLICES = 75
const SLICE = DEPTH / SLICES
const slope = (degrees: number) => Math.max(0.03, Math.tan((degrees * Math.PI) / 180))

function createShape({ name, base, cone = 0, belly = [0, 0, 1], neck = [0, 0, 1], ring = [0, 0, 1] }: Line) {
  const line = (t: number) => base + cone * t + belly[0] * smooth(belly[1], belly[2], t) + neck[0] * smooth(neck[1], neck[2], t) + ring[0] * Math.exp(-(((t - ring[1]) / ring[2]) ** 2))
  const middles = Array.from({ length: SLICES }, (_, i) => (i + 0.5) / SLICES)
  const size = Math.sqrt(PINT / middles.reduce((sum, t) => sum + Math.PI * line(t) ** 2 * SLICE, 0))
  /** Inside, in cm, that many cm from the bottom. */
  const radiusAt = (cm: number) => size * line(Math.max(0, Math.min(1, cm / DEPTH)))
  const radii = middles.map((t) => size * line(t))
  /** What fits under each slice, upright. */
  const filled = radii.reduce((all, r) => [...all, all.at(-1)! + Math.PI * r * r * SLICE], [0])
  const lip = radiusAt(DEPTH)

  return {
    name,
    radiusAt,
    /** The radius at the rim. */
    lip,
    widest: Math.max(...radii, lip),
    /** For the drawing. */
    numbers: [size * base, size * cone, size * belly[0], belly[1], belly[2], size * neck[0], neck[1], neck[2], size * ring[0], ring[1], ring[2], lip],
    volumeOf(level: number) {
      const at = Math.max(0, Math.min(SLICES, (level / 100) * SLICES))
      const i = Math.min(SLICES - 1, Math.floor(at))
      return filled[i]! + (filled[i + 1]! - filled[i]!) * (at - i)
    },
    levelOf(beer: number) {
      let i = 0
      while (i < SLICES - 1 && filled[i + 1]! < beer) i++
      return (100 * (i + (beer - filled[i]!) / (filled[i + 1]! - filled[i]!))) / SLICES
    },
    /** Beer stays level while the glass tips. Finds where its surface is, so that exactly this much beer is under it. */
    surfaceOf(beer: number, degrees: number, guess = DEPTH / 2) {
      const lean = slope(degrees)
      let middle = guess
      for (let round = 0; round < 12; round++) {
        let volume = 0
        let area = 0
        for (let i = 0; i < SLICES; i++) {
          const r = radii[i]!
          const from = ((i + 0.5) * SLICE - middle) / lean
          if (from >= r) continue
          if (from <= -r) {
            volume += Math.PI * r * r * SLICE
            continue
          }
          const half = Math.sqrt(r * r - from * from)
          volume += (r * r * Math.acos(from / r) - from * half) * SLICE
          area += ((2 * half) / lean) * SLICE
        }
        const change = Math.max(-2, Math.min(2, (beer - volume) / Math.max(4, area)))
        middle += change
        if (Math.abs(change) < 1e-4) break
      }
      return middle
    },
    /** How many mm the beer stands above the rim at your mouth. Under 0, nothing comes out. */
    headOf: (middle: number, degrees: number) => 10 * (middle + lip * slope(degrees) - DEPTH) * Math.cos((degrees * Math.PI) / 180),
  }
}
export type Shape = ReturnType<typeof createShape>
export const SHAPES = LINES.map(createShape)
/** A number from an older or newer version still gives a glass. */
export const shapeAt = (index = 0) => SHAPES[((index % SHAPES.length) + SHAPES.length) % SHAPES.length]!

/** Every seed drinks a little differently. */
export function createGlass(seed: number, shape = 0): Glass {
  let state = seed >>> 0
  const random = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
  }
  return {
    shape: shapeAt(shape),
    grip: 0.82 + random() * 0.4,
    thirst: 0.85 + random() * 0.35,
    // A swallow every 0.75 to 1 second
    rhythm: 6.3 + random() * 2.1,
    phase: random() * Math.PI * 2,
    sway: 0.3 + random() * 0.5,
    swayRhythm: 2 + random() * 2,
  }
}

export const newGulp = (shape: Shape): Gulp => ({
  ticks: 0, beer: shape.volumeOf(START), level: START, middle: (START / 100) * DEPTH, foam: DEPTH * (1 - START / 100),
  angle: 0, flow: 0, drank: 0, shirt: 0, breath: 0, dry: 0, over: false,
})

/** How far the glass goes for that tilt, in degrees. */
export const angleFor = (glass: Glass, tilt: number) => Math.min(STEEPEST, (tilt / TILT_STEPS) * MAX_ANGLE * glass.grip)

/** Moves on by one tick. `tilt` is from 0 (let go) to TILT_STEPS. */
export function step(glass: Glass, gulp: Gulp, tilt: number) {
  if (gulp.over) return
  const { shape } = glass
  const dt = TICK_MS / 1000
  const t = ++gulp.ticks * dt
  if (gulp.letGo !== undefined) gulp.letGo += TICK_MS
  else if (tilt === 0 && gulp.drank > 0) gulp.letGo = 0

  if (gulp.letGo === undefined) gulp.angle += (angleFor(glass, tilt) - gulp.angle) * (1 - Math.exp(-dt / 0.16))
  else if (gulp.letGo > LAST_MOUTHFUL_MS) gulp.angle *= Math.exp(-dt / 0.3)

  const hand = gulp.drank > 0 ? glass.sway * Math.sin(glass.swayRhythm * t + glass.phase) : 0
  const angle = Math.max(0, gulp.angle + hand)
  gulp.middle = shape.surfaceOf(gulp.beer, angle, gulp.middle)
  const head = shape.headOf(gulp.middle, angle)
  // Over a rim, water runs with the power 1.5 of its height
  const run = head > 0 ? 1.8 * head ** 1.5 * glass.thirst * (0.75 + 0.25 * Math.sin(glass.rhythm * t)) : 0
  gulp.flow = Math.min(gulp.beer / dt, run)
  gulp.beer -= gulp.flow * dt
  gulp.drank += gulp.flow * dt
  gulp.level = shape.levelOf(gulp.beer)
  // Some of the head goes with it
  gulp.foam = Math.max(0.5, gulp.foam - gulp.flow * dt * 0.003)
  gulp.shirt += Math.max(0, gulp.flow - MOUTH) * dt

  if (gulp.drank > 0) {
    gulp.breath += TICK_MS
    gulp.dry = gulp.flow > 0 ? 0 : gulp.dry + TICK_MS
    if (gulp.breath >= BREATH_MS || gulp.dry >= DRY_MS) gulp.letGo ??= 0
  }
  gulp.over = gulp.letGo !== undefined && gulp.letGo > LAST_MOUTHFUL_MS && gulp.flow === 0
}

export function verdictOf({ level, shirt }: Gulp): Verdict {
  const offBy = Math.round((level - TARGET) * 100) / 100
  const score = Math.max(0, Math.round((100 - Math.abs(offBy) * PENALTY) * 100) / 100)
  return { score, offBy, shirt: Math.round(shirt) }
}

export type End = 'you' | 'breath' | 'dry'
/** Why the glass goes down. Ask when it starts to. `holding` is whether the player still held it. */
export const endOf = (gulp: Gulp, holding: boolean): End => (!holding ? 'you' : gulp.breath >= BREATH_MS ? 'breath' : 'dry')

/** Plays the whole gulp again. After the last tilt, the glass goes down by itself. */
export function judge(seed: number, tilts: number[], shape = 0): Verdict {
  const fine = (tilt: unknown) => Number.isInteger(tilt) && (tilt as number) >= 0 && (tilt as number) <= TILT_STEPS
  if (!Array.isArray(tilts) || !tilts.length || tilts.length > MAX_TICKS || !tilts.every(fine)) throw new Error("That gulp didn't count. Try again.")
  const glass = createGlass(seed, shape)
  const gulp = newGulp(glass.shape)
  for (const tilt of tilts) step(glass, gulp, tilt)
  if (!gulp.drank) throw new Error("You haven't had a drop yet.")
  while (!gulp.over) step(glass, gulp, 0)
  return verdictOf(gulp)
}
