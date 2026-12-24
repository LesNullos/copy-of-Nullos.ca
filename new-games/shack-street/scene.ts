import { drawPlace, lettersKey, PLACES } from './places'
import { createAnimals, type Animal } from './animals'
import type { Trade } from '../../games/shack-street/game'
import { SHORT_LIMIT, TICKS } from '../../games/shack-street/rules'

type C = CanvasRenderingContext2D

export interface MarketView {
  /** Which stock: each has its own place behind the chart. */
  ticker: string
  prices: number[]
  /** The tip of the line, sliding between prices. */
  tick: number
  price: number
  trades: Trade[]
  /** My open trade. */
  mine?: Trade
  /** Its return so far, such as +12%. */
  roi: string
  /** The next gold line. */
  goal?: { price: number; text: string }
  /** The last seconds before the bell. */
  rush: boolean
  open: boolean
  time: number
  /** How much of the top and the bottom is covered by text and buttons, in CSS pixels. */
  top: number
  bottom: number
}
interface Bit {
  kind: 'spark' | 'coin'
  x: number
  y: number
  vx: number
  vy: number
  age: number
  life: number
  size: number
  color: string
  /** Coins: where they started to fly, after a small hop. */
  from?: { x: number; y: number }
}

const GREEN = '95,208,180'
const RED = '255,97,97'
const GOLD = '255,213,74'
const clamp = (v: number, low = 0, high = 1) => Math.min(high, Math.max(low, v))

function text(c: C, words: string, x: number, y: number, size: number, color = '#fff', align: CanvasTextAlign = 'center') {
  c.font = `${size}px tusker-7600, Impact, sans-serif`
  c.textAlign = align
  c.textBaseline = 'middle'
  c.lineJoin = 'round'
  c.lineWidth = size * 0.26
  c.strokeStyle = '#000'
  c.strokeText(words, x, y)
  c.fillStyle = color
  c.fillText(words, x, y)
}

function glow(c: C, x: number, y: number, r: number, color: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0.3, `rgba(${color},.55)`)
  g.addColorStop(1, `rgba(${color},0)`)
  c.fillStyle = g
  c.fillRect(x - r, y - r, r * 2, r * 2)
}

export function createScene(calm: boolean) {
  let low = 80
  let high = 125
  let city: HTMLCanvasElement | undefined
  let cityKey = ''
  let gone: HTMLCanvasElement | undefined
  let ghost = 0
  let shack: HTMLImageElement | undefined
  const animal = createAnimals()
  let shown: Animal = 'bull'
  let wanted: Animal = 'bull'
  /** From 1 to 0 while one turns into the other. */
  let turn = 0
  let bits: Bit[] = []
  let tip = { x: 0, y: 0 }
  /** From 1 to 0, after breaking through a gold line. */
  let hit = 0
  let hitColor = GOLD
  let heat = 0
  let lean = 0
  /** For the place behind the chart: its own clock, how well it goes, and the seconds since a gold line. */
  let flow = 0
  let glad = 0
  let party = 9

  /** What stands still behind the chart, drawn once per size and per stock. */
  function backdrop(ticker: string, w: number, h: number, floor: number, k: number, ratio: number) {
    const key = [ticker, w, h, Math.round(floor), ratio, !!shack, lettersKey()].join()
    if (city && cityKey === key) return city
    // Another day, another place: the last one fades away
    if (city && !cityKey.startsWith(`${ticker},`)) {
      gone = city
      ghost = calm ? 0 : 1
    }
    cityKey = key
    city = document.createElement('canvas')
    city.width = Math.round(w * ratio)
    city.height = Math.round(h * ratio)
    const c = city.getContext('2d')!
    c.scale(ratio, ratio)
    drawPlace(c, ticker, w, h, floor, k, shack)
    return city
  }

  function spark(count: number, color: string, speed: number) {
    if (calm) return
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const v = speed * (0.3 + Math.random() * 0.7)
      bits.push({ kind: 'spark', x: tip.x, y: tip.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, life: 0.4 + Math.random() * 0.5, size: 2 + Math.random() * 3, color: i % 3 ? `rgb(${color})` : '#fff' })
    }
    if (bits.length > 220) bits = bits.slice(-220)
  }
  function drawBits(c: C, dt: number, kind: Bit['kind'], goal = { x: 0, y: 0 }) {
    bits = bits.filter((b) => b.kind !== kind || (b.age += dt) < b.life)
    for (const b of bits) {
      if (b.kind !== kind || b.age < 0) continue
      const t = clamp(b.age / b.life)
      if (b.kind === 'spark') {
        b.vx *= Math.exp(-dt * 2.5)
        b.vy = b.vy * Math.exp(-dt * 2.5) + 260 * dt
        b.x += b.vx * dt
        b.y += b.vy * dt
        c.globalAlpha = 1 - t * t
        c.fillStyle = b.color
        c.beginPath()
        c.arc(b.x, b.y, b.size * (1 - t * 0.6), 0, Math.PI * 2)
        c.fill()
        continue
      }
      // Coins hop out, then rush to your balance
      const hop = Math.min(1, t / 0.35)
      const fly = clamp((t - 0.35) / 0.65) ** 2.2
      const hx = b.from!.x + b.vx * hop
      const hy = b.from!.y + b.vy * Math.sin((hop * Math.PI) / 2)
      const x = hx + (goal.x - hx) * fly
      const y = hy + (goal.y - hy) * fly
      const r = b.size * (1 - fly * 0.35)
      c.save()
      c.translate(x, y)
      c.scale(Math.max(0.2, Math.abs(Math.cos(b.age * 9 + b.vx))), 1)
      c.fillStyle = '#ffa24b'
      c.strokeStyle = '#000'
      c.lineWidth = 2
      c.beginPath()
      c.arc(0, 0, r, 0, Math.PI * 2)
      c.fill()
      c.stroke()
      c.strokeStyle = '#c2580a'
      c.lineWidth = 1.4
      c.beginPath()
      c.arc(0, 0, r * 0.6, 0, Math.PI * 2)
      c.stroke()
      c.restore()
    }
    c.globalAlpha = 1
  }

  return {
    /** The drawing of the Shack, for the place of SHAK. */
    build(picture: HTMLImageElement) {
      shack = picture
    },
    /** Through a gold line. */
    smash(strong: boolean) {
      party = 0
      hit = 1
      hitColor = GOLD
      spark(strong ? 60 : 36, GOLD, strong ? 460 : 340)
    },
    /** A big jump in the price. */
    jolt(up: boolean) {
      hit = 1
      hitColor = up ? GREEN : RED
      spark(26, hitColor, 380)
    },
    /** Sold with a profit: coins fly to your balance. */
    pay(count: number) {
      if (calm) return
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2
        bits.push({ kind: 'coin', x: 0, y: 0, vx: Math.cos(a) * (20 + Math.random() * 70), vy: Math.sin(a) * 45 - 40, age: -i * 0.022, life: 0.85 + Math.random() * 0.25, size: 8 + Math.random() * 4, color: '', from: { ...tip } })
      }
    },
    reset() {
      party = 9
      bits = bits.filter((b) => b.kind === 'coin')
      hit = 0
    },

    draw(c: C, w: number, h: number, ratio: number, ms: number, view: MarketView, purse: { x: number; y: number }) {
      const { prices, tick, price, trades, mine, roi, goal, time } = view
      const floor = h - view.bottom
      // A strip of ground stays in sight below the chart
      const ground = floor - (view.bottom ? 24 : 70)
      const k = clamp(Math.min(w / 390, ground / 440), 0.66, 1.8)
      c.drawImage(backdrop(view.ticker, w, h, ground, k, ratio), 0, 0, w, h)
      const gain = mine ? clamp(parseFloat(roi) / 100) : 0
      glad += (gain - glad) * (1 - Math.exp(-ms / 500))
      flow += ms * (1 + glad * 1.4)
      party += ms / 1000
      PLACES[view.ticker]?.moves(c, w, ground, k, {
        time: calm ? 9000 : flow,
        trend: lean,
        heat: glad,
        party: calm ? 9 : party,
        level: clamp(Math.log(price / 55) / Math.log(4)),
      })
      if (ghost > 0 && gone) {
        ghost = Math.max(0, ghost - ms / 700)
        c.globalAlpha = ghost
        c.drawImage(gone, 0, 0, w, h)
        c.globalAlpha = 1
      }
      if (!prices.length) return
      const dt = ms / 1000
      hit = Math.max(0, hit - dt * 1.9)
      heat += ((view.rush ? 1 : 0) - heat) * (1 - Math.exp(-dt * 3))
      const winning = !!mine && roi.startsWith('+')

      // The mood of the room: red in rush hour, and green or red with your trade
      if (heat > 0.02) {
        const beat = calm ? 0.7 : 0.6 + 0.4 * Math.sin(time / 190)
        const glow = c.createRadialGradient(w / 2, floor * 0.55, w * 0.2, w / 2, floor * 0.55, Math.max(w, floor) * 0.75)
        glow.addColorStop(0, 'rgba(255,60,90,0)')
        glow.addColorStop(1, `rgba(255,60,90,${0.42 * heat * beat})`)
        c.fillStyle = glow
        c.fillRect(0, 0, w, h)
      }

      // Log scale: doubling looks as big as halving
      const ease = 1 - Math.exp(-ms / 220)
      const seen = [...prices, price]
      // The next gold line comes into view once you're close
      if (goal && Math.abs(Math.log(goal.price / price)) < 0.22) seen.push(goal.price)
      low += (Math.min(...seen, 88) * 0.93 - low) * ease
      high += (Math.max(...seen, 114) * 1.07 - high) * ease
      const top = view.top + 26
      const bottom = floor - 34
      const span = Math.max(30, Math.min(TICKS, tick * 1.1 + 5))
      const xOf = (at: number) => 8 + (at / span) * (w - 74)
      const yOf = (p: number) => bottom - (Math.log(p / low) / Math.log(high / low)) * (bottom - top)

      c.font = '700 11px sans-serif'
      c.textAlign = 'right'
      c.textBaseline = 'bottom'
      for (const step of [5, 10, 20, 35, 50, 70, 100, 140, 200, 300, 450, 700, 1000, 1500, 2500]) {
        if (step < low || step > high) continue
        c.fillStyle = '#ffffff18'
        c.fillRect(0, yOf(step), w, 1)
        c.fillStyle = '#ffffff80'
        c.fillText(String(step), w - 6, yOf(step) - 2)
      }

      // Green only for a real profit, after the fee
      const tone = !mine ? '255,233,39' : winning ? GREEN : RED
      const color = `rgb(${tone})`
      const line = (from = 0) => {
        c.beginPath()
        for (let i = from; i < prices.length; i++) c.lineTo(xOf(i), yOf(prices[i]!))
        c.lineTo(xOf(tick), yOf(price))
      }
      const x = xOf(tick)
      const y = yOf(price)
      tip = { x, y }
      const fade = c.createLinearGradient(0, Math.min(y, yOf(Math.max(...prices))), 0, floor)
      fade.addColorStop(0, `rgba(${tone},.42)`)
      fade.addColorStop(1, `rgba(${tone},0)`)
      line()
      c.lineTo(x, floor)
      c.lineTo(xOf(0), floor)
      c.closePath()
      c.fillStyle = fade
      c.fill()
      if (mine) {
        // What you've won or lost since you got in
        line(mine.openedAt)
        c.lineTo(x, yOf(mine.price))
        c.lineTo(xOf(mine.openedAt), yOf(mine.price))
        c.closePath()
        c.fillStyle = `rgba(${tone},.4)`
        c.fill()
      }
      c.lineJoin = c.lineCap = 'round'
      for (const [width, stroke, alpha] of [[18, color, 0.18], [10, color, 0.25], [5, color, 1], [1.6, '#fff', 0.8]] as const) {
        line()
        c.globalAlpha = alpha
        c.lineWidth = width
        c.strokeStyle = stroke
        c.stroke()
      }
      c.globalAlpha = 1

      const guide = (at: number, stroke: string, words: string, side: number, solid = false) => {
        // Kept on screen when the price has run far away
        const gy = clamp(yOf(at), top - 12, bottom + 14)
        if (solid) {
          c.globalAlpha = calm ? 0.35 : 0.3 + 0.12 * Math.sin(time / 160)
          c.lineWidth = 12
          c.strokeStyle = stroke
          c.beginPath()
          c.moveTo(0, gy)
          c.lineTo(w, gy)
          c.stroke()
          c.globalAlpha = 1
        } else c.setLineDash([7, 7])
        c.lineWidth = solid ? 3 : 2
        c.strokeStyle = stroke
        c.beginPath()
        c.moveTo(0, gy)
        c.lineTo(w, gy)
        c.stroke()
        c.setLineDash([])
        text(c, words, 12, gy + side * 13, solid ? 17 : 13, stroke, 'left')
      }
      if (mine) {
        const up = mine.side === 'up'
        guide(mine.price, '#ffffffc0', up ? 'You bought here' : 'You shorted here', price >= mine.price ? 1 : -1)
        const limit = mine.price * SHORT_LIMIT
        if (!up && limit < high * 1.1) guide(limit, '#ff6161', 'Your short ends here', -1)
        if (goal && goal.price > low && goal.price < high) guide(goal.price, `rgb(${GOLD})`, goal.text, up ? -1 : 1, true)
      }

      // Who bet which way, and where they got out
      for (const trade of trades) {
        for (const [at, value] of [[trade.openedAt, trade.price], [trade.closedAt, trade.closedPrice]] as const) {
          if (at === undefined || value === undefined) continue
          const [px, py] = [xOf(at), yOf(value)]
          const out = at === trade.closedAt && value === trade.closedPrice
          c.fillStyle = trade.side === 'up' ? '#5fd0b4' : '#ff6161'
          const way = trade.side === 'up' ? 1 : -1
          c.beginPath()
          if (out) c.arc(px, py, 5, 0, Math.PI * 2)
          else {
            c.moveTo(px, py + way * 7)
            c.lineTo(px - 7, py + way * 18)
            c.lineTo(px + 7, py + way * 18)
            c.closePath()
          }
          c.fill()
          if (trade.mine && out && trade.won !== undefined && at !== TICKS) {
            // What this one made, so you can follow your run
            const made = trade.won - trade.amount
            text(c, made > 0 ? `+${made}` : String(made), clamp(px, 24, w - 60), py + 17, 14, made > 0 ? `rgb(${GREEN})` : made < 0 ? `rgb(${RED})` : '#fff')
          }
          // Names only for a moment, or they'd cover the line. Your own trade has its line already
          if (trade.mine || tick - at > 8 || at === TICKS) continue
          text(c, `${trade.name} ${out ? 'out' : trade.side === 'up' ? 'bought' : 'shorted'}`, clamp(px, 46, w - 60), py + way * 29, 13)
        }
      }

      const strength = mine ? clamp(parseFloat(roi) / 100, 0, 1) : 0
      if (view.open && !calm && strength > 0.1 && Math.random() < dt * (10 + strength * 40)) spark(1, strength > 0.5 ? GOLD : GREEN, 140)
      if (hit > 0 && !calm) {
        const t = 1 - hit
        c.globalAlpha = hit
        c.strokeStyle = `rgb(${hitColor})`
        for (const [k, wide] of [[1, 9], [0.65, 4]] as const) {
          c.lineWidth = wide * hit
          c.beginPath()
          c.arc(x, y, 22 + Math.sqrt(t) * 150 * k, 0, Math.PI * 2)
          c.stroke()
        }
        c.globalAlpha = 1
      }

      drawBits(c, dt, 'spark')

      // A bull while it climbs, a bear while it falls, leaning along. From what already happened: it says nothing about what comes
      const before = prices[Math.max(0, prices.length - 5)]!
      const mood = clamp(Math.log(price / before) * 4, -1, 1)
      lean += (mood - lean) * (1 - Math.exp(-dt * 7))
      // Not for every small step, or it would flicker
      if (Math.abs(mood) > 0.08) wanted = mood > 0 ? 'bull' : 'bear'
      if (wanted !== shown && !turn) turn = 1
      if (turn) {
        turn = calm ? 0 : Math.max(0, turn - dt * 3.6)
        if (turn < 0.5) shown = wanted
      }
      const ring = calm ? 0.4 : (time % 900) / 900
      const r = 24 + strength * 5 + (calm ? 0 : hit * 6)
      glow(c, x, y, r * 2.1, tone)
      c.globalAlpha = (1 - ring) * 0.8
      c.strokeStyle = color
      c.lineWidth = 4
      c.beginPath()
      c.arc(x, y, r + 8 + ring * 24, 0, Math.PI * 2)
      c.stroke()
      c.globalAlpha = 1
      c.save()
      c.translate(x, y - (calm ? 0 : Math.abs(Math.sin(time / 210)) * 3))
      c.rotate(calm ? 0 : -lean * 0.4)
      // Turning around, like a coin
      const jump = Math.sin(turn * Math.PI)
      c.scale(Math.max(0.06, Math.abs(Math.cos(turn * Math.PI))) * (1 + jump * 0.25), 1 + jump * 0.25)
      animal(c, shown, r)
      c.restore()
      if (mine) text(c, roi, Math.min(x, w - 44), y - r * 1.4 - 18 < top - 26 ? y + r + 24 : y - r * 1.4 - 18, 27 + strength * 9, strength > 0.5 ? `rgb(${GOLD})` : color)
      drawBits(c, dt, 'coin', purse)
    },
  }
}
