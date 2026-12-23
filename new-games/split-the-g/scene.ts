// The glass back on the bar, seen from the side: where the result shows. `pov.ts` draws the drinking.
import { DEPTH, TARGET, type Shape } from './sim'

/** The drawing's own size. The page scales it to fit. */
export const WIDTH = 360
export const HEIGHT = 470

const TOP = 110
const BOTTOM = 440
const MIDDLE = WIDTH / 2
const yOf = (level: number) => BOTTOM - (level / 100) * (BOTTOM - TOP)

export const TARGET_Y = yOf(TARGET)

function glassPath(c: CanvasRenderingContext2D, shape: Shape) {
  const side = Array.from({ length: 41 }, (_, i) => [((shape.radiusAt((i / 40) * DEPTH) * (BOTTOM - TOP)) / DEPTH), yOf(i * 2.5)] as const)
  c.beginPath()
  for (const [r, y] of side) c.lineTo(MIDDLE - r, y)
  for (const [r, y] of side.reverse()) c.lineTo(MIDDLE + r, y)
  c.closePath()
}

/** Where someone's beer line ended up. */
export interface Mark {
  name: string
  level: number
  mine: boolean
  /** From 1. */
  place: number
  /** Someone else is being pointed out. */
  dim: boolean
}

/**
 * The photo finish: a line at the exact height where each person's beer ended, with their name at the side. Draw it over the
 * scene without its zoom, so the names keep their size. They stay under `top`.
 */
export function drawMarks(c: CanvasRenderingContext2D, marks: Mark[], zoom: number, top = 0) {
  const GAP = 29
  const [HIGHEST, LOWEST] = [top + 22, BOTTOM - 8]
  const heightOf = (m: Mark) => TARGET_Y + (yOf(m.level) - TARGET_Y) * zoom
  const inside = (y: number) => Math.max(HIGHEST, Math.min(LOWEST, y))
  const sorted = [...marks].sort((a, b) => b.level - a.level)
  c.lineJoin = c.lineCap = 'round'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (const side of [-1, 1]) {
    const group = sorted.filter((_, i) => i % 2 === (side < 0 ? 0 : 1))
    // Push names apart where people landed close together, then centre the group again.
    const ys = group.map((m) => inside(heightOf(m)))
    for (let i = 1; i < ys.length; i++) ys[i] = Math.max(ys[i]!, ys[i - 1]! + GAP)
    const shift = group.reduce((sum, m, i) => sum + ys[i]! - inside(heightOf(m)), 0) / (group.length || 1)
    const lift = Math.min(Math.max(shift, (ys.at(-1) ?? 0) - LOWEST), (ys[0] ?? 0) - HIGHEST)
    c.font = '900 14px -apple-system, system-ui, sans-serif'
    const tags = group.map((mark, i) => {
      const y = ys[i]! - lift
      const real = heightOf(mark)
      const at = inside(real)
      const color = mark.mine ? '#ffe927' : mark.place === 1 ? '#5fd0b4' : '#fff'
      const name = mark.name.length > 9 ? `${mark.name.slice(0, 8)}…` : mark.name
      // An arrow for who is too far off to fit
      const text = `${['🥇 ', '🥈 ', '🥉 '][mark.place - 1] ?? ''}${name}${real < at ? ' ↑' : real > at ? ' ↓' : ''}`
      const width = c.measureText(text).width + 14
      const x = side < 0 ? 5 : WIDTH - 5 - width
      return { mark, y, at, fits: real === at, color, text, width, x, edge: side < 0 ? x + width : x }
    })
    // Lines first, and past the longest name, so they never cross one
    const clear = side < 0 ? Math.max(...tags.map((t) => t.edge)) + 4 : Math.min(...tags.map((t) => t.edge)) - 4
    for (const { mark, y, at, fits, color, edge } of tags) {
      c.globalAlpha = mark.dim ? 0.3 : 1
      if (fits) {
        for (const [size, paint] of [[6, '#000'], [2.5, color]] as const) {
          c.strokeStyle = paint
          c.lineWidth = size
          c.beginPath()
          c.moveTo(edge, y)
          c.lineTo(clear, y)
          c.lineTo(clear - side * 9, at)
          c.lineTo(clear - side * 30, at)
          c.stroke()
        }
      }
    }
    for (const { mark, y, color, text, width, x } of tags) {
      c.globalAlpha = mark.dim ? 0.3 : 1
      c.fillStyle = color
      c.strokeStyle = '#000'
      c.lineWidth = 3
      c.beginPath()
      c.roundRect(x, y - 11, width, 22, 8)
      c.fill()
      c.stroke()
      c.fillStyle = '#000'
      c.fillText(text, x + width / 2, y + 1)
    }
  }
  c.globalAlpha = 1
}

export interface View {
  shape: Shape
  level: number
  /** From 1 just after it's put down to 0 when it's calm. */
  stir: number
  /** Show where the top of the G's bar was. */
  reveal: boolean
  /** Milliseconds, for the bubbles. */
  time: number
}

export function drawScene(c: CanvasRenderingContext2D, view: View) {
  const { level, stir, reveal, time } = view
  const surface = yOf(level)
  const foam = Math.min(30, level * 0.6)
  const wave = (x: number) => surface + Math.sin(x / 13 + time / 70) * 2.6 * stir + Math.sin(x / 29 - time / 110) * 2 * stir
  const surfaceLine = () => {
    c.beginPath()
    for (let x = 60; x <= WIDTH - 60; x += 6) c.lineTo(x, wave(x))
  }
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'

  // Bar top
  c.fillStyle = '#c98a4b'
  c.fillRect(-WIDTH * 10, BOTTOM, WIDTH * 21, HEIGHT)
  c.lineWidth = 5
  c.beginPath()
  c.moveTo(-WIDTH * 10, BOTTOM)
  c.lineTo(WIDTH * 11, BOTTOM)
  c.stroke()

  // Glass and beer
  glassPath(c, view.shape)
  c.fillStyle = '#ffffffb0'
  c.fill()
  c.save()
  c.clip()
  if (level > 0) {
    c.fillStyle = '#fff1cf'
    c.fillRect(0, surface - foam, WIDTH, foam + 6)
    c.fillStyle = '#21100a'
    surfaceLine()
    c.lineTo(WIDTH - 60, BOTTOM)
    c.lineTo(60, BOTTOM)
    c.fill()
    c.fillStyle = '#b98a5a'
    for (let i = 0; i < 26; i++) {
      const depth = (i * 47 + time * (0.02 + (i % 5) * 0.006)) % 330
      const y = BOTTOM - depth
      if (y < surface + 5) continue
      c.beginPath()
      c.arc(MIDDLE - 85 + ((i * 61) % 170), y, 1 + (i % 3) * 0.6, 0, Math.PI * 2)
      c.fill()
    }
  }
  c.restore()

  // The G is drawn by hand, so the top of its bar is exactly on the target on every phone, whatever fonts it has
  const g = TARGET_Y
  const THICK = 15
  const bar = g + THICK / 2
  c.save()
  c.lineCap = 'butt'
  c.lineJoin = 'miter'
  for (const [size, color, more] of [[THICK + 12, '#000', 6], [THICK, '#ffc233', 0]] as const) {
    c.strokeStyle = color
    c.lineWidth = size
    c.beginPath()
    c.moveTo(MIDDLE + 19, g - 23 + more)
    c.lineTo(MIDDLE + 19, g - 27)
    c.bezierCurveTo(MIDDLE + 19, g - 52, MIDDLE - 19, g - 52, MIDDLE - 19, g - 27)
    c.lineTo(MIDDLE - 19, g + 27)
    c.bezierCurveTo(MIDDLE - 19, g + 52, MIDDLE + 19, g + 52, MIDDLE + 19, g + 27)
    c.lineTo(MIDDLE + 19, bar)
    c.lineTo(MIDDLE - 1 - more, bar)
    c.stroke()
  }
  c.restore()

  // The beer line stays readable across the G
  if (level > 0) {
    c.save()
    glassPath(c, view.shape)
    c.clip()
    c.strokeStyle = '#fff1cf'
    c.lineWidth = 3
    surfaceLine()
    c.stroke()
    c.restore()
  }

  c.strokeStyle = '#ffffffa0'
  c.lineWidth = 7
  c.beginPath()
  c.moveTo(MIDDLE - 82, TOP + 28)
  c.quadraticCurveTo(MIDDLE - 84, TOP + 110, MIDDLE - 66, TOP + 175)
  c.stroke()

  c.strokeStyle = '#000'
  c.lineWidth = 5
  glassPath(c, view.shape)
  c.stroke()

  if (reveal) drawTarget(c)
}

/** Where the black line should have been. */
export function drawTarget(c: CanvasRenderingContext2D) {
  c.strokeStyle = '#ff6161'
  c.lineWidth = 2
  c.setLineDash([7, 6])
  c.beginPath()
  c.moveTo(MIDDLE - 125, TARGET_Y)
  c.lineTo(MIDDLE + 125, TARGET_Y)
  c.stroke()
  c.setLineDash([])
}
