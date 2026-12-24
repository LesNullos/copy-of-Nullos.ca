// What the canvas of Blow the Shack shows: the reels in a shack that Max built, Manef's climb, and the houses he blows down.
import { FLOORS, isFeature, worth, type FeatureKind, type Prize, type SymbolId, type Win } from '../../games/blow-the-shack/rules'
import { isCalm } from '../../games/shared/fx'
import { picture, type Picture } from './art'

type C = CanvasRenderingContext2D
const wrap = (value: number, size: number) => ((value % size) + size) % size
const clamp = (n: number) => Math.max(0, Math.min(1, n))
/** From 0 to 1, a little past it, and back. */
const pop = (t: number) => (t >= 1 ? 1 : t <= 0 ? 0 : 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2)

export const FEATURE_NAMES: Record<FeatureKind, string> = {
  free: 'Free spins',
  touchUp: 'Fresh paint',
  home: 'Big reno',
  mansions: 'All brick',
}

/** The part of the canvas that nothing covers: on a phone, the header and the buttons are on top of the picture. */
export interface Room {
  w: number
  h: number
  top: number
  bottom: number
  ratio: number
}

/** The big number and the line under it, on top of every bonus. */
export interface Hud {
  total: number
  text: string
}
/** How high that is. */
const HUD = 84

export interface ReelsView {
  rows: number
  /** How far each reel has turned, in symbols. */
  turned: number[]
  symbolAt(reel: number, index: number): SymbolId
  spinning: boolean[]
  /** Milliseconds since each reel stopped. */
  landedFor: number[]
  /** The reel everyone is holding their breath for. */
  tense: number
  wins: Win[]
  /** The symbol that just started a bonus. */
  hot?: SymbolId
  /** The frame on every spot, and milliseconds since it was built. */
  frames?: number[]
  builtFor: number[]
  /** Hats Max is throwing, and how far along they are, from 0 to 1. */
  thrown: number[]
  throwing: number
  sign: string
  hud?: Hud
  /** Milliseconds since the reels were blown into motion, and since the last win. */
  blownFor: number
  wonFor: number
  /** That win was a big one: the roof doesn't survive it. */
  bigWin: boolean
}

export interface HousesView {
  levels: number[]
  /** What each opened house gave, and milliseconds since. */
  opened: Map<number, { text: string; for: number }>
  /** Milliseconds since the last house fell. The pigs stand there, and Manef doesn't want any. */
  over: number
  /** The brick house that still stands, while he pushes. */
  holding: number
}

let place: { key: string; canvas: HTMLCanvasElement } | undefined
/** Max's building site on a windy blue day, as on the tile. It never changes, so it's drawn once for each size. */
export function drawPlace(c: C, w: number, h: number, land: number) {
  const sky = c.createLinearGradient(0, 0, 0, land)
  for (const [stop, color] of [[0, '#1f8fe6'], [0.5, '#62bff7'], [1, '#d8f3ff']] as const) sky.addColorStop(stop, color)
  c.fillStyle = sky
  c.fillRect(0, 0, w, h)
  for (const [x, y, k] of [[0.16, 0.3, 0.62], [0.86, 0.2, 0.75], [0.62, 0.44, 0.45]] as const) {
    c.save()
    c.translate(w * x, land * y)
    c.scale(k, k)
    // Its shade first, then the light on top
    for (const [color, up] of [['#b9e0f7', 0], ['#ffffff', 9]] as const) {
      c.fillStyle = color
      c.beginPath()
      for (const [cx, cy, r] of [[-62, 0, 26], [-26, -20, 38], [22, -28, 44], [64, -4, 30]] as const) (c.moveTo(cx + r, cy - up), c.arc(cx, cy - up, r, 0, Math.PI * 2))
      c.roundRect(-88, -14 - up, 182, 40 - up, 18)
      c.fill()
    }
    c.restore()
  }
  // Hills and pines
  for (const [color, tall, wave, seed] of [['#8fd18a', 84, 130, 1], ['#5fb56a', 48, 90, 4]] as const) {
    c.fillStyle = color
    c.beginPath()
    c.moveTo(0, land + 4)
    for (let x = 0; x <= w + 10; x += 10) c.lineTo(x, land - tall * (0.72 + 0.28 * Math.sin(x / wave + seed)))
    c.lineTo(w + 10, land + 4)
    c.fill()
  }
  for (let i = 0; i * 20 < w + 20; i++) {
    const x = i * 20 - 6 + ((i * 7) % 5) * 2
    const tall = 34 + ((i * 13) % 7) * 6
    c.fillStyle = i % 2 ? '#2f8a55' : '#3b9c5f'
    for (let k = 0; k < 3; k++) {
      const top = land - tall + k * tall * 0.24
      const half = 7 + k * 3
      c.beginPath()
      c.moveTo(x, top)
      c.lineTo(x - half, top + tall * 0.46)
      c.lineTo(x + half, top + tall * 0.46)
      c.fill()
    }
  }
  // The frame of a house he hasn't finished, on both sides
  c.lineCap = c.lineJoin = 'round'
  for (const [x, k] of [[w * 0.09, 1], [w * 0.93, 0.82]] as const) {
    c.save()
    c.translate(x, land + 3)
    c.rotate(k === 1 ? 0.035 : -0.05)
    c.beginPath()
    for (const post of [-46, -16, 14, 44]) (c.moveTo(post * k, 0), c.lineTo(post * k, -74 * k))
    c.moveTo(-56 * k, -74 * k)
    c.lineTo(-1 * k, -118 * k)
    c.lineTo(54 * k, -74 * k)
    c.closePath()
    c.moveTo(-46 * k, -36 * k)
    c.lineTo(44 * k, -40 * k)
    c.moveTo(-46 * k, 0)
    c.lineTo(-16 * k, -74 * k)
    for (const [color, wide] of [['#6b4220', 8], ['#e3b06a', 4]] as const) (c.strokeStyle = color, c.lineWidth = wide, c.stroke())
    c.restore()
  }
  // Sandy ground, with some stones
  const ground = c.createLinearGradient(0, land, 0, h)
  ground.addColorStop(0, '#f0c987')
  ground.addColorStop(1, '#c98a4b')
  c.fillStyle = ground
  c.fillRect(0, land, w, h - land)
  c.fillStyle = '#7cc46a'
  c.fillRect(0, land - 2, w, 6)
  c.fillStyle = '#a86c36'
  c.globalAlpha = 0.35
  for (let i = 0; i < 26; i++) {
    c.beginPath()
    c.ellipse((i * 97 + 20) % w, land + 12 + ((i * 53) % Math.max(20, h - land)), 9 + (i % 4) * 6, 2 + (i % 3), 0, 0, Math.PI * 2)
    c.fill()
  }
  c.globalAlpha = 1
}

function site(c: C, { w, h, bottom, ratio }: Room, time: number, wind: number) {
  const land = Math.round(bottom - Math.min(46, h * 0.07))
  const key = `${w} ${h} ${land} ${ratio}`
  if (place?.key !== key) {
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(w * ratio))
    canvas.height = Math.max(1, Math.round(h * ratio))
    const p = canvas.getContext('2d')!
    p.scale(ratio, ratio)
    drawPlace(p, w, h, land)
    place = { key, canvas }
  }
  c.drawImage(place.canvas, 0, 0, w, h)
  // Leaves on the wind
  for (let i = 0; i < 12; i++) {
    const x = wrap(i * 97 + time * (0.02 + wind * 0.5), w + 40) - 20
    const y = 30 + wrap(i * 67, land - 40) + Math.sin(time / 300 + i) * 12
    c.save()
    c.translate(x, y)
    c.rotate(time / 260 + i)
    c.fillStyle = i % 2 ? '#ffa24b' : '#ffe08a'
    c.beginPath()
    c.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2)
    c.fill()
    c.restore()
  }
}

function label(c: C, text: string, x: number, y: number, size: number, color = '#fff') {
  c.font = `${size}px tusker-7600, Impact, sans-serif`
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.lineJoin = 'round'
  c.lineWidth = size * 0.28
  c.strokeStyle = '#000'
  c.strokeText(text, x, y)
  c.fillStyle = color
  c.fillText(text, x, y)
}

function drawHud(c: C, { w, top }: Room, { total, text }: Hud) {
  label(c, total.toLocaleString('en-CA'), w / 2, top + 32, 44, '#ffe927')
  label(c, text, w / 2, top + 67, 18)
}

/** What someone says, with the point of the bubble at (x, y). It stays inside the picture. `lean` puts it to the right of that. */
export function bubble(c: C, text: string, x: number, y: number, w: number, age: number, size = 19, lean = 0) {
  const grow = pop(age / 260)
  if (!grow) return
  c.save()
  c.translate(x, y)
  c.scale(grow, grow)
  c.font = `${size}px tusker-7600, Impact, sans-serif`
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  const half = c.measureText(text).width / 2 + size * 0.6
  const middle = Math.max(half + 6 - x, Math.min(w - half - 6 - x, half * lean))
  c.lineJoin = 'round'
  c.strokeStyle = '#000'
  c.fillStyle = '#fff'
  c.lineWidth = 6
  for (const paint of ['stroke', 'fill'] as const) {
    c.beginPath()
    c.roundRect(middle - half, -size * 2.35, half * 2, size * 1.75, size * 0.6)
    c.moveTo(-7, -size * 0.7)
    c.lineTo(0, 0)
    c.lineTo(9, -size * 0.7)
    c.closePath()
    c[paint]()
  }
  c.fillStyle = '#000'
  c.fillText(text, middle, -size * 1.4)
  c.restore()
}

const FRAMES = ['', '#ffd23f', '#b9743a', '#f0503a']

function drawFrame(c: C, x: number, y: number, cell: number, level: number, builtFor: number) {
  const grow = Math.max(0, 1 - builtFor / 350)
  const edge = cell * (0.1 + grow * 0.12)
  c.lineWidth = edge
  c.strokeStyle = '#000'
  c.strokeRect(x + edge / 2, y + edge / 2, cell - edge, cell - edge)
  c.lineWidth = edge - 3
  c.strokeStyle = grow > 0.6 ? '#fff' : FRAMES[level]!
  c.strokeRect(x + edge / 2, y + edge / 2, cell - edge, cell - edge)
}

/** Duct tape: how Max fixes everything. */
function tape(c: C, x: number, y: number, long: number, turn: number) {
  c.save()
  c.translate(x, y)
  c.rotate(turn)
  c.fillStyle = '#c3cbd9'
  c.strokeStyle = '#000'
  c.lineWidth = 2.5
  c.beginPath()
  c.rect(-long / 2, -6, long, 12)
  c.fill()
  c.stroke()
  c.fillStyle = 'rgba(255,255,255,.55)'
  c.fillRect(-long / 2 + 3, -3.5, long - 6, 2.5)
  c.restore()
}

const ROOF = 54
const calm = isCalm()

/** What he blows, from (x, y) to the right. `power` goes from 0 to 1. */
function gust(c: C, x: number, y: number, long: number, time: number, power: number, up: number) {
  if (power <= 0) return
  c.save()
  c.strokeStyle = '#fff'
  c.lineCap = 'round'
  for (let i = 0; i < 12; i++) {
    const run = wrap(time / 400 + i * 0.381, 1)
    const angle = up - (i / 11) * 0.95
    const at = 26 + run * long
    c.globalAlpha = power * Math.min(1, (1 - run) * 1.5) * 0.85
    c.lineWidth = 3 + (i % 3) * 1.6
    c.beginPath()
    c.moveTo(x + Math.cos(angle) * at, y + Math.sin(angle) * at)
    c.lineTo(x + Math.cos(angle) * (at + 32), y + Math.sin(angle) * (at + 32))
    c.stroke()
  }
  c.restore()
}

function drawSign(c: C, sign: string, left: number, top: number, width: number, w: number) {
  c.fillStyle = '#2a1408'
  c.beginPath()
  c.roundRect(left + width * 0.17, top - 47, width * 0.66, 34, 9)
  c.fill()
  c.stroke()
  label(c, sign, w / 2, top - 29, Math.min(24, (width * 1.2) / Math.max(8, sign.length)), '#ffe927')
}

export function drawReels(c: C, room: Room, time: number, view: ReelsView) {
  const { rows, turned, symbolAt, spinning, landedFor, tense, wins, hot, frames, builtFor, thrown, throwing, sign, blownFor, wonFor, bigWin } = view
  const { w, ratio } = room
  const busy = spinning.some(Boolean)
  site(c, room, time, busy ? 1 : 0)
  const tall = room.bottom - room.top
  const cell = Math.min((w - 34) / 5, (tall - ROOF - 16 - (view.hud ? HUD : 62)) / rows, 116)
  const width = cell * 5
  const height = cell * rows
  const left = (w - width) / 2
  const free = tall - height - ROOF - 16
  /** The two of them stand behind the roof, as big as there's room. */
  const crowd = Math.min(free, 176)
  const top = room.top + crowd + (free - crowd) * 0.5 + ROOF
  c.strokeStyle = '#000'
  c.lineJoin = c.lineCap = 'round'

  // Manef takes a breath when it gets tense. Max throws hats
  const apart = view.hud ? Math.min(width * 0.38, 190) : Math.min(width * 0.22, 130)
  const blowing = clamp(1 - blownFor / 700)
  const puff = blowing ? 1 + Math.sin(blowing * Math.PI) * 0.09 : tense >= 0 ? 1.1 + Math.sin(time / 45) * 0.03 : hot === 'wolf' ? 1.12 : 1 + Math.sin(time / 620) * 0.012
  const manef = crowd * 1.5 * (view.hud ? 0.86 : 1)
  c.save()
  // On a phone he's a bit to the right, clear of the Turbo button
  const aside = view.hud ? 0 : 34
  c.translate(w / 2 - apart + aside + (tense >= 0 ? Math.sin(time / 40) * 2 : 0), top - ROOF + manef * 0.26)
  c.rotate(blowing * 0.07)
  c.scale(puff, puff)
  c.drawImage(picture('manef', manef * ratio), -manef * 0.5, -manef, manef, manef)
  c.restore()
  const max = crowd * 1.34 * (view.hud ? 0.86 : 1)
  const jump = thrown.length ? Math.abs(Math.sin(time / 90)) * 12 : hot === 'hat' ? Math.abs(Math.sin(time / 130)) * 9 : wonFor < 1300 ? Math.abs(Math.sin(wonFor / 105)) * 11 * (1 - wonFor / 1300) : Math.sin(time / 540 + 2) * 2
  c.drawImage(picture('max', max * ratio), w / 2 + apart - max * 0.53, top - ROOF + max * 0.3 - max - jump, max, max)

  gust(c, w / 2 - apart + manef * 0.02 + aside, top - ROOF - manef * 0.3, width * 0.75, time, blowing, 0.3)

  // The shack: roof, sign and walls. The roof pops up at a big win, and falls back in place
  const lift = bigWin && !calm && wonFor < 2000 ? Math.abs(Math.sin((wonFor / 2000) * Math.PI * 3)) * (1 - wonFor / 2000) ** 1.4 : 0
  c.save()
  c.translate(left + width, top)
  c.rotate(lift * 0.16)
  c.translate(-left - width, -top - lift * 26)
  c.lineWidth = 4
  c.fillStyle = '#a3492c'
  c.beginPath()
  c.moveTo(left - 15, top - 8)
  c.lineTo(left + 22, top - 58)
  c.lineTo(left + width - 28, top - 51)
  c.lineTo(left + width + 15, top - 8)
  c.closePath()
  c.fill()
  c.save()
  c.clip()
  c.strokeStyle = 'rgba(60,15,5,.4)'
  c.lineWidth = 2.5
  for (let row = 0; row < 4; row++) {
    const y = top - 50 + row * 13
    c.beginPath()
    c.moveTo(left - 20, y)
    c.lineTo(left + width + 20, y)
    for (let x = left - 20 + (row % 2) * 11; x < left + width + 20; x += 22) (c.moveTo(x, y), c.lineTo(x, y + 13))
    c.stroke()
  }
  c.restore()
  c.strokeStyle = '#000'
  c.lineWidth = 4
  c.beginPath()
  c.moveTo(left - 15, top - 8)
  c.lineTo(left + 22, top - 58)
  c.lineTo(left + width - 28, top - 51)
  c.lineTo(left + width + 15, top - 8)
  c.closePath()
  c.stroke()
  drawSign(c, sign, left, top, width, w)
  c.restore()
  const wall = c.createLinearGradient(left - 11, 0, left + width + 11, 0)
  for (const [stop, color] of [[0, '#b4713c'], [0.5, '#8a5128'], [1, '#a0612f']] as const) wall.addColorStop(stop, color)
  c.fillStyle = wall
  c.beginPath()
  c.roundRect(left - 11, top - 10, width + 22, height + 22, 9)
  c.fill()
  c.stroke()
  const bulbs = 14
  for (let i = 0; i < bulbs; i++) {
    const on = wins.length || tense >= 0 ? Math.floor(time / 90 + i) % 2 === 0 : Math.floor(time / 160) % 4 === i % 4
    for (const y of [top - 5, top + height + 6]) {
      c.fillStyle = on ? '#ffe927' : '#c07a3e'
      c.beginPath()
      c.arc(left + ((i + 0.5) / bulbs) * width, y, 2.8, 0, Math.PI * 2)
      c.fill()
    }
  }

  c.save()
  c.beginPath()
  c.roundRect(left, top, width, height, 8)
  c.clip()
  const paper = c.createLinearGradient(0, top, 0, top + height)
  paper.addColorStop(0, '#e6cf9f')
  paper.addColorStop(0.2, '#fff8e3')
  paper.addColorStop(0.8, '#fff8e3')
  paper.addColorStop(1, '#e6cf9f')
  c.fillStyle = paper
  c.fillRect(left, top, width, height)

  for (let reel = 0; reel < 5; reel++) {
    const x = left + reel * cell
    if (tense === reel) {
      c.fillStyle = `rgba(255,61,110,${0.3 + Math.sin(time / 70) * 0.18})`
      c.fillRect(x, top, cell, height)
    }
    const bump = spinning[reel] ? 0 : Math.sin(Math.min(1, landedFor[reel]! / 180) * Math.PI) * cell * 0.09
    const at = turned[reel]!
    for (let index = Math.floor(at) - rows; index <= Math.floor(at) + 1; index++) {
      const row = at - index
      if (row <= -1 || row >= rows) continue
      const symbol = symbolAt(reel, index)
      const y = top + row * cell + bump
      const winning = !busy && wins.some((win) => reel < win.count && (symbol === win.symbol || symbol === 'wild'))
      const special = !spinning[reel] && (symbol === hot || (symbol === 'hat' && (hot === undefined || !!frames)))
      let drawn = cell * (frames ? 0.8 : 0.92)
      if (winning || (symbol === hot && !busy)) {
        c.fillStyle = winning ? '#ffe927' : '#ff9db8'
        c.fillRect(x + 1, y + 1, cell - 2, cell - 2)
        drawn *= 1 + Math.sin(time / 110) * 0.07
      }
      c.globalAlpha = !busy && (wins.length || hot) && !winning && !special ? 0.32 : 1
      const stretch = spinning[reel] && at % 1 !== 0 ? 1.12 : 1
      c.drawImage(picture(symbol, cell * 0.92 * ratio), x + (cell - drawn) / 2, y + (cell - drawn * stretch) / 2, drawn, drawn * stretch)
      c.globalAlpha = 1
    }
    if (reel) {
      c.fillStyle = 'rgba(80,40,10,.35)'
      c.fillRect(x - 1, top, 2, height)
    }
  }
  frames?.forEach((level, spot) => {
    if (level) drawFrame(c, left + (spot % 5) * cell, top + Math.floor(spot / 5) * cell, cell, level, builtFor[spot]!)
  })
  c.restore()
  c.lineWidth = 4
  c.strokeStyle = '#000'
  c.beginPath()
  c.roundRect(left, top, width, height, 8)
  c.stroke()
  tape(c, left - 2, top - 7, 38, -0.72)
  tape(c, left + width + 1, top + height + 3, 40, -0.6)
  tape(c, left + width - 6, top - 38, 34, 0.5)

  const hand = { x: w / 2 + apart, y: top - ROOF - max * 0.25 }
  thrown.forEach((spot, i) => {
    const t = clamp(throwing * 1.6 - i * 0.12)
    if (!t) return
    const x = hand.x + (left + ((spot % 5) + 0.5) * cell - hand.x) * t
    const y = hand.y + (top + (Math.floor(spot / 5) + 0.5) * cell - hand.y) * t - Math.sin(t * Math.PI) * 60
    c.save()
    c.translate(x, y)
    c.rotate((1 - t) * 9)
    c.drawImage(picture('hat', cell * 0.9 * ratio), -cell * 0.45, -cell * 0.45, cell * 0.9, cell * 0.9)
    c.restore()
  })
  // Coins jump out of what won
  if (!busy && wins.length && wonFor < 1300 && !calm) {
    const from = wins.flatMap((win) => [...Array(win.count).keys()].flatMap((reel) => [...Array(rows).keys()].filter((row) => [win.symbol, 'wild'].includes(symbolAt(reel, turned[reel]! - row))).map((row) => [reel, row] as const))).slice(0, 12)
    const each = bigWin ? 4 : 2
    from.forEach(([reel, row], i) => {
      for (let k = 0; k < each; k++) {
        const t = (wonFor - i * 22 - k * 70) / 850
        if (t <= 0 || t >= 1) continue
        const side = ((i * 7 + k * 5) % 9) / 4 - 1
        const size = cell * 0.36
        c.save()
        c.globalAlpha = Math.min(1, (1 - t) * 4)
        c.translate(left + (reel + 0.5) * cell + side * cell * 0.9 * t, top + (row + 0.5) * cell - Math.sin(t * Math.PI * 0.75) * cell * (1.5 + (k % 2) * 0.5) + t * t * cell)
        // Turning on itself
        c.scale(Math.max(0.15, Math.abs(Math.cos(t * 9 + i))), 1)
        c.drawImage(picture('coin', size * ratio), -size / 2, -size / 2, size, size)
        c.restore()
      }
    })
  }
  if (view.hud) drawHud(c, room, view.hud)
}

function prizeText(prize: Prize | FeatureKind, bet: number) {
  if (typeof prize === 'number') return String(prize * bet)
  return isFeature(prize) ? FEATURE_NAMES[prize] : `${prize} ${worth(prize) * bet}`
}

function floorColor(prize: Prize | FeatureKind) {
  if (typeof prize !== 'number') return isFeature(prize) ? '#5fd0b4' : prize === 'grand' ? '#ff6161' : '#ff9cdd'
  return prize >= 250 ? '#ffc233' : prize >= 100 ? '#70acfe' : '#fff1cf'
}

/** `at` is the floor Manef has reached, from 0. `stopped` is how long he's been where he stops: they bring him a ham there, and he says no. */
export function drawClimb(c: C, room: Room, time: number, at: number, stopped: number, bet: number, hud: Hud) {
  const { w, h, ratio } = room
  const done = stopped >= 0
  site(c, room, time, 0)
  // Night falls on the way up
  c.fillStyle = `rgba(8,6,40,${clamp(at / FLOORS.length) * 0.75})`
  c.fillRect(0, 0, w, h)
  const tall = 50
  const wide = Math.min(w * 0.56, 260)
  const left = w * 0.6 - wide / 2
  const from = room.top + HUD
  const eye = from + (room.bottom - from) * 0.72
  const yOf = (floor: number) => eye - (floor - at) * tall
  c.lineWidth = 4
  c.lineJoin = 'round'
  c.strokeStyle = '#000'

  const ground = yOf(-0.5)
  if (ground < h) {
    c.fillStyle = '#5fae5c'
    c.fillRect(0, ground, w, h - ground)
    c.beginPath()
    c.moveTo(0, ground)
    c.lineTo(w, ground)
    c.stroke()
  }
  const roof = yOf(FLOORS.length - 0.5)
  if (roof > -90) {
    c.fillStyle = '#ff61a8'
    c.beginPath()
    c.moveTo(left - 18, roof)
    c.lineTo(left + wide / 2, roof - 76)
    c.lineTo(left + wide + 18, roof)
    c.closePath()
    c.fill()
    c.stroke()
  }
  FLOORS.forEach(({ prize }, floor) => {
    const y = yOf(floor) - tall / 2
    if (y > h || y < -tall) return
    const here = Math.round(at) === floor
    c.globalAlpha = done && !here ? 0.45 : 1
    c.fillStyle = here && (!done || Math.floor(time / 120) % 2) ? '#ffe927' : floorColor(prize)
    c.fillRect(left, y, wide, tall)
    c.strokeRect(left, y, wide, tall)
    for (const x of [left + 13, left + wide - 25]) {
      c.fillStyle = here ? '#fff' : '#33406e'
      c.fillRect(x, y + 14, 12, 20)
      c.lineWidth = 2
      c.strokeRect(x, y + 14, 12, 20)
      c.lineWidth = 4
    }
    label(c, prizeText(prize, bet).toUpperCase(), left + wide / 2, y + tall / 2, here ? 26 : 21)
    c.globalAlpha = 1
  })
  const size = 112
  const x = left - 28
  c.save()
  c.translate(x, eye + Math.sin(at * Math.PI * 2) * 4)
  c.rotate(done ? Math.sin(clamp((stopped - 500) / 500) * Math.PI * 4) * 0.12 : Math.sin(at * Math.PI * 2) * 0.12)
  c.drawImage(picture('wolf', size * ratio), -size / 2, -size / 2, size, size)
  c.restore()
  if (done) {
    const ham = 74 * pop(stopped / 300)
    if (ham > 1) c.drawImage(picture('ham', 74 * ratio), left + wide - ham * 0.42, eye - ham / 2, ham, ham)
    bubble(c, 'Non merci.', x + 6, eye - size * 0.5, w, stopped - 450)
  }
  // The mansion goes up into the dark, behind the total
  const veil = c.createLinearGradient(0, 0, 0, from + 26)
  for (const [stop, color] of [[0, 'rgba(10,38,92,.96)'], [0.72, 'rgba(10,38,92,.9)'], [1, 'rgba(10,38,92,0)']] as const) veil.addColorStop(stop, color)
  c.fillStyle = veil
  c.fillRect(0, 0, w, from + 26)
  drawHud(c, room, hud)
}

const HOUSE: Picture[] = ['straw', 'straw', 'wood', 'bricks']
const PIGS: Picture[] = ['strawPig', 'woodPig', 'brickPig']

/** Manef blows every house away to show what's inside. Then the pigs stand in the open, and nothing happens to them. */
export function drawHouses(c: C, room: Room, time: number, { levels, opened, over, holding }: HousesView, hud: Hud) {
  const { w, h, ratio } = room
  const blowing = holding >= 0 || [...opened.values()].some((o) => o.for < 350)
  site(c, room, time, blowing ? 2 : 0)
  const rows = levels.length / 5
  const tall = room.bottom - room.top - HUD
  const cell = Math.min((w - 20) / 5, (tall - Math.min(210, tall * 0.4)) / rows, 104)
  const left = (w - cell * 5) / 2
  const top = room.top + HUD
  levels.forEach((level, spot) => {
    const x = left + (spot % 5) * cell
    const y = top + Math.floor(spot / 5) * cell
    const open = opened.get(spot)
    c.lineWidth = 3
    c.fillStyle = open ? '#ffe927' : level ? '#6fae5c' : 'rgba(40,60,60,.55)'
    c.strokeStyle = '#000'
    c.beginPath()
    c.roundRect(x + 2, y + 2, cell - 4, cell - 4, 10)
    c.fill()
    c.stroke()
    if (open) label(c, open.text, x + cell / 2, y + cell / 2, Math.max(1, Math.min(cell * 0.36, (cell * 1.7) / open.text.length) * pop(open.for / 260)), '#fff')
  })
  // On top of everything, so they fly over the others
  levels.forEach((level, spot) => {
    const flight = (opened.get(spot)?.for ?? 0) / 480
    if (!level || flight >= 1) return
    const size = cell * 0.84
    c.save()
    c.translate(left + ((spot % 5) + 0.5) * cell + flight * w * 0.7, top + (Math.floor(spot / 5) + 0.5) * cell - flight * h * 0.45)
    // Brick holds on for a moment
    c.rotate(spot === holding ? 0.12 + Math.sin(time / 22) * 0.07 : flight * 7)
    c.drawImage(picture(HOUSE[level]!, size * ratio), -size / 2, -size / 2, size, size)
    c.restore()
  })

  const spare = room.bottom - top - cell * rows
  const ground = room.bottom + 4
  // The pigs shake while he blows, and jump for joy once they know
  const pig = Math.min(spare * 0.62, 72, w * 0.15)
  const safe = over > 900
  PIGS.forEach((id, i) => {
    const x = Math.min(w * 0.98, w / 2 + 330) - pig * (0.55 + i * 0.94) + (blowing ? Math.sin(time / 25 + i) * 2.5 : 0)
    const y = ground - pig * 0.5 - (safe ? Math.abs(Math.sin(time / 170 + i)) * pig * 0.3 : 0)
    c.drawImage(picture(id, pig * ratio), x - pig / 2, y - pig / 2, pig, pig)
  })
  const size = Math.min(spare * 1.62, 300)
  const x = Math.max(size * 0.36, w / 2 - 300)
  const y = ground - spare * 1.02 + size * 0.5
  gust(c, x + size * 0.1, y + size * 0.08, h * 0.5, time, blowing ? 1 : 0, -0.2)
  c.save()
  c.translate(x, y)
  c.rotate(blowing ? 0.07 : safe ? Math.sin(clamp((over - 900) / 600) * Math.PI * 4) * 0.07 : 0)
  const swell = blowing ? 1.05 + Math.sin(time / 30) * 0.025 : 1
  c.drawImage(picture('manef', size * ratio), (-size / 2) * swell, (-size / 2) * swell, size * swell, size * swell)
  c.restore()
  if (over > 0) bubble(c, 'Non merci.', x + size * 0.2, y - size * (spare < 150 ? 0.25 : 0.08), w, over - 700, spare < 150 ? 18 : 22, 0.75)
  drawHud(c, room, hud)
}
