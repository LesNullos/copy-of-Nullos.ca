// The simple picture, for devices that can't draw the real one in `view.ts`: the same glass and beer, as a cartoon.
import { DEPTH, TARGET, type Shape } from './sim'

/** The drawing's own size. It's scaled to the screen, and the pub fills the rest. */
const WIDTH = 360
const HEIGHT = 470
const ZOOM = 310
/** Heights go from 0 to 100, like the levels, and widths are on the same scale. */
const UNIT = 100 / DEPTH
const FOAM = 9
const SKIN = '#f3b98a'
const CREAM = '#fff1cf'
const STOUT = '#21100a'

type Point = [x: number, y: number]
type C = CanvasRenderingContext2D

export interface PovView {
  shape: Shape
  width: number
  height: number
  level: number
  /** Where the surface crosses the middle of the tipped glass, from 0 to 100. */
  middle: number
  /** Degrees. */
  angle: number
  /** From 0, held in front of you, to 1, at your lips. */
  raise: number
  /** From 0 to 1: how much is running out. */
  flow: number
  /** From 0 to 1: how much is missing your mouth. */
  spill: number
  /** From 0 to 1: how out of breath you are. */
  dizzy: number
  /** Milliseconds. */
  time: number
  calm: boolean
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t
/** The same "random" number each time. */
const noise = (i: number) => {
  const x = Math.sin(i * 127.1) * 43758.5453
  return x - Math.floor(x)
}

/** The G's line, as on the bar: x across the glass, y up from the top of its bar. */
const LETTER: Point[] = (() => {
  const k = 100 / 330
  const line: Point[] = [[19, 23]]
  const curve = (a: Point, b: Point, c: Point, d: Point) => {
    for (let i = 0; i <= 10; i++) {
      const t = i / 10
      const u = 1 - t
      line.push([0, 1].map((n) => u ** 3 * a[n]! + 3 * u * u * t * b[n]! + 3 * u * t * t * c[n]! + t ** 3 * d[n]!) as Point)
    }
  }
  curve([19, 27], [19, 52], [-19, 52], [-19, 27])
  curve([-19, -27], [-19, -52], [19, -52], [19, -27])
  line.push([19, -7.5], [-1, -7.5])
  return line.map(([x, y]) => [x * k, y * k])
})()

function hull(points: Point[]): Point[] {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const half = (list: Point[]) => {
    const out: Point[] = []
    for (const p of list) {
      while (out.length > 1) {
        const [a, b] = [out.at(-2)!, out.at(-1)!]
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break
        out.pop()
      }
      out.push(p)
    }
    return out.slice(0, -1)
  }
  return [...half(sorted), ...half(sorted.reverse())]
}

function shape(c: C, points: Point[]) {
  c.beginPath()
  for (const [x, y] of points) c.lineTo(x, y)
  c.closePath()
}

/** The pub, out of focus. It sinks as your head goes back. */
function drawPub(c: C, w: number, h: number, scale: number, look: number, time: number) {
  const sky = c.createLinearGradient(0, 0, 0, h)
  sky.addColorStop(0, '#3a1430')
  sky.addColorStop(0.55, '#7a3022')
  sky.addColorStop(1, '#3b1a12')
  c.fillStyle = sky
  c.fillRect(0, 0, w, h)
  const middle = h * 0.42 + look * 90 * scale
  const wide = Math.ceil(w / scale / 62) + 2
  // Shelves of bottles
  for (const [row, y] of [-120, -40].entries()) {
    c.fillStyle = '#00000038'
    c.fillRect(0, middle + y * scale, w, 9 * scale)
    for (let i = 0; i < wide * 2; i++) {
      const n = noise(i + row * 50)
      const x = (i * 31 + n * 8) * scale
      const tall = (30 + n * 22) * scale
      c.fillStyle = ['#5fd0b430', '#ffc23338', '#ff616130', '#70acfe30'][Math.floor(n * 4)]!
      c.beginPath()
      c.roundRect(x, middle + y * scale - tall, 17 * scale, tall, 5 * scale)
      c.roundRect(x + 5 * scale, middle + y * scale - tall - 13 * scale, 7 * scale, 16 * scale, 2 * scale)
      c.fill()
    }
  }
  // Lights, soft like your eyes are on the glass
  for (let i = 0; i < wide * 3; i++) {
    const n = noise(i + 200)
    const x = i * 27 * scale + n * 20 * scale
    const y = middle + (-200 + noise(i + 300) * 190) * scale
    const r = (9 + n * 17) * scale
    c.globalAlpha = 0.16 + 0.1 * Math.sin(time / 900 + i * 2)
    c.fillStyle = ['#ffe927', '#ffc233', '#ff9cdd', '#ffa24b'][i % 4]!
    for (const size of [1, 0.72]) {
      c.beginPath()
      c.arc(x, y, r * size, 0, Math.PI * 2)
      c.fill()
    }
  }
  c.globalAlpha = 1
  // The bar
  c.fillStyle = '#5c2c17'
  c.fillRect(0, middle + 90 * scale, w, h * 2)
  c.fillStyle = '#ffffff18'
  c.fillRect(0, middle + 90 * scale, w, 7 * scale)
}

export function drawPov(c: C, view: PovView) {
  const radiusAt = (h: number) => view.shape.radiusAt(h / UNIT) * UNIT
  const RADIUS = view.shape.lip * UNIT
  const { width, height, level, middle, raise, time } = view
  const scale = Math.min(width / WIDTH, height / HEIGHT)
  const radians = (view.angle * Math.PI) / 180
  const [cos, sin, tan] = [Math.cos(radians), Math.sin(radians), Math.tan(radians)]
  const faint = view.calm ? 0 : view.dizzy ** 2
  const look = mix(0.4, 0.42 - 0.12 * Math.min(1, view.angle / 60), raise)
  const [lookCos, lookSin] = [Math.cos(look), Math.sin(look)]
  // Where the side of the rim at your mouth is, from your eyes
  const lipY = mix(-12, -44, raise) + (view.calm ? 0 : Math.sin(time / 900) * mix(1.2, 0.3, raise))
  const lipZ = mix(112, 30, raise)
  const depthOf = (y: number, z: number) => Math.max(6, z * lookCos - y * lookSin)

  /** From the glass to the screen. `turn` 0 is the side of your mouth, and half a turn is the far side. */
  const at = (turn: number, h: number, out = 0): Point => {
    const r = radiusAt(h) + out
    const near = r * Math.cos(turn) - RADIUS
    const y = lipY + (h - 100) * cos - near * sin
    const z = lipZ - (h - 100) * sin - near * cos
    const zoom = (ZOOM * scale) / depthOf(y, z)
    return [width / 2 + r * Math.sin(turn) * zoom, height / 2 - (y * lookCos + z * lookSin) * zoom]
  }
  /** Pixels for one unit, over there. */
  const sizeAt = (turn: number, h: number) => {
    const near = radiusAt(h) * Math.cos(turn) - RADIUS
    return (ZOOM * scale) / depthOf(lipY + (h - 100) * cos - near * sin, lipZ - (h - 100) * sin - near * cos)
  }
  const TURNS = Array.from({ length: 48 }, (_, i) => (i / 48) * Math.PI * 2)
  /** How high the beer stands against the glass, on that side. */
  const beerAt = (turn: number, middle: number) => {
    let h = middle
    for (let i = 0; i < 5; i++) h = Math.max(0, Math.min(100, middle + radiusAt(h) * Math.cos(turn) * tan))
    return h
  }
  const ring = (heightAt: (turn: number) => number, out = 0) => TURNS.map((t) => at(t, heightAt(t), out))
  const rim = ring(() => 100)
  const base = ring(() => 0)
  const foam = Math.min(FOAM, level * 0.6) * mix(1, 0.3, raise)

  c.save()
  if (faint) {
    // The room sways when you need air
    c.translate(width / 2, height / 2)
    c.rotate(Math.sin(time / 420) * 0.035 * faint)
    c.scale(1 + 0.06 * faint, 1 + 0.06 * faint)
    c.translate(-width / 2, -height / 2)
  }
  drawPub(c, width, height, scale, mix(0, -0.2, raise) + raise * Math.min(1, view.angle / 60), time)
  c.lineJoin = c.lineCap = 'round'

  const tube = (points: Point[], thick: number, color: string) => {
    for (const [size, paint] of [[thick + 8 * scale, '#000'], [thick, color]] as const) {
      c.strokeStyle = paint
      c.lineWidth = size
      c.beginPath()
      for (const [x, y] of points) c.lineTo(x, y)
      c.stroke()
    }
  }
  // Your arm, and the fingers behind the glass
  const palm = at(Math.PI / 2, 36, 6)
  tube([[width / 2 + 215 * scale, height + 60 * scale], [palm[0] + 14 * scale, palm[1] + 12 * scale]], sizeAt(Math.PI / 2, 36) * 24, SKIN)
  for (const h of [22, 32, 42, 52]) {
    tube([1.5, 1.9, 2.3, 2.7, 3.05 + (h % 4) * 0.08].map((turn) => at(turn, h, 4)), sizeAt(2.4, h) * 8.5, SKIN)
  }

  // The glass
  const outline = hull([...rim, ...base])
  shape(c, outline)
  c.fillStyle = '#dcebff66'
  c.fill()

  /** The G, printed on the glass. `side` 1 is on your side, -1 is on the far side. */
  const letter = (side: 1 | -1) => {
    const place = ([x, y]: Point): Point => {
      const turn = x / radiusAt(TARGET)
      return at(side > 0 ? turn : Math.PI - turn, TARGET + y)
    }
    for (const [thick, color, more] of [[8.2, '#000', 1.8], [4.5, '#ffc233', 0]] as const) {
      c.fillStyle = c.strokeStyle = color
      c.lineWidth = 1
      for (let i = 1; i < LETTER.length; i++) {
        const [a, b] = [LETTER[i - 1]!, LETTER[i]!]
        const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
        const [dx, dy] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
        const start = i === 1 ? more : 0.5
        const end = i === LETTER.length - 1 ? more : i === LETTER.length - 2 ? thick / 2 : 0.5
        const half = thick / 2
        shape(c, [
          place([a[0] - dx * start - dy * half, a[1] - dy * start + dx * half]),
          place([b[0] + dx * end - dy * half, b[1] + dy * end + dx * half]),
          place([b[0] + dx * end + dy * half, b[1] + dy * end - dx * half]),
          place([a[0] - dx * start + dy * half, a[1] - dy * start - dx * half]),
        ])
        c.fill()
        c.stroke()
      }
    }
  }
  // One G at a time: the one in front of you, until you look into the glass
  const facing = lipZ * cos + lipY * sin > 0
  if (!facing) letter(-1)

  // Foam that stays on the far side as the beer goes down, over the G too
  c.fillStyle = CREAM
  for (let i = 0; i < 46; i++) {
    const turn = Math.PI + (noise(i) - 0.5) * 2.6
    const h = 98 - noise(i + 70) * 66
    const above = h - beerAt(turn, middle + foam)
    if (above < 0) continue
    const size = (1.6 + noise(i + 140) * 3.4) * Math.max(0.45, 1 - above / 130)
    const [x, y] = at(turn, h - Math.min(5, above * 0.12))
    const unit = sizeAt(turn, h)
    c.globalAlpha = 0.88
    c.beginPath()
    c.ellipse(x, y, size * unit, size * unit * mix(1, 0.7, raise), 0, 0, Math.PI * 2)
    c.fill()
  }
  c.globalAlpha = 1

  // The beer, then its foam
  const top = ring((t) => beerAt(t, middle + foam))
  if (level > 0) {
    shape(c, hull([...ring((t) => beerAt(t, middle)), ...base]))
    c.fillStyle = STOUT
    c.fill()
    shape(c, hull([...ring((t) => beerAt(t, middle)), ...top]))
    c.fillStyle = CREAM
    c.fill()
    shape(c, top)
    c.fillStyle = '#ffe9b8'
    c.fill()
    c.save()
    c.clip()
    // Bubbles drift to your mouth as you drink
    const unit = sizeAt(Math.PI / 2, level)
    for (let i = 0; i < 30; i++) {
      const turn = noise(i + 400) * Math.PI * 2
      const far = Math.sqrt(noise(i + 500))
      const [a, b] = [at(turn, beerAt(turn, middle + foam)), at(turn + Math.PI, beerAt(turn + Math.PI, middle + foam))]
      const t = 0.5 - far / 2
      c.fillStyle = i % 3 ? '#fff8e4' : '#e9c98f'
      c.beginPath()
      c.ellipse(mix(a[0], b[0], t), mix(a[1], b[1], t), (1 + noise(i) * 2) * unit, (0.4 + noise(i) * 0.8) * unit, 0, 0, Math.PI * 2)
      c.fill()
    }
    // Where it runs out, the dark beer shows
    if (view.flow > 0) {
      const lip = at(0, 100)
      c.fillStyle = STOUT
      c.beginPath()
      c.ellipse(lip[0], lip[1], (26 + 40 * view.flow + Math.sin(time / 60) * 3) * scale, (16 + 62 * view.flow) * scale, 0, 0, Math.PI * 2)
      c.fill()
    }
    c.restore()
  }

  // The side in front of you
  if (facing) {
    letter(1)
    tube([1.5, 1.15, 0.8, 0.5].map((turn) => at(turn, 40 + (1.5 - turn) * 8, 4)), sizeAt(0.6, 45) * 9.5, SKIN)
    c.strokeStyle = '#ffffff70'
    c.lineWidth = 5 * scale
    c.beginPath()
    for (const h of [90, 70, 50]) c.lineTo(...at(-0.95, h))
    c.stroke()
  }

  // The rim, thick and close
  c.strokeStyle = '#000'
  c.lineWidth = 4 * scale
  shape(c, outline)
  c.stroke()
  for (const [size, paint] of [[mix(8, 13, raise), '#000'], [mix(3, 6, raise), '#eef6ff']] as const) {
    c.strokeStyle = paint
    c.lineWidth = size * scale
    shape(c, rim)
    c.stroke()
  }

  // What misses your mouth
  if (view.spill > 0) {
    for (const side of [-1, 1]) {
      const from = at(side * 0.55, 100)
      const thick = (7 + 16 * view.spill) * scale
      c.fillStyle = STOUT
      c.beginPath()
      c.moveTo(from[0] - thick / 2, from[1])
      c.quadraticCurveTo(from[0] + side * 14 * scale, (from[1] + height) / 2 + Math.sin(time / 50) * 4, from[0] + side * 20 * scale - thick, height + 20)
      c.lineTo(from[0] + side * 20 * scale + thick, height + 20)
      c.quadraticCurveTo(from[0] + side * 22 * scale, (from[1] + height) / 2, from[0] + thick / 2, from[1])
      c.fill()
    }
  }
  c.restore()

  // Out of breath, it gets dark around you
  const dark = 0.25 * raise + 0.65 * view.dizzy ** 2
  const edge = c.createRadialGradient(width / 2, height / 2, Math.min(width, height) * mix(0.5, 0.22, view.dizzy), width / 2, height / 2, Math.hypot(width, height) * 0.56)
  edge.addColorStop(0, '#0000')
  edge.addColorStop(1, `rgba(0,0,0,${dark})`)
  c.fillStyle = edge
  c.fillRect(0, 0, width, height)
}
