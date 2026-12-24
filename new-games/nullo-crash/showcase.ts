// The picture of Nullo Crash on the Games page: Brand on the Moon, engines warming up, with the Earth coming up behind him.
// The site only shows the saved pictures (nullo-crash.webp and nullo-crash-moving.webp). This is what draws them.
// Everything comes back to where it started after LOOP_MS, so the moving one never jumps.
import * as art from './art'
import { LAMPS, PHOTO } from './scene'

type C = art.Paint
export const LOOP_MS = 2160
export const WIDE = 480
export const TALL = 640
const ROCKET = { x: 292, y: 408, size: 1.26 }
/** The edge of the Moon. */
const horizon = (x: number) => 452 + ((x - 250) / 250) ** 2 * 26 + Math.sin(x / 37) * 2.5 + Math.sin(x / 13 + 1) * 1.2

function glow(c: C, x: number, y: number, r: number, color: string, power: number) {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, `rgba(${color},${power})`)
  g.addColorStop(1, `rgba(${color},0)`)
  c.save()
  c.globalCompositeOperation = 'lighter'
  c.fillStyle = g
  c.fillRect(x - r, y - r, r * 2, r * 2)
  c.restore()
}
function oval(c: C, fill: string | CanvasGradient, x: number, y: number, rx: number, ry: number, turn = 0) {
  c.fillStyle = fill
  c.beginPath()
  c.ellipse(x, y, rx, ry, turn, 0, Math.PI * 2)
  c.fill()
}

function earth(c: C, x: number, y: number, r: number) {
  glow(c, x, y, r * 1.75, '90,170,255', 0.75)
  c.save()
  c.translate(x, y)
  c.beginPath()
  c.arc(0, 0, r, 0, Math.PI * 2)
  c.clip()
  const sea = c.createRadialGradient(r * 0.35, -r * 0.45, r * 0.1, 0, 0, r)
  sea.addColorStop(0, '#7fd4ff')
  sea.addColorStop(0.55, '#2f86dd')
  sea.addColorStop(1, '#1b4aa8')
  c.fillStyle = sea
  c.fillRect(-r, -r, r * 2, r * 2)
  c.scale(r / 100, r / 100)
  // North America, more or less: home is up there
  const land = (d: string, color: string) => {
    c.fillStyle = color
    c.fill(new Path2D(d))
  }
  land('M-78 -46 Q-60 -78 -22 -82 Q6 -92 24 -74 Q12 -66 20 -56 Q34 -62 44 -46 Q34 -38 22 -34 Q14 -20 8 -8 Q10 6 0 4 Q-8 -4 -20 2 Q-22 14 -8 18 Q-4 28 6 30 Q-8 32 -20 20 Q-38 6 -46 -14 Q-52 -34 -78 -46 Z', '#5fd08a')
  land('M4 34 Q28 28 44 44 Q58 52 48 70 Q36 86 26 100 Q12 92 14 72 Q-2 54 4 34 Z', '#5fd08a')
  land('M34 -88 Q54 -94 62 -78 Q54 -64 44 -68 Z', '#eefaff')
  land('M-40 -40 Q-24 -52 -4 -44 Q-14 -28 -30 -26 Z', '#8fe3a0')
  c.strokeStyle = 'rgba(255,255,255,.85)'
  c.lineCap = 'round'
  for (const [a, b, px, wide] of [[-84, -20, 46, 9], [-52, -14, 58, 6], [18, 78, -14, 8], [36, 84, -2, 5], [-30, 22, -62, 7], [-70, -44, 8, 6]] as const) {
    c.lineWidth = wide
    c.beginPath()
    c.moveTo(a, px)
    c.quadraticCurveTo((a + b) / 2, px - 9, b, px)
    c.stroke()
  }
  // Night on one side
  const night = c.createRadialGradient(38, -44, 60, 20, -24, 150)
  night.addColorStop(0, 'rgba(6,8,46,0)')
  night.addColorStop(1, 'rgba(6,8,46,.9)')
  c.fillStyle = night
  c.fillRect(-100, -100, 200, 200)
  c.restore()
  c.strokeStyle = 'rgba(190,232,255,.8)'
  c.lineWidth = 2.5
  c.beginPath()
  c.arc(x, y, r - 1, -2.4, 0.5)
  c.stroke()
}

/** A hole in the ground, lit from the upper right. */
function crater(c: C, x: number, y: number, r: number) {
  const flat = 0.3 + (y - 452) / 900
  oval(c, '#f4f1ff', x - r * 0.03, y + r * 0.07, r * 1.1, r * 1.1 * flat)
  oval(c, '#5f5990', x, y, r, r * flat)
  c.save()
  c.beginPath()
  c.ellipse(x, y, r, r * flat, 0, 0, Math.PI * 2)
  c.clip()
  oval(c, '#9790c0', x - r * 0.2, y + r * flat * 0.5, r * 0.98, r * flat)
  c.restore()
}

/** What stands still: draw it once. */
export function drawMoon(c: C) {
  const sky = c.createLinearGradient(0, 0, 0, 470)
  for (const [stop, color] of [[0, '#070420'], [0.5, '#1c0f52'], [1, '#4b2a8f']] as const) sky.addColorStop(stop, color)
  c.fillStyle = sky
  c.fillRect(0, 0, WIDE, TALL)
  c.save()
  c.globalAlpha = 0.75
  art.stamp(c, art.nebula(), -60, -90, 5)
  c.restore()
  for (let i = 0; i < 120; i++) {
    const big = i % 9 === 0
    c.globalAlpha = 0.35 + art.fixed(i + 300) * 0.6
    oval(c, i % 5 ? '#fff' : '#ffe9b0', art.fixed(i) * WIDE, art.fixed(i + 150) * 440, big ? 1.9 : 1, big ? 1.9 : 1)
  }
  c.globalAlpha = 1
  c.save()
  c.translate(404, 236)
  art.stamp(c, art.soft(art.ringed), 0, 0, 0.5)
  c.restore()
  earth(c, 104, 372, 108)

  // The ground
  const soil = c.createLinearGradient(0, 445, 0, TALL)
  soil.addColorStop(0, '#f1eefc')
  soil.addColorStop(0.35, '#c9c4e2')
  soil.addColorStop(1, '#8a84b4')
  c.fillStyle = soil
  c.beginPath()
  c.moveTo(0, TALL)
  for (let x = 0; x <= WIDE; x += 4) c.lineTo(x, horizon(x))
  c.lineTo(WIDE, TALL)
  c.fill()
  c.save()
  c.clip()
  // Earthlight on the edge, then holes of every size
  c.strokeStyle = 'rgba(150,215,255,.9)'
  c.lineWidth = 7
  c.beginPath()
  for (let x = 0; x <= 240; x += 4) c.lineTo(x, horizon(x))
  c.stroke()
  for (const [x, y, r] of [[40, 484, 17], [196, 472, 11], [420, 486, 20], [470, 468, 9], [92, 508, 10], [360, 478, 8], [62, 574, 47], [440, 566, 36], [176, 616, 26], [340, 630, 20], [150, 530, 9], [392, 528, 11]] as const) crater(c, x, y, r)
  for (let i = 0; i < 46; i++) {
    const y = 470 + art.fixed(i + 70) * 165
    const size = 1.2 + ((y - 460) / 170) * 3 * art.fixed(i + 20)
    const x = art.fixed(i + 510) * WIDE
    oval(c, '#7d78a8', x - size * 0.5, y + size * 0.4, size * 1.2, size * 0.7)
    oval(c, '#efeaff', x, y, size, size * 0.7)
  }
  c.restore()

  // The flag, the trophy, and the way home
  oval(c, 'rgba(50,40,100,.35)', 416, 512, 34, 6)
  art.stamp(c, art.trophy(), 430, 462, 0.44)
  const post = (x: number, y: number) => {
    oval(c, 'rgba(50,40,100,.35)', x - 12, y + 2, 26, 5)
    c.lineJoin = 'round'
    c.strokeStyle = '#000'
    art.shape(c, '#8f4f26', [[x - 4, y - 88], [x + 4, y - 88], [x + 5, y + 2], [x - 5, y + 2]], 3)
    const arrow = (at: number, words: string, color: string) => {
      art.shape(c, color, [[x - 58, at + 13], [x - 42, at], [x + 36, at - 2], [x + 38, at + 25], [x - 42, at + 27]], 3)
      c.fillStyle = '#000'
      c.font = '19px tusker-7600, Impact, sans-serif'
      c.textAlign = 'center'
      c.fillText(words, x - 5, at + 20, 76)
    }
    arrow(y - 84, 'SHACK', '#ffe927')
    arrow(y - 53, '384 400 KM', '#d9914f')
  }
  post(82, 566)
}

function flame(c: C, x: number, y: number, size: number, turn: number, seed: number) {
  c.save()
  c.translate(x, y)
  c.scale(size, size)
  const long = 34 + Math.sin(turn * 9 + seed) * 7
  ;(['#ff5a2e', '#ffb02e', '#fff6b0'] as const).forEach((color, i) => {
    const part = [1, 0.68, 0.36][i]!
    const half = 19 * (0.35 + part * 0.65)
    c.beginPath()
    c.moveTo(-half * 0.8, 0)
    c.bezierCurveTo(-half * 1.35, long * 0.35 * part, -half * 0.5, long * 0.6 * part, Math.sin(turn * 7 + seed) * 4, long * part + Math.sin(turn * 11 + i) * 4 * part)
    c.bezierCurveTo(half * 0.5, long * 0.6 * part, half * 1.35, long * 0.35 * part, half * 0.8, 0)
    c.closePath()
    c.fillStyle = color
    c.fill()
    if (!i) {
      c.lineWidth = 3
      c.strokeStyle = '#000'
      c.stroke()
    }
  })
  c.restore()
}

let parts: Record<'tub' | 'hull' | 'fin' | 'tank' | 'nozzle' | 'flag', art.Sprite> | undefined
/** One moment of the loop. `ground` is what `drawMoon` drew, and `brand` his photo, cut out. */
export function drawShowcase(c: C, ground: CanvasImageSource, brand: CanvasImageSource, ms: number) {
  parts ??= { tub: art.tub(), hull: art.hull(), fin: art.fin(), tank: art.tank(), nozzle: art.nozzle(), flag: art.flag() }
  const t = (ms % LOOP_MS) / LOOP_MS
  const turn = t * Math.PI * 2
  c.lineCap = c.lineJoin = 'round'
  c.drawImage(ground, 0, 0, WIDE, TALL)
  // Stars that twinkle, and one that falls
  for (let i = 0; i < 14; i++) {
    const power = Math.max(0, Math.sin(turn * (1 + (i % 2)) + i * 2.4))
    const [x, y] = [art.fixed(i + 41) * WIDE, art.fixed(i + 77) * 290]
    glow(c, x, y, 9, '255,250,225', power * 0.9)
    art.lines(c, `rgba(255,255,255,${power})`, 1.3, [[x - 6 * power, y], [x + 6 * power, y]], [[x, y - 6 * power], [x, y + 6 * power]])
  }
  if (t > 0.35 && t < 0.62) {
    const go = (t - 0.35) / 0.27
    const [x, y] = [190 + go * 230, 150 + go * 76]
    const tail = c.createLinearGradient(x, y, x - 74, y - 24)
    tail.addColorStop(0, `rgba(255,255,255,${Math.sin(go * Math.PI)})`)
    tail.addColorStop(1, 'rgba(160,200,255,0)')
    c.strokeStyle = tail
    c.lineWidth = 3
    c.lineCap = 'round'
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(x - 74, y - 24)
    c.stroke()
  }
  // The flag, held out by its pole: there's no wind up there
  c.save()
  c.translate(48, 472)
  c.rotate(-0.05)
  c.transform(1, Math.sin(turn) * 0.02, 0, 1, 0, 0)
  c.strokeStyle = '#000'
  art.stamp(c, parts.flag, 0, 0, 1.02)
  c.restore()

  // The rocket shakes, ready to go
  const { x, y, size } = ROCKET
  const foot = y + 142 * size
  oval(c, 'rgba(50,40,100,.4)', x, foot + 4, 118, 15)
  glow(c, x, foot - 6, 150, '255,150,70', 0.6 + Math.sin(turn * 8) * 0.1)
  const dust = (from: number, to: number, power: number) => {
    // Dust flies low and straight to both sides
    for (let i = from; i < to; i++) {
      const age = (t * 2 + art.fixed(i + 5)) % 1
      const side = i % 2 ? 1 : -1
      const out = 1 - (1 - age) ** 2
      c.globalAlpha = power * Math.min(1, age * 7) * (1 - age) ** 0.8
      oval(c, ['#fffaf0', '#ded8f4', '#ffdcb0'][i % 3]!, x + side * (16 + out * (120 + art.fixed(i + 50) * 150)), foot + 2 - out * art.fixed(i + 90) * 34, 12 + out * 30, 10 + out * 21)
    }
    c.globalAlpha = 1
  }
  dust(0, 22, 0.8)
  c.save()
  c.translate(x + Math.sin(turn * 13) * 1.7, y + Math.sin(turn * 17 + 1) * 1.5)
  c.rotate(-0.035 + Math.sin(turn * 11) * 0.008)
  c.scale(size, size)
  c.strokeStyle = '#000'
  for (const n of art.NOZZLES) flame(c, n.x, n.y, n.size, turn, n.x)
  art.stamp(c, parts.nozzle, 0, 90)
  for (const side of [-1, 1]) {
    c.save()
    c.scale(side, 1)
    art.stamp(c, parts.fin, 40, 30)
    art.stamp(c, parts.tank, 68, 54)
    c.restore()
  }
  art.stamp(c, parts.tub)
  c.imageSmoothingQuality = 'high'
  c.drawImage(brand, PHOTO.x, PHOTO.y, PHOTO.w * PHOTO.scale, PHOTO.h * PHOTO.scale)
  art.stamp(c, parts.hull)
  // Party lights around the rim
  const rim = (p: number) => [-61 + 122 * p, 1 + Math.sin(p * Math.PI) * 16] as const
  c.lineWidth = 2
  c.beginPath()
  for (let i = 0; i <= 14; i++) c.lineTo(...rim(i / 14))
  c.stroke()
  for (let i = 0; i < 9; i++) {
    const [bx, by] = rim((i + 0.5) / 9)
    const on = (i + Math.floor(t * 6)) % 3 === 0
    if (on) glow(c, bx, by + 3.6, 12, '255,240,190', 0.8)
    art.dot(c, LAMPS[i % LAMPS.length]!, bx, by + 3.6, 3.8, 1.5)
  }
  glow(c, PHOTO.lamp.x, PHOTO.lamp.y, 19 + Math.sin(turn * 2) * 2, '255,246,205', 0.95)
  c.restore()
  dust(22, 34, 0.6)
}
