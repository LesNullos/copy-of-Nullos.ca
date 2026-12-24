// A homemade Plinko board next to the Shack. Little kangaroos hop out of the Bongaroo, from cap to cap, into the cups.
import { ROWS, SLOTS } from '../../games/plinko/rules'
import { blob, bongaroo, can, cap, joey, kangaroo, path, put, type Stamp } from './roo'

type C = CanvasRenderingContext2D
export interface BallView {
  x: number
  y: number
  color: string
  /** 1 right after a bounce, fading to 0. */
  squash: number
  /** Which way it goes: -1, 0 or 1. */
  side: number
  /** A rare one, only for show. */
  golden?: boolean
  /** Tied leg to leg to this one, while both are falling. */
  partner?: BallView
}
export interface Room {
  /** What the header and the panel cover. */
  top: number
  bottom: number
}

export const JOEYS = ['#ffe927', '#ff9cdd', '#8fe8ff', '#7dffb0', '#ff6161']
export const SLOT_COLORS = ['#ff3d6e', '#ff7a3d', '#ffc233', '#5fd0b4', '#70acfe', '#b79bff']
export const slotColor = (slot: number) => SLOT_COLORS[Math.min(slot, ROWS - slot)]!
const LAMPS = ['#ff6161', '#ffe927', '#5fd0b4', '#70acfe', '#ff9cdd']

/** Everything that moves by itself repeats within this time, so that the picture on the Games page can loop. */
export const LOOP_MS = 2160
const clamp = (v: number, from = 0, to = 1) => Math.min(to, Math.max(from, v))
const chance = (i: number) => Math.abs((Math.sin(i * 91.7 + 3.1) * 24634.6345) % 1)

/** Where everything sits. */
export function layout(width: number, height: number, { top, bottom }: Room) {
  const cup = clamp((height - top - bottom) * 0.13, 38, 58)
  const slotTop = height - bottom - cup - 10
  const room = slotTop - top
  /** How big the Bongaroo is. */
  const k = clamp(room / 390, 0.62, 1.4)
  const mouth = { x: width / 2, y: top + 128 * k }
  const first = mouth.y + 27 * k
  const rowHeight = (slotTop - first - 4) / ROWS
  const gap = Math.min(width / 11.3, Math.max(34, rowHeight * 1.35), 66)
  const radius = clamp(Math.min(gap * 0.4, rowHeight * 0.62), 8, 19)
  return {
    gap, cup, slotTop, radius, k, mouth,
    peg: (row: number, i: number) => ({ x: width / 2 + (i - row / 2) * gap, y: first + row * rowHeight }),
    /** Where a ball rests on a cap, or in a cup after the last row. */
    spot: (row: number, rights: number) => ({
      x: width / 2 + (rights - row / 2) * gap,
      y: row === ROWS ? slotTop + 8 : first + row * rowHeight - radius - 3,
    }),
  }
}

export function glow(c: C, x: number, y: number, r: number, color: string, power: number) {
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

/** The sunset behind Jesse's card. `land` is where the grass starts, and `low` where the sunset ends. */
export function evening(c: C, w: number, h: number, land: number, low: number) {
  const sky = c.createLinearGradient(0, 0, 0, low)
  for (const [stop, color] of [[0, '#2a1250'], [0.35, '#7a2a7e'], [0.68, '#f0665f'], [1, '#ffb655']] as const) sky.addColorStop(stop, color)
  c.fillStyle = sky
  c.fillRect(0, 0, w, h)
  glow(c, w / 2, land - 30, Math.max(260, w * 0.45), '255,220,130', 0.7)
  c.fillStyle = '#fff'
  for (let i = 0; i < 40; i++) {
    c.globalAlpha = 0.2 + chance(i + 60) * 0.5
    c.fillRect(chance(i) * w, chance(i + 30) * land * 0.45, 1.8, 1.8)
  }
  c.globalAlpha = 1
  // Hills, then the woods around the Shack
  for (const [color, tall, wave, seed] of [['#a8406c', 90, 120, 1], ['#6e2b62', 58, 74, 4]] as const) {
    c.fillStyle = color
    c.beginPath()
    c.moveTo(0, land + 6)
    for (let x = 0; x <= w + 8; x += 8) c.lineTo(x, land - tall * (0.6 + 0.4 * Math.sin(x / wave + seed)))
    c.lineTo(w + 8, land + 6)
    c.fill()
  }
  for (let i = 0; i < w / 15; i++) {
    const x = i * 15 + chance(i) * 9
    const tall = 46 + chance(i + 12) * 50
    c.fillStyle = i % 2 ? '#3a1a4e' : '#451f55'
    for (let n = 0; n < 3; n++) {
      const y = land + 8 - tall + n * tall * 0.24
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(x + 7 + n * 4, y + tall * 0.42)
      c.lineTo(x - 7 - n * 4, y + tall * 0.42)
      c.fill()
    }
  }
  const grass = c.createLinearGradient(0, land, 0, h)
  grass.addColorStop(0, '#4f8a4a')
  grass.addColorStop(0.3, '#2c5a3c')
  grass.addColorStop(1, '#163226')
  c.fillStyle = grass
  c.fillRect(0, land, w, h - land)
}

/** The Australian outback in the afternoon, as on the tile. `land` is where the sand starts. */
function outback(c: C, w: number, h: number, land: number) {
  const sky = c.createLinearGradient(0, 0, 0, land)
  for (const [stop, color] of [[0, '#ff9130'], [0.5, '#ffb84f'], [1, '#ffe0a0']] as const) sky.addColorStop(stop, color)
  c.fillStyle = sky
  c.fillRect(0, 0, w, h)
  // Rings of heat around a pale sun
  const sun = Math.min(w * 0.4, land * 0.42, 300)
  for (const [r, power] of [[1.46, 0.16], [1.23, 0.24]] as const) blob(c, `rgba(255,244,214,${power})`, w / 2, land * 0.56, sun * r)
  blob(c, '#fff6dc', w / 2, land * 0.56, sun)
  c.fillStyle = 'rgba(255,255,255,.55)'
  for (const [x, y, wide] of [[0.1, 0.4, 100], [0.92, 0.5, 120], [0.04, 0.62, 70], [0.95, 0.33, 80]] as const) {
    c.beginPath()
    c.roundRect(w * x - wide / 2, land * y, wide, 8, 4)
    c.roundRect(w * x - wide / 3, land * y - 7, wide * 0.5, 9, 4)
    c.fill()
  }
  // The big red rock, lit from the left. It keeps its height on a wide screen
  c.save()
  c.translate(0, land + 20)
  c.scale(w / 480, clamp(w / 480, 0.8, 1.3))
  path(c, 'M-20 0 L-20 -54 Q4 -92 44 -96 Q92 -108 150 -102 Q250 -116 330 -104 Q398 -108 440 -82 Q470 -60 500 0 Z', '#d9532c')
  path(c, 'M250 0 Q262 -70 330 -104 Q398 -108 440 -82 Q470 -60 500 0 Z', '#b23c22')
  c.lineCap = 'round'
  c.strokeStyle = 'rgba(110,25,15,.35)'
  c.lineWidth = 4
  c.stroke(new Path2D('M22 -70 Q14 -40 18 -16 M58 -84 Q46 -50 52 -14 M94 -92 Q86 -60 90 -14 M400 -92 Q414 -60 408 -14 M432 -76 Q448 -48 446 -14 M368 -96 Q378 -60 372 -14'))
  c.restore()
  // Sand, in three dunes
  for (const [color, at, wave, seed] of [['#f7a24a', 0, 150, 1], ['#ef8434', 0.2, 110, 3], ['#dd6a26', 0.48, 170, 5]] as const) {
    c.fillStyle = color
    c.beginPath()
    c.moveTo(0, h)
    for (let x = 0; x <= w + 12; x += 12) c.lineTo(x, land + (h - land) * at + Math.sin(x / wave + seed) * 9)
    c.lineTo(w + 12, h)
    c.fill()
  }
  // Dry grass at the edges, where the board leaves room
  c.lineCap = 'round'
  for (const [x, y, k] of [[0.05, 0.12, 0.8], [0.95, 0.09, 0.8], [0.03, 0.5, 1.1], [0.97, 0.46, 1.1]] as const) for (let i = -4; i <= 4; i++) {
    const [gx, gy] = [w * x, land + (h - land) * y + 12]
    c.strokeStyle = i % 2 ? '#7f9a3a' : '#b7b54a'
    c.lineWidth = 3 * k
    c.beginPath()
    c.moveTo(gx + i * 2 * k, gy)
    c.quadraticCurveTo(gx + i * 4 * k, gy - 16 * k, gx + i * 7.5 * k, gy - (30 - Math.abs(i) * 3.5) * k)
    c.stroke()
  }
}

/** A cup with foam to the brim. `heat` goes from 1 to 0 after something lands in it. */
function drawCup(c: C, slot: number, x: number, y: number, half: number, cup: number, heat: number) {
  c.strokeStyle = '#000'
  c.lineJoin = 'round'
  c.lineWidth = 2.5
  c.fillStyle = heat > 0.65 ? '#fff' : slotColor(slot)
  c.beginPath()
  c.moveTo(x - half, y + 3)
  c.lineTo(x + half, y + 3)
  c.lineTo(x + half * 0.76, y + cup)
  c.lineTo(x - half * 0.76, y + cup)
  c.closePath()
  c.fill()
  c.stroke()
  c.fillStyle = 'rgba(0,0,0,.16)'
  for (const t of [0.72, 0.84]) c.fillRect(x - half * (1 - 0.24 * t) + 1.5, y + cup * t, half * 2 * (1 - 0.24 * t) - 3, 1.6)
  // Foam to the brim
  c.beginPath()
  for (const [dx, r] of [[-0.62, 0.3], [0, 0.36], [0.62, 0.3]] as const) {
    c.moveTo(x + dx * half + r * half, y + 2)
    c.arc(x + dx * half, y + 2, r * half * (1 + heat * 0.5), 0, Math.PI * 2)
  }
  c.lineWidth = 3
  c.stroke()
  c.fillStyle = '#fff6dc'
  c.fill()
  c.fillStyle = '#000'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  const text = String(SLOTS[slot])
  c.font = `${Math.min(40, (half * 2 + 3) * (text.length > 2 ? 0.37 : 0.52))}px tusker-7600, Impact, sans-serif`
  c.fillText(text, x, y + cup * 0.54)
}

export function createScene(calm: boolean) {
  const golden = joey('#ff3d6e', '#ffd83d', '#f2a900')
  const joeys = new Map(JOEYS.map((color) => [color, joey(color)]))
  const caps: Stamp[] = [cap('#ffc233', '#fff0a8'), cap('#d5dbe8', '#ffffff'), cap('#ff6161', '#ffc2c2')]
  const hits = new Map<number, { age: number; color: string }>()
  const cups = SLOTS.map(() => 9)
  let foam: { x: number; y: number; vx: number; vy: number; r: number; age: number; life: number; color: string }[] = []
  let party = 0
  let squeeze = 0
  let pour = 0
  /** Seconds since a kangaroo landed on 30x. */
  let jackpot = 9
  let joy = 0
  let last = 0
  let still: HTMLCanvasElement | undefined
  let key = ''
  let jesse: HTMLCanvasElement | undefined
  let shack: HTMLImageElement | undefined

  /** The outback, the Shack and the board: drawn once per size. */
  function backdrop(c: C, w: number, h: number, room: Room) {
    const { gap, slotTop, mouth, cup, k, radius } = layout(w, h, room)
    const land = slotTop - gap * 1.4
    outback(c, w, h, land)
    if (shack) {
      const wide = clamp(w * 0.3, 150, 330)
      c.drawImage(shack, w > 700 ? w * 0.03 : -wide * 0.3, land - wide * 0.62, wide, wide * 0.7)
    }
    // The finish of the race, on the other side
    const [fx, tall] = [w > 700 ? w * 0.86 : w - 27, w > 700 ? 190 : 96]
    const half = w > 700 ? 78 : 40
    c.lineWidth = 6
    c.strokeStyle = '#2a1230'
    for (const side of [-1, 1]) {
      c.beginPath()
      c.moveTo(fx + side * half, land + 14)
      c.lineTo(fx + side * half, land - tall)
      c.stroke()
    }
    const square = half / 5
    for (let row = 0; row < 3; row++) for (let i = 0; i < 10; i++) {
      c.fillStyle = (row + i) % 2 ? '#fff4e0' : '#2a1230'
      c.fillRect(fx - half + i * square, land - tall + row * square, square + 0.3, square + 0.3)
    }
    // The board: planks from the Shack, nailed together
    const edge = (y: number) => gap * (1.05 + 5 * clamp((y - mouth.y) / (slotTop - mouth.y)))
    const [t, b] = [mouth.y - 6 * k, slotTop + cup * 0.55]
    const shape = (more: number) => {
      c.beginPath()
      c.moveTo(w / 2 - edge(t) - more, t - more)
      c.lineTo(w / 2 + edge(t) + more, t - more)
      c.lineTo(w / 2 + edge(slotTop) + more, slotTop)
      c.lineTo(w / 2 + edge(slotTop) + more, b + more)
      c.lineTo(w / 2 - edge(slotTop) - more, b + more)
      c.lineTo(w / 2 - edge(slotTop) - more, slotTop)
      c.closePath()
    }
    c.lineJoin = 'round'
    shape(5)
    c.fillStyle = '#000'
    c.fill()
    shape(2.5)
    c.fillStyle = '#c98244'
    c.fill()
    c.save()
    shape(-3)
    c.fillStyle = '#5e3420'
    c.fill()
    c.clip()
    const plank = Math.max(26, gap * 0.95)
    for (let i = 0, y = t; y < b; y += plank, i++) {
      c.fillStyle = ['#6b3c25', '#5e3420', '#744329'][i % 3]!
      c.fillRect(0, y, w, plank - 2)
      c.strokeStyle = 'rgba(35,12,4,.35)'
      c.lineWidth = 1.4
      for (let n = 0; n < w / 60; n++) {
        const x = chance(i * 9 + n) * w
        c.beginPath()
        c.moveTo(x, y + plank * (0.3 + chance(n + i) * 0.4))
        c.lineTo(x + 26 + chance(n) * 30, y + plank * (0.3 + chance(n + i) * 0.4))
        c.stroke()
      }
    }
    glow(c, w / 2, mouth.y + 40, gap * 5, '255,190,120', 0.22)
    c.restore()
    // A shadow under each cap
    c.fillStyle = 'rgba(15,3,18,.5)'
    const { peg } = layout(w, h, room)
    for (let row = 0; row < ROWS; row++) for (let i = 0; i <= row; i++) {
      const p = peg(row, i)
      blob(c, c.fillStyle, p.x + 1.5, p.y + 3, radius * 0.5)
    }
  }

  function splash(x: number, y: number, count: number, up: number, color: string) {
    if (calm) return
    for (let i = 0; i < count && foam.length < 260; i++)
      foam.push({ x: x + (chance(i) - 0.5) * 16, y, vx: (chance(i + 300) - 0.5) * up * 0.75, vy: -up * (0.35 + chance(i + 600) * 0.75), r: 1.6 + chance(i + 900) * 3.6, age: 0, life: 0.5 + chance(i + 1200) * 0.7, color: i % 3 ? '#fff6dc' : color })
  }

  return {
    /** His cut-out photo, and the drawing of the Shack. */
    meet(picture: HTMLImageElement) {
      // The photo stops at his chest: its last part fades out instead of ending in a straight line
      jesse = document.createElement('canvas')
      jesse.width = picture.naturalWidth
      jesse.height = picture.naturalHeight
      const c = jesse.getContext('2d')!
      c.drawImage(picture, 0, 0)
      const fade = c.createLinearGradient(0, jesse.height * 0.76, 0, jesse.height * 0.99)
      fade.addColorStop(0, 'rgba(0,0,0,0)')
      fade.addColorStop(1, '#000')
      c.globalCompositeOperation = 'destination-out'
      c.fillStyle = fade
      c.fillRect(0, 0, jesse.width, jesse.height)
    },
    build(picture: HTMLImageElement) {
      shack = picture
      key = ''
    },
    hitPeg(row: number, i: number, color: string) {
      hits.set(row * 20 + i, { age: 0, color })
    },
    hitSlot(slot: number, x: number, y: number, won: boolean) {
      const pays = SLOTS[slot]!
      cups[slot] = 0
      if (won) joy = Math.max(joy, pays >= 6 ? 1 : 0.45)
      if (pays >= 6) party = 1
      if (pays >= 30) jackpot = 0
      splash(x, y + 6, pays >= 30 ? 120 : pays >= 6 ? 60 : pays > 1 ? 18 : 7, pays >= 6 ? 520 : pays > 1 ? 260 : 150, slotColor(slot))
    },
    release() {
      squeeze = 1
      pour = 1
    },

    draw(c: C, w: number, h: number, ratio: number, now: number, balls: BallView[], room: Room) {
      const dt = clamp((now - last) / 1000, 0, 0.05)
      last = now
      const time = calm ? 0 : now
      /** Swings from -1 to 1, this many times per loop. */
      const wave = (times: number) => Math.sin((time / LOOP_MS) * times * Math.PI * 2)
      const { gap, cup, slotTop, radius, k, mouth, peg } = layout(w, h, room)
      party = Math.max(0, party - dt / 1.8)
      squeeze = Math.max(0, squeeze - dt * 5)
      pour = Math.max(0, pour - dt * 1.6)
      joy = Math.max(0, joy - dt / 1.1)
      jackpot += dt
      const id = [w, h, ratio, Math.round(room.top), Math.round(room.bottom)].join()
      if (!still || key !== id) {
        key = id
        still = document.createElement('canvas')
        still.width = Math.round(w * ratio)
        still.height = Math.round(h * ratio)
        const s = still.getContext('2d')!
        s.scale(ratio, ratio)
        backdrop(s, w, h, room)
      }
      c.drawImage(still, 0, 0, w, h)

      // Rays behind Jesse and the board when it goes well
      if (party > 0) {
        c.save()
        c.globalCompositeOperation = 'lighter'
        c.translate(w / 2, mouth.y)
        c.rotate(time / 1500)
        c.fillStyle = `rgba(255,205,90,${party * 0.2})`
        c.beginPath()
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2
          c.moveTo(0, 0)
          c.arc(0, 0, h, a, a + 0.24)
        }
        c.fill()
        c.restore()
      }

      // Jesse, next to the board. The photo stays as it is: it only moves
      if (jesse) {
        const space = w / 2 - gap * 1.6
        const tall = Math.min(230 * k, (space + 26) * 1.12, slotTop - room.top)
        const wide = (tall * jesse.width) / jesse.height
        const jump = calm ? 0 : Math.abs(Math.sin((1 - joy) * Math.PI * 3)) * joy * 22 * k
        const x = w > 700 ? w / 2 - gap * 2.6 - wide : Math.min(-6, space - wide)
        const y = room.top + (w > 700 ? 30 : 14) * k
        c.save()
        // He stands behind the board
        c.beginPath()
        c.moveTo(0, 0)
        c.lineTo(w / 2 - gap * 1.05 - 5, 0)
        c.lineTo(w / 2 - gap * 1.05 - 5, mouth.y - 6 * k)
        c.lineTo(w / 2 - gap * 6.05 - 5, slotTop)
        c.lineTo(0, slotTop)
        c.clip()
        c.save()
        c.translate(x + wide / 2, y + tall)
        c.rotate(calm ? 0 : wave(1) * 0.016 + joy * 0.05 * wave(6))
        c.drawImage(jesse, -wide / 2, -tall - jump, wide, tall)
        c.restore()
        // His glasses catch the light
        const shine = calm ? 0 : Math.max(0, wave(1) * 6 - 5) + joy
        const [gx, gy] = [x + wide * 0.77, y + tall * 0.31 - jump]
        glow(c, gx, gy, 24 * k, '255,255,240', Math.min(0.9, shine))
        c.restore()
      }

      // Party lights down both sides
      for (let i = 0; i < 13; i++) {
        const t = i / 12
        const on = party > 0 ? Math.floor(time / 90 + i) % 2 === 0 : (Math.floor(time / 240) + i) % 3 === 0
        for (const side of [-1, 1]) {
          const x = w / 2 + side * gap * (1.05 + 5 * t)
          const y = mouth.y - 2 + (slotTop - mouth.y) * t
          const color = LAMPS[i % LAMPS.length]!
          if (on) glow(c, x, y, 15, '255,226,150', 0.75)
          c.globalAlpha = on ? 1 : 0.6
          blob(c, color, x, y, 3.6)
          c.globalAlpha = 1
          c.lineWidth = 1.5
          c.strokeStyle = '#000'
          c.stroke()
        }
      }

      // Bottle caps
      for (let row = 0; row < ROWS; row++) for (let i = 0; i <= row; i++) {
        const { x, y } = peg(row, i)
        const hit = hits.get(row * 20 + i)
        const age = hit ? (hit.age += dt) : 9
        const heat = Math.max(0, 1 - age / 0.4)
        if (heat > 0 && hit) {
          c.globalAlpha = heat
          c.strokeStyle = hit.color
          c.lineWidth = 2.5
          c.beginPath()
          c.arc(x, y, radius * 0.6 + (calm ? 4 : (1 - heat) * 20), 0, Math.PI * 2)
          c.stroke()
          c.globalAlpha = 1
        }
        c.save()
        c.translate(x, y + (calm ? 0 : Math.sin(heat * Math.PI) * 3))
        c.rotate(row * 1.3 + i * 0.7 + (calm ? 0 : heat * 1.4))
        put(c, caps[(row + i) % 3]!, (radius / 12.5) * (1 + heat * 0.35))
        c.restore()
      }

      // Tied leg to leg
      c.lineCap = 'round'
      for (const ball of balls) {
        const other = ball.partner
        if (!other || !balls.includes(other)) continue
        const far = Math.hypot(ball.x - other.x, ball.y - other.y)
        if (far > gap * 5.5) continue
        for (const [color, wide] of [['#000', 5.5], ['#fff4e0', 2.6]] as const) {
          c.strokeStyle = color
          c.lineWidth = wide
          c.beginPath()
          c.moveTo(ball.x, ball.y + radius * 0.6)
          c.quadraticCurveTo((ball.x + other.x) / 2, (ball.y + other.y) / 2 + Math.max(4, gap * 1.3 - far * 0.2), other.x, other.y + radius * 0.6)
          c.stroke()
        }
      }
      for (const ball of balls) {
        c.save()
        c.translate(ball.x, ball.y)
        if (!calm) {
          c.rotate(ball.side * (0.3 - ball.squash * 0.5))
          c.scale(1 + ball.squash * 0.24, 1 - ball.squash * 0.24)
        }
        if (ball.golden) glow(c, 0, 0, radius * 3, '255,225,90', 0.85)
        put(c, ball.golden ? golden : (joeys.get(ball.color) ?? [...joeys.values()][0]!), (radius / 10) * (ball.golden ? 1.12 : 1))
        c.restore()
        // It twinkles
        if (ball.golden) for (let i = 0; i < 4; i++) {
          const turn = calm ? 0.8 : clamp(Math.sin(time / 130 + i * 1.7))
          const size = radius * 0.5 * turn
          c.save()
          c.translate(ball.x + Math.cos(i * 1.6 + 0.6) * radius * 1.5, ball.y + Math.sin(i * 1.6 + 0.6) * radius * 1.35)
          c.scale(size / 10, size / 10)
          path(c, 'M0 -10 Q1.5 -1.5 10 0 Q1.5 1.5 0 10 Q-1.5 1.5 -10 0 Q-1.5 -1.5 0 -10 Z', '#fffbe0')
          c.restore()
        }
      }

      // The cups
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      SLOTS.forEach((pays, i) => {
        const age = (cups[i]! += dt)
        const heat = Math.max(0, 1 - age / 0.8)
        const x = w / 2 + (i - ROWS / 2) * gap
        const half = gap / 2 - 1.5
        const y = slotTop + (calm ? 0 : Math.sin(clamp(age / 0.35) * Math.PI) * 9)
        if (pays >= 30) glow(c, x, y + cup / 2, gap * 1.15, '255,70,120', calm ? 0.5 : 0.5 + wave(2) * 0.25)
        if (heat > 0) glow(c, x, y, gap * 1.5, '255,240,190', heat * 0.8)
        drawCup(c, i, x, y, half, cup, heat)
      })

      // Foam that flies
      foam = foam.filter((f) => (f.age += dt) < f.life)
      for (const f of foam) {
        f.vy += 900 * dt
        f.x += f.vx * dt
        f.y += f.vy * dt
        c.globalAlpha = 1 - (f.age / f.life) ** 2
        blob(c, f.color, f.x, f.y, f.r)
      }
      c.globalAlpha = 1

      // The can fills the Bongaroo, which squeezes a kangaroo out of its tail
      c.save()
      c.translate(mouth.x, mouth.y)
      c.scale(k, k)
      const tip = calm ? 0 : pour
      if (tip > 0) {
        c.strokeStyle = '#ffb52e'
        c.lineWidth = 5 * Math.min(1, tip * 2)
        c.beginPath()
        c.moveTo(-13, -98)
        c.quadraticCurveTo(-6, -96, -4, -74)
        c.stroke()
      }
      c.rotate(calm ? 0 : wave(1) * 0.025 + squeeze * wave(11) * 0.05)
      bongaroo(c, calm ? 0 : squeeze, !calm && (time + 3000) % (LOOP_MS * 2) < 130)
      c.restore()
      c.save()
      c.translate(mouth.x - 13 * k, mouth.y - 98 * k)
      c.scale(k * 0.72, k * 0.72)
      c.rotate(-0.25 + tip * 0.3 + (calm ? 0 : wave(1) * 0.05))
      can(c)
      c.restore()

      // 30x: the golden Bongaroo jumps over everything
      if (jackpot < 2.2 && !calm) {
        const t = jackpot / 2.2
        const [x, y] = [w * (-0.25 + t * 1.5), slotTop - Math.sin(t * Math.PI) * (slotTop - room.top) * 0.5]
        const big = clamp(w / 210, 1.7, 3.4)
        glow(c, x, y - 40 * big, 120 * big, '255,214,90', 0.7)
        c.save()
        for (let i = 24; i > 0; i--) {
          const back = t - i * 0.009
          if (back < 0) continue
          c.globalAlpha = (1 - i / 24) * 0.8
          blob(c, LAMPS[i % 5]!, w * (-0.25 + back * 1.5) - 26 * big, slotTop - Math.sin(back * Math.PI) * (slotTop - room.top) * 0.5 - (14 + chance(i) * 40) * big, 3 + chance(i + 9) * 5)
        }
        c.globalAlpha = 1
        c.translate(x, y)
        c.scale(big, big)
        c.rotate((t - 0.5) * 0.6)
        kangaroo(c, '#ffc23a', '#d98a1c', Math.sin(t * Math.PI))
        c.restore()
      }
    },
  }
}
