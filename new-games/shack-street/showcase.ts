// The picture of Shack Street on the Games page: Peep rides the bull and yells into his megaphone. And Peep's card, with a street of shacks behind him.
// The site only shows the saved pictures (shack-street.webp and shack-street-moving.webp, and the card). This is what draws them.
// Everything comes back to where it started after LOOP_MS, so the moving one never jumps.
import { createAnimals } from './animals'
import { drawMouth, mouthAt } from './mouth'
import { CALLS } from './peep'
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

/** The street behind him on the card: towers of shacks. */
function drawStreet(c: C) {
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
/** The bars behind him: how high each one starts and ends, from the bottom of the picture. */
const BARS = [[40, 128, 205], [106, 170, 255], [370, 236, 326], [438, 280, 362]] as const

const HIDE = 'M14 670 C16 502 88 474 240 480 C392 474 464 502 466 670 Z'
const HEAD = 'M-34 -14 C-34 -40 34 -40 34 -14 C34 6 30 22 24 34 C18 52 -18 52 -24 34 C-30 22 -34 6 -34 -14 Z'
/** The bull up close, with Peep's glasses on. The same head as on the line of the chart, about 124 wide. */
function bullHead(c: C, fur: CanvasGradient, sunny: number, nostril: number) {
  const part = (d: string, fill: string | CanvasGradient, width = 2.6) => {
    const path = new Path2D(d)
    c.fillStyle = fill
    c.fill(path)
    c.lineWidth = width
    c.stroke(path)
  }
  c.strokeStyle = '#000'
  const horn = c.createLinearGradient(0, -60, 0, -4)
  horn.addColorStop(0, '#fffdf2')
  horn.addColorStop(0.5, '#ffedc4')
  horn.addColorStop(1, '#d9a765')
  for (const side of [-1, 1]) {
    c.save()
    c.scale(side, 1)
    part('M22 -22 C44 -20 54 -34 50 -60 C70 -42 68 -4 28 -4 Z', horn)
    c.rotate(sunny * 0.05)
    part('M30 -6 C48 -14 60 -6 62 4 C50 12 38 10 30 4 Z', '#d9822b')
    part('M37 -2 C46 -6 53 -3 56 2 C49 6 42 5 37 2 Z', '#ffb796', 0.01)
    c.restore()
  }
  part(HEAD, fur)
  // Sunlight along the edge
  c.save()
  c.clip(new Path2D(HEAD))
  c.strokeStyle = 'rgba(255,240,170,.7)'
  c.lineWidth = 8
  c.stroke(new Path2D(HEAD))
  c.restore()
  part(HEAD, 'transparent')
  part('M-15 -33 C-13 -20 -7 -25 -4 -14 C-1 -22 2 -22 4 -13 C8 -24 13 -21 15 -33 C6 -43 -6 -43 -15 -33 Z', '#8a4412')
  part('M-28 28 C-28 10 28 10 28 28 C28 52 -28 52 -28 28 Z', '#ffe2ba')
  for (const side of [-1, 1]) {
    c.save()
    c.scale(side, 1)
    // Round glasses, like his
    c.fillStyle = '#fff'
    c.beginPath()
    c.ellipse(14.5, -5, 9, 10, 0, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#000'
    c.beginPath()
    c.ellipse(12, -3, 4.4, 5.6, 0, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#fff'
    c.beginPath()
    c.arc(12 + side * 1.6, -5.5, 1.5, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = 'rgba(160,225,255,.28)'
    c.beginPath()
    c.arc(14.5, -4, 13, 0, Math.PI * 2)
    c.fill()
    c.lineWidth = 2.6
    c.stroke()
    c.beginPath()
    c.moveTo(27, -6)
    c.lineTo(34, -9)
    c.stroke()
    c.lineWidth = 4
    c.beginPath()
    c.moveTo(4, -17)
    c.lineTo(25, -23)
    c.stroke()
    c.fillStyle = '#3a1206'
    c.beginPath()
    c.ellipse(11, 25, 4.4 + nostril, 5.2 + nostril, 0, 0, Math.PI * 2)
    c.fill()
    c.restore()
  }
  c.lineWidth = 2.6
  c.beginPath()
  c.moveTo(-2.5, -6)
  c.quadraticCurveTo(0, -9, 2.5, -6)
  c.stroke()
  for (const [color, width] of [['#000', 7.5], ['#ffd21f', 4], ['#fff6b0', 1.2]] as const) {
    c.strokeStyle = color
    c.lineWidth = width
    c.stroke(new Path2D('M-7 33 C-9 47 9 47 7 33'))
  }
  c.strokeStyle = '#000'
}

/** What stands still on the tile: a street of bank towers in money green, with the light at its end. Draw it once. */
export function drawPlace(c: C) {
  const end = { x: 240, y: 430 }
  const sky = c.createLinearGradient(0, 0, 0, end.y)
  for (const [stop, color] of [[0, '#35c79a'], [0.45, '#a5ecc0'], [1, '#fff6c9']] as const) sky.addColorStop(stop, color)
  c.fillStyle = sky
  c.fillRect(0, 0, WIDE, TALL)
  shine(c, end.x, 330, 260, '255,250,205', 0.95)
  // Every tower is a wall that runs to the end of the street: `near` and `far` are how far its two edges are from the middle
  const towers = [
    [96, 66, 150, '#8fd9b6', '#d9f7dd'],
    [134, 96, 236, '#4fb892', '#c4f2cf'],
    [186, 134, 268, '#218a70', '#ffe58a'],
    [262, 186, 330, '#0d5a50', '#ffd45c'],
  ] as const
  for (const [near, far, tall, wall, glass] of towers) for (const side of [-1, 1]) {
    // Not the same on both sides
    const high = (tall * (side < 0 ? 1 : 0.9)) / far
    const spot = (u: number, v: number) => {
      // Even steps along the wall get shorter toward the end
      const out = 1 / ((1 - u) / near + u / far)
      return [end.x + side * out, end.y + out * 0.42 - v * out * (high + 0.42)] as const
    }
    const slab = (color: string, u1: number, v1: number, u2: number, v2: number) => poly(c, color, ...spot(u1, v1), ...spot(u2, v1), ...spot(u2, v2), ...spot(u1, v2))
    slab(wall, 0, 0, 1, 1)
    slab('rgba(255,255,255,.28)', 0, 0.975, 1, 1)
    const floors = Math.round(tall / 21)
    for (let row = 1; row < floors - 1; row++) for (let k = 0; k < 4; k++) {
      const lit = chance(row * 7 + k * 3 + near + side) > 0.42
      slab(lit ? glass : 'rgba(0,40,40,.28)', 0.08 + k * 0.23, (row + 0.2) / floors, 0.23 + k * 0.23, (row + 0.78) / floors)
    }
  }
  // Light from the end of the street, over the far towers
  shine(c, end.x, 380, 210, '255,250,205', 0.65)
}

/** Ticker tape: it falls once around in every loop. */
function tape(c: C, run: number) {
  for (let i = 0; i < 16; i++) {
    const fall = (run + chance(i)) % 1
    c.save()
    c.translate(18 + ((i * 131) % 444) + Math.sin((fall + chance(i + 5)) * Math.PI * 2) * 14, -20 + fall * 560)
    c.rotate(chance(i + 9) * 6 + Math.sin(fall * Math.PI * 2) * 0.9)
    box(c, ['#ffffff', '#fff3b0', '#ffd23f'][i % 3]!, -9, -3.5, 18, 7, 1)
    c.restore()
  }
}

/** One moment of the loop: Peep rides the bull and yells "BK, buy this!". `place` is what `drawPlace` drew. */
export function drawShowcase(c: C, place: CanvasImageSource, peep: CanvasImageSource, ms: number) {
  ms %= LOOP_MS
  const turn = (ms / LOOP_MS) * Math.PI * 2
  const call = CALLS.up
  /** 1 on every word, and longer on the last. */
  const shout = Math.min(1, call.words.reduce((sum, { at: from }, i) => sum + Math.exp(-(((ms - from - 110) / (i === 2 ? 190 : 85)) ** 2)), 0))
  const mouth = mouthAt(call.mouths, ms)
  const loud = mouth && mouth.down > 5 ? 0.5 + 0.5 * Math.sin(ms / 38) : 0
  /** The bull trots: two steps in every loop. */
  const step = Math.abs(Math.sin(turn))
  const snort = ((ms / LOOP_MS) * 2) % 1
  c.drawImage(place, 0, 0, WIDE, TALL)
  tape(c, ms / LOOP_MS)
  c.lineJoin = c.lineCap = 'round'

  // The price goes up when he yells
  for (const [i, [x, low, high]] of BARS.entries()) {
    const jump = shout * (10 + i * 5)
    shine(c, x, TALL - (low + high) / 2, 90, '70,255,170', 0.2 + shout * 0.3)
    for (const [color, width] of [['#000', 12], ['#5dffa6', 4]] as const) line(c, color, width, x, TALL - low + 34, x, TALL - high - jump - 24)
    c.beginPath()
    c.roundRect(x - 23, TALL - high - jump, 46, high - low + jump * 0.4, 9)
    const green = c.createLinearGradient(x - 25, 0, x + 25, 0)
    green.addColorStop(0, '#dcffe6')
    green.addColorStop(0.4, '#5dffa6')
    green.addColorStop(1, '#1fd67f')
    c.fillStyle = green
    c.fill()
    c.strokeStyle = '#000'
    c.lineWidth = 5
    c.stroke()
  }

  c.save()
  c.translate(240, TALL)
  c.rotate(Math.sin(turn) * 0.018)
  c.translate(-240, -TALL - step * 9)
  // Peep. The photo stays as it is, with the drawn mouth on top
  const size = 286
  c.save()
  c.translate(226, 516)
  c.rotate(-0.045 * shout)
  c.scale(1 + shout * 0.035, 1 + shout * 0.05)
  c.translate(-size / 2, -size)
  c.imageSmoothingQuality = 'high'
  c.drawImage(peep, 0, 0, size, size)
  if (mouth) at(c, size * 0.347, size * 0.524, (size * 0.24) / 120, () => drawMouth(c, mouth))
  c.translate(size * 0.6, size * 0.56)
  c.rotate(-0.16 + loud * 0.1)
  c.scale((size * 0.54) / 100, (size * 0.54) / 100)
  megaphone(c, loud)
  c.restore()

  // The bull carries him: its back, then its head
  const hide = c.createLinearGradient(0, 476, 0, TALL)
  hide.addColorStop(0, '#e59038')
  hide.addColorStop(0.55, '#b8651f')
  hide.addColorStop(1, '#7a3c10')
  const back = new Path2D(HIDE)
  c.fillStyle = hide
  c.fill(back)
  c.save()
  c.clip(back)
  c.strokeStyle = 'rgba(255,232,150,.75)'
  c.lineWidth = 18
  c.stroke(back)
  // The shadow of Peep, of the head, and big shoulders
  for (const [x, y, rx, ry, dark] of [[226, 480, 120, 20, 0.34], [240, 600, 128, 100, 0.3]] as const) {
    c.fillStyle = `rgba(70,25,5,${dark})`
    c.beginPath()
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    c.fill()
  }
  c.strokeStyle = 'rgba(70,25,5,.55)'
  c.lineWidth = 5
  c.stroke(new Path2D('M82 545 Q112 580 104 650 M398 545 Q368 580 376 650'))
  c.restore()
  c.strokeStyle = '#000'
  c.lineWidth = 5
  c.stroke(back)
  // It throws its head up with every shout
  const fur = c.createLinearGradient(0, -40, 0, 50)
  fur.addColorStop(0, '#ffb84a')
  fur.addColorStop(1, '#f08a22')
  at(c, 240, 568 + step * 5 - shout * 9, 1.9, () => {
    c.rotate(-Math.sin(turn) * 0.05 + shout * 0.05)
    bullHead(c, fur, shout * 4 + Math.sin(turn * 2), snort < 0.35 ? 1.2 : 0)
  })
  c.restore()

  // It snorts on every step
  if (snort < 0.7) for (const [fill, more] of [['#000', 3.5], ['#fff', 0]] as const) for (const side of [-1, 1]) for (let i = 0; i < 4; i++) {
    const out = 1 - (1 - snort / 0.7) ** 2
    const r = [15, 19, 13, 9][i]! * Math.sin(Math.min(1, snort / 0.7) * Math.PI) ** 0.7
    if (r > 1.5) dot(c, fill, 240 + side * (46 + out * (44 + [0, 20, 40, 56][i]!)), 614 + [4, -5, 5, -4][i]! * out, r + more)
  }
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
