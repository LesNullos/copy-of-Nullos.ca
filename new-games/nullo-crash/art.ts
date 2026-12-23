// The parts of the picture that never change. Each is drawn once, and stamped from then on: that keeps slow phones smooth.

export type Paint = CanvasRenderingContext2D
export interface Sprite {
  el: HTMLCanvasElement
  /** Where its own 0, 0 is. */
  x: number
  y: number
  w: number
  h: number
}

const SHARP = 3
/** The colour of outlines. Black says: you can touch this. */
let ink = '#000'
/** Draws scenery: with only a hint of an outline, so the rocket and the friends stand out. */
export function soft<T>(draw: () => T): T {
  ink = '#1d14321f'
  try {
    return draw()
  } finally {
    ink = '#000'
  }
}
/** Bars and slats of the scenery: these are lines, not outlines. */
const SLAT = '#6b3f2a'
export function sprite(x: number, y: number, w: number, h: number, draw: (c: Paint) => void, sharp = SHARP): Sprite {
  const el = document.createElement('canvas')
  el.width = Math.ceil(w * sharp)
  el.height = Math.ceil(h * sharp)
  const c = el.getContext('2d')!
  c.scale(sharp, sharp)
  c.translate(-x, -y)
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = ink
  draw(c)
  return { el, x, y, w, h }
}
export function stamp(c: Paint, s: Sprite, x = 0, y = 0, scale = 1) {
  c.drawImage(s.el, x + s.x * scale, y + s.y * scale, s.w * scale, s.h * scale)
}

export type Point = readonly [number, number]
export function shape(c: Paint, fill: string | CanvasGradient, points: readonly Point[], line = 0) {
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
export function lines(c: Paint, color: string, width: number, ...paths: Point[][]) {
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
export function dot(c: Paint, fill: string, x: number, y: number, r: number, line = 0) {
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
export const fixed = (i: number) => {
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
      lines(c, SLAT, 2, [[x + w / 2, y], [x + w / 2, y + h]], [[x, y + h / 2], [x + w, y + h / 2]])
    }
    lines(c, ink, 11, [[60, -110], [60, -150]])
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
    lines(c, ink, 17, [[-134, -73], [-66, -137], [2, -73]])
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
 * What's in front of the Shack, measured from the same 0, 0. A low deck with a long wooden table and
 * wooden chairs. On its left, on the grass, the round wooden spa, made at home, with the pipe of its stove on the side of the house. The front
 * of the deck goes on a little to the left, to get in the spa.
 */
export const SPA = { x: -110, y: 15, pipe: { x: -96, y: -58 } }
export const yard = () =>
  sprite(-170, -74, 285, 156, (c) => {
    const board = '#c98a4f'
    const dark = '#8a5630'
    // The deck, seen a little from above
    for (const x of [-50, 0, 50, 96]) {
      c.fillStyle = dark
      c.lineWidth = 2.5
      c.fillRect(x - 4, 62, 8, 15)
      c.strokeRect(x - 4, 62, 8, 15)
    }
    shape(c, board, [[-54, 22], [96, 22], [106, 60], [-60, 60]], 3)
    lines(c, '#00000045', 1.6, [[-55, 30], [98, 30]], [[-57, 39], [101, 39]], [[-58, 49], [103, 49]])
    shape(c, dark, [[-60, 60], [106, 60], [106, 68], [-60, 68]], 3)
    c.save()
    c.translate(-17, 15)
    c.scale(0.85, 0.85)
    const chair = (x: number, y: number, back: boolean) => {
      c.fillStyle = back ? '#a86c39' : '#b97a42'
      c.lineWidth = 2.2
      if (back) {
        // On the far side: only the back sticks out above the table
        c.fillRect(x - 7, y - 26, 14, 20)
        c.strokeRect(x - 7, y - 26, 14, 20)
        lines(c, SLAT, 1.6, [[x - 2.3, y - 25], [x - 2.3, y - 7]], [[x + 2.3, y - 25], [x + 2.3, y - 7]])
        return
      }
      lines(c, SLAT, 3.6, [[x - 7, y - 8], [x - 8, y + 4]], [[x + 7, y - 8], [x + 8, y + 4]])
      c.fillRect(x - 9, y - 27, 18, 19)
      c.strokeRect(x - 9, y - 27, 18, 19)
      lines(c, SLAT, 1.6, [[x - 3, y - 26], [x - 3, y - 9]], [[x + 3, y - 26], [x + 3, y - 9]])
    }
    for (const x of [-4, 26, 56, 86]) chair(x, 22, true)
    // The table
    for (const x of [-18, 104]) lines(c, ink, 7, [[x, 18], [x, 37]])
    for (const x of [-18, 104]) lines(c, dark, 3, [[x, 18], [x, 37]])
    shape(c, '#e0a565', [[-22, 8], [108, 8], [116, 20], [-30, 20]], 2.6)
    lines(c, '#00000040', 1.5, [[-26, 14], [112, 14]])
    shape(c, dark, [[-30, 20], [116, 20], [116, 24], [-30, 24]], 2.2)
    for (const x of [6, 43, 80]) chair(x, 44, false)
    c.restore()
    // The spa. Its pipe first: it's behind, closest to the house
    const { x, y, pipe } = SPA
    lines(c, ink, 10, [[pipe.x, y], [pipe.x, pipe.y]])
    lines(c, '#8d95a5', 5.5, [[pipe.x, y], [pipe.x, pipe.y]])
    shape(c, '#6b7384', [[pipe.x - 11, pipe.y], [pipe.x, pipe.y - 10], [pipe.x + 11, pipe.y]], 2.5)
    const [rx, ry, deep] = [45, 13, 30]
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
    for (const [color, width] of [[ink, 6.5], ['#9aa4b5', 3.2]] as const) {
      c.strokeStyle = color
      c.lineWidth = width
      c.beginPath()
      c.moveTo(x - rx + 1, y + 17)
      c.quadraticCurveTo(x, y + 17 + ry * 1.8, x + rx - 1, y + 17)
      c.stroke()
    }
    c.strokeStyle = ink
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
    // The way to the spa: the front of the deck, a bit longer, in front of it
    for (const px of [-114, -84]) {
      c.fillStyle = dark
      c.lineWidth = 2.5
      c.fillRect(px - 4, 62, 8, 15)
      c.strokeRect(px - 4, 62, 8, 15)
    }
    shape(c, board, [[-119, 48], [-50, 48], [-50, 60], [-122, 60]])
    shape(c, dark, [[-122, 60], [-50, 60], [-50, 68], [-122, 68]])
    lines(c, '#00000045', 1.6, [[-119, 54], [-50, 54]])
    lines(c, ink, 3, [[-58, 48], [-119, 48], [-122, 60], [-122, 68], [-50, 68]], [[-122, 60], [-50, 60]])
  })

/** Grass and wild herbs, from the Shack at 0 down to the rocks. */
export const herbs = (w: number, deep: number, big: boolean) =>
  sprite(0, -16, w, deep + 20, (c) => {
    const tufts = Array.from({ length: Math.round((w * deep) / (big ? 420 : 190)) }, (_, i) => ({ x: fixed(i + 801) * w, y: fixed(i + 1907) * deep, i }))
    tufts.sort((a, b) => a.y - b.y)
    for (const { x, y, i } of tufts) {
      const r = (3.5 + (y / deep) * 4.5) * (big ? 1.5 : 1) * (0.7 + fixed(i + 33) * 0.6)
      const color = ['#438a63', '#3a7c5b', '#549766', '#2c6350'][i % 4]!
      for (const lean of [-0.7, -0.25, 0.2, 0.65]) lines(c, color, r * 0.24, [[x + lean * r * 0.4, y], [x + lean * r, y - r * (1.25 - Math.abs(lean) * 0.5)]])
      if (i % 9 === 0) dot(c, ['#ffe9a8', '#f4b6d8', '#ffffff'][(i / 9) % 3]!, x + r * 0.2, y - r * 1.3, r * 0.2, 0)
    }
  }, 2)

/** One clump of long grass. */
function clump(c: Paint, x: number, y: number, high: number, k: number, i: number) {
  for (let b = 0; b < 6; b++) {
    const lean = (b - 2.5) * 0.17 + (fixed(i * 7 + b) - 0.5) * 0.25
    const tall = high * (0.65 + fixed(i * 5 + b + 9) * 0.45)
    const tip: Point = [x + lean * tall, y - tall]
    c.strokeStyle = ['#2f6e53', '#438a63', '#579a69', '#3a7c5b', '#6aa871'][(i + b) % 5]!
    c.lineWidth = 1.7 * k
    c.beginPath()
    c.moveTo(x + (b - 2.5) * 1.3 * k, y)
    c.quadraticCurveTo(x + lean * tall * 0.25, y - tall * 0.6, tip[0], tip[1])
    c.stroke()
    // Some have gone to seed
    if (b === 2 && i % 3 === 0) lines(c, '#a9b27c', 2.4 * k, [tip, [tip[0] - lean * 5 * k, tip[1] + 5 * k]])
  }
  c.strokeStyle = ink
}

/** Long grass, from the Shack at 0 down to `low`. `from` is where it starts at each spot, and none grows closer than `clear` to the path. */
export const tallHerbs = (w: number, low: (x: number) => number, k: number, from: (x: number) => number, path: readonly Point[], clear: number) =>
  sprite(0, -70, w, low(0) + 140, (c) => {
    const open = (x: number, y: number) =>
      path.every(([bx, by], i) => {
        const [ax, ay] = path[Math.max(0, i - 1)]!
        const long = (bx - ax) ** 2 + (by - ay) ** 2 || 1
        const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / long))
        return Math.hypot(x - ax - (bx - ax) * t, y - ay - (by - ay) * t) > clear
      })
    const clumps = Array.from({ length: Math.round((w / k) * 0.75) }, (_, i) => {
      const x = fixed(i + 1201) * w
      return { x, y: from(x) + fixed(i + 1301) ** 0.7 * (low(x) - from(x)), i }
    }).filter(({ x, y }) => open(x, y))
    clumps.sort((a, b) => a.y - b.y)
    for (const { x, y, i } of clumps) clump(c, x, y, (17 + fixed(i + 1401) * 15) * k, k, i)
  }, 2)

/** A big rock with an odd shape, no two the same. */
function boulder(c: Paint, x: number, y: number, r: number, n: number) {
  const wide = 0.95 + fixed(n + 3) * 0.6
  const tall = 0.6 + fixed(n + 6) * 0.45
  const points = Array.from({ length: 9 }, (_, i): Point => {
    const a = (i / 9) * Math.PI * 2 + fixed(n + 1)
    const far = r * (0.66 + fixed(n * 9 + i) * 0.52)
    return [x + Math.cos(a) * far * wide, y + Math.sin(a) * far * tall]
  })
  const [light, dark] = [['#a199b3', '#6a6484'], ['#958dab', '#615b7b'], ['#aaa0b4', '#726a88'], ['#8b85a3', '#5c5677']][Math.floor(fixed(n + 5) * 4)] as [string, string]
  shape(c, ramp(c, x, y - r * tall, x + r * 0.4, y + r * tall, light, dark), points, 2.6)
  // Its flat sides
  const mid: Point = [x + (fixed(n + 11) - 0.5) * r * 0.5, y - r * tall * 0.15]
  const top = points.filter(([, py]) => py < y - r * tall * 0.2)
  if (top.length > 1) shape(c, '#ffffff30', [...top, mid])
  lines(c, '#00000026', 1.6, [mid, points[1]!], [mid, points[4]!])
  if (r < 30) return
  // The huge ones have more sides, cracks and moss
  shape(c, '#00000026', [points[1]!, points[2]!, points[3]!, points[4]!, mid])
  shape(c, '#ffffff1c', [points[4]!, points[5]!, mid])
  lines(c, '#00000020', 1.6, [mid, points[7]!], [mid, points[2]!])
  const side: Point = [(mid[0] + points[2]![0]) / 2, (mid[1] + points[2]![1]) / 2]
  lines(c, '#00000026', 1.6, [side, [side[0] + r * 0.2, side[1] - r * 0.12], [side[0] + r * 0.34, side[1] - r * 0.02]])
  for (let i = 0; i < 9; i++) {
    const t = fixed(n + i + 60)
    const [a, b] = [points[5 + (i % 3)]!, points[6 + (i % 3)]!]
    dot(c, ['#5d9a68', '#7dbb6c', '#4a8560'][i % 3]!, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + r * 0.07, r * (0.035 + fixed(n + i + 80) * 0.045))
  }
}

/**
 * The rocks of the shore. The water starts at 0, or lower where the shore comes forward: `edge` says how much. The land is a bay in a U shape,
 * with Brand at the end of its right arm. `rim` is where the grass ends, higher or lower at each spot, so the two run into each other.
 */
export const shore = (w: number, deep: number, big: boolean, edge: (x: number) => number, rim: (x: number) => number) => {
  let low = 0
  for (let x = 0; x <= w; x += 8) low = Math.max(low, edge(x))
  return sprite(0, -deep - 60, w, deep + low + 96, (c) => {
    const k = big ? 1.5 : 1
    const bed: Point[] = []
    for (let x = -10; x <= w + 10; x += 8) bed.push([x, rim(x) - deep + 5 * k])
    for (let x = w + 5; x > -10; x -= 8) bed.push([x, edge(x) - 3])
    shape(c, '#6d6785', bed)
    for (let y = -deep - 24 * k, row = 0; y < low; row++) {
      const near = Math.max(0, Math.min(1.5, (y + deep) / (deep + 30)))
      const r = (5 + near * 8) * k
      for (let i = -1; i * r * 2.1 < w + 30; i++) {
        const n = row * 97 + i
        const px = i * r * 2.1 + fixed(n) * r * 1.6
        const py = y + fixed(n + 7) * 5
        if (py > edge(px) - r * 0.2) continue
        // Fewer and fewer toward the grass
        const inside = (py - rim(px) + deep) / (16 * k)
        if (inside < 1 && fixed(n + 77) > 0.12 + Math.max(0, inside + 0.5) * 0.6) continue
        const size = r * (0.62 + fixed(n + 3) * 0.6)
        const points = Array.from({ length: 8 }, (_, q) => {
          const a = (q / 8) * Math.PI * 2 + 0.3
          const far = size * (0.78 + fixed(q + px) * 0.42)
          return [px + Math.cos(a) * far * 1.15, py + Math.sin(a) * far * 0.72] as Point
        })
        shape(c, ['#79738f', '#827b97', '#726c88', '#8a829c'][Math.floor(fixed(n + 5) * 4)]!, points, size > 8 ? 2.2 : 1.5)
        lines(c, '#ffffff1f', size * 0.16, [[px - size * 0.55, py - size * 0.28], [px + size * 0.1, py - size * 0.42]])
      }
      y += 4 + r * 0.42
    }
    // Grass that comes up between the first rocks
    const tufts = Array.from({ length: Math.round(w / (7 * k)) }, (_, i) => {
      const x = fixed(i + 1601) * w
      return { x, y: rim(x) - deep + (fixed(i + 1701) ** 1.6 * 30 - 3) * k, i }
    }).filter(({ x, y }) => y < edge(x) - 12 * k)
    tufts.sort((a, b) => a.y - b.y)
    for (const { x, y, i } of tufts) clump(c, x, y, (9 + fixed(i + 1801) * 9) * k * (big ? 0.95 : 0.8), k * (big ? 0.9 : 0.8), i)
    // The big odd ones, where the shore comes forward, and a few in the water just off it
    const rocks: { x: number; y: number; r: number; n: number; wet: boolean }[] = []
    for (let n = 0; n < w / (big ? 13 : 8); n++) {
      const x = fixed(n + 501) * w
      const end = edge(x)
      const r = (11 + fixed(n + 521) * 13) * k
      const y = 26 * k + fixed(n + 541) * (end - 26 * k)
      if (end > 45 * k) rocks.push({ x, y, r, n, wet: false })
      else if (n % 5 === 0) rocks.push({ x, y: end + (26 + fixed(n + 561) * 22) * k, r: r * 0.55, n, wet: true })
    }
    // And huge ones at the back of the bay, in front of the deck, with their feet in the water
    const gap = big ? 128 : 58
    for (let i = 0; i * gap < w; i++) {
      const n = i + 900
      const x = i * gap + fixed(n) * gap * 0.5
      const end = edge(x)
      const r = (33 + fixed(n + 40) * 20) * (big ? 1.4 : 0.72)
      if (end <= 45 * k) rocks.push({ x, y: end - r * (0.2 + fixed(n + 20) * 0.3), r, n, wet: false })
    }
    rocks.sort((a, b) => a.y - b.y)
    for (const { x, y, r, n, wet } of rocks) {
      if (wet) {
        c.beginPath()
        c.ellipse(x, y + r * 0.35, r * 1.5, r * 0.55, 0, 0, Math.PI * 2)
        c.fillStyle = '#ffe9dc99'
        c.fill()
      }
      boulder(c, x, y, r, n)
    }
  }, 2)
}

/** `bare`: without its trunk, for the ones that get a longer one. */
function pine(c: Paint, x: number, y: number, h: number, dark: string, light?: string, bare = false) {
  const w = h * 0.4
  c.fillStyle = dark
  if (!bare) c.fillRect(x - h * 0.03, y - h * 0.12, h * 0.06, h * 0.14)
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

/** The thick wood on the right of the Shack: rows of trees, closer and closer. */
export const wood = (w: number, big: boolean) => {
  const k = big ? 1.5 : 1
  return sprite(-30, -165 * k, w + 30, 215 * k, (c) => {
    for (let row = 0; row < 4; row++) {
      const [dark, light] = [['#17304a', '#214b5c'], ['#1a3c4e', '#286058'], ['#1d4850', '#33735f'], ['#205550', '#418a68']][row] as [string, string]
      for (let i = 0; i * 25 * k < w + 30; i++) {
        const n = row * 53 + i
        const x = (row * 11 + i * 25 + fixed(n + 71) * 15) * k
        pine(c, x, (row * 11 + fixed(n + 5) * 6) * k, (96 + fixed(n + 17) * 52 - row * 5) * k, dark, light)
      }
    }
  }, 2)
}

/** The trees on the left of the spa, as far as the widest screen goes. Closer and closer, like the wood on the right. */
export const leftWood = () =>
  sprite(-760, -200, 620, 290, (c) => {
    for (let row = 0; row < 4; row++) {
      const [dark, light] = [['#17304a', '#214b5c'], ['#1a3c4e', '#286058'], ['#1d4850', '#33735f'], ['#205550', '#418a68']][row] as [string, string]
      for (let i = 0; i < 19; i++) {
        const n = row * 61 + i
        const x = -172 - row * 13 - i * 30 - fixed(n + 301) * 14
        pine(c, x, row * 21 + fixed(n + 311) * 9, 118 + fixed(n + 317) * 52, dark, light)
      }
    }
  }, 2)

/** The trees behind the Shack, higher than its roof. */
export const behind = () =>
  sprite(-215, -290, 450, 300, (c) => {
    for (let row = 0; row < 2; row++) {
      const [dark, light] = [['#15233f', '#1f4354'], ['#17304a', '#214b5c']][row] as [string, string]
      for (let i = 0; i < 13; i++) {
        const n = row * 41 + i
        pine(c, -152 + row * 11 + i * 25 + fixed(n + 601) * 10, 0, 205 - row * 14 + fixed(n + 611) * 58, dark, light)
      }
    }
  }, 2)

/** The tree behind the spa, measured from the same 0, 0 as the Shack. */
export const backTree = () =>
  sprite(-200, -250, 110, 260, (c) => {
    lines(c, '#33241f', 8, [[-148, 4], [-148, -90]])
    pine(c, -148, -42, 200, '#1a3c4e', '#286058', true)
  })

/** The slim tree between the deck and the Shack, with a bare trunk so it hides neither the door nor the window. */
export const lineTree = () =>
  sprite(-80, -205, 64, 225, (c) => {
    lines(c, ink, 9, [[-48, 15], [-48, -110]])
    lines(c, '#5b3a2b', 5, [[-48, 15], [-48, -110]])
    pine(c, -48, -76, 118, '#1d4850', '#33735f', true)
  })

/** The tree beside the spa, close to you, and the clothesline from it to `lineTree`, with the swimsuits. */
export const frontTree = () =>
  sprite(-220, -230, 180, 325, (c) => {
    const rope = (t: number): Point => [-168 + t * 120, -40 - t * 28 + Math.sin(t * Math.PI) * 7]
    const line = Array.from({ length: 13 }, (_, i) => rope(i / 12))
    lines(c, ink, 2.6, line)
    lines(c, '#f4ead8', 1.2, line)
    /** Hangs something at a spot on the line. It's smaller farther away. */
    const hang = (t: number, size: number, draw: () => void) => {
      const [x, y] = rope(t)
      c.save()
      c.translate(x!, y!)
      c.rotate(-0.15)
      c.scale(size, size)
      draw()
      c.fillStyle = '#ffe927'
      for (const px of [-4.5, 4.5]) c.fillRect(px - 0.8, -2, 1.6, 4)
      c.restore()
    }
    hang(0.17, 1.4, () => {
      // Swim shorts with a stripe
      shape(c, '#ff5f5f', [[-6, 0], [6, 0], [7.5, 13], [1.2, 13], [0, 6], [-1.2, 13], [-7.5, 13]], 1.6)
      lines(c, '#fff', 1.4, [[-5, 2.6], [5, 2.6]])
    })
    hang(0.37, 1.3, () => {
      // A one-piece
      shape(c, '#ffe927', [[-5, 0], [-3, 0], [-2, 4], [2, 4], [3, 0], [5, 0], [4.4, 8], [5.6, 13], [1.4, 17], [-1.4, 17], [-5.6, 13], [-4.4, 8]], 1.6)
      for (const [x, y] of [[-2, 8], [2, 10], [-1, 13]] as const) dot(c, '#ff7ac0', x, y, 1.1)
    })
    hang(0.71, 1.15, () => {
      shape(c, '#5fd0b4', [[-6, 0], [6, 0], [7, 11], [1.2, 11], [0, 5], [-1.2, 11], [-7, 11]], 1.6)
      for (const [x, y] of [[-3.5, 4], [3.5, 6], [-4, 9]] as const) dot(c, '#fff', x, y, 1)
    })
    hang(0.88, 1.05, () => {
      // Swim briefs
      shape(c, '#6fa8ff', [[-6, 0], [6, 0], [6.5, 4], [1.5, 9], [-1.5, 9], [-6.5, 4]], 1.6)
    })
    lines(c, ink, 12, [[-168, 88], [-168, -80]])
    lines(c, '#5b3a2b', 7.5, [[-168, 88], [-168, -80]])
    for (const [y, way] of [[58, -1], [22, -1], [-18, -1]] as const) lines(c, '#3d2620', 3, [[-168, y], [-168 + way * 9, y - 5]])
    pine(c, -168, -24, 190, '#205550', '#418a68', true)
  })

/** The homemade launch pad, under the middle of the rocket: steel beams on two stacks of timber, with a plate below that turns the flames aside. */
export const pad = () =>
  sprite(-120, -34, 240, 90, (c) => {
    // Rocks black from the tests
    for (const [x, y, rx, ry, a] of [[0, 30, 62, 13, 0.35], [0, 29, 44, 9, 0.45]] as const) {
      c.fillStyle = `rgba(20,14,26,${a})`
      c.beginPath()
      c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
      c.fill()
    }
    const steel = (y0: number, y1: number) => ramp(c, 0, y0, 0, y1, '#aab3c2', '#59617a')
    // The plate for the flames, bent like a tent
    shape(c, steel(4, 32), [[0, 5], [34, 30], [25, 34], [0, 17], [-25, 34], [-34, 30]], 2.4)
    lines(c, '#2a2233', 5, [[-9, 14], [0, 8], [9, 14]])
    /** A timber you see from the side. */
    const beam = (x: number, y: number, w: number, tint: string) => {
      shape(c, tint, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + 9.5], [x - w / 2, y + 9.5]], 2.4)
      lines(c, '#00000050', 1.1, [[x - w / 2 + 4, y + 3.4], [x + w * 0.2, y + 3]], [[x - w * 0.15, y + 6.6], [x + w / 2 - 4, y + 6.3]])
    }
    /** One that comes toward you: only its end. */
    const end = (x: number, y: number) => {
      shape(c, '#e3b077', [[x - 6, y], [x + 6, y], [x + 6, y + 9.5], [x - 6, y + 9.5]], 2.4)
      c.strokeStyle = '#8a5630'
      c.lineWidth = 1.1
      for (const r of [1.4, 3.2]) {
        c.beginPath()
        c.ellipse(x, y + 4.8, r * 1.2, r, 0, 0, Math.PI * 2)
        c.stroke()
      }
      c.strokeStyle = ink
    }
    for (const side of [-1, 1]) {
      const x = side * 61
      beam(x, 27, 50, '#8f5c35')
      for (const d of [-16, 0, 16]) end(x + d, 17.5)
      beam(x, 8, 46, '#a86c39')
      for (const d of [-15, 15]) end(x + d, -1.5)
      // A steel brace, down to the plate
      lines(c, ink, 5.5, [[side * 38, 1], [side * 24, 27]])
      lines(c, '#8d95a5', 2.6, [[side * 38, 1], [side * 24, 27]])
    }
    // The two steel beams the rocket stands on, one behind the other
    shape(c, '#59617a', [[-90, -15], [90, -15], [90, -10], [-90, -10]], 2.2)
    shape(c, steel(-10, 0), [[-96, -10], [96, -10], [96, -6.5], [-96, -6.5]], 2.2)
    shape(c, '#454c63', [[-93, -6.5], [93, -6.5], [93, -3.5], [-93, -3.5]], 1.6)
    shape(c, steel(-4, 1), [[-96, -3.5], [96, -3.5], [96, 0], [-96, 0]], 2.2)
    for (let x = -88; x <= 88; x += 16) dot(c, '#d7dde8', x, -8.2, 1.1)
    // Yellow and black, so nobody trips
    for (const side of [-1, 1]) {
      for (let k = 0; k < 4; k++) shape(c, k % 2 ? '#111' : '#ffe927', [[side * (96 - k * 5), -10], [side * (91 - k * 5), -10], [side * (91 - k * 5), -6.5], [side * (96 - k * 5), -6.5]])
      lines(c, ink, 2, [[side * 96, -10], [side * 76, -10]], [[side * 96, -6.5], [side * 76, -6.5]])
    }
    // The gas can, and its hose
    c.strokeStyle = ink
    c.lineWidth = 4.5
    c.beginPath()
    c.moveTo(-98, 26)
    c.bezierCurveTo(-88, 46, -52, 44, -40, 38)
    c.bezierCurveTo(-30, 33, -26, 12, -16, -4)
    c.stroke()
    c.strokeStyle = '#e8853b'
    c.lineWidth = 2
    c.stroke()
    c.strokeStyle = ink
    shape(c, '#e8453c', [[-114, 18], [-109, 13], [-95, 13], [-92, 17], [-92, 37], [-114, 37]], 2.4)
    lines(c, '#8f1f1f', 1.8, [[-110, 20], [-96, 34]], [[-96, 20], [-110, 34]])
    lines(c, '#8f1f1f', 2.6, [[-107, 13], [-106, 8], [-99, 8], [-98, 13]])
  })

/** Flat stones, one after the other along these points. */
export function path(c: Paint, points: readonly Point[], size: number) {
  let n = 0
  let left = 0
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1]!
    const [bx, by] = points[i]!
    const long = Math.hypot(bx - ax, (by - ay) * 1.5)
    for (; left < long; left += 14 * size, n++) {
      const t = left / long
      c.beginPath()
      c.ellipse(ax + (bx - ax) * t + (fixed(n + 41) - 0.5) * 4 * size, ay + (by - ay) * t, size * (6 + fixed(n) * 1.8), size * 3.5, (fixed(n + 9) - 0.5) * 0.4, 0, Math.PI * 2)
      c.fillStyle = ['#b9b1c4', '#a39bb1', '#cbc2cc'][n % 3]!
      c.fill()
      c.strokeStyle = ink
      c.lineWidth = 1.7 * size
      c.stroke()
    }
    left -= long
  }
}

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
      for (const [color, width] of [[ink, 13], ['#9aa4b5', 8], ['#dfe6f0', 2]] as const) {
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
    lines(c, ink, 3, teeth)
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

/** The part of a cut-out photo that's above the water. `w` is how wide it gets. */
export function bather(picture: CanvasImageSource, [x, y, pw, ph]: readonly [number, number, number, number], w: number): Sprite {
  const h = (w * ph) / pw
  return sprite(-w / 2, -h, w, h, (c) => {
    c.imageSmoothingQuality = 'high'
    c.drawImage(picture, x, y, pw, ph, -w / 2, -h, w, h)
  }, 5)
}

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
  c.strokeStyle = ink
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
    lines(c, ink, 9, [[-82, 0], [82, 0]])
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
    lines(c, ink, 8, [[0, 2], [0, -126]])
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
      for (const [color, width] of [[ink, 17], ['#ffc233', 10]] as const) {
        c.strokeStyle = color
        c.lineWidth = width
        c.beginPath()
        c.moveTo(side * 52, -78)
        c.bezierCurveTo(side * 100, -84, side * 92, -14, side * 34, -8)
        c.stroke()
      }
    }
    c.strokeStyle = ink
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
/** One strip of the northern lights, stretched to any height. */
export const curtain = () =>
  sprite(0, 0, 4, 128, (c) => {
    c.fillStyle = ramp(c, 0, 0, 0, 128, '#c891f300', '#c891f355', '#5fd0b4aa', '#8affc9ee', '#8affc900')
    c.fillRect(0, 0, 4, 128)
  }, 1)

/** Clouds of colour in deep space. Drawn small and stretched: soft, and quick. */
export const nebula = () =>
  sprite(0, 0, 120, 160, (c) => {
    c.globalCompositeOperation = 'lighter'
    for (const [x, y, r, color] of [
      [26, 104, 50, '255,70,160'], [52, 82, 46, '150,80,255'], [82, 58, 50, '60,130,255'], [100, 30, 38, '60,220,210'],
      [40, 118, 26, '255,170,90'], [70, 72, 24, '255,190,240'], [92, 44, 18, '200,250,255'],
    ] as const) {
      const g = c.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, `rgba(${color},.5)`)
      g.addColorStop(0.5, `rgba(${color},.18)`)
      g.addColorStop(1, `rgba(${color},0)`)
      c.fillStyle = g
      c.fillRect(x - r, y - r, r * 2, r * 2)
    }
  }, 1)

/** A planet with rings. */
export const ringed = () =>
  sprite(-110, -70, 220, 140, (c) => {
    c.rotate(-0.32)
    const ring = (from: number, to: number) => {
      for (const [r, wide, color] of [[96, 5, '#8f7fd0'], [86, 9, '#ffd9a0'], [74, 7, '#d9a7d8']] as const) {
        c.strokeStyle = color
        c.lineWidth = wide
        c.beginPath()
        c.ellipse(0, 0, r, r * 0.26, 0, from, to)
        c.stroke()
      }
    }
    ring(Math.PI, Math.PI * 2)
    c.save()
    c.beginPath()
    c.arc(0, 0, 48, 0, Math.PI * 2)
    c.clip()
    ;['#ffc987', '#ffb47a', '#f79a86', '#ffc08a', '#e98593', '#c96f9c'].forEach((color, i) => {
      c.fillStyle = color
      c.fillRect(-50, -50 + i * 17, 100, 18)
    })
    const g = c.createRadialGradient(-20, -22, 10, -6, -6, 62)
    g.addColorStop(0, 'rgba(255,255,255,.35)')
    g.addColorStop(0.45, 'rgba(60,20,90,0)')
    g.addColorStop(1, 'rgba(40,12,80,.75)')
    c.fillStyle = g
    c.fillRect(-50, -50, 100, 100)
    c.restore()
    ring(0, Math.PI)
  })
