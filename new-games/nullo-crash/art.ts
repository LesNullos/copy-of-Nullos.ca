// The parts of the picture that never change. Each is drawn once, and stamped from then on: that keeps slow phones smooth.

type Paint = CanvasRenderingContext2D
export interface Sprite {
  el: HTMLCanvasElement
  /** Where its own 0, 0 is. */
  x: number
  y: number
  w: number
  h: number
}

const SHARP = 3
function sprite(x: number, y: number, w: number, h: number, draw: (c: Paint) => void, sharp = SHARP): Sprite {
  const el = document.createElement('canvas')
  el.width = Math.ceil(w * sharp)
  el.height = Math.ceil(h * sharp)
  const c = el.getContext('2d')!
  c.scale(sharp, sharp)
  c.translate(-x, -y)
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  draw(c)
  return { el, x, y, w, h }
}
export function stamp(c: Paint, s: Sprite, x = 0, y = 0, scale = 1) {
  c.drawImage(s.el, x + s.x * scale, y + s.y * scale, s.w * scale, s.h * scale)
}

type Point = readonly [number, number]
function shape(c: Paint, fill: string | CanvasGradient, points: readonly Point[], line = 0) {
  c.beginPath()
  for (const [x, y] of points) c.lineTo(x, y)
  c.closePath()
  c.fillStyle = fill
  c.fill()
  if (line) {
    c.lineWidth = line
    c.stroke()
  }
}
function lines(c: Paint, color: string, width: number, ...paths: Point[][]) {
  c.save()
  c.strokeStyle = color
  c.lineWidth = width
  for (const path of paths) {
    c.beginPath()
    for (const [x, y] of path) c.lineTo(x, y)
    c.stroke()
  }
  c.restore()
}
function dot(c: Paint, fill: string, x: number, y: number, r: number, line = 0) {
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.fillStyle = fill
  c.fill()
  if (line) {
    c.lineWidth = line
    c.stroke()
  }
}
function ramp(c: Paint, x0: number, y0: number, x1: number, y1: number, ...colors: string[]) {
  const g = c.createLinearGradient(x0, y0, x1, y1)
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
  return g
}
/** The same numbers every time, so the forest looks the same on every phone. */
const fixed = (i: number) => {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5453
  return v - Math.floor(v)
}

/**
 * The real Shack, standing on the middle of its bottom, 0, 0. On the left the first part: a gable, an open deck, and a door between two
 * windows. On the right what was added later, seen along its side, with solar panels on its roof and the stovepipe
 * behind it. It stands on posts, `RAISED` above
 * the ground, with open stairs of three planks at each end of the deck.
 */
const RAISED = 26
export const shack = () =>
  sprite(-164, -205, 314, 220, (c) => {
    // Under the floor: shade, and the posts
    c.fillStyle = '#1d1a2e'
    c.fillRect(-122, -30, 248, 31)
    for (const x of [-118, -64, -10, 40, 82, 122]) {
      c.fillStyle = '#8a5630'
      c.lineWidth = 2.5
      c.fillRect(x - 4, -30, 8, 32)
      c.strokeRect(x - 4, -30, 8, 32)
    }
    c.save()
    c.translate(0, -RAISED)
    const window = (x: number, y: number, w: number, h: number) => {
      c.fillStyle = ramp(c, 0, y, 0, y + h, '#fff3b0', '#ffb93b')
      c.fillRect(x, y, w, h)
      c.lineWidth = 3
      c.strokeRect(x, y, w, h)
      lines(c, '#000', 2, [[x + w / 2, y], [x + w / 2, y + h]], [[x, y + h / 2], [x + w, y + h / 2]])
    }
    lines(c, '#000', 11, [[60, -110], [60, -150]])
    lines(c, '#8d95a5', 6, [[60, -110], [60, -150]])
    shape(c, '#6b7384', [[47, -151], [60, -163], [73, -151]], 3)
    const wood = ramp(c, 0, -80, 0, 0, '#8a4a2c', '#b06a3a')
    // Its wall and its roof go on behind the first part, so there's no gap between the two
    shape(c, wood, [[-24, -80], [128, -80], [128, 0], [-24, 0]], 3)
    lines(c, '#00000055', 2, [[-24, -20], [127, -20]], [[-24, -40], [127, -40]], [[-24, -60], [127, -60]])
    shape(c, ramp(c, 0, -124, 0, -72, '#59405f', '#3d2b4a'), [[-50, -124], [124, -124], [138, -72], [-14, -72]], 3.5)
    lines(c, '#00000066', 2, [[-34, -107], [128, -107]], [[-16, -90], [133, -90]])
    // Solar panels, lying on the roof
    const on = (x: number, y: number): Point => [x + (y + 124) * 0.2, y]
    for (let x = 6; x < 100; x += 25) {
      shape(c, ramp(c, x, -118, x + 24, -79, '#4f8fe0', '#1c3f8c'), [on(x, -118), on(x + 23, -118), on(x + 23, -79), on(x, -79)], 2.4)
      lines(c, '#a9cdf5', 1, ...[1, 2].map((k): Point[] => [on(x + (23 * k) / 3, -117), on(x + (23 * k) / 3, -80)]), ...[1, 2, 3].map((k): Point[] => [on(x + 1, -118 + (39 * k) / 4), on(x + 22, -118 + (39 * k) / 4)]))
    }
    window(26, -56, 32, 28)
    window(80, -56, 32, 28)
    // The first part, in front
    shape(c, wood, [[-120, -78], [-66, -128], [-12, -78], [-12, -8], [-120, -8]], 3)
    lines(c, '#00000055', 2, [[-119, -28], [-13, -28]], [[-119, -50], [-13, -50]], [[-119, -72], [-13, -72]], [[-96, -95], [-36, -95]])
    lines(c, '#000', 17, [[-134, -73], [-66, -137], [2, -73]])
    lines(c, '#59405f', 10.5, [[-134, -73], [-66, -137], [2, -73]])
    c.fillStyle = '#5fd0b4'
    c.fillRect(-79, -62, 26, 54)
    c.lineWidth = 3
    c.strokeRect(-79, -62, 26, 54)
    dot(c, '#ffe927', -59, -34, 2.6, 1.5)
    window(-113, -62, 24, 24)
    window(-43, -62, 24, 24)
    c.restore()
    // The stairs, seen from the side and a little from above, down to the left and down to the right. They're open: two stringers, with
    // planks across them, so what you see most is the ends of the planks
    const top = -9 - RAISED
    const deep = 4.5
    for (const [end, way] of [[-126, -1], [0, 1]] as const) {
      const stringer = (up: number, color: string) =>
        shape(c, color, [[end, top + 6 - up], [end + way * 34, 6 - up], [end + way * 27, 6 - up], [end, top + 13 - up]], 1.4)
      const planks = [1, 2, 3].map((k) => ({ from: end + way * (10 * k - 9), to: end + way * (10 * k + 3), y: top + k * 10.2 }))
      stringer(deep, '#7a4a28')
      for (const { from, to, y } of planks) shape(c, '#d9a064', [[from, y], [to, y], [to, y - deep], [from, y - deep]], 1.2)
      stringer(0, '#a5672f')
      for (const { from, to, y } of planks) shape(c, '#f2c78d', [[from, y - 0.5], [to, y - 0.5], [to, y + 2.6], [from, y + 2.6]], 1.2)
    }
    shape(c, '#c98a4f', [[-128, top], [2, top], [2, top + 10], [-128, top + 10]], 3)
  })

/**
 * What's in front of the Shack, measured from the same 0, 0. The big deck, with a long wooden table and wooden chairs. On its left the round
 * wooden spa, made at home: the pipe of its stove is on the side of the house.
 */
export const SPA = { x: -96, y: 22, pipe: { x: -84, y: -62 } }
export const yard = () =>
  sprite(-145, -75, 290, 150, (c) => {
    const board = '#c98a4f'
    const dark = '#8a5630'
    // The deck, seen a little from above
    for (const x of [-34, 20, 74, 124]) {
      c.fillStyle = dark
      c.lineWidth = 2.5
      c.fillRect(x - 4, 50, 8, 15)
      c.strokeRect(x - 4, 50, 8, 15)
    }
    shape(c, board, [[-38, 12], [124, 12], [136, 48], [-46, 48]], 3)
    lines(c, '#00000045', 1.6, [[-40, 20], [126, 20]], [[-42, 28], [129, 28]], [[-44, 38], [132, 38]])
    shape(c, dark, [[-46, 48], [136, 48], [136, 56], [-46, 56]], 3)
    const chair = (x: number, y: number, back: boolean) => {
      c.fillStyle = back ? '#a86c39' : '#b97a42'
      c.lineWidth = 2.2
      if (back) {
        // On the far side: only the back sticks out above the table
        c.fillRect(x - 7, y - 26, 14, 20)
        c.strokeRect(x - 7, y - 26, 14, 20)
        lines(c, '#000', 1.6, [[x - 2.3, y - 25], [x - 2.3, y - 7]], [[x + 2.3, y - 25], [x + 2.3, y - 7]])
        return
      }
      lines(c, '#000', 3.6, [[x - 7, y - 8], [x - 8, y + 4]], [[x + 7, y - 8], [x + 8, y + 4]])
      c.fillRect(x - 9, y - 27, 18, 19)
      c.strokeRect(x - 9, y - 27, 18, 19)
      lines(c, '#000', 1.6, [[x - 3, y - 26], [x - 3, y - 9]], [[x + 3, y - 26], [x + 3, y - 9]])
    }
    for (const x of [-4, 26, 56, 86]) chair(x, 22, true)
    // The table
    for (const x of [-18, 104]) lines(c, '#000', 7, [[x, 18], [x, 37]])
    for (const x of [-18, 104]) lines(c, dark, 3, [[x, 18], [x, 37]])
    shape(c, '#e0a565', [[-22, 8], [108, 8], [116, 20], [-30, 20]], 2.6)
    lines(c, '#00000040', 1.5, [[-26, 14], [112, 14]])
    shape(c, dark, [[-30, 20], [116, 20], [116, 24], [-30, 24]], 2.2)
    for (const x of [6, 43, 80]) chair(x, 44, false)
    // The spa. Its pipe first: it's behind, closest to the house
    const { x, y, pipe } = SPA
    lines(c, '#000', 10, [[pipe.x, y], [pipe.x, pipe.y]])
    lines(c, '#8d95a5', 5.5, [[pipe.x, y], [pipe.x, pipe.y]])
    shape(c, '#6b7384', [[pipe.x - 11, pipe.y], [pipe.x, pipe.y - 10], [pipe.x + 11, pipe.y]], 2.5)
    const [rx, ry, deep] = [40, 13, 34]
    c.beginPath()
    c.moveTo(x - rx, y)
    c.lineTo(x - rx + 2, y + deep)
    c.quadraticCurveTo(x, y + deep + ry * 1.7, x + rx - 2, y + deep)
    c.lineTo(x + rx, y)
    c.closePath()
    c.fillStyle = ramp(c, x - rx, 0, x + rx, 0, '#8f4f26', '#d9914f', '#e0a05c', '#8a4a24')
    c.fill()
    c.lineWidth = 3
    c.stroke()
    for (let k = -3; k <= 3; k++) {
      const px = x + Math.sin(k * 0.42) * rx
      const low = ry * Math.cos(k * 0.42)
      lines(c, '#4a230c', 1.8, [[px, y + low], [px, y + deep + low * 0.8]])
    }
    for (const [color, width] of [['#000', 6.5], ['#9aa4b5', 3.2]] as const) {
      c.strokeStyle = color
      c.lineWidth = width
      c.beginPath()
      c.moveTo(x - rx + 1, y + 17)
      c.quadraticCurveTo(x, y + 17 + ry * 1.8, x + rx - 1, y + 17)
      c.stroke()
    }
    c.strokeStyle = '#000'
    c.beginPath()
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    c.fillStyle = '#e0a565'
    c.fill()
    c.lineWidth = 3
    c.stroke()
    c.beginPath()
    c.ellipse(x, y + 1, rx - 7, ry - 4, 0, 0, Math.PI * 2)
    c.fillStyle = '#5cc4d8'
    c.fill()
    c.lineWidth = 2
    c.stroke()
    lines(c, '#d9fbff', 2, [[x - 18, y], [x - 6, y + 2]], [[x + 6, y - 1], [x + 17, y + 1]])
  })

/** The rocks of the shore, down to the water at 0. */
export const shore = (w: number, deep: number, big: boolean) =>
  sprite(0, -deep - 14, w, deep + 34, (c) => {
    shape(c, '#6d6785', [[-5, -deep], [w + 5, -deep], [w + 5, 4], [-5, 4]])
    const rocks: { x: number; y: number; r: number; tint: number }[] = []
    for (let row = 0; row * 7 < deep + 8; row++) {
      const near = Math.min(1, (row * 7) / deep)
      const r = (5 + near * 9) * (big ? 1.5 : 1)
      for (let i = -1; i * r * 2.1 < w + 30; i++) {
        const n = row * 97 + i
        rocks.push({ x: i * r * 2.1 + fixed(n) * r * 1.6, y: -deep + row * 7 + fixed(n + 7) * 5, r: r * (0.62 + fixed(n + 3) * 0.6), tint: Math.floor(fixed(n + 5) * 4) })
      }
    }
    for (const { x, y, r, tint } of rocks) {
      const points = Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.3
        const far = r * (0.84 + fixed(i + x) * 0.3)
        return [x + Math.cos(a) * far * 1.15, y + Math.sin(a) * far * 0.72] as Point
      })
      shape(c, ['#8d87a2', '#a59db3', '#77718f', '#bcafb8'][tint]!, points, r > 8 ? 2.2 : 1.5)
      lines(c, '#ffffff55', r * 0.16, [[x - r * 0.55, y - r * 0.28], [x + r * 0.1, y - r * 0.42]])
    }
  }, 2)

function pine(c: Paint, x: number, y: number, h: number, dark: string, light?: string) {
  const w = h * 0.4
  c.fillStyle = dark
  c.fillRect(x - h * 0.03, y - h * 0.12, h * 0.06, h * 0.14)
  for (let i = 0; i < 4; i++) {
    const top = y - h + i * h * 0.19
    const half = (w * (0.42 + i * 0.2)) / 2 + 2
    const low = top + h * 0.33
    shape(c, dark, [[x, top], [x + half, low], [x + half * 0.4, low - h * 0.03], [x, low + h * 0.015], [x - half * 0.4, low - h * 0.03], [x - half, low]])
    if (light) shape(c, light, [[x, top + 3], [x - half * 0.86, low - 2], [x - half * 0.4, low - h * 0.045]])
  }
}
/** Rows of trees, as wide as the screen. They stand on 0. */
export const forest = (w: number, tall: number, gap: number, dark: string, light: string | undefined, seed: number) =>
  sprite(0, -tall * 1.25, w, tall * 1.25 + 4, (c) => {
    for (let i = -1; i * gap < w + gap; i++) {
      pine(c, i * gap + fixed(i + seed) * gap * 0.6, 3, tall * (0.62 + fixed(i * 3 + seed) * 0.55), dark, light)
    }
  }, 2)
export const mountains = (w: number, tall: number, color: string, snow: string, seed: number) =>
  sprite(0, -tall, w, tall + 4, (c) => {
    for (let i = 0; i * 130 < w + 260; i++) {
      const x = i * 130 - 60 + fixed(i + seed) * 60
      const h = tall * (0.5 + fixed(i * 5 + seed) * 0.46)
      const half = h * 1.35
      shape(c, color, [[x - half, 4], [x, -h], [x + half, 4]])
      shape(c, snow, [[x - half * 0.22, -h * 0.78], [x, -h], [x + half * 0.22, -h * 0.78], [x + half * 0.09, -h * 0.71], [x, -h * 0.8], [x - half * 0.1, -h * 0.7]])
    }
  }, 2)

export const cloud = (light: string, dark: string, seed: number) =>
  sprite(-110, -62, 220, 92, (c) => {
    const puffs = Array.from({ length: 9 }, (_, i) => {
      const t = i / 8
      return [-84 + t * 168, -Math.sin(t * Math.PI) * 20 + fixed(i + seed) * 8, 15 + Math.sin(t * Math.PI) * 18 + fixed(i * 2 + seed) * 5] as const
    })
    for (const [x, y, r] of puffs) dot(c, dark, x, y + 4, r)
    for (const [x, y, r] of puffs) dot(c, light, x - 1, y - 3, r * 0.9)
  }, 2)

/** Where things are on the rocket. 0, 0 is the middle of its rim. */
export const RIM = 62
const FOOT = 42
const DEEP = 88
export const HULL = { half: 66, top: -4, bottom: DEEP + 6 }
export const NOZZLES = [
  { x: 0, y: 112, size: 1 },
  { x: -68, y: 92, size: 0.62 },
  { x: 68, y: 92, size: 0.62 },
] as const

/** The wooden tub. */
export const hull = () =>
  sprite(-HULL.half, HULL.top, HULL.half * 2, HULL.bottom - HULL.top, (c) => {
    const outline = () => {
      c.beginPath()
      c.moveTo(-RIM, 0)
      c.quadraticCurveTo(0, 17, RIM, 0)
      c.quadraticCurveTo(RIM, 50, FOOT, DEEP)
      c.quadraticCurveTo(0, DEEP + 9, -FOOT, DEEP)
      c.quadraticCurveTo(-RIM, 50, -RIM, 0)
      c.closePath()
    }
    outline()
    c.fillStyle = ramp(c, -RIM, 0, RIM, 0, '#8f4f26', '#d9914f', '#e8a662', '#b86c35', '#7c4220')
    c.fill()
    c.save()
    c.clip()
    for (let i = -3; i <= 3; i++) lines(c, '#4a230c', 2, [[i * 17.5, 0], [i * 17, 45], [i * 12, 100]])
    for (let i = 0; i < 16; i++) {
      const x = (fixed(i) - 0.5) * 110
      const y = 14 + fixed(i + 40) * 70
      lines(c, '#4a230c55', 1.2, [[x, y], [x * 0.98, y + 9 + fixed(i + 9) * 9]])
    }
    for (const y of [21, 74]) {
      for (const [color, width] of [['#000', 13], ['#9aa4b5', 8], ['#dfe6f0', 2]] as const) {
        c.strokeStyle = color
        c.lineWidth = width
        c.beginPath()
        c.moveTo(-70, y - (width === 2 ? 2 : 0))
        c.quadraticCurveTo(0, y + 15 - (width === 2 ? 2 : 0), 70, y - (width === 2 ? 2 : 0))
        c.stroke()
      }
    }
    c.restore()
    // Painted by hand, on a board held by tape
    c.save()
    c.translate(0, 53)
    c.rotate(-0.045)
    c.fillStyle = '#ffe927'
    c.lineWidth = 3
    c.beginPath()
    c.roundRect(-42, -13, 84, 26, 3)
    c.fill()
    c.stroke()
    c.fillStyle = '#000'
    c.font = '25px tusker-7600, Impact, sans-serif'
    c.textAlign = 'center'
    c.fillText('BRAND', 0, 9.5, 66)
    c.fillStyle = '#c9d0dc'
    for (const side of [-1, 1]) {
      c.save()
      c.translate(side * 40, -side * 12)
      c.rotate(0.75)
      c.fillRect(-8, -3, 16, 6)
      c.restore()
    }
    c.restore()
    outline()
    c.lineWidth = 3.5
    c.stroke()
  })

/** Behind Brand: the inside of the tub, the fins, the tanks and the big nozzle. */
export const tub = () =>
  sprite(-RIM - 4, -14, RIM * 2 + 8, 30, (c) => {
    c.beginPath()
    c.ellipse(0, 0, RIM, 11, 0, 0, Math.PI * 2)
    c.fillStyle = '#3a1c0c'
    c.fill()
    c.lineWidth = 3.5
    c.stroke()
  })
export const fin = () =>
  sprite(-4, -4, 62, 84, (c) => {
    shape(c, ramp(c, 0, 0, 50, 0, '#ff6161', '#c93444'), [[0, 0], [38, 34], [52, 76], [30, 66], [0, 56]], 3.5)
    lines(c, '#00000040', 2.5, [[9, 12], [9, 56]], [[19, 22], [19, 60]], [[29, 31], [29, 64]])
  })
export const tank = () =>
  sprite(-18, -34, 36, 74, (c) => {
    c.fillStyle = '#6b7384'
    c.lineWidth = 3
    c.fillRect(-7, -31, 14, 10)
    c.strokeRect(-7, -31, 14, 10)
    c.fillRect(-8, 24, 16, 13)
    c.strokeRect(-8, 24, 16, 13)
    c.fillStyle = ramp(c, -15, 0, 15, 0, '#cfd6e2', '#ffffff', '#a9b3c4')
    c.beginPath()
    c.roundRect(-15, -23, 30, 50, 12)
    c.fill()
    c.stroke()
    c.fillStyle = '#ff6161'
    c.fillRect(-13.5, -3, 27, 9)
    c.lineWidth = 2
    c.strokeRect(-13.5, -3, 27, 9)
  })
export const nozzle = () =>
  sprite(-26, -4, 52, 30, (c) => {
    shape(c, ramp(c, -20, 0, 20, 0, '#59606f', '#c3cad6', '#454b58'), [[-13, 0], [13, 0], [22, 22], [-22, 22]], 3.5)
    lines(c, '#00000060', 2, [[-16, 9], [16, 9]])
  })
/** What stays around him after the bang: the top of the tub, broken off. */
export const collar = (whole: Sprite) =>
  sprite(-HULL.half, HULL.top, HULL.half * 2, 50, (c) => {
    const teeth: Point[] = [[-60, 26], [-50, 40], [-43, 31], [-30, 43], [-20, 34], [-8, 46], [3, 36], [15, 45], [25, 33], [37, 42], [46, 30], [54, 38], [60, 24]]
    c.save()
    c.beginPath()
    c.moveTo(-70, -10)
    for (const [x, y] of teeth) c.lineTo(x, y)
    c.lineTo(70, -10)
    c.closePath()
    c.clip()
    stamp(c, whole)
    c.restore()
    lines(c, '#000', 3, teeth)
  })

/** The tarp that saves him, hanging from 0, 0. */
export const chute = (colors: string[], half = 88) =>
  sprite(-half - 4, -half * 0.86, half * 2 + 8, half * 0.98, (c) => {
    const high = half * 0.8
    const n = colors.length
    const at = (i: number) => -half + (i * 2 * half) / n
    for (let i = 0; i < n; i++) {
      const [a, b] = [at(i), at(i + 1)]
      c.beginPath()
      c.moveTo(a, 0)
      c.quadraticCurveTo(a * 1.02, -high * 0.86, 0, -high)
      c.quadraticCurveTo(b * 1.02, -high * 0.86, b, 0)
      c.quadraticCurveTo((a + b) / 2, -half * 0.13, a, 0)
      c.fillStyle = colors[i]!
      c.fill()
      c.lineWidth = half > 50 ? 3 : 2.5
      c.stroke()
    }
  })

/** His cut-out photo, as it is on his card. */
export function photo(picture: CanvasImageSource, w: number, h: number): Sprite {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  el.getContext('2d')!.drawImage(picture, 0, 0, w, h)
  return { el, x: 0, y: 0, w, h }
}

/** Where he's going. Drawn fresh each time, because it grows from a dot to the ground under his feet. */
const CRATERS = [
  [-0.38, -0.34, 0.2], [0.25, -0.5, 0.12], [0.4, 0.08, 0.23], [-0.1, 0.22, 0.13], [-0.52, 0.27, 0.11], [0.1, 0.62, 0.17], [-0.3, 0.68, 0.08], [0.66, -0.28, 0.08],
  [-0.2, -0.925, 0.028], [0.07, -0.95, 0.02], [0.24, -0.9, 0.034], [-0.07, -0.88, 0.036], [-0.36, -0.86, 0.034], [0.15, -0.83, 0.024], [0.4, -0.82, 0.03],
] as const
export function moon(c: Paint, x: number, y: number, r: number) {
  c.save()
  c.translate(x, y)
  const g = c.createRadialGradient(-r * 0.4, -r * 0.45, r * 0.1, 0, 0, r)
  g.addColorStop(0, '#fffbe8')
  g.addColorStop(0.6, '#dcdeea')
  g.addColorStop(1, '#a3a6c4')
  c.strokeStyle = '#000'
  dot(c, '#dcdeea', 0, 0, r, Math.min(4, r * 0.12) * 2)
  c.fillStyle = g
  c.fill()
  for (const [cx, cy, size] of CRATERS) {
    // Seen from the side near the edge, so flatter there
    const flat = Math.max(0.3, 1 - Math.hypot(cx, cy) * 0.75)
    for (const [color, part, off] of [['#8c8fae', 1, 0], ['#bcbfd3', 0.84, 0.14]] as const) {
      c.beginPath()
      c.ellipse(cx * r, (cy + size * off * flat) * r, size * r * part, size * r * part * flat, 0, 0, Math.PI * 2)
      c.fillStyle = color
      c.fill()
    }
  }
  c.restore()
}
/** Home, seen from up there. */
export const earth = () =>
  sprite(-46, -46, 92, 92, (c) => {
    dot(c, '#3f8fd8', 0, 0, 40)
    c.save()
    c.clip()
    for (const [x, y, w, h] of [[-16, -14, 17, 13], [-6, 14, 9, 15], [22, -6, 12, 19], [2, -36, 20, 6]] as const) {
      c.beginPath()
      c.ellipse(x, y, w, h, 0.4, 0, Math.PI * 2)
      c.fillStyle = '#5fd0b4'
      c.fill()
    }
    c.fillStyle = '#ffffffcc'
    c.fillRect(-34, -4, 30, 5)
    c.fillRect(4, 20, 28, 5)
    dot(c, '#06102e55', 26, 22, 44)
    c.restore()
    c.lineWidth = 3
    c.beginPath()
    c.arc(0, 0, 40, 0, Math.PI * 2)
    c.stroke()
  })
export const station = () =>
  sprite(-95, -45, 190, 90, (c) => {
    lines(c, '#000', 9, [[-82, 0], [82, 0]])
    lines(c, '#c3cad6', 4, [[-82, 0], [82, 0]])
    for (const x of [-84, -52, 32, 64]) {
      c.fillStyle = '#2f57b0'
      c.lineWidth = 3
      c.fillRect(x, -36, 20, 72)
      c.strokeRect(x, -36, 20, 72)
      lines(c, '#8fb4ff', 1.5, [[x + 10, -35], [x + 10, 35]], [[x, -12], [x + 20, -12]], [[x, 12], [x + 20, 12]])
    }
    c.fillStyle = ramp(c, 0, -14, 0, 14, '#fff', '#aab3c4')
    c.beginPath()
    c.roundRect(-25, -14, 50, 28, 10)
    c.fill()
    c.lineWidth = 3
    c.stroke()
    for (const x of [-13, 0, 13]) dot(c, '#ffd75e', x, 0, 3.6, 1.8)
  }, 2)
export const rock = (seed: number) =>
  sprite(-34, -34, 68, 68, (c) => {
    const points = Array.from({ length: 9 }, (_, i) => {
      const a = (i / 9) * Math.PI * 2
      const r = 21 + fixed(i + seed) * 10
      return [Math.cos(a) * r, Math.sin(a) * r * 0.85] as Point
    })
    shape(c, ramp(c, -20, -20, 20, 24, '#b39a94', '#5f4a5c'), points, 3)
    dot(c, '#00000033', -7, -5, 6)
    dot(c, '#00000033', 9, 7, 4)
  }, 2)
export const comet = () =>
  sprite(-24, -150, 200, 176, (c) => {
    c.fillStyle = ramp(c, 0, 0, 150, -126, '#8fe3ffee', '#8fe3ff00')
    c.beginPath()
    c.moveTo(-9, -14)
    c.lineTo(160, -146)
    c.lineTo(14, 10)
    c.fill()
    dot(c, '#e8fbff', 0, 0, 15, 3)
    dot(c, '#9fd8ef', 4, 4, 6)
  }, 2)
/** Planted next to him once he's landed. */
export const flag = () =>
  sprite(-8, -134, 92, 140, (c) => {
    lines(c, '#000', 8, [[0, 2], [0, -126]])
    lines(c, '#dfe6f0', 3.5, [[0, 2], [0, -126]])
    c.beginPath()
    c.moveTo(2, -126)
    c.quadraticCurveTo(24, -136, 42, -126)
    c.quadraticCurveTo(60, -117, 78, -125)
    c.lineTo(78, -80)
    c.quadraticCurveTo(60, -72, 42, -81)
    c.quadraticCurveTo(24, -91, 2, -81)
    c.closePath()
    c.fillStyle = '#ff9cdd'
    c.fill()
    c.lineWidth = 3
    c.stroke()
    c.fillStyle = '#000'
    c.font = '20px tusker-7600, Impact, sans-serif'
    c.textAlign = 'center'
    c.fillText('NULLOS', 40, -96, 62)
  })
/** For who gets to the Moon. */
export const trophy = () =>
  sprite(-95, -110, 190, 225, (c) => {
    const gold = ramp(c, -60, 0, 60, 0, '#ffe27a', '#fff6c9', '#ffc233', '#d98a14')
    for (const side of [-1, 1]) {
      for (const [color, width] of [['#000', 17], ['#ffc233', 10]] as const) {
        c.strokeStyle = color
        c.lineWidth = width
        c.beginPath()
        c.moveTo(side * 52, -78)
        c.bezierCurveTo(side * 100, -84, side * 92, -14, side * 34, -8)
        c.stroke()
      }
    }
    c.strokeStyle = '#000'
    c.beginPath()
    c.moveTo(-60, -98)
    c.lineTo(60, -98)
    c.bezierCurveTo(58, -20, 40, 18, 11, 24)
    c.lineTo(13, 58)
    c.lineTo(-13, 58)
    c.lineTo(-11, 24)
    c.bezierCurveTo(-40, 18, -58, -20, -60, -98)
    c.closePath()
    c.fillStyle = gold
    c.fill()
    c.lineWidth = 4
    c.stroke()
    shape(c, gold, [[-34, 58], [34, 58], [42, 82], [-42, 82]], 4)
    shape(c, '#4a230c', [[-50, 82], [50, 82], [54, 108], [-54, 108]], 4)
    c.fillStyle = '#000'
    c.font = '50px tusker-7600, Impact, sans-serif'
    c.textAlign = 'center'
    c.fillText('50x', 0, -28, 84)
  }, 2)
export const plane = () =>
  sprite(-75, -36, 150, 66, (c) => {
    shape(c, '#c93444', [[44, -8], [66, -34], [72, -32], [66, -2]], 3)
    c.beginPath()
    c.moveTo(-70, 2)
    c.quadraticCurveTo(-62, -13, -38, -13)
    c.lineTo(50, -11)
    c.quadraticCurveTo(70, -8, 70, -3)
    c.quadraticCurveTo(50, 12, 20, 13)
    c.lineTo(-44, 13)
    c.quadraticCurveTo(-64, 12, -70, 2)
    c.fillStyle = '#eef2f8'
    c.fill()
    c.lineWidth = 3
    c.stroke()
    for (let i = 0; i < 8; i++) dot(c, '#ffd75e', -40 + i * 11, -3, 3, 1.5)
    shape(c, '#9aa4b5', [[-14, 4], [14, 4], [36, 26], [22, 26]], 3)
  }, 2)
export const goose = (up: boolean) =>
  sprite(-24, -20, 48, 38, (c) => {
    c.beginPath()
    c.ellipse(4, 0, 13, 5.5, 0, 0, Math.PI * 2)
    c.fillStyle = '#6b4a35'
    c.fill()
    lines(c, '#1c1720', 4, [[-7, -1], [-18, -4]])
    dot(c, '#1c1720', -19, -4, 3.2)
    dot(c, '#fff', -17, -2.6, 1.4)
    shape(c, '#3f2c26', up ? [[-3, -1], [12, -18], [10, 0]] : [[-3, 0], [13, 15], [10, -1]])
  }, 2)
/** One strip of the northern lights, stretched to any height. */
export const curtain = () =>
  sprite(0, 0, 4, 128, (c) => {
    c.fillStyle = ramp(c, 0, 0, 0, 128, '#c891f300', '#c891f355', '#5fd0b4aa', '#8affc9ee', '#8affc900')
    c.fillRect(0, 0, 4, 128)
  }, 1)
