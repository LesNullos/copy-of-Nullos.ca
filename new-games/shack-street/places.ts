// Where each stock lives: the picture behind the chart. `still` is drawn once per size, `moves` on every frame, so that stays small.
// Quiet while nothing happens, livelier while you win, and one big moment at each gold line. All of it follows what already happened.

type C = CanvasRenderingContext2D
export interface Mood {
  /** Milliseconds that run faster while you win. */
  time: number
  /** Where the price has been going, from -1 to 1. */
  trend: number
  /** How well your trade does, from 0 to 1 (doubled). */
  heat: number
  /** Seconds since you broke through a gold line. */
  party: number
  /** How high the price is on the screen, from 0 to 1. */
  level: number
}
interface Place {
  /** The sky, from top to bottom, then the ground. */
  sky: readonly [string, string, string]
  ground: string
  /** `f` is where the ground starts, and `k` is how big to draw. */
  still(c: C, w: number, f: number, k: number, shack?: CanvasImageSource): void
  /** Over the edge of the ground. */
  shore?(c: C, w: number, f: number, k: number): void
  moves(c: C, w: number, f: number, k: number, mood: Mood): void
}

export const chance = (i: number) => Math.abs((Math.sin(i * 91.7 + 3.1) * 24634.6345) % 1)

/** Straight lines between points, two numbers each. */
export function poly(c: C, fill: string | CanvasGradient, ...p: number[]) {
  c.fillStyle = fill
  c.beginPath()
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i]!, p[i + 1]!)
  c.closePath()
  c.fill()
}
export function box(c: C, fill: string | CanvasGradient, x: number, y: number, w: number, h: number, r = 0) {
  c.fillStyle = fill
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fill()
}
export function dot(c: C, fill: string | CanvasGradient, x: number, y: number, r: number, ry = r) {
  c.fillStyle = fill
  c.beginPath()
  c.ellipse(x, y, r, ry, 0, 0, Math.PI * 2)
  c.fill()
}
export function line(c: C, color: string, width: number, ...p: number[]) {
  c.strokeStyle = color
  c.lineWidth = width
  c.lineCap = c.lineJoin = 'round'
  c.beginPath()
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i]!, p[i + 1]!)
  c.stroke()
}
export function shine(c: C, x: number, y: number, r: number, color: string, power = 1) {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, `rgba(${color},${power})`)
  g.addColorStop(1, `rgba(${color},0)`)
  c.fillStyle = g
  c.fillRect(x - r, y - r, r * 2, r * 2)
}
export function sign(c: C, words: string, x: number, y: number, size: number, color: string) {
  c.font = `${size}px tusker-7600, Impact, sans-serif`
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = color
  c.fillText(words, x, y + size * 0.06)
}
/** Draws around (x, y), `k` times as big. */
export function at(c: C, x: number, y: number, k: number, draw: () => void, flip = false) {
  c.save()
  c.translate(x, y)
  c.scale(flip ? -k : k, k)
  draw()
  c.restore()
}
export function stars(c: C, w: number, f: number, seed = 0) {
  c.fillStyle = '#fff'
  for (let i = 0; i < 50; i++) {
    c.globalAlpha = 0.12 + chance(i + 90 + seed) * 0.45
    c.fillRect(chance(i + seed) * w, chance(i + 40 + seed) * f * 0.5, 1.6, 1.6)
  }
  c.globalAlpha = 1
}
function hills(c: C, color: string, w: number, f: number, tall: number, wave: number, seed: number) {
  c.fillStyle = color
  c.beginPath()
  c.moveTo(0, f + 2)
  for (let x = 0; x <= w + 8; x += 8) c.lineTo(x, f - tall * (0.55 + 0.3 * Math.sin(x / wave + seed) + 0.15 * Math.sin(x / (wave * 0.37) + seed * 2)))
  c.lineTo(w + 8, f + 2)
  c.fill()
}
function pine(c: C, color: string, x: number, y: number, tall: number) {
  for (let i = 0; i < 4; i++) {
    const top = y - tall + i * tall * 0.2
    const half = tall * (0.1 + i * 0.055)
    poly(c, color, x, top, x + half, top + tall * 0.34, x - half, top + tall * 0.34)
  }
}

function plane(c: C) {
  poly(c, '#b9486a', -62, -4, -80, -34, -64, -34, -44, -8)
  box(c, '#e9e4f7', -70, -13, 138, 25, 13)
  box(c, '#ffb03b', -66, 3, 128, 4, 2)
  poly(c, '#2b1c58', 50, -9, 60, -9, 66, -2, 50, -2)
  for (let i = 0; i < 7; i++) box(c, '#2b1c58', -40 + i * 11, -7, 5, 6, 2)
  poly(c, '#a79fd0', -12, 4, 16, 4, -22, 34, -36, 34)
  box(c, '#7f76b0', -14, 14, 22, 9, 4)
}
function kangaroo(c: C, color: string, number: string, jump: number) {
  c.save()
  c.translate(0, -jump * 26)
  c.rotate(-0.12 + jump * 0.2)
  // Tail, body, neck and head, ears, arm, leg
  line(c, color, 8, -14, -20, -34, -10, -52, -14 + jump * 6)
  c.fillStyle = color
  c.beginPath()
  c.ellipse(-2, -28, 22, 14, -0.65, 0, Math.PI * 2)
  c.fill()
  line(c, color, 11, 10, -40, 17, -56)
  dot(c, color, 23, -60, 9, 6)
  poly(c, color, 14, -62, 10, -80, 19, -65)
  poly(c, color, 18, -63, 19, -80, 24, -65)
  line(c, color, 5, 11, -36, 22, -30)
  line(c, color, 9, -8, -20, 4 - jump * 14, -10)
  line(c, color, 6, 4 - jump * 14, -10, -8 - jump * 14, 0, 10 - jump * 12, 1)
  dot(c, '#ffe9c4', -1, -29, 8)
  sign(c, number, -1, -29, 12, '#2a0f1a')
  c.restore()
}
const smooth = (v: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)))
  return t * t * (3 - 2 * t)
}
const add = (c: C, draw: () => void) => {
  c.save()
  c.globalCompositeOperation = 'lighter'
  draw()
  c.restore()
}
/** One firework, `age` seconds old. */
function firework(c: C, x: number, y: number, r: number, age: number, color: string) {
  if (age < 0 || age > 1.5) return
  add(c, () => {
    if (age < 0.25) shine(c, x, y, r, color, 0.6 * (1 - age / 0.25))
    c.lineCap = 'round'
    const spot = (i: number, t: number) => {
      const a = (i / 26) * Math.PI * 2 + x
      const out = r * (1 - Math.exp(-Math.max(0, t) * 3.4)) * (i % 2 ? 1 : 0.6)
      return [x + Math.cos(a) * out, y + Math.sin(a) * out + 40 * t * t] as const
    }
    c.strokeStyle = `rgba(${color},${1 - smooth(age, 0.6, 1.5)})`
    c.lineWidth = 3
    c.beginPath()
    for (let i = 0; i < 26; i++) {
      c.moveTo(...spot(i, age - 0.1))
      c.lineTo(...spot(i, age))
    }
    c.stroke()
  })
}
function gem(c: C, r: number) {
  poly(c, '#8ff3ff', -r, -r * 0.25, -r * 0.55, -r * 0.8, r * 0.55, -r * 0.8, r, -r * 0.25, 0, r)
  poly(c, '#e4fdff', -r * 0.4, -r * 0.25, 0, -r * 0.8, r * 0.4, -r * 0.25)
  poly(c, '#3fb9e8', r * 0.4, -r * 0.25, r, -r * 0.25, 0, r)
  poly(c, '#c0f8ff', -r * 0.4, -r * 0.25, r * 0.4, -r * 0.25, 0, r)
}
const fontReady = () => typeof document !== 'undefined' && document.fonts.check('20px tusker-7600')
/** Changes once the site's font is there, so nothing keeps the wrong letters. */
export const lettersKey = () => (fontReady() ? 'letters' : '')

const FACE = 200
let face: HTMLCanvasElement | undefined
let faceKey = '-'
/** The front of the big Goon Coin, drawn once. */
function goonFace() {
  if (face && faceKey === lettersKey()) return face
  faceKey = lettersKey()
  face = document.createElement('canvas')
  face.width = face.height = FACE * 2
  const c = face.getContext('2d')!
  c.translate(FACE, FACE)
  const R = FACE - 2
  const gold = (from: number, to: number, colors: string[]) => {
    const g = c.createLinearGradient(-R * 0.7, from, R * 0.7, to)
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
    return g
  }
  dot(c, gold(-R, R, ['#fff3b8', '#ffc53d', '#b8620b', '#ffb52e', '#7c3a05']), 0, 0, R)
  // The notches of the edge
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2
    line(c, i % 2 ? '#8f4a0566' : '#fff0b066', 5, Math.cos(a) * R * 0.92, Math.sin(a) * R * 0.92, Math.cos(a) * R * 0.98, Math.sin(a) * R * 0.98)
  }
  dot(c, '#8a4606', 0, 0, R * 0.87)
  dot(c, gold(-R, R, ['#c4700c', '#ffbe35', '#ffdf7c', '#f59f1c', '#c4700c']), 0, 0, R * 0.84)
  // Printed circuits, all the way round
  for (let i = 0; i < 16; i++) {
    c.save()
    c.rotate((i / 16) * Math.PI * 2)
    line(c, '#a85a08', 5, 0, -R * 0.8, 0, -R * (i % 2 ? 0.7 : 0.66), R * 0.07, -R * 0.61)
    dot(c, '#a85a08', R * 0.07, -R * 0.61, 7)
    dot(c, '#ffe9a0', R * 0.07, -R * 0.61, 3)
    c.restore()
  }
  dot(c, '#a85a08', 0, 0, R * 0.55)
  dot(c, gold(-R * 0.5, R * 0.5, ['#ffe48a', '#ffb52e', '#e58a12']), 0, 0, R * 0.52)
  // The G stands out: light above, shade below
  sign(c, 'G', 5, 8, R * 0.86, '#8a4606')
  sign(c, 'G', -3, -4, R * 0.86, '#fff6c9')
  sign(c, 'G', 0, 0, R * 0.86, '#c96f0a')
  return face
}
/** A thick coin that turns. `glitch` cuts it into slices that slip. */
function bigCoin(c: C, r: number, angle: number, glitch: number, time: number) {
  const flat = Math.cos(angle)
  const thick = Math.sin(angle) * r * 0.17
  const wide = Math.max(0.03, Math.abs(flat))
  for (let i = 0; i <= 7; i++) dot(c, i % 2 ? '#b8650c' : '#8a4606', (i / 7 - 0.5) * thick, 0, r * wide, r)
  const front = (thick / 2) * (flat < 0 ? -1 : 1)
  const picture = goonFace()
  const slices = glitch > 0.05 ? 9 : 1
  for (let i = 0; i < slices; i++) {
    const slip = slices > 1 ? Math.sin(Math.floor(time / 90) * 7.3 + i * 2.1) ** 5 * glitch * r * 0.3 : 0
    const tall = (FACE * 2) / slices
    c.drawImage(picture, 0, i * tall, FACE * 2, tall, front - r * wide + slip, -r + (i * 2 * r) / slices, r * 2 * wide, (2 * r) / slices + 0.6)
  }
}

export const PLACES: Record<string, Place> = {
  /** An airport at dusk. */
  PEEP: {
    sky: ['#101a4d', '#3b2f80', '#e07a6b'],
    ground: '#151334',
    still(c, w, f, k) {
      stars(c, w, f * 0.7)
      shine(c, w * 0.7, f, 210 * k, '255,190,120', 0.55)
      // A sun half set, and light in bands
      for (const [r, power] of [[150, 0.1], [104, 0.14], [66, 0.2]] as const) {
        c.globalAlpha = power
        dot(c, '#ffd9a0', w * 0.52, f - 58 * k, r * k)
      }
      c.globalAlpha = 1
      dot(c, '#ffe3a6', w * 0.52, f - 58 * k, 44 * k)
      for (const [x, y, s] of [[0.12, 0.62, 1], [0.6, 0.7, 1.2], [0.95, 0.56, 0.9]] as const) {
        c.globalAlpha = 0.28
        for (const [dx, dy, r] of [[-26, 0, 15], [0, -7, 21], [27, 0, 16], [0, 5, 30]] as const) dot(c, '#ffc7c0', x * w + dx * s * k, f * y + dy * s * k, r * s * k * 1.15, r * s * k * 0.6)
        c.globalAlpha = 1
      }
      hills(c, '#4a2f78', w, f, 46 * k, 90 * k, 1)
      // The terminal
      const left = w * 0.42
      box(c, '#221d52', left, f - 44 * k, w - left + 10, 46 * k, 8)
      for (let x = left + 10 * k; x < w; x += 17 * k) box(c, '#ffcf7a66', x, f - 33 * k, 11 * k, 17 * k, 2)
      // The tower
      at(c, w * 0.2, f, k, () => {
        poly(c, '#2b2461', -10, 0, -7, -112, 7, -112, 10, 0)
        poly(c, '#3a3180', -25, -134, 25, -134, 17, -110, -17, -110)
        poly(c, '#9fe3ff', -21, -131, 21, -131, 16, -117, -16, -117)
        box(c, '#2b2461', -23, -141, 46, 8, 3)
        line(c, '#2b2461', 3, 0, -141, 0, -160)
      })
    },
    moves(c, w, f, k, { time, trend, heat, party, level }) {
      const far = w + 260 * k
      const x = ((time / 42) % far) - 130 * k
      const y = f * 0.62 - (x / w) * f * 0.12
      const trail = c.createLinearGradient(x - 170 * k, 0, x - 60 * k, 0)
      trail.addColorStop(0, '#ffffff00')
      trail.addColorStop(1, '#ffffff55')
      c.fillStyle = trail
      c.fillRect(x - 170 * k, y - 1, 110 * k, 5 * k)
      at(c, x, y, k * 0.8, () => {
        c.rotate(-0.1)
        plane(c)
      })
      // Searchlights, when you're winning
      if (heat > 0.03) add(c, () => {
        for (let i = 0; i < 4; i++) {
          c.save()
          c.translate(w * (0.44 + i * 0.17), f - 40 * k)
          c.rotate(Math.sin(time / 1500 + i * 1.7) * 0.42)
          const g = c.createLinearGradient(0, 0, 0, -f * 0.62)
          g.addColorStop(0, `rgba(${i % 2 ? '255,190,120' : '140,200,255'},${Math.min(0.55, heat * 1.3)})`)
          g.addColorStop(1, 'rgba(140,140,255,0)')
          poly(c, g, -3 * k, 0, -30 * k, -f * 0.62, 30 * k, -f * 0.62, 3 * k, 0)
          c.restore()
        }
      })
      // The board tells how it's going
      const middle = w * 0.71
      const good = trend >= -0.05
      box(c, '#0c0a24', middle - 62 * k, f - 71 * k, 124 * k, 24 * k, 4)
      sign(c, good ? 'PEEP AIR  ON TIME' : 'PEEP AIR  DELAYED', middle, f - 59 * k, 14 * k, good ? '#7dffc4' : '#ff8a7a')
      // More traffic the better you do
      for (let i = 0; i < 1 + Math.round(heat * 4); i++) {
        const t = (time / 15000 + chance(i + 7)) % 1
        const [px, py] = [w * (1.05 - t * 1.1), f * (0.34 + chance(i + 3) * 0.2)]
        dot(c, '#ffffffcc', px, py, 1.8 * k)
        if (time % 900 < 450) shine(c, px, py, 9 * k, i % 2 ? '255,90,90' : '120,255,190', 0.9)
      }
      // The air show: three jets, three colours of smoke
      if (party < 3.2) {
        ;(['255,120,190', '255,226,110', '110,230,255'] as const).forEach((color, i) => {
          const where = (t: number) => [w * (-0.15 + t * 0.62), f * (0.93 - 0.1 * t * t) - (i + 1) * 13 * k - t * t * f * 0.12] as const
          const now = Math.min(party, 2.2)
          add(c, () => {
            for (let n = 0; n < 60; n++) {
              const t = now - n * 0.017
              if (t < 0) break
              const [px, py] = where(t)
              c.globalAlpha = (1 - n / 60) * 0.3 * (1 - smooth(party, 2.1, 3.2))
              dot(c, `rgb(${color})`, px, py, (3 + n * 0.2) * k)
            }
          })
          const [px, py] = where(party)
          at(c, px, py, k, () => poly(c, '#fff', 13, 0, -8, -7, -4, 0, -8, 7))
        })
      }
      if (time % 1400 < 700) shine(c, w * 0.2, f - 161 * k, 16 * k, '255,80,90', 1)
      // The runway lights run ahead
      const step = 26 * k
      for (let i = 0; i * step < w + step; i++) dot(c, (i - Math.floor(time / 130)) % 6 === 0 ? '#fff4c4' : '#ffb03b66', i * step + 8, f + 7, 2.6 * k)
    },
  },

  /** Inside the brewery. */
  PINT: {
    sky: ['#1c0d0a', '#43200f', '#8a4a17'],
    ground: '#1a0b06',
    still(c, w, f, k) {
      // Bricks and beams
      c.strokeStyle = '#00000026'
      c.lineWidth = 2
      for (let y = f * 0.3, row = 0; y < f; y += 16 * k, row++) {
        c.beginPath()
        c.moveTo(0, y)
        c.lineTo(w, y)
        for (let x = row % 2 ? 0 : 20 * k; x < w; x += 40 * k) {
          c.moveTo(x, y)
          c.lineTo(x, y + 16 * k)
        }
        c.stroke()
      }
      shine(c, w * 0.5, f * 0.75, 260 * k, '255,170,60', 0.35)
      // Copper kettles, joined by a pipe
      const kettle = (x: number, s: number) =>
        at(c, x, f, k * s, () => {
          const copper = c.createLinearGradient(-52, 0, 52, 0)
          for (const [t, color] of [[0, '#6b2c10'], [0.3, '#e08a45'], [0.42, '#ffc58a'], [0.6, '#b8591f'], [1, '#4f1e0a']] as const) copper.addColorStop(t, color)
          c.fillStyle = copper
          c.beginPath()
          c.moveTo(-52, -18)
          c.lineTo(-52, -70)
          c.bezierCurveTo(-50, -112, -16, -112, -11, -142)
          c.lineTo(11, -142)
          c.bezierCurveTo(16, -112, 50, -112, 52, -70)
          c.lineTo(52, -18)
          c.closePath()
          c.fill()
          for (const y of [-70, -30]) box(c, '#3d1707', -53, y, 106, 4)
          dot(c, '#3d1707', 0, -50, 14)
          dot(c, '#ffcf6a', 0, -50, 10)
          line(c, '#3d1707', 7, -34, -16, -38, 0)
          line(c, '#3d1707', 7, 34, -16, 38, 0)
        })
      line(c, '#a8561f', 9 * k, w * 0.21, f - 140 * k, w * 0.21, f - 172 * k, w * 0.52, f - 172 * k, w * 0.52, f - 116 * k)
      kettle(w * 0.21, 1)
      kettle(w * 0.52, 0.82)
    },
    moves(c, w, f, k, { time, trend, heat, party, level }) {
      // The neon sign, a little tired. Small phones have no room for it: the numbers are there
      const on = Math.sin(time / 173) + Math.sin(time / 61) > -1.7
      if (w >= 360) add(c, () => {
        if (on) shine(c, w * 0.52, f - 226 * k, 84 * k, '90,255,170', 0.2 + heat * 0.25)
        sign(c, 'SPLIT THE G', w * 0.52, f - 226 * k, 23 * k, on ? '#6dffb4' : '#1f5a40')
      })
      // A pint that fills up with the price
      at(c, w - 55 * k, f, k * 1.05, () => {
        const top = -8 - 88 * (0.12 + 0.88 * level)
        const half = (y: number) => 19 - (y / 100) * 8
        poly(c, '#ffffff22', -19, -4, -half(-104), -104, half(-104), -104, 19, -4)
        poly(c, '#1d0b07', -18, -6, -half(top) + 2, top, half(top) - 2, top, 18, -6)
        poly(c, '#7a3512', -18, -6, -half(-24) + 2, -24, half(-24) - 2, -24, 18, -6)
        c.globalAlpha = 0.8
        for (let i = 0; i < 12; i++) {
          const t = (time / 1500 + chance(i)) % 1
          dot(c, '#c98a50', (chance(i + 9) - 0.5) * 34, -10 + t * (top + 12), 1.3)
        }
        c.globalAlpha = 1
        box(c, '#fff3d6', -half(top) + 1, top - 11, half(top) * 2 - 2, 13, 5)
        // The line to hit
        line(c, '#ffcf6a', 2, -half(-58) + 2, -58, half(-58) - 2, -58)
        sign(c, 'G', 0, -58, 24, '#ffcf6a')
        line(c, '#ffffff77', 3, -half(-92) + 5, -92, -15, -16)
        poly(c, '#d9c7b0', -20, 0, -19, -6, 19, -6, 20, 0)
      })
      // Cheers!
      if (party < 2.4) {
        const come = smooth(party, 0, 0.34) - smooth(party, 1.7, 2.4)
        const knock = party > 0.34 ? Math.exp(-(party - 0.34) * 6) : 0
        const [cx, cy] = [w * 0.5, f - 118 * k]
        for (const side of [-1, 1]) at(c, cx + side * (w * 0.75 * (1 - come) + 31 * k + knock * 9 * k), cy, k * 1.35, () => {
          c.rotate(-side * (0.34 - knock * 0.3))
          c.lineWidth = 7
          c.strokeStyle = '#e8d8c4'
          c.beginPath()
          c.arc(side * 23, 0, 14, 0, Math.PI * 2)
          c.stroke()
          box(c, '#e8d8c4', -24, -34, 48, 70, 6)
          box(c, '#d98a1e', -19, -20, 38, 50, 4)
          for (const dx of [-9, 4]) box(c, '#ffb84a', dx, -14, 5, 38, 2)
          for (const [dx, dy, r] of [[-17, -32, 11], [0, -37, 14], [17, -32, 11]] as const) dot(c, '#fffaf0', dx, dy, r)
        })
        const age = party - 0.3
        if (age > 0) for (let i = 0; i < 34; i++) {
          const a = -Math.PI * (0.08 + chance(i) * 0.84)
          const v = (120 + chance(i + 50) * 210) * k
          c.globalAlpha = Math.max(0, 1 - age / 1.5)
          dot(c, i % 3 ? '#ffc65c' : '#fffaf0', cx + Math.cos(a) * v * age, cy - 45 * k + Math.sin(a) * v * age + 260 * k * age * age, (2.5 + chance(i + 80) * 5) * k)
        }
        c.globalAlpha = 1
      }
      // Steam from the kettles, and bubbles everywhere: more of them while you win
      for (let i = 0; i < 5; i++) {
        const t = (time / 3600 + i / 5) % 1
        c.globalAlpha = 0.16 * Math.sin(t * Math.PI)
        dot(c, '#ffe6c4', w * 0.21 + Math.sin(t * 5 + i) * 10 * k, f - 175 * k - t * 90 * k, (9 + t * 22) * k)
      }
      for (let i = 0; i < 22 + heat * 60; i++) {
        const t = (time / (4200 + chance(i) * 3800) + chance(i + 30)) % 1
        c.globalAlpha = 0.4 * (1 - t)
        c.strokeStyle = '#ffd58a'
        c.lineWidth = 1.5
        c.beginPath()
        c.arc(chance(i + 60) * w + Math.sin(t * 9 + i) * 6, f - t * f * 0.62, (2 + chance(i + 90) * 4) * k, 0, Math.PI * 2)
        c.stroke()
      }
      c.globalAlpha = 1
    },
  },

  /** The racetrack in the outback. */
  ROO: {
    sky: ['#2a0f45', '#8c2a4a', '#ff9a4a'],
    ground: '#6e2413',
    still(c, w, f, k) {
      stars(c, w, f * 0.6, 7)
      shine(c, w * 0.5, f - 50 * k, 190 * k, '255,220,130', 0.7)
      dot(c, '#ffd06a', w * 0.5, f - 48 * k, 56 * k)
      // The big red rock
      const rock = (x: number, s: number, color: string, dark: string) =>
        at(c, x, f, k * s, () => {
          poly(c, color, -150, 0, -132, -44, -104, -66, -30, -76, 48, -72, 104, -58, 134, -28, 150, 0)
          for (const dx of [-96, -58, -14, 34, 78]) line(c, dark, 5, dx, -56, dx - 8, -18)
        })
      rock(w * 0.8, 1.15, '#a03a26', '#7c2a1c')
      rock(w * 0.04, 0.62, '#86301f', '#692417')
      // The grandstand, full
      const stand = w * 0.5
      poly(c, '#4a1a2c', stand - 20 * k, f, stand - 8 * k, f - 52 * k, w, f - 74 * k, w, f)
      poly(c, '#fbeeda', stand - 20 * k, f - 66 * k, w, f - 98 * k, w, f - 91 * k, stand - 16 * k, f - 60 * k)
      const shirts = ['#ffcf5a', '#ff7aa8', '#6fd8c0', '#fbeeda', '#ff8a4a', '#8fb4ff']
      for (let row = 0; row < 4; row++) for (let x = stand - 6 * k, i = row * 40; x < w; x += 9 * k, i++) {
        const y = f - (22 + row * 11) * k - ((x - stand) / (w - stand)) * 12 * k
        dot(c, shirts[Math.floor(chance(i) * 6)]!, x + (row % 2) * 4 * k, y, 4 * k, 4.5 * k)
        dot(c, '#d99a6c', x + (row % 2) * 4 * k, y - 6 * k, 2.7 * k)
      }
      // The finish: a gate with a checkered board
      at(c, w * 0.24, f, k, () => {
        box(c, '#3a1424', -46, -112, 6, 114)
        box(c, '#3a1424', 40, -112, 6, 114)
        for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) box(c, (i + j) % 2 ? '#fbeeda' : '#26101c', -48 + i * 8, -122 + j * 8, 8, 8)
      })
      // Two rails
      for (const y of [-17, -7]) box(c, '#fbeedaaa', 0, f + y * k, w, 3 * k)
      for (let x = 6; x < w; x += 46 * k) box(c, '#fbeedaaa', x, f - 19 * k, 4 * k, 21 * k)
    },
    moves(c, w, f, k, { time, trend, heat, party, level }) {
      // Cameras in the crowd, everywhere at a gold line
      add(c, () => {
        const flashes = 3 + heat * 12 + (party < 2.5 ? 34 : 0)
        for (let i = 0; i < flashes; i++) {
          const beat = time / 260 + chance(i) * 9
          if (beat % 9 > 0.7 + heat * 1.6) continue
          const n = i + Math.floor(beat / 9) * 13
          shine(c, w * (0.52 + chance(n) * 0.46), f - (24 + chance(n + 5) * 46) * k, 17 * k, '255,255,240', 1)
        }
      })
      // Confetti from the stand while you win
      for (let i = 0; i < Math.round(heat * 60); i++) {
        const t = (time / (3000 + chance(i) * 2600) + chance(i + 11)) % 1
        c.globalAlpha = Math.sin(t * Math.PI)
        at(c, w * chance(i + 30) + Math.sin(t * 9 + i) * 9 * k, f * (0.4 + t * 0.62), k, () => {
          c.scale(1, Math.cos(time / 130 + i))
          box(c, ['#ff7aa8', '#ffe45a', '#6fd8c0', '#8fb4ff'][i % 4]!, -4, -3, 8, 6, 1)
        })
      }
      c.globalAlpha = 1
      // The champion, over everyone
      if (party < 2.3) {
        const t = party / 2.3
        const [x, y] = [w * (-0.2 + t * 1.4), f - Math.sin(t * Math.PI) * f * 0.42]
        add(c, () => shine(c, x, y - 60 * k, 130 * k, '255,214,90', 0.55))
        for (let i = 0; i < 70; i++) {
          const back = i * 0.007
          if (t < back) break
          const b = t - back
          c.globalAlpha = (1 - i / 70) * 0.9
          box(c, ['#ff7aa8', '#ffe45a', '#6fd8c0', '#8fb4ff'][i % 4]!, w * (-0.2 + b * 1.4) - 34 * k, f - Math.sin(b * Math.PI) * f * 0.42 - (20 + chance(i) * 60) * k + i * 2, 8 * k, 5 * k, 1)
        }
        c.globalAlpha = 1
        at(c, x, y, k * 1.9, () => {
          c.rotate((t - 0.5) * 0.5)
          kangaroo(c, '#ffc23a', '1', 0.4)
          poly(c, '#fff3b0', 10, -80, 8, -92, 14, -86, 18, -95, 22, -86, 28, -92, 26, -80)
        })
      }
      const racers = [['#4a1a2c', '7', 0, 26], ['#5e2430', '3', 0.42, 29], ['#38142a', '22', 0.71, 24]] as const
      racers.forEach(([color, number, start, speed], i) => {
        const far = w + 140 * k
        const x = ((time / speed + start * far) % far) - 70 * k
        const jump = Math.abs(Math.sin(time / 230 + i * 1.3))
        // Dust from their feet
        for (let n = 0; n < 3; n++) {
          c.globalAlpha = 0.24 * (1 - n / 3)
          dot(c, '#ffb07a', x - (26 + n * 13) * k, f + (5 - n * 4) * k, (5 + n * 4) * k)
        }
        c.globalAlpha = 0.3
        dot(c, '#2a0a0a', x, f + 9 * k, (24 - jump * 8) * k, 4 * k)
        c.globalAlpha = 1
        at(c, x, f + (6 + i) * k, k * 0.95, () => kangaroo(c, color, number, jump))
      })
    },
  },

  /** A demolition site, where the wolf works. */
  WOLF: {
    sky: ['#0d1430', '#2c3560', '#9a6a62'],
    ground: '#221a26',
    still(c, w, f, k) {
      stars(c, w, f, 3)
      const [mx, my] = [w * 0.74, f - 178 * k]
      shine(c, mx, my, 110 * k, '255,240,200', 0.4)
      dot(c, '#f3e6c0', mx, my, 47 * k)
      dot(c, '#dfcfa4', mx - 14 * k, my - 10 * k, 9 * k)
      dot(c, '#dfcfa4', mx + 17 * k, my + 14 * k, 6 * k)
      hills(c, '#2a2c52', w, f, 74 * k, 70 * k, 4)
      // The wolf, howling on a heap of rubble in front of the Moon
      at(c, mx, f, k, () => {
        poly(c, '#151227', -78, 0, -50, -46, -34, -88, -6, -124, 22, -126, 40, -92, 62, -50, 86, 0)
        c.translate(0, -124)
        poly(c, '#151227', -30, 2, -26, -24, -8, -38, 4, -50, 0, -64, 10, -60, 30, -84, 34, -76, 24, -56, 22, -40, 24, 2, 16, 2, 13, -20, 6, 2)
        line(c, '#151227', 9, -26, -4, -44, 0, -50, -14)
      })
      // Straw, sticks and brick: two are done
      at(c, w * 0.42, f, k, () => {
        poly(c, '#b98a35', -34, 0, -28, -20, -14, -9, -4, -30, 8, -8, 20, -17, 32, 0)
        for (let i = 0; i < 9; i++) line(c, '#dcb155', 2, -28 + i * 7, -2, -34 + i * 8, -12 - chance(i) * 14)
      })
      // The crane
      at(c, w * 0.12, f, k, () => {
        box(c, '#e0a21c', -26, -36, 50, 26, 5)
        box(c, '#ffe7a8', 4, -32, 15, 13, 2)
        box(c, '#1a1420', -34, -12, 68, 14, 7)
        for (const dx of [-24, -8, 8, 24]) dot(c, '#55506a', dx, -5, 5)
        line(c, '#e0a21c', 6, -4, -34, 64, -190)
        line(c, '#e0a21c', 3, 12, -34, 72, -186)
        for (let t = 0.1; t < 0.95; t += 0.12) line(c, '#e0a21c', 2, -4 + 68 * t, -34 - 156 * t, 12 + 60 * t, -34 - 152 * (t + 0.06))
      })
      // Tape
      for (let x = -10; x < w; x += 20 * k) poly(c, (Math.round(x / (20 * k)) & 1) ? '#2b2130' : '#c99a1a', x, f + 12 * k, x + 20 * k, f + 12 * k, x + 13 * k, f + 21 * k, x - 7 * k, f + 21 * k)
    },
    moves(c, w, f, k, { time, trend, heat, party, level }) {
      // His eye, and his howl
      const [mx, my] = [w * 0.74, f - 178 * k]
      add(c, () => {
        // The Moon turns gold with you
        shine(c, w * 0.74, f - 178 * k, (120 + heat * 130) * k, '255,190,70', heat * 0.75)
        shine(c, mx + 17 * k, my + 1 * k, (7 + heat * 9) * k, heat > 0.1 ? '255,214,80' : '255,90,80', 1)
        c.lineWidth = 2.5 * k
        for (let i = 0; i < 3; i++) {
          const t = (time / 2600 + i / 3) % 1
          c.strokeStyle = `rgba(255,240,200,${(0.16 + heat * 0.35) * (1 - t)})`
          c.beginPath()
          c.arc(mx + 32 * k, my - 34 * k, (8 + t * 70) * k, -1.5, 0.15)
          c.stroke()
        }
      })
      // He huffs while the price falls
      if (trend < -0.15) for (let i = 0; i < 9; i++) {
        const t = (time / 900 + chance(i)) % 1
        c.globalAlpha = Math.min(0.5, -trend) * Math.sin(t * Math.PI)
        const [px, py] = [mx - t * w * 0.7, my + (chance(i + 4) - 0.3) * 120 * k]
        line(c, '#dfe6ff', 2.5 * k, px, py, px + 40 * k, py - 3 * k, px + 58 * k, py + 3 * k)
      }
      c.globalAlpha = 1
      // The brick house: a gold line knocks it down, and the pigs build it again
      const hx = w * 0.93
      const built = party < 3 ? smooth(party, 2.4, 3) : 1
      if (built > 0) at(c, hx, f, k, () => {
        c.scale(1, built)
        box(c, '#8c3b30', -32, -58, 64, 60)
        for (let row = 0; row < 6; row++) for (let i = 0; i < 4; i++) box(c, '#6b2a24', -31 + i * 16 + (row % 2) * 6, -56 + row * 10, 8, 2)
        poly(c, '#4a2028', -42, -56, 0, -90, 42, -56)
        box(c, '#ffcf7a', -20, -44, 15, 16, 2)
        box(c, '#2a1420', 6, -34, 17, 36, 2)
      })
      if (party < 2.2) {
        add(c, () => shine(c, hx, f - 40 * k, 170 * k, '255,190,90', Math.max(0, 0.9 - party * 2.4)))
        for (let i = 0; i < 12; i++) {
          c.globalAlpha = 0.5 * (1 - smooth(party, 0.5, 2))
          dot(c, i % 2 ? '#d8b59a' : '#a98a86', hx + (chance(i) - 0.62) * 230 * k * (1 - Math.exp(-party * 2.4)), f - chance(i + 9) * 80 * k * (1 - Math.exp(-party * 2)), (10 + party * 13 + chance(i + 3) * 9) * k)
        }
        for (let i = 0; i < 40; i++) {
          const vx = (chance(i + 20) - 0.72) * 380 * k
          const vy = -(130 + chance(i + 70) * 330) * k
          const y = f - 34 * k + vy * party + 330 * k * party * party
          if (y > f + 14 * k) continue
          c.globalAlpha = 1
          at(c, hx + vx * party, y, k, () => {
            c.rotate(party * (4 + chance(i) * 8) + i)
            box(c, i % 3 ? '#c4553f' : '#8c3b30', -7, -4, 14, 8, 1)
          })
        }
        c.globalAlpha = 1
      }
      const x = w * 0.12 + 66 * k
      const y = f - 189 * k
      const swing = Math.sin(time / 950) * (0.46 + heat * 0.3) + (party < 0.8 ? Math.sin(party * 8) * (0.8 - party) * 1.3 : 0)
      at(c, x, y, k, () => {
        c.rotate(-swing)
        line(c, '#0e0b18', 3, 0, 0, 0, 112)
        dot(c, '#0e0b18', 0, 128, 21)
        dot(c, '#3d3a58', -6, 121, 7)
      })
      // Dust each time it comes low
      for (let i = 0; i < 6; i++) {
        const t = (time / (Math.PI * 950) + i * 0.04) % 1
        c.globalAlpha = 0.22 * (1 - t)
        dot(c, '#d8b59a', w * 0.42 + (chance(i) - 0.5) * 70 * k * (0.5 + t), f - t * 34 * k, (5 + t * 15) * k)
      }
      c.globalAlpha = 1
    },
  },

  /** The Shack itself, on the river. */
  SHAK: {
    sky: ['#0f1a45', '#3c3a7c', '#d58a86'],
    ground: '#1c3142',
    still(c, w, f, k, shack) {
      stars(c, w, f, 11)
      dot(c, '#fff2cc', w * 0.86, f - 215 * k, 17 * k)
      shine(c, w * 0.86, f - 215 * k, 60 * k, '255,240,200', 0.4)
      hills(c, '#4d4a86', w, f, 78 * k, 120 * k, 2)
      for (let x = -10, i = 0; x < w + 20; x += 17 * k, i++) pine(c, '#22335a', x, f, (76 + chance(i) * 58) * k)
      for (let x = -4, i = 0; x < w + 20; x += 27 * k, i++) if (x < w * 0.1 || x > w * 0.68) pine(c, '#182746', x, f + 3, (100 + chance(i + 20) * 60) * k)
      // The bank it stands on is drawn after the ground: see `shore`
      if (shack) {
        const wide = Math.min(w * 0.66, 290 * k)
        c.drawImage(shack, w * 0.38 - wide / 2, f - wide * 0.645, wide, wide * 0.7)
      }
    },
    shore(c, w, f, k) {
      // Grass, then rocks down to the water
      c.fillStyle = '#23462f'
      c.beginPath()
      c.moveTo(0, f - 4 * k)
      for (let x = 0; x <= w + 6; x += 6) c.lineTo(x, f - (3 + chance(x) * 5) * k)
      c.lineTo(w + 6, f + 8 * k)
      c.lineTo(0, f + 8 * k)
      c.fill()
      for (let x = 0, i = 0; x < w + 10; x += (11 + chance(i) * 9) * k, i++) dot(c, ['#5a5f78', '#474b64', '#6b6f86'][i % 3]!, x, f + 9 * k, (8 + chance(i + 5) * 5) * k, (4 + chance(i + 9) * 3) * k)
    },
    moves(c, w, f, k, { time, trend, heat, party, level }) {
      // Northern lights, brighter while you win
      add(c, () => {
        const step = 5 * k
        for (let band = 0; band < 2; band++) {
          const g = c.createLinearGradient(0, -1, 0, 0)
          g.addColorStop(0, 'rgba(120,90,255,0)')
          g.addColorStop(0.6, band ? 'rgba(170,110,255,.5)' : 'rgba(70,235,190,.5)')
          g.addColorStop(0.93, band ? 'rgba(255,130,220,.8)' : 'rgba(130,255,190,.9)')
          g.addColorStop(1, 'rgba(130,255,190,0)')
          c.fillStyle = g
          for (let px = 0; px < w; px += step) {
            const fold = Math.sin(px / 62 + time / 2400 + band * 2.4) + Math.sin(px / 23 - time / 1700 + band) * 0.5
            c.globalAlpha = (0.16 + heat * 0.5) * (0.55 + 0.3 * fold)
            c.save()
            c.translate(px, f * (0.47 + band * 0.07) + Math.sin(px / 85 + time / 3000 + band * 1.3) * 22 * k)
            c.scale(1, (95 + fold * 32) * k)
            c.fillRect(0, -1, step + 0.4, 1)
            c.restore()
          }
        }
      })
      const wide = Math.min(w * 0.66, 290 * k)
      const u = wide / 314
      const [left, base] = [w * 0.38 - wide / 2, f - wide * 0.645 + wide * 0.7]
      const spot = (px: number, py: number) => [left + (px + 164) * u, base - (15 - py) * u] as const
      // Smoke from the pole on the roof
      for (let i = 0; i < 5; i++) {
        const t = (time / 4200 + i / 5) % 1
        const [px, py] = spot(66, -146)
        c.globalAlpha = 0.24 * Math.sin(t * Math.PI)
        dot(c, '#e6e2ff', px + Math.sin(t * 4 + i) * 7 * k + t * 24 * k, py - t * 66 * k, (3 + t * 13) * k)
      }
      c.globalAlpha = 1
      // Party lights along the deck: they chase each other while you win
      const [ax, ay] = spot(-128, -44)
      const [bx, by] = spot(128, -44)
      const bulb = (t: number) => [ax + (bx - ax) * t, ay + (by - ay) * t + Math.abs(Math.sin(t * Math.PI * 4)) * 8 * k] as const
      c.strokeStyle = '#1a1430'
      c.lineWidth = 1.5
      c.beginPath()
      for (let i = 0; i <= 40; i++) c.lineTo(...bulb(i / 40))
      c.stroke()
      add(c, () => {
        for (let i = 0; i < 17; i++) {
          const lit = (i + Math.floor(time / 240)) % 4 === 0
          const [px, py] = bulb((i + 0.5) / 17)
          shine(c, px, py + 2, (lit ? 11 + heat * 7 : 6) * k, ['255,120,150', '255,226,110', '110,240,200', '130,180,255'][i % 4]!, lit ? 1 : 0.55)
        }
      })
      // Sold, once you're up 25%
      const sold = heat >= 0.25
      at(c, w * 0.87, f, k, () => {
        box(c, '#5c3a26', -3, -72, 6, 76)
        if (sold && party < 1) c.rotate(Math.sin(party * 22) * 0.12 * (1 - party))
        box(c, sold ? '#5fd0b4' : '#f3ead6', -31, -72, 62, 36, 3)
        if (sold) sign(c, 'SOLD!', 0, -54, 23, '#0d2b26')
        else {
          sign(c, 'FOR SALE', 0, -60, 14, '#c03040')
          sign(c, 'as is', 0, -45, 11, '#2b2140')
        }
      })
      // Fireworks over the river, and in it
      if (party < 3) for (const [i, [px, py, color]] of ([[0.2, 0.5, '255,213,74'], [0.72, 0.42, '255,130,214'], [0.45, 0.36, '112,220,255'], [0.9, 0.56, '120,240,190'], [0.1, 0.4, '190,140,255']] as const).entries()) {
        firework(c, w * px, f * py, 84 * k, party - i * 0.28, color)
        const glow = party - i * 0.28
        if (glow > 0 && glow < 1) add(c, () => shine(c, w * px, f + 24 * k, 60 * k, color, 0.35 * (1 - glow)))
      }
      // The river glitters, and fireflies
      for (let i = 0; i < 12; i++) {
        const t = (time / 5200 + chance(i)) % 1
        c.globalAlpha = 0.35 * Math.sin(t * Math.PI)
        box(c, '#ffd9c4', chance(i + 20) * w + t * 26, f + (17 + chance(i + 40) * 34) * k, (16 + chance(i) * 30) * k, 2)
      }
      for (let i = 0; i < 9; i++) {
        c.globalAlpha = 0.5 + 0.5 * Math.sin(time / 420 + i * 2)
        dot(c, '#fff2a0', chance(i + 60) * w + Math.sin(time / 1300 + i) * 14, f - (10 + chance(i + 70) * 80) * k + Math.cos(time / 1000 + i * 2) * 9, 1.8 * k)
      }
      c.globalAlpha = 1
    },
  },

  /** Goon City, on the blockchain: towers made of candles, and the coin above them all. */
  GOON: {
    sky: ['#04031a', '#1b0b55', '#8f1f9e'],
    ground: '#070418',
    still(c, w, f, k) {
      add(c, () => {
        shine(c, w * 0.1, f * 0.42, 210 * k, '40,120,255', 0.3)
        shine(c, w * 0.95, f * 0.36, 230 * k, '255,60,190', 0.26)
        shine(c, w * 0.5, f, 300 * k, '255,90,200', 0.5)
      })
      stars(c, w, f * 1.25, 5)
      // Two rows of towers, higher to the sides, so the coin has its place
      for (const [row, dim] of [[0, 0.4], [1, 1]] as const) {
        const step = (row ? 31 : 23) * k
        for (let x = -4 * k, i = row * 50; x < w; x += step, i++) {
          const side = Math.abs((x + step / 2) / w - 0.5) * 2
          const tall = (20 + side ** 1.5 * (row ? 104 : 150) + chance(i + 3) * 40) * k
          const wide = step - (row ? 9 : 5) * k
          const up = chance(i + 31) > 0.4
          const neon = up ? '#2effb0' : '#ff3d86'
          c.globalAlpha = dim
          const body = c.createLinearGradient(0, f - tall, 0, f)
          body.addColorStop(0, up ? '#0f6a5c' : '#7a1747')
          body.addColorStop(1, '#0c0628')
          // The wick is its antenna
          line(c, neon, 2 * k, x + wide / 2, f - tall - 17 * k, x + wide / 2, f - tall)
          box(c, body, x, f - tall, wide, tall + 2, 3 * k)
          c.strokeStyle = neon
          c.lineWidth = 1.6
          c.beginPath()
          c.roundRect(x, f - tall, wide, tall + 6, 3 * k)
          c.stroke()
          if (row) for (let y = f - tall + 8 * k; y < f - 6 * k; y += 9 * k) for (let n = 0; n < 2; n++) if (chance(i * 13 + y + n) > 0.45) box(c, up ? '#b6ffe6aa' : '#ffc4dcaa', x + (4 + n * 9) * k, y, 5 * k, 3.5 * k)
        }
      }
      c.globalAlpha = 1
    },
    moves(c, w, f, k, { time, trend, heat, party }) {
      const [x, r] = [w * 0.5, Math.min(70 * k, w * 0.21)]
      const y = f - r - 42 * k + Math.sin(time / 1100) * 5 * k
      // The code of the chain, raining
      c.font = `${11 * k}px ui-monospace, Menlo, monospace`
      c.textAlign = 'center'
      c.fillStyle = trend < -0.15 ? '#ff6a9a' : '#4dffc0'
      for (let i = 0; i < 13; i++) for (let n = 0; n < 5; n++) {
        const t = (time / (5200 + chance(i) * 4200) + chance(i + 20)) % 1
        c.globalAlpha = 0.32 * (1 - n / 5) * Math.sin(t * Math.PI)
        c.fillText('01G$'[Math.floor(chance(i * 7 + n + Math.floor(time / 420)) * 4)]!, ((i + 0.5) / 13) * w, f * (0.28 + t * 0.66) - n * 13 * k)
      }
      c.globalAlpha = 1
      // A whale swims by: everyone in crypto watches the whales
      const far = w + 300 * k
      const wx = w + 130 * k - ((time / 34) % far)
      const wy = f * 0.47 + Math.sin(time / 1500) * 9 * k
      add(c, () => at(c, wx, wy, k * 0.82, () => {
        const tail = Math.sin(time / 420) * 9
        shine(c, 0, 0, 100, '60,170,255', 0.22)
        c.strokeStyle = '#6fd6ff'
        c.fillStyle = '#1f5fd033'
        c.lineWidth = 2.6
        c.lineJoin = 'round'
        c.beginPath()
        c.moveTo(-62, 4)
        c.bezierCurveTo(-60, -30, -8, -36, 30, -14)
        c.bezierCurveTo(48, -6, 58, -4 + tail / 2, 70, -8 + tail)
        c.bezierCurveTo(74, -22 + tail, 84, -28 + tail, 94, -26 + tail)
        c.bezierCurveTo(90, -14 + tail, 84, -8 + tail, 80, -3 + tail)
        c.bezierCurveTo(88, 2 + tail, 92, 8 + tail, 92, 16 + tail)
        c.bezierCurveTo(80, 14 + tail, 72, 8 + tail, 66, 2 + tail)
        c.bezierCurveTo(40, 22, -4, 30, -36, 24)
        c.bezierCurveTo(-52, 21, -62, 16, -62, 4)
        c.fill()
        c.stroke()
        c.beginPath()
        for (const d of [0, 6, 12]) {
          c.moveTo(-58 + d, 10 + d * 0.5)
          c.lineTo(-14 + d, 12 + d * 0.6)
        }
        c.moveTo(-14, 18)
        c.bezierCurveTo(-8, 34, 4, 40, 14, 40)
        c.bezierCurveTo(14, 30, 8, 22, 2, 18)
        c.stroke()
        dot(c, '#fff', -40, -4, 3)
      }))
      // Light behind the coin
      add(c, () => {
        shine(c, x, y, r * (2.3 + heat), '255,180,60', 0.42 + heat * 0.3)
        c.save()
        c.translate(x, y)
        c.rotate(time / 4200)
        const g = c.createRadialGradient(0, 0, r * 0.8, 0, 0, r * (2.6 + heat * 1.4))
        g.addColorStop(0, `rgba(255,206,100,${0.2 + heat * 0.2})`)
        g.addColorStop(1, 'rgba(255,120,220,0)')
        c.fillStyle = g
        c.beginPath()
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2
          c.moveTo(0, 0)
          c.arc(0, 0, r * (2.6 + heat * 1.4), a, a + 0.22)
        }
        c.fill()
        c.restore()
      })
      // The blockchain runs around it: the far half first, then the coin, then the near half
      const blocks = 10
      const orbit = (i: number) => {
        const a = (i / blocks) * Math.PI * 2 + time / 2600
        return { px: x + Math.cos(a) * r * 1.62, py: y + Math.sin(a) * r * 0.36 - Math.cos(a) * r * 0.2, near: Math.sin(a) }
      }
      const chain = (front: boolean) => {
        for (let i = 0; i < blocks; i++) {
          const [one, two] = [orbit(i), orbit(i + 1)]
          if (one.near >= 0 !== front) continue
          const size = (7 + one.near * 2.6) * k
          c.globalAlpha = 0.65 + one.near * 0.35
          line(c, '#58e6ff', 1.8 * k, one.px, one.py, two.px, two.py)
          // A small cube
          poly(c, '#1c86c9', one.px - size, one.py - size * 0.5, one.px, one.py, one.px, one.py + size, one.px - size, one.py + size * 0.5)
          poly(c, '#0f5aa0', one.px + size, one.py - size * 0.5, one.px, one.py, one.px, one.py + size, one.px + size, one.py + size * 0.5)
          poly(c, '#a5f4ff', one.px, one.py - size, one.px + size, one.py - size * 0.5, one.px, one.py, one.px - size, one.py - size * 0.5)
        }
        c.globalAlpha = 1
      }
      chain(false)
      // It sways, and spins at a gold line. It glitches when the price falls hard
      const spin = party < 2 ? (1 - (1 - party / 2) ** 3) * Math.PI * 6 : 0
      const pump = party < 0.6 ? Math.sin((party / 0.6) * Math.PI) * 0.22 : 0
      at(c, x, y, 1 + pump, () => bigCoin(c, r, Math.sin(time / 1700) * 0.62 + spin, Math.max(0, -trend - 0.35) * 1.4, time))
      add(c, () => {
        const t = (time / 2300) % 1
        const power = Math.sin(Math.min(1, t * 3) * Math.PI)
        const [gx, gy] = [x - r * 0.52, y - r * 0.62]
        if (power > 0) {
          shine(c, gx, gy, r * 0.42 * power, '255,255,235', 0.95)
          line(c, `rgba(255,255,240,${power})`, 2 * k, gx - r * 0.4 * power, gy, gx + r * 0.4 * power, gy)
          line(c, `rgba(255,255,240,${power})`, 2 * k, gx, gy - r * 0.4 * power, gx, gy + r * 0.4 * power)
        }
      })
      chain(true)
      // The grid runs toward you, faster while you win
      const deep = Math.min(130, 90 * k)
      c.save()
      c.beginPath()
      c.rect(0, f, w, deep + 200)
      c.clip()
      add(c, () => shine(c, x, f + 8 * k, w * 0.5, '255,170,70', 0.35))
      c.strokeStyle = trend < -0.15 ? '#ff3d86' : '#a24dff'
      c.lineWidth = 1.6
      c.beginPath()
      for (let i = -12; i <= 12; i++) {
        c.moveTo(w / 2 + i * w * 0.055, f)
        c.lineTo(w / 2 + i * w * 0.4, f + deep * 1.6)
      }
      for (let i = 0; i < 9; i++) {
        const t = ((i + ((time / 700) % 1)) / 9) ** 2.2
        c.moveTo(0, f + t * deep * 1.6)
        c.lineTo(w, f + t * deep * 1.6)
      }
      c.stroke()
      c.restore()
      box(c, '#ffd0f6', 0, f - 1, w, 2)
      // Diamond hands: diamonds fall while you win, and burst out at a gold line
      const gems = Math.round(heat * 16)
      for (let i = 0; i < gems; i++) {
        const t = (time / (3400 + chance(i) * 2200) + chance(i + 40)) % 1
        c.globalAlpha = Math.sin(t * Math.PI)
        at(c, chance(i + 60) * w, f * (0.25 + t * 0.75), k, () => {
          c.scale(Math.max(0.2, Math.abs(Math.cos(time / 500 + i))), 1)
          gem(c, 6 + chance(i + 9) * 4)
        })
      }
      c.globalAlpha = 1
      if (party < 2.4) {
        for (let i = 0; i < 26; i++) {
          const a = chance(i + 5) * Math.PI * 2
          const v = (90 + chance(i + 45) * 250) * k
          const out = (1 - Math.exp(-party * 2.2)) / 2.2
          c.globalAlpha = 1 - smooth(party, 1.2, 2.4)
          at(c, x + Math.cos(a) * v * out * 2.2, y + Math.sin(a) * v * out * 2.2 + 70 * k * party * party, k, () => {
            c.rotate(party * 3 + i)
            gem(c, 6 + chance(i + 85) * 7)
          })
        }
        c.globalAlpha = 1
        // To the Moon
        for (const side of [-1, 1]) {
          const t = party - 0.12 - (side + 1) * 0.12
          if (t < 0) continue
          const high = 60 * t + 330 * t * t
          const [px, py] = [x + side * w * 0.31, f - high * k]
          add(c, () => {
            for (let n = 0; n < 12; n++) dot(c, `rgba(${n < 4 ? '255,240,170' : n < 8 ? '255,140,80' : '200,90,255'},${0.7 * (1 - n / 12)})`, px + Math.sin(n * 2 + time / 40) * n * 0.5, py + (12 + n * 8) * k, (6 - n * 0.35) * k)
          })
          at(c, px, py, k, () => {
            poly(c, '#ff3d86', -13, 12, -6, -2, 6, -2, 13, 12)
            c.fillStyle = '#f4f1ff'
            c.beginPath()
            c.moveTo(-8, 10)
            c.bezierCurveTo(-10, -12, -4, -22, 0, -28)
            c.bezierCurveTo(4, -22, 10, -12, 8, 10)
            c.fill()
            dot(c, '#3fb9e8', 0, -8, 4)
          })
        }
      }
    },
  },
}

export function drawPlace(c: C, ticker: string, w: number, h: number, floor: number, k: number, shack?: CanvasImageSource) {
  const place = PLACES[ticker] ?? PLACES.GOON!
  const sky = c.createLinearGradient(0, 0, 0, floor)
  place.sky.forEach((color, i) => sky.addColorStop([0, 0.55, 1][i]!, color))
  c.fillStyle = sky
  c.fillRect(0, 0, w, h)
  place.still(c, w, floor, k, shack)
  // A little darker, so the line and the text stand out
  c.fillStyle = 'rgba(10,5,30,.2)'
  c.fillRect(0, 0, w, floor)
  c.fillStyle = place.ground
  c.fillRect(0, floor, w, h)
  place.shore?.(c, w, floor, k)
}
