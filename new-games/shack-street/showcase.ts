// The picture of Shack Street on the Games page: Wall Street, but made of shacks, with the real Shack as its stock exchange.
// The site only shows the saved pictures (shack-street.webp and shack-street-moving.webp). This is what draws them.
// Everything comes back to where it started after LOOP_MS, so the moving one never jumps.
import { createAnimals } from './animals'
import { CALLS, type Mouth } from './peep'
import { at, box, chance, dot, line, poly, shine, sign, stars } from './places'

type C = CanvasRenderingContext2D
export const LOOP_MS = 2160
export const WIDE = 480
export const TALL = 640
/** The end of the street. */
const END = { x: 240, y: 372 }

/** One little shack of a tower, 100 wide and 74 high, standing on (0, 0). */
function cabin(c: C, i: number) {
  const wall = ['#a4582f', '#7f3f2b', '#b9783c', '#6b4a63', '#4f6b6a', '#8f3b45'][i % 6]!
  box(c, wall, -46, -50, 92, 52)
  for (let y = -42; y < 0; y += 9) box(c, 'rgba(0,0,0,.2)', -46, y, 92, 2)
  box(c, 'rgba(0,0,0,.22)', -46, -50, 92, 9)
  poly(c, '#150a26', -60, -42, 0, -82, 60, -42, 60, -34, 0, -73, -60, -34)
  poly(c, wall, -44, -44, 0, -73, 44, -44)
  const lit = chance(i + 4) > 0.25
  for (const x of i % 2 ? [-34, 12] : [-34, -4]) {
    box(c, '#150a26', x - 3, -37, 28, 24, 2)
    box(c, lit ? '#ffd36b' : '#5a4a72', x, -34, 22, 18, 1)
    box(c, '#150a26', x + 10, -34, 2.5, 18)
  }
  if (i % 2 === 0) box(c, ['#5fd0b4', '#ff6161', '#ffe927'][i % 3]!, 27, -35, 15, 37, 2)
}

/** What stands still: draw it once. */
export function drawStreet(c: C) {
  const sky = c.createLinearGradient(0, 0, 0, END.y)
  for (const [stop, color] of [[0, '#1a0b4a'], [0.4, '#6a1f8c'], [0.72, '#f0567d'], [1, '#ffc25a']] as const) sky.addColorStop(stop, color)
  c.fillStyle = sky
  c.fillRect(0, 0, WIDE, TALL)
  stars(c, WIDE, 330, 3)
  shine(c, END.x, END.y - 60, 260, '255,226,130', 0.75)
  // The street, wet with neon
  const road = c.createLinearGradient(0, END.y, 0, TALL)
  road.addColorStop(0, '#8a3a78')
  road.addColorStop(0.35, '#341a5c')
  road.addColorStop(1, '#170b38')
  c.fillStyle = road
  c.fillRect(0, END.y - 4, WIDE, TALL)
  for (const side of [-1, 1]) poly(c, '#5d3a86', END.x + side * 96, END.y - 2, END.x + side * 330, TALL, END.x + side * 420, TALL, END.x + side * 150, END.y - 2)
  // Towers of shacks piled on shacks, the far ones first
  for (const [far, x, size, floors] of [[0.55, 128, 0.66, 3], [0.25, 172, 0.95, 4], [0, 226, 1.38, 5]] as const) for (const side of [-1, 1]) {
    const foot = END.y + 4 + (1.38 - size) * -6 + (size - 0.66) * 92
    for (let n = 0; n < floors; n++) {
      const i = n * 3 + floors * 5 + (side + 1)
      at(c, END.x + side * (x + (chance(i) - 0.5) * 16 * size), foot - n * 60 * size, size, () => {
        c.rotate((chance(i + 8) - 0.5) * 0.1)
        cabin(c, i)
      })
    }
    // Haze, more of it further away
    if (far) shine(c, END.x + side * x, foot - 90 * size, 150 * size, '255,120,130', far * 0.7)
  }
  // The steps of the exchange
  shine(c, END.x, END.y - 50, 170, '255,214,120', 0.7)
  for (let i = 0; i < 4; i++) box(c, i % 2 ? '#d9c3e8' : '#a88cc4', END.x - 102 - i * 9, END.y - 12 + i * 7, 204 + i * 18, 8, 1)
}

const STOCKS = [['PEEP', 1], ['PINT', -1], ['ROO', 1], ['WOLF', 1], ['SHAK', -1], ['GOON', 1]] as const
/** A band of lights with prices, along a line that leans. `slide` goes from 0 to 1 and back to the start. */
function ticker(c: C, x: number, y: number, lean: number, tall: number, slide: number, from: number) {
  c.save()
  c.translate(x, y)
  c.rotate(lean)
  box(c, '#000', -340, -tall / 2 - 4, 680, tall + 8)
  box(c, '#12082f', -340, -tall / 2, 680, tall)
  const each = tall * 4.1
  for (let i = -3; i < 7; i++) {
    const [name, way] = STOCKS[from + (((i % 3) + 3) % 3)]!
    const left = (i + slide * 3) * each - 130
    sign(c, name, left, 0, tall * 0.74, '#fff')
    const color = way > 0 ? '#3dffb0' : '#ff5f7e'
    const tip = left + tall * 1.35
    poly(c, color, tip - tall * 0.24, way * tall * 0.2, tip + tall * 0.24, way * tall * 0.2, tip, -way * tall * 0.26)
  }
  c.restore()
}

/** Peep's drawn mouth, the same as in PeepCall.vue: a flat cartoon on purpose, 120 wide. */
function mouth(c: C, is: Mouth) {
  if (is === 'shut') return
  const part = (d: string, fill: string, width: number) => {
    const path = new Path2D(d)
    c.fillStyle = fill
    c.fill(path)
    c.strokeStyle = '#000'
    c.lineWidth = width
    c.lineJoin = 'round'
    c.stroke(path)
  }
  if (is === 'wide') {
    part('M5 40 Q30 14 60 21 Q90 14 115 40 Q90 68 60 68 Q30 68 5 40 Z', '#ff7d8f', 5)
    part('M18 40 Q38 28 60 31 Q82 28 102 40 Q82 56 60 56 Q38 56 18 40 Z', '#fff', 4)
    part('M22 42 H98 M46 31 V55 M60 31 V56 M74 31 V55', 'transparent', 2.5)
  } else if (is === 'open') {
    part('M6 36 Q30 8 60 15 Q90 8 114 36 Q104 94 60 94 Q16 94 6 36 Z', '#ff7d8f', 5)
    part('M18 37 Q38 22 60 26 Q82 22 102 37 Q94 82 60 82 Q26 82 18 37 Z', '#5a0f1f', 4)
    part('M20 36 Q38 24 60 27 Q82 24 100 36 L95 45 H25 Z', '#fff', 3)
    part('M35 74 Q44 58 60 62 Q76 58 85 74 Q74 82 60 82 Q46 82 35 74 Z', '#ff5470', 3)
  } else {
    part('M8 42 Q20 8 60 10 Q100 8 112 42 Q100 78 60 78 Q20 78 8 42 Z', '#ff7d8f', 5)
    part('M35 44 A25 20 0 1 0 85 44 A25 20 0 1 0 35 44 Z', '#5a0f1f', 4)
    part('M42 33 Q60 26 78 33 L76 39 H44 Z', '#fff', 3)
  }
}
function megaphone(c: C, blast: number) {
  const part = (d: string, fill: string) => {
    const path = new Path2D(d)
    c.fillStyle = fill
    c.fill(path)
    c.strokeStyle = '#000'
    c.lineWidth = 5
    c.lineJoin = 'round'
    c.stroke(path)
  }
  part('M22 46 L28 74 L40 71 L35 43', '#c9c9d6')
  part('M12 32 L66 6 L78 58 L18 50 Z', '#ff6161')
  part('M12 32 L18 50 L8 50 L4 36 Z', '#fff')
  c.beginPath()
  c.ellipse(72, 32, 9, 27, -0.23, 0, Math.PI * 2)
  c.fillStyle = '#ffe927'
  c.fill()
  c.stroke()
  if (blast > 0) for (const [x1, y1, x2, y2] of [[89, 20, 99, 13], [92, 33, 106, 32], [90, 46, 101, 53]] as const) line(c, '#fff', 6, x1, y1, x1 + (x2 - x1) * (0.4 + blast), y1 + (y2 - y1) * (0.4 + blast))
}

const animals = typeof document === 'undefined' ? undefined : createAnimals()
/** One moment of the loop. `street` is what `drawStreet` drew. */
export function drawShowcase(c: C, street: CanvasImageSource, shack: CanvasImageSource, peep: CanvasImageSource, ms: number) {
  const t = (ms % LOOP_MS) / LOOP_MS
  const turn = t * Math.PI * 2
  const call = CALLS.down
  c.drawImage(street, 0, 0, WIDE, TALL)
  // Prices across the street, behind the exchange
  ticker(c, WIDE / 2, 254, -0.07, 25, t, 0)
  // The exchange is the Shack, with its flag
  line(c, '#150a26', 4, END.x - 34, END.y - 128, END.x - 34, END.y - 176)
  c.fillStyle = '#5fd0b4'
  c.beginPath()
  for (let i = 0; i <= 8; i++) c.lineTo(END.x - 32 + i * 5, END.y - 176 + Math.sin(i * 0.9 - turn * 2) * i * 0.4)
  for (let i = 8; i >= 0; i--) c.lineTo(END.x - 32 + i * 5, END.y - 154 + Math.sin(i * 0.9 - turn * 2) * i * 0.4)
  c.fill()
  sign(c, '$', END.x - 13, END.y - 165, 19, '#0d2b26')
  c.drawImage(shack, END.x - 104, END.y - 154, 208, 146)
  // More prices, in front
  ticker(c, WIDE / 2, 408, 0.05, 31, 1 - t, 3)
  // The bull and the bear, face to face
  for (const [side, who] of [[-1, 'bull'], [1, 'bear']] as const) {
    const charge = Math.max(0, Math.sin(turn * 2 + (side > 0 ? Math.PI : 0)))
    const [x, y] = [END.x + side * (178 - charge * 10), 350 - charge * 9]
    shine(c, x, y, 96, side < 0 ? '70,255,180' : '255,70,110', 0.75)
    at(c, x, y, 1, () => {
      c.rotate(-side * 0.1 - side * charge * 0.1)
      animals?.(c, who, 45)
    })
  }
  // Slips of paper and coins rain on the street
  for (let i = 0; i < 26; i++) {
    const fall = (t + chance(i)) % 1
    at(c, chance(i + 30) * WIDE + Math.sin(turn + i) * 14, -20 + fall * (TALL + 40), 0.8 + chance(i + 60) * 0.6, () => {
      const spin = Math.cos(turn * (1 + (i % 2)) + i)
      if (i % 4 === 0) {
        c.scale(Math.max(0.15, Math.abs(spin)), 1)
        dot(c, '#7c3a05', 0, 0, 10)
        dot(c, '#ffc53d', 0, 0, 8)
        sign(c, 'G', 0, 0, 12, '#8a4606')
      } else {
        c.rotate(i + Math.sin(turn + i) * 0.5)
        c.scale(1, spin)
        box(c, '#fffaf0', -7, -9, 14, 18, 1)
        for (const y of [-5, -1, 3]) box(c, i % 2 ? '#3dbb8d' : '#e2557a', -4, y, y > 2 ? 5 : 8, 1.8)
      }
    })
  }
  // Peep, yelling at BK
  const now = t * LOOP_MS
  const hop = call.words.reduce((sum, { at: from }) => sum + Math.exp(-(((now - from - 90) / 70) ** 2)), 0)
  const is = call.mouths.filter((m) => m.at <= now).at(-1)!.is
  const loud = is === 'shut' ? 0 : 0.5 + 0.5 * Math.sin(now / 38)
  const size = 318
  shine(c, 214, TALL - 150, 215, '255,232,90', 0.62)
  c.save()
  c.translate(206, TALL + 8)
  c.rotate(-0.035 * hop)
  c.scale(1 + hop * 0.03, 1 + hop * 0.045)
  c.translate(-size / 2, -size)
  c.drawImage(peep, 0, 0, size, size)
  at(c, size * 0.347, size * 0.524, (size * 0.24) / 120, () => mouth(c, is))
  c.translate(size * 0.6, size * 0.6)
  c.rotate(-0.06 + loud * 0.12)
  c.scale((size * 0.47) / 100, (size * 0.47) / 100)
  megaphone(c, loud)
  c.restore()
}

/** Peep's commemorative card, 500 by 700: what's in front, with nothing behind it. His photo stays as it is. */
export function drawCard(c: C, peep: CanvasImageSource) {
  for (const [x, who, turn] of [[92, 'bull', -0.12], [408, 'bear', 0.12]] as const) {
    at(c, x, 250, 1, () => {
      c.rotate(turn)
      animals?.(c, who, 74)
    })
  }
  c.imageSmoothingQuality = 'high'
  c.drawImage(peep, 0, 204, 500, 500)
  at(c, 292, 478, 2, () => megaphone(c, 1))
}
/** The street behind him. */
export function drawCardBack(c: C, shack: CanvasImageSource) {
  c.scale(700 / TALL, 700 / TALL)
  c.translate((500 * TALL) / 700 / 2 - WIDE / 2, 0)
  drawStreet(c)
  ticker(c, WIDE / 2, 254, -0.07, 25, 0.2, 0)
  c.drawImage(shack, END.x - 104, END.y - 154, 208, 146)
}
