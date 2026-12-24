// The picture of Blow the Shack on the Games page: Manef, the wolf, blows at a crooked shack, and Max shows his blueprint like nothing's wrong. And Manef's card.
// The site only shows the saved pictures (blow-the-shack.webp and blow-the-shack-moving.webp). This is what draws them.
// Everything comes back to where it started after LOOP_MS, so the moving one never jumps.
import { drawManef, drawMax } from './art'

type C = CanvasRenderingContext2D
export const LOOP_MS = 2160
const [WIDE, TALL] = [480, 640]
const LAND = 446

function shape(c: C, fill: string | CanvasGradient, d: string, line = 5) {
  const p = new Path2D(d)
  c.fillStyle = fill
  c.fill(p)
  if (!line) return
  c.lineWidth = line
  c.stroke(p)
}
const ease = (t: number) => t * t * (3 - 2 * t)

function cloud(c: C, x: number, y: number, k: number) {
  c.save()
  c.translate(x, y)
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

/** What stands still: a windy blue day on Max's building site. Draw it once. */
export function drawPlace(c: C) {
  c.lineJoin = c.lineCap = 'round'
  const sky = c.createLinearGradient(0, 0, 0, LAND)
  for (const [stop, color] of [[0, '#1f8fe6'], [0.5, '#62bff7'], [1, '#d8f3ff']] as const) sky.addColorStop(stop, color)
  c.fillStyle = sky
  c.fillRect(0, 0, WIDE, TALL)
  cloud(c, 92, 70, 0.9)
  cloud(c, 400, 118, 1.05)
  cloud(c, 210, 232, 0.6)

  // A crane, far away, with a beam on its hook
  c.strokeStyle = '#e8a51c'
  c.lineWidth = 4
  c.stroke(new Path2D('M20 440 V196 M36 440 V196 M-10 206 H176 M-10 192 H150 L176 206 M28 168 L-10 192 M28 168 L150 192 M28 168 V192'))
  c.lineWidth = 2.5
  let web = ''
  for (let y = 206; y < 430; y += 16) web += `M20 ${y} L36 ${y + 16} M36 ${y} L20 ${y + 16}`
  for (let x = 40; x < 150; x += 14) web += `M${x} 206 L${x + 7} 192 L${x + 14} 206`
  c.stroke(new Path2D(web))
  c.strokeStyle = '#5b6b7c'
  c.stroke(new Path2D('M154 206 V226 M154 226 L136 238 M154 226 L172 238'))
  c.fillStyle = '#c2452f'
  c.fillRect(130, 238, 48, 8)

  // Hills and pines
  for (const [color, d] of [['#8fd18a', 'M0 446 V392 Q110 340 250 388 T480 366 V446 Z'], ['#5fb56a', 'M0 446 V416 Q140 384 270 412 T480 400 V446 Z']] as const) {
    c.fillStyle = color
    c.fill(new Path2D(d))
  }
  for (let i = 0; i < 26; i++) {
    const x = i * 20 - 6 + ((i * 7) % 5) * 2
    const tall = 34 + ((i * 13) % 7) * 6
    c.fillStyle = i % 2 ? '#2f8a55' : '#3b9c5f'
    for (let k = 0; k < 3; k++) {
      const top = LAND - tall + k * tall * 0.24
      const half = 7 + k * 3
      c.fill(new Path2D(`M${x} ${top} L${x - half} ${top + tall * 0.46} H${x + half} Z`))
    }
  }

  // Sandy ground, with tyre tracks
  const dirt = c.createLinearGradient(0, LAND, 0, TALL)
  dirt.addColorStop(0, '#f0c987')
  dirt.addColorStop(1, '#c98a4b')
  c.fillStyle = dirt
  c.fillRect(0, LAND, WIDE, TALL)
  c.fillStyle = '#7cc46a'
  c.fillRect(0, LAND - 2, WIDE, 7)
  c.strokeStyle = 'rgba(140,85,35,.35)'
  c.lineWidth = 9
  c.setLineDash([3, 15])
  c.stroke(new Path2D('M250 640 Q230 540 330 462 M290 640 Q264 545 352 462'))
  c.setLineDash([])
}

/** One moment of the loop. `place` is what `drawPlace` drew. Both photos have to be in: see `meet` in `art.ts`. */
export function drawShowcase(c: C, place: CanvasImageSource, ms: number) {
  const t = (ms % LOOP_MS) / LOOP_MS
  // He breathes in, blows, and lets go
  const breath = t < 0.28 ? ease(t / 0.28) : t < 0.38 ? 1 - ease((t - 0.28) / 0.1) : 0
  const blow = t < 0.32 ? 0 : t < 0.42 ? ease((t - 0.32) / 0.1) : t < 0.8 ? 1 : 1 - ease((t - 0.8) / 0.2)
  const shiver = Math.sin(t * Math.PI * 2 * 20) * blow
  c.drawImage(place, 0, 0, WIDE, TALL)
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'

  // The shack leans away from the wind
  c.save()
  c.translate(262, LAND + 16)
  c.transform(1, 0, -0.07 - blow * 0.2 + breath * 0.07 + shiver * 0.012, 1, 0, 0)
  drawShack(c, blow, shiver)
  c.restore()

  // Planks and shingles fly off, and are gone before it starts again
  for (let i = 0; i < 9; i++) {
    const run = (t - 0.36 - i * 0.028) / 0.4
    if (run <= 0 || run >= 1) continue
    c.save()
    c.globalAlpha = Math.min(1, (1 - run) * 5)
    c.translate(300 + (i % 3) * 26 + run * (170 + i * 22), 300 - (i % 4) * 34 - Math.sin(run * 2.4) * (70 + (i % 3) * 46))
    c.rotate(i + run * (7 + (i % 3) * 3))
    shape(c, ['#c98a4b', '#c2452f', '#ffd23f'][i % 3]!, i % 3 === 1 ? 'M-11 -8 H11 V8 H-11 Z' : 'M-25 -6 H25 V6 H-25 Z', 4)
    c.restore()
  }

  // Max, with his back to all of it
  c.save()
  c.translate(236, 334 + Math.sin(t * Math.PI * 4) * 2)
  c.scale(0.54, 0.54)
  drawMax(c)
  c.restore()
  blueprint(c, Math.sin(t * Math.PI * 4) * 0.012)

  // The wind, from his hand
  for (let i = 0; i < 11; i++) {
    const run = (t * 3 + i * 0.381) % 1
    const angle = -0.1 - (i / 10) * 0.85
    c.globalAlpha = blow * Math.min(1, (1 - run) * 1.6) * 0.9
    c.strokeStyle = '#fff'
    c.lineWidth = 6 + (i % 3) * 2.5
    const at = 60 + run * 250
    c.beginPath()
    c.moveTo(128 + Math.cos(angle) * at, 470 + Math.sin(angle) * at)
    c.lineTo(128 + Math.cos(angle) * (at + 46), 470 + Math.sin(angle) * (at + 46))
    c.stroke()
  }
  c.globalAlpha = 1
  c.strokeStyle = '#000'
  c.save()
  c.translate(66, 660)
  c.rotate(-breath * 0.07 + blow * 0.06 + shiver * 0.003)
  c.scale(0.53 * (1 + breath * 0.035), 0.53 * (1 + breath * 0.035))
  c.translate(0, -620)
  drawManef(c)
  c.restore()
}

/** Standing on (0, 0), 230 wide. */
function drawShack(c: C, blow: number, shiver: number) {
  shape(c, '#5c6784', 'M52 -150 V-292 H74 V-150 Z', 5)
  shape(c, '#8d99b5', 'M44 -306 H82 V-290 H44 Z', 5)
  const wall = c.createLinearGradient(-96, 0, 96, 0)
  for (const [stop, color] of [[0, '#e0a25c'], [1, '#9c5f30']] as const) wall.addColorStop(stop, color)
  shape(c, wall, 'M-96 0 L-92 -150 L94 -158 L98 0 Z', 6)
  c.lineWidth = 3
  c.strokeStyle = 'rgba(70,30,8,.6)'
  for (let y = -26; y > -150; y -= 25) {
    c.beginPath()
    c.moveTo(-94, y)
    c.lineTo(95, y - 3 + ((y / 25) % 2) * 3)
    c.stroke()
  }
  c.strokeStyle = '#000'
  shape(c, '#3a1d0c', 'M-20 0 V-88 L28 -92 V0 Z', 5)
  shape(c, '#ffe08a', 'M-76 -72 L-74 -114 L-38 -116 L-40 -74 Z', 5)
  shape(c, '#ffe08a', 'M46 -78 L48 -120 L82 -122 L80 -80 Z', 5)
  c.lineWidth = 4
  c.beginPath()
  for (const [x, y] of [[-57, -94], [64, -100]] as const) {
    c.moveTo(x, y - 20)
    c.lineTo(x, y + 20)
    c.moveTo(x - 17, y)
    c.lineTo(x + 17, y)
  }
  c.stroke()
  // The roof comes loose on the windy side
  c.save()
  c.translate(118, -150)
  c.rotate(blow * 0.13 + shiver * 0.02)
  c.translate(-118, 150)
  shape(c, '#c2452f', 'M-126 -140 L-8 -246 L126 -148 L112 -134 L-6 -222 L-112 -126 Z', 6)
  shape(c, '#a3492c', 'M-104 -138 L-6 -224 L108 -146 Z', 5)
  c.restore()
  for (const [x, y, turn, long] of [[-76, -146, -0.6, 58], [88, -30, 0.5, 52], [28, -140, 0.12, 60]] as const) {
    c.save()
    c.translate(x, y)
    c.rotate(turn)
    shape(c, '#c3cbd9', `M${-long / 2} -9 H${long / 2} V9 H${-long / 2} Z`, 4)
    c.fillStyle = 'rgba(255,255,255,.6)'
    c.fillRect(-long / 2 + 5, -5, long - 10, 3.5)
    c.restore()
  }
}

/** The perfect plan, in two cartoon gloves. */
function blueprint(c: C, turn: number) {
  c.save()
  c.translate(364, 574)
  c.rotate(-0.05 + turn)
  c.scale(0.93, 0.93)
  shape(c, '#2f6fd6', 'M-100 -62 H100 V74 H-100 Z', 6)
  c.lineWidth = 1.6
  c.strokeStyle = 'rgba(255,255,255,.3)'
  c.beginPath()
  for (let x = -84; x < 100; x += 18) (c.moveTo(x, -58), c.lineTo(x, 70))
  for (let y = -46; y < 74; y += 18) (c.moveTo(-96, y), c.lineTo(96, y))
  c.stroke()
  c.strokeStyle = '#fff'
  c.lineWidth = 5
  c.stroke(new Path2D('M-46 52 V0 L0 -42 L46 0 V52 Z M-12 52 V18 H12 V52 M-34 14 H-22 V28 H-34 Z M24 14 H36 V28 H24 Z'))
  c.strokeStyle = '#000'
  for (const side of [-1, 1]) {
    c.save()
    c.translate(side * 100, -8)
    c.scale(side, 1)
    shape(c, '#ffb01f', 'M18 -24 Q26 -2 18 24 Q-2 32 -16 22 Q-26 16 -18 8 Q-28 4 -22 -6 Q-30 -14 -20 -20 Q-4 -32 18 -24 Z', 5)
    c.lineWidth = 3.5
    c.beginPath()
    c.moveTo(-16, 8)
    c.lineTo(-3, 7)
    c.moveTo(-19, -6)
    c.lineTo(-4, -6)
    c.stroke()
    c.restore()
  }
  c.restore()
}

/** Manef's commemorative card, 500 by 700: what's in front, with nothing behind it. The photo stays as it is, the hat is a cartoon. */
export function drawCard(c: C) {
  c.translate(143, 178)
  c.scale(0.84, 0.84)
  drawManef(c)
}
/** The building site and the shack, behind him. */
export function drawCardBack(c: C) {
  c.scale(700 / TALL, 700 / TALL)
  c.translate((500 * TALL) / 700 / 2 - WIDE / 2, 0)
  drawPlace(c)
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  c.translate(330, LAND + 16)
  c.transform(1, 0, -0.2, 1, 0, 0)
  drawShack(c, 1, 0)
}
/** The picture of the secret mission, 500 by 700: Max in the hard hat, with the blueprint. */
export function drawMaxCard(c: C) {
  c.translate(-455, -520)
  c.scale(1.83, 1.83)
  c.save()
  c.translate(236, 334)
  c.scale(0.54, 0.54)
  drawMax(c)
  c.restore()
  c.strokeStyle = '#000'
  blueprint(c, 0)
}
