import * as art from './art'
import { friend } from './friends'
import { climbAt, comes, FIREWORKS, FRIENDS, GATES, MAX, MEET_MS, sameGate, spotAt, starry, TOUCH } from './rules'

export type Phase = 'ground' | 'flying' | 'crashed' | 'top'

export interface View {
  phase: Phase
  /** Natural log of the exact multiplier. Never pass the rounded one: the world would move in steps. */
  climb: number
  /** Milliseconds, from any start. */
  time: number
  /** Seconds until takeoff. */
  wait: number
  /** How much of the top and the bottom is covered by text and buttons, in CSS pixels. The rocket stays clear of it. */
  top: number
  bottom: number
  /** How full the tank was pumped, from 0 to 1. */
  fuel?: number
  /** You're aboard, so you can tap the friends you pass. */
  aboard?: boolean
  /** How often you met each friend: only new ones ask for a tap. */
  met?: Readonly<Record<string, number>>
  /** Your record before this flight, for the gold gate. */
  record?: number
  /** The number of the round. */
  round?: number
  /** You're coming down: then this fills the picture instead of the flight. */
  landing?: Landing
}
export interface Landing {
  /** From 0 to 1, on the ground. Then `rest` counts the seconds. */
  t: number
  rest: number
  /** In the units of `art.ts`, from the middle of the Shack. */
  x: number
  v: number
  wind: number
  /** What the points are multiplied by. */
  bonus: number
  others: readonly { id: number; name: string; x: number }[]
}

type Paint = CanvasRenderingContext2D
type Color = readonly [number, number, number]
interface Bit {
  kind: 'smoke' | 'spark' | 'paper'
  x: number
  y: number
  vx: number
  vy: number
  age: number
  life: number
  size: number
  color: string
  gravity: number
}
interface Piece {
  x: number
  y: number
  vx: number
  vy: number
  turn: number
  spin: number
  draw: (c: Paint) => void
}
interface Jumper {
  age: number
  side: number
  lane: number
  name: string
  won: string
  mine: boolean
}

/** Everything on screen follows the height only. It must never hint at when it blows up: the page doesn't know either. */
const distance = (climb: number) => 900 * climb + 1400 * climb * climb
const heightOf = (multiplier: number) => distance(Math.log(multiplier))

/** From dusk to deep space: how high, then the colours at the top, the middle and the bottom. */
const SKY: readonly [number, Color, Color, Color][] = [
  [0, [31, 37, 96], [150, 74, 140], [255, 158, 84]],
  [0.18, [28, 32, 90], [112, 64, 146], [244, 130, 104]],
  [0.42, [22, 27, 80], [62, 58, 138], [160, 92, 158]],
  [0.7, [15, 20, 64], [35, 50, 116], [66, 96, 164]],
  [1.1, [9, 13, 46], [18, 34, 82], [30, 78, 124]],
  [1.6, [6, 8, 30], [12, 18, 54], [20, 44, 88]],
  [2.3, [10, 6, 32], [22, 12, 56], [38, 18, 78]],
  [3.9, [24, 8, 44], [52, 16, 78], [96, 30, 100]],
]
const CONFETTI = ['#ff9cdd', '#5fd0b4', '#ffe927', '#70acfe', '#ffffff', '#ffa24b']
export const LAMPS = ['#ff6161', '#ffe927', '#5fd0b4', '#70acfe', '#ff9cdd']
/**
 * Who's in the spa: which part of the photo is above the water (x, y, width, height), how wide that is, and where they sit. Those behind come
 * first. The photos themselves are in `main.ts`, in the same order.
 */
const BATHERS = [
  { cut: [60, 0, 730, 600], w: 40, x: 1, y: -3 },
  { cut: [90, 0, 510, 480], w: 33, x: -23, y: 2 },
  { cut: [185, 0, 440, 390], w: 32, x: 24, y: 2 },
] as const
/** Where feet touch the ground around the Shack: x, then y. Up in the trees on the left, down on the rocks on the right. */
const GROUND = [[-230, -46], [-160, -40], [-148, 14], [-72, 14], [-62, 44], [106, 46], [120, 60], [165, 74], [185, 108], [260, 112]] as const
const groundAt = (x: number) => {
  const i = Math.max(1, GROUND.findIndex(([gx]) => x < gx))
  const [[ax, ay], [bx, by]] = [GROUND[i - 1]!, GROUND[i]!]
  return ay + (by - ay) * Math.min(1, Math.max(0, (x - ax) / (bx - ax)))
}
/** Where the points hang in the air: x, y. */
const SIGNS = [[-110, -76], [22, -14], [136, 20]] as const
export const PHOTO = { w: 428, h: 500, scale: 0.3, x: -68, y: -130, lamp: { x: -11.5, y: -118 } }

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (v: number, from: number, to: number) => {
  const t = clamp((v - from) / (to - from))
  return t * t * (3 - 2 * t)
}
const wrap = (value: number, size: number) => ((value % size) + size) % size
const fixed = (i: number) => {
  const v = Math.sin(i * 91.7 + 3.1) * 24634.6345
  return v - Math.floor(v)
}
const any = <T>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)]!
const between = (a: number, b: number) => a + Math.random() * (b - a)

function skyAt(climb: number) {
  let i = 0
  while (i < SKY.length - 2 && climb > SKY[i + 1]![0]) i++
  const [a, b] = [SKY[i]!, SKY[i + 1]!]
  const t = clamp((climb - a[0]) / (b[0] - a[0]))
  return ([1, 2, 3] as const).map((n) => `rgb(${a[n].map((v, k) => Math.round(v + (b[n][k]! - v) * t)).join()})`) as [string, string, string]
}
/** A new flame at 2x, 5x and 10x, together with the button. */
const FLAMES = [
  { from: Math.log(10), colors: ['#a34bff', '#ff9cdd', '#fff'] },
  { from: Math.log(5), colors: ['#ff3d7f', '#ff9a4b', '#fff6c9'] },
  { from: Math.log(2), colors: ['#ffa21f', '#ffe94a', '#fff'] },
  { from: -1, colors: ['#ff5a2e', '#ffb02e', '#fff6b0'] },
] as const
const flameAt = (climb: number) => FLAMES.find((x) => climb >= x.from)!.colors
/** Shooting stars, by the height where each one starts: one here and there, and many on a starry flight. */
const FALLING = [3.9, 8.6, 12.5]
const SHOWER = [1.12, 1.19, 1.24, 1.31, ...Array.from({ length: 26 }, (_, i) => 13.2 * 1.017 ** i)]

/** Brand holds the middle of the screen while the world rushes past, faster and faster. */
export function createScene(calm: boolean) {
  const once = {
    shack: art.soft(art.shack),
    hull: art.hull(),
    tub: art.tub(),
    fin: art.fin(),
    tank: art.tank(),
    nozzle: art.nozzle(),
    chute: art.chute(['#ff6161', '#fff4d6', '#5fd0b4', '#ffe927', '#70acfe', '#ff9cdd']),
    small: LAMPS.map((color) => art.chute([color, '#fff', color, '#fff'], 30)),
    clouds: [
      [art.cloud('#ffd9c2', '#c9779b', 1), art.cloud('#ffcdbd', '#b56c9c', 5)],
      [art.cloud('#c3c6ee', '#6a68ad', 9), art.cloud('#aeb4e6', '#5a5ba4', 14)],
    ],
    earth: art.soft(art.earth),
    station: art.soft(art.station),
    rocks: art.soft(() => [art.rock(1), art.rock(12), art.rock(23)]),
    comet: art.soft(art.comet),
    trophy: art.soft(art.trophy),
    flag: art.soft(art.flag),
    curtain: art.curtain(),
    nebula: art.nebula(),
    ringed: art.soft(art.ringed),
    yard: art.soft(art.yard),
    leftWood: art.soft(art.leftWood),
    behind: art.soft(art.behind),
    backTree: art.soft(art.backTree),
    lineTree: art.soft(art.lineTree),
    pad: art.soft(art.pad),
    frontTree: art.soft(art.frontTree),
  }
  const collar = art.collar(once.hull)
  const sheet = document.createElement('canvas')
  let wide: { w: number; far: art.Sprite; trees: art.Sprite; near: art.Sprite; shore: art.Sprite; herbs: art.Sprite; tall: art.Sprite; wood: art.Sprite } | undefined
  let brand: art.Sprite | undefined
  const bathers: (art.Sprite | undefined)[] = []

  let last = 0
  let lift = 0
  let shake = 0
  let flash = 0
  let bang = 9
  let boost = 0
  let broke = 0
  let down = 0
  let scroll = 0
  let size = 1
  let rocket = { x: 0, y: 0 }
  let ground = 0
  /** Where it blew up. */
  let origin = 0
  let bits: Bit[] = []
  let pieces: Piece[] = []
  let jumpers: Jumper[] = []
  let jumped = 0
  const friends = new Map<string, art.Sprite>()
  /** The friend you're passing, where, and how big: for taps. */
  let near: { id: string; x: number; y: number; r: number } | undefined
  /** Friends you tapped on this flight, and how long ago. */
  let caught: { id: string; age: number; x: number; y: number }[] = []
  let pumped = 0
  /** On the Moon with your bet: then it rains coins. */
  let rich = false
  let touched = false

  const add = (kind: Bit['kind'], more: Partial<Bit>) => {
    if (bits.length > 420) bits.shift()
    bits.push({ kind, x: rocket.x, y: rocket.y, vx: 0, vy: 0, age: 0, life: 1, size: 6, color: '#fff', gravity: 0, ...more })
  }
  function burst(kind: Bit['kind'], count: number, speed: number, more: () => Partial<Bit>) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const v = speed * between(0.25, 1)
      add(kind, { vx: Math.cos(angle) * v, vy: Math.sin(angle) * v, ...more() })
    }
  }

  function drawBits(c: Paint, dt: number, moved: number) {
    bits = bits.filter((b) => (b.age += dt) < b.life)
    for (const b of bits) {
      b.vy += b.gravity * dt
      const drag = Math.exp(-dt * (b.kind === 'paper' ? 1.6 : 1.9))
      b.vx *= drag
      if (b.kind !== 'spark') b.vy *= drag
      b.x += b.vx * dt
      b.y += b.vy * dt + (b.kind === 'paper' ? 0 : moved)
      if (b.kind === 'smoke' && b.y > ground - 6) b.y = ground - 6
    }
    const smoke = bits.filter((b) => b.kind === 'smoke')
    const round = (b: Bit) => {
      const t = b.age / b.life
      return b.size * (0.45 + 0.75 * Math.sqrt(t)) * (1 - smooth(t, 0.55, 1))
    }
    for (const b of smoke) {
      const r = round(b)
      if (r < 1) continue
      c.fillStyle = b.color
      c.beginPath()
      c.arc(b.x, b.y, r, 0, Math.PI * 2)
      c.fill()
    }
    for (const b of bits) {
      const t = b.age / b.life
      if (b.kind === 'smoke') continue
      c.globalAlpha = 1 - smooth(t, 0.6, 1)
      c.fillStyle = b.color
      if (b.kind === 'spark') {
        c.beginPath()
        c.arc(b.x, b.y, b.size * (1 - t * 0.6), 0, Math.PI * 2)
        c.fill()
      } else {
        c.save()
        c.translate(b.x, b.y)
        c.rotate(b.age * 6 + b.size)
        c.scale(1, Math.cos(b.age * 9 + b.size))
        c.fillRect(-b.size * 0.7, -b.size * 0.45, b.size * 1.4, b.size * 0.9)
        c.restore()
      }
    }
    c.globalAlpha = 1
  }

  /** The last stretch: stars turn into lines. From the height only, so it says nothing about the bang. */
  function hyperspace(c: Paint, w: number, h: number, power: number, time: number) {
    if (power <= 0 || calm) return
    const far = Math.hypot(w, h) * 0.62
    c.save()
    c.translate(rocket.x, rocket.y)
    c.globalCompositeOperation = 'lighter'
    c.lineCap = 'round'
    ;['255,255,255', '143,220,255', '255,170,235'].forEach((color, layer) => {
      c.strokeStyle = `rgba(${color},${0.75 * power})`
      c.lineWidth = 1.4 + layer * 0.7
      c.beginPath()
      for (let i = layer; i < 84; i += 3) {
        const angle = fixed(i + 301) * Math.PI * 2
        const t = (time / (900 - 420 * power) + fixed(i + 401)) % 1
        const from = 60 + far * t * t
        const to = from + (12 + 230 * t) * power
        c.moveTo(Math.cos(angle) * from, Math.sin(angle) * from)
        c.lineTo(Math.cos(angle) * to, Math.sin(angle) * to)
      }
      c.stroke()
    })
    c.restore()
  }
  /** Golden light behind him, turning slowly. */
  function rays(c: Paint, w: number, h: number, power: number, time: number) {
    if (power <= 0) return
    const r = Math.hypot(w, h) * 0.75
    c.save()
    c.translate(rocket.x, rocket.y)
    c.rotate(calm ? 0 : time / 5200)
    const g = c.createRadialGradient(0, 0, 30, 0, 0, r)
    g.addColorStop(0, `rgba(255,226,120,${0.62 * power})`)
    g.addColorStop(0.45, `rgba(255,160,90,${0.24 * power})`)
    g.addColorStop(1, 'rgba(255,120,200,0)')
    c.fillStyle = g
    c.beginPath()
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2
      c.moveTo(0, 0)
      c.arc(0, 0, r, a, a + Math.PI / 14)
    }
    c.fill()
    c.restore()
  }
  /** Each one climbs, bursts and falls. Drawn from the time alone, with one line for all its sparks. */
  function fireworks(c: Paint, w: number, from: number, to: number) {
    c.save()
    c.globalCompositeOperation = 'lighter'
    c.lineCap = 'round'
    FIREWORKS.forEach((shell, n) => {
      const age = down - shell.at
      if (age < -0.5 || age > 1.6) return
      const x = shell.x * w
      const y = from + shell.y * (to - from)
      if (age < 0) {
        const up = 1 - (-age / 0.5) ** 2
        const at = to + (y - to) * up
        c.strokeStyle = `rgba(${shell.color},.9)`
        c.lineWidth = 3
        c.beginPath()
        c.moveTo(x, at)
        c.lineTo(x + Math.sin(at / 9) * 2, at + 34 * (1 - up) + 8)
        c.stroke()
        return
      }
      if (age < 0.3) glow(c, x, y, 150 * size, shell.color, 0.8 * (1 - age / 0.3))
      const reach = Math.min(170, w * 0.3) * (0.8 + fixed(n + 71) * 0.4)
      const spot = (i: number, t: number) => {
        const angle = (i / 34) * Math.PI * 2 + n
        const out = reach * (1 - Math.exp(-Math.max(0, t) * 3.4)) * (i % 2 ? 1 : 0.62)
        return [x + Math.cos(angle) * out, y + Math.sin(angle) * out + 46 * Math.max(0, t) ** 2] as const
      }
      const fade = 1 - smooth(age, 0.7, 1.6)
      for (const [color, wide, back] of [[shell.color, 4, 0.13], ['255,255,255', 1.6, 0.05]] as const) {
        c.strokeStyle = `rgba(${color},${fade})`
        c.lineWidth = wide
        c.beginPath()
        for (let i = 0; i < 34; i++) {
          c.moveTo(...spot(i, age - back))
          c.lineTo(...spot(i, age))
        }
        c.stroke()
      }
    })
    c.restore()
  }
  /** Rings that run over the Moon from where he lands. */
  function slam(c: Paint, w: number, soil: number) {
    for (const wait of [0, 0.14, 0.3]) {
      const t = (down - TOUCH - wait) / 0.8
      if (t <= 0 || t >= 1) continue
      const r = Math.sqrt(t) * Math.min(w * 0.75, 620)
      c.strokeStyle = `rgba(255,240,180,${(1 - t) * 0.9})`
      c.lineWidth = (1 - t) * 12 * size
      c.beginPath()
      c.ellipse(rocket.x, soil, r, r * 0.16, 0, 0, Math.PI * 2)
      c.stroke()
    }
  }
  /** Your winnings, raining down in front of everything. */
  function coins(c: Paint, w: number, h: number) {
    for (let i = 0; i < 46; i++) {
      const t = (down - 2 - fixed(i + 501) * 2.6) / (1.25 + fixed(i + 551) * 0.5)
      if (t <= 0 || t >= 1) continue
      const r = (8 + fixed(i + 601) * 7) * Math.min(1.3, size)
      c.save()
      c.translate(fixed(i + 651) * w, -20 + t * (0.35 + 0.65 * t) * (h + 40))
      c.rotate(i)
      c.scale(Math.max(0.16, Math.abs(Math.cos(t * 9 + i))), 1)
      c.fillStyle = i % 3 ? '#ffc93c' : '#ffa24b'
      c.strokeStyle = '#000'
      c.lineWidth = 2
      c.beginPath()
      c.arc(0, 0, r, 0, Math.PI * 2)
      c.fill()
      c.stroke()
      c.strokeStyle = '#b8650a'
      c.lineWidth = 1.6
      c.beginPath()
      c.arc(0, 0, r * 0.6, 0, Math.PI * 2)
      c.stroke()
      c.restore()
    }
  }

  /** His lamp: the only light once it's dark. */
  function beam(c: Paint, x: number, y: number, angle: number, long: number, power: number) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    c.globalCompositeOperation = 'lighter'
    for (const [spread, strength] of [[0.3, 0.2], [0.17, 0.34]] as const) {
      const g = c.createLinearGradient(0, 0, long, 0)
      g.addColorStop(0, `rgba(255,244,196,${strength * power})`)
      g.addColorStop(0.35, `rgba(255,238,170,${strength * power * 0.55})`)
      g.addColorStop(1, 'rgba(255,238,170,0)')
      c.fillStyle = g
      c.beginPath()
      c.moveTo(0, 0)
      c.arc(0, 0, long, -spread, spread)
      c.closePath()
      c.fill()
    }
    c.restore()
  }
  function glow(c: Paint, x: number, y: number, r: number, color: string, power: number) {
    if (power <= 0) return
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(${color},${power})`)
    g.addColorStop(1, `rgba(${color},0)`)
    c.save()
    c.globalCompositeOperation = 'lighter'
    c.fillStyle = g
    c.fillRect(x - r, y - r, r * 2, r * 2)
    c.restore()
  }

  function bulbs(c: Paint, from: [number, number], to: [number, number], sag: number, count: number, time: number, r: number) {
    const at = (t: number) => [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t + Math.sin(t * Math.PI) * sag] as const
    c.strokeStyle = '#000'
    c.lineWidth = 2
    c.beginPath()
    for (let i = 0; i <= 14; i++) c.lineTo(...at(i / 14))
    c.stroke()
    for (let i = 0; i < count; i++) {
      const [x, y] = at((i + 0.5) / count)
      const on = calm || (Math.floor(time / 900) + i) % 3 !== 0
      c.fillStyle = LAMPS[i % LAMPS.length]!
      c.globalAlpha = on ? 1 : 0.45
      c.beginPath()
      c.arc(x, y + r, r, 0, Math.PI * 2)
      c.fill()
      c.globalAlpha = 1
      c.lineWidth = 1.5
      c.stroke()
    }
  }

  function flame(c: Paint, x: number, y: number, scale: number, long: number, climb: number, time: number) {
    const colors = flameAt(climb)
    c.save()
    c.translate(x, y)
    c.scale(scale, scale)
    ;[1, 0.68, 0.36].forEach((part, i) => {
      const half = 19 * (0.35 + part * 0.65)
      const tip = long * part + (calm ? 0 : Math.sin(time / 31 + i * 2 + x) * 7 * part)
      const lean = calm ? 0 : Math.sin(time / 47 + x) * 5
      c.beginPath()
      c.moveTo(-half * 0.8, 0)
      c.bezierCurveTo(-half * 1.35, long * 0.35 * part, -half * 0.5, long * 0.6 * part, lean, tip)
      c.bezierCurveTo(half * 0.5, long * 0.6 * part, half * 1.35, long * 0.35 * part, half * 0.8, 0)
      c.closePath()
      c.fillStyle = colors[i]!
      c.fill()
      if (!i) {
        c.lineWidth = 3
        c.strokeStyle = '#000'
        c.stroke()
      }
    })
    c.restore()
  }

  /** Brand himself, leaning on the rim. */
  function person(c: Paint) {
    if (brand) {
      art.stamp(c, brand, PHOTO.x, PHOTO.y, PHOTO.scale)
      return
    }
    // Until his photo is there, or if it can't be loaded
    c.lineWidth = 3
    c.strokeStyle = '#000'
    c.fillStyle = '#2b3d6b'
    c.beginPath()
    c.ellipse(0, 0, 54, 62, 0, Math.PI, 0)
    c.fill()
    c.stroke()
    c.fillStyle = '#e0a57c'
    c.beginPath()
    c.arc(-14, -88, 30, 0, Math.PI * 2)
    c.fill()
    c.stroke()
    c.fillStyle = '#1c1720'
    c.fillRect(-45, -114, 62, 9)
    c.strokeRect(-32, -92, 16, 11)
    c.strokeRect(-10, -92, 16, 11)
    c.beginPath()
    c.arc(-13, -76, 9, 0.2, Math.PI - 0.2)
    c.stroke()
  }
  function lamp(c: Paint, power: number) {
    const { x, y } = PHOTO.lamp
    glow(c, x, y, 15 + power * 5, '255,246,205', 0.9)
  }

  /** A small cartoon under a parachute, or standing where they came down. */
  function swimmer(c: Paint, x: number, y: number, k: number, name: string, mine: boolean, pose: 'air' | 'spa' | 'stand', time: number, tilt = 0, open = 1) {
    c.save()
    c.translate(x, y)
    c.scale(k, k)
    if (open > 0) {
      c.save()
      c.translate(0, -22)
      c.rotate(tilt)
      c.globalAlpha = Math.min(1, open * 1.6)
      c.lineWidth = 1.6
      c.beginPath()
      for (const at of [-28, -10, 10, 28]) {
        c.moveTo(at, -34 * open)
        c.lineTo(0, 0)
      }
      c.stroke()
      c.translate(0, -34 * open)
      c.scale(1 + (1 - open) * 0.5, open)
      art.stamp(c, once.small[mine ? 1 : 2 + (name.length % 3)]!)
      c.restore()
    }
    c.save()
    c.rotate(tilt * 0.6)
    const wave = calm ? 0 : Math.sin(time / 130) * 3
    if (pose !== 'spa') {
      const kick = pose === 'air' && !calm ? Math.sin(time / 110) * 3 : 0
      art.lines(c, '#000', 6.4, [[-3, -8], [-4 - kick, 0]], [[3, -8], [4 - kick, 0]])
      art.lines(c, '#e0a57c', 3.2, [[-3, -8], [-4 - kick, 0]], [[3, -8], [4 - kick, 0]])
    }
    art.lines(c, '#000', 6, [[-5, -17], [-11, -27 + wave]], [[5, -17], [11, -27 - wave]])
    art.lines(c, '#e0a57c', 3, [[-5, -17], [-11, -27 + wave]], [[5, -17], [11, -27 - wave]])
    art.shape(c, mine ? '#ff6161' : '#70acfe', [[-6, -20], [6, -20], [5, -6], [-5, -6]], 2)
    art.dot(c, '#e0a57c', 0, -26, 7, 2)
    c.fillStyle = mine ? '#ffe927' : '#fff'
    c.beginPath()
    c.arc(0, -27, 7.2, Math.PI, 0)
    c.fill()
    c.stroke()
    // Swimming goggles
    art.lines(c, '#000', 2.2, [[-7, -26], [7, -26]])
    for (const side of [-1, 1]) art.dot(c, '#9fe3ff', side * 2.9, -25.6, 2.4, 1.3)
    c.restore()
    c.font = '900 10px -apple-system, sans-serif'
    c.textAlign = 'center'
    c.lineWidth = 3.4
    c.fillStyle = mine ? '#ffe927' : '#fff'
    const below = pose === 'air' ? 13 : -40
    c.strokeText(name, 0, below)
    c.fillText(name, 0, below)
    c.restore()
  }

  /** Drawn over the Shack: the points, whoever is there already, and you. */
  function descent(c: Paint, drop: Landing, camp: number, back: number, s: number, from: number, time: number) {
    const at = (x: number, y: number) => [camp + x * s, back + y * s] as const
    const spot = spotAt(drop.x)
    c.strokeStyle = '#000'
    SIGNS.forEach(([sx, sy], i) => {
      const points = [10, 3, 1][i]!
      const hit = drop.rest > 0 && spot.points === points
      if (drop.rest > 0 && !hit) return
      const [x, y] = at(sx, sy - (hit ? Math.min(1, drop.rest * 1.4) * 34 : calm ? 0 : Math.sin(time / 260 + i) * 3))
      const k = s * (hit ? 1.5 : i ? 0.9 : 1.15)
      c.save()
      c.translate(x, y)
      c.scale(k, k)
      c.font = '900 17px -apple-system, sans-serif'
      const text = `+${points * drop.bonus}`
      const half = c.measureText(text).width / 2 + 7
      c.beginPath()
      c.roundRect(-half, -12, half * 2, 24, 9)
      c.fillStyle = i ? '#fff' : '#ffe927'
      c.fill()
      c.lineWidth = 2.6
      c.stroke()
      if (!hit) art.shape(c, '#000', [[-5, 13], [5, 13], [0, 20]])
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillStyle = '#000'
      c.fillText(text, 0, 1)
      c.restore()
    })
    const poseAt = (x: number) => (spotAt(x).points === 10 ? 'spa' : 'stand')
    for (const other of drop.others) swimmer(c, ...at(other.x, groundAt(other.x)), s * 1.1, other.name, false, poseAt(other.x), time + other.id * 900, 0, 0)
    const [x, floor] = at(drop.x, groundAt(drop.x))
    const y = from + (floor - from) * drop.t
    const down = drop.rest > 0
    // Its shadow shows where you'd come down
    if (!down) {
      c.fillStyle = `rgba(0,0,0,${0.12 + drop.t * 0.3})`
      c.beginPath()
      c.ellipse(x, floor, (16 - drop.t * 5) * s, 4 * s, 0, 0, Math.PI * 2)
      c.fill()
    }
    const wet = down && spot.points === 10
    swimmer(c, x, y, s * 1.35, 'You', true, down ? poseAt(drop.x) : 'air', time, calm ? 0 : Math.max(-0.45, Math.min(0.45, drop.v / 420)), down ? Math.max(0, 1 - drop.rest * 2.2) : Math.min(1, 0.3 + drop.t * 9))
    if (wet || (down && spot.points === 0 && drop.x < 0)) {
      // Water, or needles
      const n = calm ? 0 : 26
      for (let i = 0; i < n; i++) {
        const t = drop.rest * (0.9 + fixed(i + 5) * 0.6)
        if (t > 1) continue
        const a = -Math.PI * (0.12 + fixed(i) * 0.76)
        const v = 70 + fixed(i + 50) * 110
        art.dot(c, wet ? (i % 3 ? '#9fe3ff' : '#fff') : i % 2 ? '#418a68' : '#205550', x + Math.cos(a) * v * t * s, y + (Math.sin(a) * v * t + 190 * t * t) * s, (1 - t) * 5.5 * s, 1.4)
      }
    }
  }

  return {
    /** Someone you can meet on the way up. */
    meet(id: string, picture: HTMLImageElement) {
      const sprite = friend(id, picture)
      if (sprite) friends.set(id, sprite)
    },
    /** What's at this place in the picture, in CSS pixels. */
    at(x: number, y: number): { friend: string } | { rocket: true } | undefined {
      if (near && Math.hypot(x - near.x, y - near.y) < near.r) return { friend: near.id }
      if (Math.abs(x - rocket.x) < 105 * size && y > rocket.y - 150 * size && y < rocket.y + 150 * size) return { rocket: true }
    },
    /** You met them: they jump for joy. */
    greet(id: string) {
      if (near?.id === id) {
        caught.push({ id, age: 0, x: near.x, y: near.y })
        const { x, y } = near
        burst('paper', 34, 420, () => ({ x, y, color: any(CONFETTI), life: between(0.8, 1.5), size: between(5, 9), gravity: 240 }))
      }
    },
    /** A tap on the pump. */
    pump() {
      pumped = 1
      for (const side of [-1, 1]) add('smoke', { x: rocket.x + side * 68 * size, y: rocket.y + 24 * size, vx: side * between(40, 120), vy: between(-90, -30), life: 0.5, size: 9 * size, color: '#ff9cdd' })
    },
    /** His cut-out photo. */
    dress(picture: HTMLImageElement) {
      brand = art.photo(picture, PHOTO.w, PHOTO.h)
    },
    /** Someone gets in the spa: `i` is their place in `BATHERS`. */
    join(i: number, picture: HTMLImageElement) {
      const who = BATHERS[i]
      if (who) bathers[i] = art.bather(picture, who.cut, who.w)
    },
    reset() {
      lift = shake = flash = broke = down = boost = scroll = 0
      bang = 9
      bits = []
      pieces = []
      rich = touched = false
      jumpers = []
      jumped = 0
      caught = []
      near = undefined
    },
    /** Someone got out in time: they float away with their winnings. */
    jump(name: string, won: string, mine = false) {
      jumpers.push({ age: 0, side: jumped % 2 ? 1 : -1, lane: Math.floor(jumped / 2) % 3, name, won, mine })
      jumped++
    },
    liftoff(fuel = 0) {
      shake = 9 + fuel * 6
      if (fuel === 1) burst('paper', 70, 700, () => ({ color: any(CONFETTI), life: between(1, 1.9), size: between(6, 10), gravity: 300 }))
      boost = 1
      flash = 0.35
    },
    /** Through a gate: a push, and sparks in its colour. Confetti is for winning. */
    gate(color: string, strong: boolean) {
      boost = Math.max(boost, strong ? 1 : 0.6)
      if (calm) return
      if (strong) flash = Math.max(flash, 0.16)
      for (let i = 0; i < (strong ? 34 : 18); i++) {
        const a = Math.random() * Math.PI * 2
        const v = between(260, 560)
        add('spark', { x: rocket.x + Math.cos(a) * 110 * size, y: rocket.y + 30 * size + Math.sin(a) * 24 * size, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.4 + 120, color: i % 3 ? `rgb(${color})` : '#fff', life: between(0.4, 0.9), size: between(2, 4.5) })
      }
    },
    /** At 50x. The rest of the party follows by itself, from the time since then. */
    moon(won: boolean) {
      rich = won
      flash = 1
      shake = 16
      burst('spark', 60, 900, () => ({ color: any(['#fff', '#ffe927', '#8fdcff']), life: between(0.4, 0.9), size: between(2, 5) }))
    },
    win() {
      flash = 0.35
      burst('paper', 90, 760, () => ({ color: any(CONFETTI), life: between(1.3, 2.2), size: between(6, 11), gravity: 320 }))
    },
    crash() {
      origin = rocket.x
      shake = 26
      flash = 1
      bang = 0
      burst('spark', 54, 640, () => ({ color: any(['#ff6161', '#ffa24b', '#ffe927', '#fff']), life: between(0.4, 0.9), size: between(3, 7), gravity: 500 }))
      burst('smoke', 30, 330, () => ({ color: any(['#fff6e0', '#ffcf8a', '#c9b7d6', '#8d85a8']), life: between(0.8, 1.7), size: between(20, 42) * size, gravity: -40 }))
      const throwOff = (x: number, y: number, draw: Piece['draw']) =>
        pieces.push({ x: x * size, y: y * size, vx: x * between(4, 7) + between(-60, 60), vy: between(-420, -120) + y, turn: 0, spin: between(-9, 9), draw })
      // The planks: strips of the tub itself
      for (let i = 0; i < 7; i++) {
        const w = 108 / 7
        const left = -54 + i * w
        throwOff(left + w / 2, 58, (c) => {
          c.save()
          c.beginPath()
          c.rect(-w / 2, -28, w, 58)
          c.clip()
          art.stamp(c, once.hull, -(left + w / 2), -58)
          c.restore()
          c.lineWidth = 3
          c.strokeStyle = '#000'
          c.strokeRect(-w / 2, -28, w, 54)
        })
      }
      for (const side of [-1, 1]) {
        throwOff(side * 70, 56, (c) => art.stamp(c, once.tank))
        throwOff(side * 50, 50, (c) => {
          c.scale(side, 1)
          art.stamp(c, once.fin, -26, -40)
        })
      }
      throwOff(0, 100, (c) => art.stamp(c, once.nozzle, 0, -10))
    },

    draw(c: Paint, w: number, h: number, view: View) {
      const { time, wait, fuel = 0, landing: drop } = view
      // On the way down, you see the Shack come closer, whatever the rocket is doing
      const phase = drop ? 'ground' : view.phase
      const climb = drop ? 0.3 * (1 - drop.t) ** 1.6 : view.climb
      const dt = Math.min(0.05, Math.max(0, (time - last) / 1000))
      last = time
      const flying = phase === 'flying'
      const fell = phase === 'crashed'
      const top = phase === 'top'
      const heat = clamp(climb / 2.6)

      pumped *= Math.exp(-dt * 9)
      if (view.phase === 'flying' || view.phase === 'top') lift += (1 - lift) * (1 - Math.exp(-dt * 1.7))
      if (view.phase === 'crashed') broke += dt
      if (view.phase === 'top') down += dt
      if (top && !touched && down >= TOUCH) {
        // Touchdown
        touched = true
        shake = 24
        flash = 0.45
        burst('paper', 110, 900, () => ({ color: any(CONFETTI), life: between(1.6, 2.8), size: between(6, 12), gravity: 210 }))
      }
      shake *= Math.exp(-dt * 5)
      flash = Math.max(0, flash - dt * 3.2)
      boost *= Math.exp(-dt * 2.4)
      bang += dt

      // How high the picture is: after the bang, it sinks a little
      const sunk = fell ? 130 * broke * broke * Math.min(1, 1.6 / Math.max(broke, 0.01)) : 0
      const high = Math.max(0, distance(climb) - sunk)
      const raised = lift
      if (drop) lift = shake = 0
      const moved = Math.max(-60, Math.min(140, high - scroll))
      scroll = high

      const free = Math.max(120, h - view.top - view.bottom)
      const big = w >= 700
      // The beach below the rocket, where there's space for it
      const room = big ? 150 : Math.max(24, Math.min(78, (free - 290) * 0.4))
      // It stands to the right of the Shack, and moves to the middle as it climbs
      const pad = big ? w / 2 + 115 : w * 0.64
      /** How far the shore comes forward: a bay in a U shape, with Brand at the end of the right arm. */
      const edge = (x: number) => {
        const bend = (from: number, to: number) => {
          const t = Math.min(1, Math.max(0, (x - from) / (to - from)))
          return t * t * (3 - 2 * t)
        }
        const right = bend(pad - (big ? 230 : 125), pad - (big ? 90 : 45))
        const left = bend(big ? pad - 420 : w * 0.17, big ? pad - 620 : -w * 0.06)
        return (right * (big ? 112 : 74) + left * (big ? 85 : 50)) * (1 + Math.sin(x / 31) * 0.07 + Math.sin(x / 13) * 0.04)
      }
      size = Math.max(0.5, Math.min(big ? 1.5 : 1.12, free / 335))
      ground = h - view.bottom - room + high
      const rest = h - view.bottom - room - 123 * size
      const cruise = view.top + (free - 335 * size) / 2 + 150 * size
      const still = rest + (Math.min(rest, cruise) - rest) * lift
      const settle = top ? 1 - smooth(down, 0, 0.9) : 1
      const sway = calm ? 0 : settle * (flying || top ? Math.sin(time / 520) * (5 + heat * 13) * lift : 0)
      const pop = fell ? Math.max(0, 1 - (broke / 0.38 - 1) ** 2) * 62 - smooth(broke, 0.3, 1.1) * 60 - Math.max(0, broke - 0.4) * 24 : 0
      const hop = top && !calm ? Math.abs(Math.sin((down - TOUCH) * 5.2)) * 13 * size * smooth(down, 1.25, 1.6) : 0
      const heave = top ? (1 - settle) * 24 * size - hop : calm ? 0 : flying ? Math.sin(time / 300) * 6 * lift : 0
      const eager = phase === 'ground' && !drop ? smooth(3 - wait, 0, 3) : 0
      const rumble = calm ? 0 : shake + (flying ? 0.3 + heat * 0.9 : 0) + eager * 1.6
      rocket = { x: pad + (w / 2 - pad) * lift + sway, y: Math.min(still + heave - pop * size, fell ? ground - 30 * size : Infinity) }

      /** The Shack: how big, where, and how far up from where Brand takes off. */
      const s = big ? 1.25 : Math.min(0.62, (w / 390) * 0.62)
      const camp = big ? w / 2 - 258 : 196 * s
      const slope = 120 * s + (big ? 16 : 8)
      /** Where the grass gives way to the rocks: never a straight line. */
      const rim = (px: number) => (Math.sin(px / 53) * 9 + Math.sin(px / 21 + 2) * 5 + Math.sin(px / 127 + 1) * 8) * (big ? 1.1 : 0.5)
      /** The stone path, measured from the Shack down. */
      const way = [
        ...([[36, 9], [70, 12], [100, 15], [117, 28], [122, 48], [124, 72]] as const).map(([px, py]) => [camp + px * s, py * s] as const),
        [Math.max(camp + 126 * s, pad - (big ? 90 : 60)), slope - (big ? 18 : 12)] as const,
      ]

      if (!wide || wide.w !== w) {
        wide = art.soft(() => ({
          w,
          far: art.mountains(w + 40, big ? 210 : 130, '#5b3f86', '#f7b3a4', 2),
          trees: art.forest(w + 40, big ? 120 : 84, 34, '#33285f', undefined, 4),
          near: art.forest(w + 40, big ? 190 : 118, 46, '#15233f', '#1f4354', 8),
          shore: art.shore(w + 40, big ? 58 : 30, big, (px) => edge(px - 20), rim),
          herbs: art.herbs(w + 40, big ? 190 : 100, big),
          tall: art.tallHerbs(
            w + 40,
            (px) => slope - (big ? 20 : 8) + rim(px),
            big ? 1.4 : 0.8,
            (px) => (px - 20 < camp - 125 * s ? 88 : px - 20 < camp + 112 * s ? 96 : 40) * s,
            way.map(([px, py]) => [px + 20, py] as const),
            big ? 21 : 11,
          ),
          wood: art.wood(big ? w / 2 + 180 : w - 120, big),
        }))
      }

      c.save()
      const [skyTop, skyMid, skyLow] = skyAt(climb)
      const horizon = h - view.bottom * 0.75
      const sky = c.createLinearGradient(0, 0, 0, horizon)
      sky.addColorStop(0, skyTop)
      sky.addColorStop(0.55, skyMid)
      sky.addColorStop(1, skyLow)
      c.fillStyle = sky
      c.fillRect(0, 0, w, h)
      // Closer in with every push, and shaken with every bang
      const zoom = calm ? 1 : 1 + boost * 0.045
      c.translate(w / 2, rocket.y)
      c.scale(zoom, zoom)
      c.translate(-w / 2 + (Math.random() - 0.5) * rumble, -rocket.y + (Math.random() - 0.5) * rumble)
      // Closer to the Shack, to land there
      const closer = big ? 1.5 : 1.42
      const pivot = h - view.bottom - room
      if (drop) {
        // Never past the left end of the scenery, and above the names on a small phone
        const left = Math.max(-10, big ? camp + 20 * s - w / 2 / closer : 0)
        c.translate(0, pivot - (free < 300 ? 38 : 0))
        c.scale(closer, closer)
        c.translate(-left, -pivot)
      }
      c.lineJoin = c.lineCap = 'round'

      const night = smooth(climb, 0.1, 1.1)
      // Stars: three depths
      c.fillStyle = '#fff'
      const stars = big ? 170 : 90
      const pace = flying ? clamp((climb - 1.4) / 2) : 0
      for (let i = 0; i < stars; i++) {
        const deep = 0.03 + (i % 3) * 0.035
        const y = wrap(fixed(i) * h + high * deep, h + 20) - 10
        const above = 1 - smooth(y, horizon * 0.35, horizon * 0.8)
        const twinkle = calm ? 1 : 0.72 + 0.28 * Math.sin(time / 260 + i * 1.7)
        c.globalAlpha = Math.max(night, above * 0.55) * twinkle * (0.45 + (i % 3) * 0.27)
        const s = 1.2 + (i % 3) * 0.75
        c.fillRect(fixed(i + 500) * w, y, s, s * (1 + (calm ? 0 : pace * (i % 3) * 3)))
      }
      c.globalAlpha = 1

      if (climb < 1) glow(c, w * 0.76, horizon - 70 + high * 0.2, w * 0.5 + 90, '255,170,90', 0.5 * (1 - smooth(climb, 0, 0.8)))

      // The northern lights, from 2x to 8x
      // They light up as he comes out of the clouds, brightest right then
      const lights = smooth(climb, 0.66, 0.78) * (1 - smooth(climb, 1.65, 2.1)) * (1.55 - 0.55 * smooth(climb, 0.8, 1.3))
      if (lights > 0.01) {
        // Drawn small and stretched: soft, and quick
        const [aw, ah] = [Math.ceil(w / 5), Math.ceil(h / 5)]
        if (sheet.width !== aw || sheet.height !== ah) {
          sheet.width = aw
          sheet.height = ah
        }
        const a = sheet.getContext('2d')!
        a.globalCompositeOperation = 'source-over'
        a.clearRect(0, 0, aw, ah)
        a.globalCompositeOperation = 'lighter'
        const t = calm ? 0 : time / 1000
        for (let band = 0; band < 3; band++) {
          for (let i = 0; i < aw; i++) {
            const x = i * 5
            const wave = Math.sin(x / (95 + band * 34) + t * (0.5 + band * 0.13) + band * 2) * 34 + Math.sin(x / 37 - t * 0.8 + band) * 9
            const tall = h * (0.24 + band * 0.05) + Math.sin(x / 21 + t * 1.6 + band * 4) * 26
            const y = h * (0.05 + band * 0.13) + wave + (climb - 0.9) * 130
            a.globalAlpha = Math.min(1, lights * (0.5 + 0.35 * Math.sin(x / 58 + t * 0.9 + band * 3)) * 0.42)
            a.drawImage(once.curtain.el, i, y / 5, 1, tall / 5)
          }
        }
        c.save()
        c.globalCompositeOperation = 'lighter'
        c.drawImage(sheet, -20, -20, w + 40, h + 40)
        c.restore()
      }

      // Deep space, from 10x until the Moon takes over
      const deep = smooth(climb, 2.25, 2.55) * (1 - smooth(climb, 3.3, 3.75))
      if (deep > 0) {
        c.save()
        c.globalCompositeOperation = 'lighter'
        c.globalAlpha = deep * (calm ? 0.85 : 0.85 + Math.sin(time / 1700) * 0.1)
        c.drawImage(once.nebula.el, -w * 0.1, -h * 0.2 + (climb - 2.3) * h * 0.16, w * 1.2, h * 1.1)
        c.restore()
      }
      // Shooting stars. Where and when follows the height only
      if (flying && !calm) {
        for (const [i, at] of (starry(view.round ?? 0) ? [...FALLING, ...SHOWER] : FALLING).entries()) {
          const t = (climb - Math.log(at)) / climbAt(750)
          if (t <= 0 || t >= 1) continue
          const long = (big ? 230 : 150) * Math.sin(t * Math.PI)
          const x = w * (0.25 + fixed(i + 811) * 1.05) - t * w * 0.5
          const y = view.top * 0.7 + fixed(i + 871) * free * 0.8 + t * w * 0.24
          const tail = c.createLinearGradient(x, y, x + long, y - long * 0.48)
          tail.addColorStop(0, `rgba(255,255,255,${Math.sin(t * Math.PI)})`)
          tail.addColorStop(1, 'rgba(160,200,255,0)')
          c.strokeStyle = tail
          c.lineWidth = 3
          c.beginPath()
          c.moveTo(x, y)
          c.lineTo(x + long, y - long * 0.48)
          c.stroke()
          glow(c, x, y, 17, '255,255,255', Math.sin(t * Math.PI))
        }
      }

      /** Something you pass at that height. It's level with Brand exactly then. */
      const pass = (at: number, depth: number, s: art.Sprite, x: number, scale: number, offset = 0) => {
        const y = rocket.y + offset + (high - heightOf(at)) * depth
        if (y + (s.y + s.h) * scale < -20 || y + s.y * scale > h + 20) return
        art.stamp(c, s, x, y, scale)
        return y
      }
      hyperspace(c, w, h, flying ? smooth(climb, Math.log(38), Math.log(MAX)) : top ? 1 - smooth(down, 0, 0.55) : 0, time)
      if (top) rays(c, w, h, smooth(down, 0.7, 1.3), time)
      // The Moon: a dot at 6x, then bigger and bigger. From 27x it slides under him, and at 50x he lands on it
      const land = top ? smooth(down, 0, 0.95) : 0
      const soil = cruise + 136 * size
      if (climb > 1.75) {
        const near = clamp((climb - 1.75) / 1.55)
        const under = smooth(climb, 3.3, 3.9)
        const full = Math.max(w * 1.05, 520)
        const r = 15 * ((w * 0.27 + 20) / 15) ** near
        const mix = (a: number, b: number) => a + (b - a) * under
        c.globalAlpha = smooth(climb, 1.75, 1.95)
        const [x, y, rr] = [mix(w * 0.79, w / 2), mix(view.top + free * 0.2, soil + full), r * (full / r) ** under]
        glow(c, x, y, rr * 1.5, '210,220,255', 0.22)
        art.soft(() => art.moon(c, x, y, rr))
        c.globalAlpha = 1
      }
      const home = smooth(climb, 3.45, 3.85)
      if (home > 0) {
        c.globalAlpha = home
        art.stamp(c, once.earth, w * 0.17, view.top + free * 0.12, size)
        c.globalAlpha = 1
      }
      const large = big ? 1.5 : 0.95
      pass(10, 0.3, once.station, w * 0.22, large, -70)
      pass(15, 0.2, once.ringed, w * 0.16, large * 1.1, -90)
      for (let i = 0; i < 16; i++) {
        const side = i % 2 ? 0.02 + fixed(i + 40) * 0.24 : 0.76 + fixed(i + 40) * 0.24
        pass(17 + fixed(i + 20) * 7, 0.24 + fixed(i) * 0.12, once.rocks[i % 3]!, side * w, large * (0.45 + fixed(i + 60) * 0.7))
      }
      pass(31, 0.3, once.comet, w * 0.16, large, -30)

      // The edge of the world, below
      const earth = smooth(climb, 0.95, 1.5) * (1 - smooth(climb, 1.7, 2.5))
      if (earth > 0) {
        const r = w * 1.5 + 300
        const y = h - view.bottom + 110 - earth * 130 + r
        for (const [more, color] of [[30, '#3f9dff22'], [16, '#6fc0ff44'], [6, '#bfe6ffaa']] as const) {
          c.fillStyle = color
          c.beginPath()
          c.arc(w / 2, y, r + more, 0, Math.PI * 2)
          c.fill()
        }
        const sea = c.createLinearGradient(0, y - r, 0, y - r + 230)
        sea.addColorStop(0, '#3f8fd8')
        sea.addColorStop(1, '#0f2a5e')
        c.fillStyle = sea
        c.beginPath()
        c.arc(w / 2, y, r, 0, Math.PI * 2)
        c.fill()
        // City lights
        for (let i = 0; i < 46; i++) {
          const a = -Math.PI / 2 + (fixed(i + 70) - 0.5) * (w / r) * 1.1
          const d = r - 12 - fixed(i + 170) * 120
          c.fillStyle = '#ffd98a'
          c.globalAlpha = 0.35 + fixed(i + 270) * 0.6
          c.fillRect(w / 2 + Math.cos(a) * d, y + Math.sin(a) * d, 2.4, 2.4)
        }
        c.globalAlpha = 1
      }

      if (high < 5000) {
        art.stamp(c, wide.far, -20, horizon - 44 + high * 0.22)
        c.fillStyle = '#5b3f86'
        c.fillRect(-20, horizon - 42 + high * 0.22, w + 40, h)
        art.stamp(c, wide.trees, -20, horizon - 22 + high * 0.42)
        c.fillStyle = '#33285f'
        c.fillRect(-20, horizon - 20 + high * 0.42, w + 40, h)
      }

      const power = 0.55 + night * 0.45
      const lampAt = { x: rocket.x + PHOTO.lamp.x * size, y: rocket.y + PHOTO.lamp.y * size }
      const aim = -1.02 + (calm ? 0 : Math.sin(time / 900) * 0.2 + Math.sin(time / 370) * 0.05)

      // Clouds: a few on the way, and a whole blanket around 1.6x
      const cloudy = (front: boolean) => {
        for (let i = 0; i < 26; i++) {
          if ((i % 4 === 0 && i > 7) !== front || i % 8 < 3 && i < 8) continue
          const blanket = i > 7
          const at = blanket ? 1.5 + fixed(i) * 0.42 : 1.1 + i * 0.045
          const depth = front ? 1.3 : (blanket ? 0.85 : 0.6) + fixed(i + 60) * 0.3
          const s = once.clouds[at > 1.45 ? 1 : 0]![i % 2]!
          c.globalAlpha = front ? 0.93 : 0.8
          // The near ones keep to the sides, so you never lose sight of him
          const place = front ? (i % 8 ? w + 40 : -40) + (fixed(i + 30) - 0.5) * 60 : fixed(i + 30) * (w + 120) - 60
          const drift = calm ? 0 : Math.sin(time / 4000 + i) * 12
          pass(at, depth, s, place + drift, (front ? 1.5 : 0.75 + fixed(i + 90) * 0.5) * (big ? 1.7 : 1))
        }
        c.globalAlpha = 1
      }
      cloudy(false)
      // Deep in the clouds just before 2x, and then out, all at once
      const fog = smooth(climb, 0.4, 0.62) * (1 - smooth(climb, 0.66, 0.72))
      if (fog > 0 && !drop) {
        c.globalAlpha = fog * 0.5
        c.fillStyle = '#b9b6e6'
        c.fillRect(-40, -40, w + 80, h + 80)
        c.globalAlpha = 1
      }

      if (!drop) beam(c, lampAt.x, lampAt.y, aim, Math.max(w, h) * 0.6, power * 0.55)
      // Dust and snow, only where the lamp shines
      if (!calm && !drop) {
        c.fillStyle = '#fffbe0'
        for (let i = 0; i < 30; i++) {
          const x = wrap(fixed(i + 900) * w + Math.sin(time / 1300 + i) * 14, w)
          const y = wrap(fixed(i + 990) * h + high * (0.7 + (i % 4) * 0.18) + time * 0.012, h)
          const off = Math.abs(Math.atan2(y - lampAt.y, x - lampAt.x) - aim)
          if (off > 0.27) continue
          const far = Math.hypot(x - lampAt.x, y - lampAt.y) / (h * 0.7)
          c.globalAlpha = clamp((0.27 - off) * 7) * clamp(1.05 - far) * power
          c.beginPath()
          c.arc(x, y, 1.1 + (i % 3) * 0.7, 0, Math.PI * 2)
          c.fill()
        }
        c.globalAlpha = 1
      }

      // Seen from the shore of the St. Lawrence: the Shack, its deck and spa, then the rocks, then the river
      const back = ground - slope
      const water = ground + (big ? 34 : 20)
      if (back < h + 240) {
        art.stamp(c, wide.near, -20, back + 2)
        c.fillStyle = '#2f6b52'
        c.beginPath()
        c.moveTo(-40, back - 6)
        c.quadraticCurveTo(w * 0.5, back - 14, w + 40, back - 2)
        c.lineTo(w + 40, water)
        c.lineTo(-40, water)
        c.fill()
        art.stamp(c, wide.herbs, -20, back)

        const river = c.createLinearGradient(0, water, 0, water + 190)
        river.addColorStop(0, '#d9788f')
        river.addColorStop(0.35, '#7a4a92')
        river.addColorStop(1, '#262a68')
        c.fillStyle = river
        const lap = (x: number) => water + edge(x) + 3 + Math.sin(x / 23) * 3 + (calm ? 0 : Math.sin(time / 700 + x / 41) * 2.2)
        c.beginPath()
        for (let x = -40; x <= w + 40; x += 10) c.lineTo(x, lap(x))
        c.lineTo(w + 40, h + 600)
        c.lineTo(-40, h + 600)
        c.fill()
        c.strokeStyle = '#ffe9dc'
        c.lineWidth = 3
        c.beginPath()
        for (let x = -40; x <= w + 40; x += 10) c.lineTo(x, lap(x))
        c.stroke()
        c.strokeStyle = '#ffe9dc'
        c.lineWidth = 2
        for (let i = 0; i < w / 15; i++) {
          const y = water + 11 + fixed(i + 611) * 150
          const x = fixed(i + 640) * w + (calm ? 0 : Math.sin(time / 1100 + i) * 7)
          if (y < water + Math.max(edge(x), edge(x + 28)) + (big ? 52 : 26)) continue
          c.globalAlpha = 0.25 + fixed(i + 670) * 0.35
          c.beginPath()
          c.moveTo(x, y)
          c.lineTo(x + 10 + fixed(i) * 18, y)
          c.stroke()
        }
        c.globalAlpha = 1

        const x = camp
        glow(c, x - 40 * s, back - 40 * s, 130 * s, '255,190,90', 0.35)
        art.stamp(c, once.behind, x, back, s)
        art.stamp(c, wide.wood, x + 138 * s, back)
        art.stamp(c, once.leftWood, x, back, s)
        art.stamp(c, once.backTree, x, back, s)
        art.stamp(c, once.shack, x, back, s)
        art.stamp(c, once.lineTree, x, back, s)
        // From the stairs, past the right of the table, to where Brand takes off
        art.soft(() => art.path(c, way.map(([px, py]) => [px, py + back] as const), s))
        art.stamp(c, once.yard, x, back, s)
        BATHERS.forEach((who, i) => {
          const picture = bathers[i]
          if (!picture) return
          const bx = x + (art.SPA.x + who.x) * s
          const by = back + (art.SPA.y + who.y + 3) * s
          const bob = calm ? 0 : (1 + Math.sin(time / 1500 + i * 2)) * 0.9 * s
          c.save()
          c.beginPath()
          c.rect(bx - 40 * s, by - 80 * s, 80 * s, 80 * s)
          c.clip()
          art.stamp(c, picture, bx, by + bob, s)
          c.restore()
          // The water around them
          c.strokeStyle = '#d9fbff'
          c.lineWidth = 1.6 * s
          c.beginPath()
          c.ellipse(bx, by, who.w * 0.46 * s, 2.6 * s, 0, 0, Math.PI)
          c.stroke()
        })
        art.stamp(c, wide.tall, -20, back)
        art.stamp(c, once.frontTree, x, back, s)
        // Closest to you, so in front of the grass
        art.stamp(c, wide.shore, -20, water)
        /** Smoke or steam that rises and fades. */
        const rise = (px: number, py: number, high: number, r: number, alpha: number) => {
          for (let i = 0; i < 4; i++) {
            const t = calm ? i / 4 : (time / 2600 + i / 4) % 1
            c.globalAlpha = alpha * (1 - t)
            c.fillStyle = '#f3e4ef'
            c.beginPath()
            c.arc(x + (px + Math.sin(t * 5 + i) * 6 + t * 12) * s, back + (py - t * high) * s, (r + t * r * 2.2) * s, 0, Math.PI * 2)
            c.fill()
          }
          c.globalAlpha = 1
        }
        rise(60, -194, 62, 5, 0.42)
        rise(art.SPA.pipe.x, art.SPA.pipe.y - 14, 58, 5, 0.5)
        rise(art.SPA.x - 42, art.SPA.y - 4, 30, 5, 0.3)
        rise(art.SPA.x + 40, art.SPA.y - 2, 26, 5, 0.3)

        if (!drop) {
          // Evening haze over everything behind the rocket
          c.globalAlpha = 0.26 * (1 - smooth(climb, 0, 0.25))
          c.fillStyle = '#43306f'
          c.fillRect(-40, -40, w + 80, h + 80)
          c.globalAlpha = 1
        }
        // Where it takes off
        art.stamp(c, once.pad, pad, ground, size)
        if (drop) {
          descent(c, drop, camp, back, s, pivot - (pivot - view.top - 70) / closer, time)
          if (!calm && !drop.rest) {
            // The wind, so you see where it blows
            c.strokeStyle = '#fff'
            c.lineWidth = 2
            for (let i = 0; i < 12; i++) {
              const x = wrap(fixed(i + 20) * w + (time / 1000) * drop.wind * 260, w + 80) - 40
              c.globalAlpha = Math.min(0.65, Math.abs(drop.wind) * 0.9)
              c.beginPath()
              c.moveTo(x, pivot - fixed(i + 33) * free * 0.62)
              c.lineTo(x + drop.wind * 46, pivot - fixed(i + 33) * free * 0.62)
              c.stroke()
            }
            c.globalAlpha = 1
          }
        }
      }
      if (drop) {
        bits = []
        pieces = []
        jumpers = []
        lift = raised
        c.restore()
        return
      }

      if (flying && !calm && climb > 0.12) {
        c.strokeStyle = '#fff'
        c.lineWidth = 2.5
        for (let i = 0; i < (big ? 14 : 7); i++) {
          const x = fixed(i + 300) * w
          if (Math.abs(x - rocket.x) < 78 * size) continue
          c.globalAlpha = Math.min(0.3, heat * 0.45) * (0.35 + (i % 4) * 0.2)
          const long = 24 + heat * 150
          const y = wrap(fixed(i + 400) * h + high * 1.9, h + long * 2) - long
          c.beginPath()
          c.moveTo(x, y)
          c.lineTo(x, y + long)
          c.stroke()
        }
        c.globalAlpha = 1
      }

      // Smoke: first at the pad, then a trail
      const burning = flying || (top && down < 0.92) || eager > 0.05
      if (burning && !calm) {
        const amount = eager ? eager * 26 : 34
        for (const n of art.NOZZLES) {
          const low = top || rocket.y + (n.y + 24) * size > ground - 60
          // In the air, one trail is enough
          if (!low && n.size !== 1) continue
          if (Math.random() > dt * amount * (n.size === 1 ? 1.4 : 1)) continue
          add('smoke', {
            x: rocket.x + n.x * size,
            y: rocket.y + (n.y + (low ? 14 : 62)) * size,
            vx: low ? any([-1, 1]) * between(90, 330) : between(-34, 34),
            vy: low ? between(-24, 6) : between(140, 300),
            life: low ? between(0.9, 1.8) : between(0.45, 0.9),
            size: (low ? between(18, 34) : between(9, 19)) * size,
            color: any(top ? ['#eceef6', '#c3c6da', '#a3a6c4'] : low ? ['#fff3e2', '#ffdcb8', '#e3c4d4'] : climb > 1.3 ? ['#b9b4e0', '#8d8ac2'] : ['#ffe6cf', '#e0bfd4']),
          })
        }
      }
      if (top && !calm) {
        fireworks(c, w, view.top, soil)
        slam(c, w, soil)
      }
      drawBits(c, dt, moved * 0.55)

      // On the Moon: a cup and a flag
      if (land > 0.98) {
        const up = calm ? 1 : clamp((down - 0.95) / 0.3)
        const grow = up * (1 + Math.sin(up * Math.PI) * 0.25)
        const far = Math.min(w / 2 - 44 * size, 138 * size)
        art.stamp(c, once.trophy, w / 2 - far, soil + 12 * size - 60 * size * grow, 0.55 * size * grow)
        art.stamp(c, once.flag, w / 2 + 94 * size, soil + 8 * size, 0.85 * size * grow)
      }

      /** The gates: rings of light he flies through. The far half is behind him, the near half in front. */
      const gates = (front: boolean) => {
        if (!flying || calm) return
        const mine = view.record ?? 0
        const all = GATES.filter((g) => !mine || !sameGate(g.at, mine)).map((g) => ({ ...g, gold: false }))
        for (const { at, color, gold } of mine ? [...all, { at: mine, color: '255,205,60', gold: true }] : all) {
          // In seconds: it comes into view in time, however fast he flies
          const left = (Math.log(at) - climb) / climbAt(1000)
          if (left > 1.6 || left < -0.45) continue
          const past = clamp(-left / 0.45)
          const y = rocket.y + 30 * size - (left > 0 ? (left / 1.5) * (rocket.y + 40) : left * h * 0.9)
          const rx = Math.min(w * 0.46, 128 * size) * (1 + past * 0.7)
          const ry = rx * (0.2 + past * 0.08)
          const alpha = (1 - past) * smooth(1.6 - left, 0, 0.25)
          c.save()
          c.globalCompositeOperation = 'lighter'
          for (const [wide, power] of [[22, 0.16], [11, 0.34], [4, 1]] as const) {
            c.strokeStyle = `rgba(${color},${alpha * power})`
            c.lineWidth = wide * size
            c.beginPath()
            c.ellipse(rocket.x, y, rx, ry, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2)
            c.stroke()
          }
          c.restore()
          // Read it before it reaches his face
          if (gold && front && left > 0.45) {
            c.save()
            c.globalAlpha = alpha * smooth(left, 0.45, 0.6)
            c.font = `900 ${big ? 17 : 14}px -apple-system, sans-serif`
            c.textAlign = 'center'
            c.lineWidth = 4
            c.strokeStyle = '#000'
            c.fillStyle = '#ffcd3c'
            c.strokeText('Your best', rocket.x, y + ry + 20 * size)
            c.fillText('Your best', rocket.x, y + ry + 20 * size)
            c.restore()
          }
        }
      }
      gates(false)
      if (burning) glow(c, rocket.x, rocket.y + 150 * size, (120 + heat * 60) * size, '255,140,60', 0.3 * (eager || 1))
      c.save()
      c.translate(rocket.x, rocket.y)
      c.scale(size, size)
      c.strokeStyle = '#000'
      if (fell) {
        const open = calm ? 1 : clamp((broke - 0.3) / 0.35)
        const wide = open < 1 ? open * (1 + Math.sin(open * Math.PI) * 0.3) : 1 + Math.sin(broke * 5) * 0.015
        c.rotate(calm ? 0 : Math.sin(broke * 2.7) * 0.15 * clamp(broke * 2))
        const up = -150 - 18 * open
        if (open > 0) {
          c.lineWidth = 2
          c.beginPath()
          for (const at of [-1, -0.36, 0.36, 1]) {
            c.moveTo(at * 86 * wide, up)
            c.lineTo(Math.sign(at) * 56, 4)
          }
          c.stroke()
          c.save()
          c.translate(0, up)
          c.scale(wide, open)
          art.stamp(c, once.chute)
          c.restore()
        }
        art.stamp(c, once.tub)
        person(c)
        art.stamp(c, collar)
        lamp(c, power)
      } else {
        c.rotate(sway * 0.006 + (calm ? 0 : eager * Math.sin(time / 28) * 0.012))
        const squash = calm ? 0 : boost * 0.05
        c.scale(1 - squash, 1 + squash)
        if (burning) {
          const long = eager ? 10 + eager * (26 + fuel * 26) : top ? 12 + 60 * settle : (46 + heat * 62 + boost * 40) * (1 + fuel * 0.45)
          for (const n of art.NOZZLES) flame(c, n.x, n.y, n.size, long / (n.size === 1 ? 1 : 0.8), climb, time)
        }
        art.stamp(c, once.nozzle, 0, 90)
        for (const side of [-1, 1]) {
          c.save()
          c.scale(side, 1)
          art.stamp(c, once.fin, 40, 30)
          art.stamp(c, once.tank, 68, 54)
          c.restore()
        }
        // The pumps: both tanks fill up with pink fuel
        if (fuel > 0) {
          for (const side of [-1, 1]) {
            c.save()
            c.beginPath()
            c.roundRect(side * 68 - 13.5, 32, 27, 47, 11)
            c.clip()
            c.fillStyle = fuel === 1 ? '#ffe927' : '#ff7ac0'
            c.globalAlpha = 0.8
            const level = 80 - 48 * fuel - pumped * 3 + (calm ? 0 : Math.sin(time / 170 + side) * 1.5)
            c.fillRect(side * 68 - 16, level, 32, 60)
            c.restore()
          }
        }
        art.stamp(c, once.tub)
        person(c)
        art.stamp(c, once.hull)
        bulbs(c, [-61, 1], [61, 1], 16, 9, time, 3.6)
        lamp(c, power)
      }
      c.restore()

      gates(true)
      cloudy(true)
      c.strokeStyle = '#000'
      // The friends: each comes from the side, stays for a moment, and is left behind
      near = undefined
      const spare = w / 2 - 74 * size
      const fit = Math.min(big ? 1.7 : 1.15, Math.max(0.56, spare / 138))
      FRIENDS.forEach((who, i) => {
        const sprite = friends.get(who.id)
        const met = caught.find((x) => x.id === who.id)
        if (!sprite) return
        if (who.at === MAX) {
          // He lives there
          const up = top ? (calm ? 1 : clamp((down - 0.6) / 0.35)) : 0
          if (up) art.stamp(c, sprite, w / 2 - Math.min(w / 2 - 66 * fit, 230 * size), soil + 70 * size, fit * up)
          return
        }
        if (met) {
          met.age += dt
          const t = met.age / 0.7
          if (t < 1) art.stamp(c, sprite, met.x, met.y - t * 90, fit * (1 + Math.sin(t * Math.PI) * 0.35) * (1 - smooth(t, 0.6, 1)))
          return
        }
        const t = (climb - Math.log(who.at)) / climbAt(MEET_MS)
        if (!flying || t <= 0 || t >= 1 || !comes(view.round ?? 0, who.id)) return
        // On a small phone, they keep clear of the text and of the buttons on the right
        const tight = !big && free < 300
        const side = i % 2 && !tight ? 1 : -1
        const away = (1 - smooth(t, 0, 0.16)) * (spare + 90)
        const x = w / 2 + side * (big ? Math.min(w / 2 - 90 * fit, 250 * size) : w / 2 - 70 * fit) + side * away
        const y = rocket.y + (tight ? 46 : big ? -40 : -62) * size - (1 - t) * 26 + smooth(t, 0.84, 1) * h * 0.7 + (calm ? 0 : Math.sin(time / 260) * 5)
        c.save()
        c.translate(x, y)
        c.rotate(calm ? 0 : Math.sin(time / 420) * 0.07)
        const fresh = view.aboard && !view.met?.[who.id]
        if (fresh) glow(c, 0, 0, 92 * fit, '255,233,120', 0.4)
        art.stamp(c, sprite, 0, 0, fit)
        if (fresh) {
          c.scale(fit, fit)
          c.font = '900 15px -apple-system, sans-serif'
          c.textAlign = 'center'
          c.textBaseline = 'middle'
          c.beginPath()
          c.roundRect(-46, 68, 92, 25, 10)
          c.fillStyle = '#ffe927'
          c.fill()
          c.lineWidth = 2.6
          c.stroke()
          c.fillStyle = '#000'
          c.fillText(`Tap ${who.name}!`, 0, 81.5)
        }
        c.restore()
        if (view.aboard) near = { id: who.id, x, y, r: 82 * fit }
      })

      if (pieces.length) {
        c.save()
        for (const p of pieces) {
          p.vy += 1150 * dt
          p.x += p.vx * dt
          p.y += p.vy * dt + moved * 0.8
          p.turn += p.spin * dt
          const x = origin + p.x
          let y = still + p.y
          // Back on the ground, they bounce
          if (y > ground - 12) {
            y = ground - 12
            p.y = y - still
            p.vy *= -0.36
            p.vx *= 0.7
            p.spin *= 0.5
          }
          c.save()
          c.translate(x, y)
          c.rotate(p.turn)
          c.scale(size, size)
          p.draw(c)
          c.restore()
        }
        c.restore()
      }
      if (bang < 0.42) {
        const t = bang / 0.42
        c.save()
        c.translate(origin, still + 40 * size)
        c.rotate(0.2 - t * 0.25)
        const r = (70 + Math.sqrt(t) * 125) * size
        for (const [part, color] of [[1, '#ff6161'], [0.74, '#ffa24b'], [0.48, '#ffe927'], [0.25, '#fff']] as const) {
          c.globalAlpha = 1 - smooth(t, 0.55, 1)
          c.beginPath()
          for (let i = 0; i < 26; i++) {
            const a = (i / 26) * Math.PI * 2
            const far = r * part * (i % 2 ? 0.62 : 0.88 + fixed(i) * 0.3)
            c.lineTo(Math.cos(a) * far, Math.sin(a) * far)
          }
          c.closePath()
          c.fillStyle = color
          c.fill()
          if (part === 1) {
            c.lineWidth = 4
            c.strokeStyle = '#000'
            c.stroke()
          }
        }
        c.restore()
      }

      jumpers = jumpers.filter((j) => (j.age += dt) < (j.mine ? 3.4 : 2.7))
      for (const j of jumpers) {
        const s = j.mine ? 1.35 : 1
        const reach = Math.max(112 * size, (w / 2 - 40 * s) * (0.8 + j.lane * 0.1))
        const x = w / 2 + j.side * Math.min(reach, w / 2 - 34 * s, 300) * (1 - Math.exp(-j.age * 3.2))
        const y = rocket.y - 40 - j.lane * 74 * size + (j.age - 0.25) * (j.mine ? 44 : 62) - Math.exp(-j.age * 5) * 40
        const tilt = calm ? 0 : Math.sin(j.age * 3.4 + j.lane) * 0.13
        c.save()
        c.translate(x, y)
        c.rotate(tilt)
        c.scale(s, s)
        c.globalAlpha = clamp((j.mine ? 3.4 : 2.7) - j.age)
        c.strokeStyle = '#000'
        c.lineWidth = 2
        c.beginPath()
        for (const at of [-28, -10, 10, 28]) {
          c.moveTo(at, -22)
          c.lineTo(0, 2)
        }
        c.stroke()
        art.stamp(c, once.small[(j.lane * 2 + (j.side > 0 ? 1 : 0)) % once.small.length]!, 0, -22)
        c.textAlign = 'center'
        c.lineWidth = 4.5
        c.fillStyle = '#fff'
        c.font = '900 13px -apple-system, sans-serif'
        c.strokeText(j.name, 0, 14)
        c.fillText(j.name, 0, 14)
        c.fillStyle = '#ffe927'
        c.font = '900 17px -apple-system, sans-serif'
        c.strokeText(j.won, 0, 32)
        c.fillText(j.won, 0, 32)
        c.restore()
      }

      c.restore()

      if (top && rich && !calm) coins(c, w, h)
      if (flash > 0 && !calm) {
        c.fillStyle = `rgba(255,250,230,${flash * 0.75})`
        c.fillRect(0, 0, w, h)
      }
    },
  }
}
