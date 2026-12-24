// The picture of Bongaroo on the Games page: Jesse in the pouch of a big kangaroo with the same glasses, hopping through the outback. And Jesse's card, with the same kangaroo at sunset.
// The site only shows the saved pictures (bongaroo.webp and bongaroo-moving.webp, and the card). This is what draws them.
// Everything comes back to where it started after LOOP_MS, so the moving one never jumps.
import { blob, path } from './roo'
import { evening, glow, LOOP_MS } from './scene'

type C = CanvasRenderingContext2D
const [WIDE, TALL] = [480, 640]
const LAND = 540
const FEET = 608
/** Small enough to leave room for the title. */
const SIZE = 0.85
/** Two hops in every loop, on the ground for this part of each. */
const HOPS = 2
const GROUND = 0.36
/** Where he sits: the width of his photo, and the top of his cap, from the middle of the feet. */
const JESSE = { wide: 258, top: -350, middle: 0.565 }
const SUN = { x: 240, y: 330, r: 184 }

const BODY = 'M-50 -384 Q-98 -350 -122 -262 Q-156 -170 -146 -92 Q-134 -8 0 -8 Q134 -8 146 -92 Q156 -170 122 -262 Q98 -350 50 -384 Z'
const HEAD = 'M-66 -440 Q-62 -482 0 -482 Q62 -482 66 -440 Q72 -404 46 -380 Q25 -356 0 -356 Q-25 -356 -46 -380 Q-72 -404 -66 -440 Z'
const POUCH = 'M-124 -146 Q0 -98 124 -146 Q134 -26 0 -24 Q-134 -26 -124 -146 Z'
const VISOR = 'M-61 -446 Q0 -458 61 -446 Q66 -420 48 -411 Q26 -403 11 -415 Q0 -428 -11 -415 Q-26 -403 -48 -411 Q-66 -420 -61 -446 Z'

/** What stands still on the tile: the Australian outback. Draw it once. */
export function drawPlace(c: C) {
  const sky = c.createLinearGradient(0, 0, 0, LAND)
  for (const [stop, color] of [[0, '#ff9130'], [0.5, '#ffb84f'], [1, '#ffe0a0']] as const) sky.addColorStop(stop, color)
  c.fillStyle = sky
  c.fillRect(0, 0, WIDE, TALL)
  // Rings of heat around a pale sun
  for (const [r, power] of [[268, 0.16], [226, 0.24]] as const) blob(c, `rgba(255,244,214,${power})`, SUN.x, SUN.y, r)
  blob(c, '#fff6dc', SUN.x, SUN.y, SUN.r)
  // Thin clouds
  for (const [x, y, w] of [[62, 214, 120], [428, 262, 130], [30, 300, 70], [452, 176, 90]] as const) {
    c.fillStyle = 'rgba(255,255,255,.55)'
    c.beginPath()
    c.roundRect(x - w / 2, y, w, 9, 5)
    c.roundRect(x - w / 3, y - 8, w * 0.5, 10, 5)
    c.fill()
  }
  // The big red rock, lit from the left
  path(c, 'M-20 500 L-20 446 Q4 408 44 404 Q92 392 150 398 Q250 384 330 396 Q398 392 440 418 Q470 440 500 500 Z', '#d9532c')
  path(c, 'M250 500 Q262 430 330 396 Q398 392 440 418 Q470 440 500 500 Z', '#b23c22')
  c.lineCap = 'round'
  c.strokeStyle = 'rgba(110,25,15,.35)'
  c.lineWidth = 5
  c.stroke(new Path2D('M22 430 Q14 460 18 484 M58 416 Q46 450 52 486 M94 408 Q86 440 90 486 M400 408 Q414 440 408 486 M432 424 Q448 452 446 486 M368 404 Q378 440 372 486'))
  // Sand, in three dunes
  for (const [color, d] of [
    ['#f7a24a', 'M0 640 V486 Q120 468 250 482 T480 474 V640 Z'],
    ['#ef8434', 'M0 640 V522 Q90 498 220 520 T480 506 V640 Z'],
    ['#dd6a26', 'M0 640 V566 Q150 536 290 556 T480 548 V640 Z'],
  ] as const) path(c, d, color)
  // Dry grass
  for (const [x, y, k] of [[34, 520, 0.8], [440, 512, 0.75], [76, 592, 1.1], [30, 628, 1.4], [452, 604, 1.3]] as const) {
    for (let i = -4; i <= 4; i++) {
      c.strokeStyle = i % 2 ? '#7f9a3a' : '#b7b54a'
      c.lineWidth = 3.4 * k
      c.beginPath()
      c.moveTo(x + i * 2 * k, y)
      c.quadraticCurveTo(x + i * 4 * k, y - 16 * k, x + i * 7.5 * k, y - (30 - Math.abs(i) * 3.5) * k)
      c.stroke()
    }
  }
}

/** The sunset on his card. */
function drawSunset(c: C) {
  evening(c, WIDE, TALL, LAND, LAND)
  glow(c, SUN.x, SUN.y, 340, '255,190,100', 0.55)
  c.save()
  c.beginPath()
  c.rect(0, 0, WIDE, 470)
  c.clip()
  const sun = c.createLinearGradient(0, SUN.y - SUN.r, 0, SUN.y + SUN.r)
  sun.addColorStop(0, '#fff0b0')
  sun.addColorStop(0.55, '#ffd067')
  sun.addColorStop(1, '#ff9a5a')
  blob(c, sun, SUN.x, SUN.y, SUN.r)
  c.restore()
  // Its light on the grass
  c.save()
  c.beginPath()
  c.rect(0, LAND, WIDE, TALL - LAND)
  c.clip()
  c.scale(1, 0.24)
  glow(c, 240, LAND / 0.24, 260, '255,200,110', 0.55)
  c.restore()
}

/** Draws only on top of what's inside this shape. */
function inside(c: C, shape: string, draw: () => void) {
  c.save()
  c.clip(new Path2D(shape))
  draw()
  c.restore()
}

/** One moment of the loop. `place` is what `drawPlace` drew, and `jesse` his photo, cut out. */
export function drawShowcase(c: C, place: CanvasImageSource, jesse: HTMLImageElement, ms: number) {
  ms %= LOOP_MS
  const hop = ((ms / LOOP_MS) * HOPS) % 1
  const fly = Math.max(0, (hop - GROUND) / (1 - GROUND))
  const air = Math.sin(fly * Math.PI)
  // Lands, sinks and pushes off again
  const squash = hop < GROUND ? Math.sin((hop / GROUND) * Math.PI) : 0
  /** Up is 1, down is -1. Ears, arms and tail stay behind a little. */
  const speed = hop < GROUND ? 0 : Math.cos(fly * Math.PI) * Math.min(1, fly * 6, (1 - fly) * 6)
  c.drawImage(place, 0, 0, WIDE, TALL)
  c.lineJoin = c.lineCap = 'round'
  blob(c, `rgba(8,24,20,${0.55 - air * 0.25})`, 240, FEET + 3, 150 - air * 34, 15 - air * 4)
  // Dust from the landing
  const dust = hop / 0.5
  if (dust < 1) for (const side of [-1, 1]) for (let i = 0; i < 4; i++) {
    const out = 1 - (1 - dust) ** 2
    c.globalAlpha = (1 - dust) * 0.5 * Math.min(1, dust * 4)
    blob(c, '#ffe3b8', 240 + side * (128 + out * (24 + i * 17)), FEET - 2 - out * ((i * 7) % 12), (7 + ((i * 5) % 8)) * (0.6 + out * 0.6))
  }
  c.globalAlpha = 1

  c.save()
  c.translate(240, FEET - air * 24)
  c.scale(SIZE * (1 + squash * 0.045 - air * 0.012), SIZE * (1 - squash * 0.06 + air * 0.015))
  drawRoo(c, jesse, { air, squash, speed, shine: ms / LOOP_MS })
  c.restore()
}

/** Jesse's commemorative card, 500 by 700: what's in front, with nothing behind it. His photo stays as it is. */
export function drawCard(c: C, jesse: HTMLImageElement) {
  c.translate(238, 676)
  c.scale(1.2, 1.2)
  drawRoo(c, jesse, { air: 0, squash: 0, speed: 0, shine: 0.42 })
}
/** What's behind it. */
export function drawCardBack(c: C) {
  c.scale(700 / TALL, 700 / TALL)
  c.translate((500 * TALL) / 700 / 2 - WIDE / 2, 0)
  drawSunset(c)
}

interface Pose {
  /** From 0 on the ground to 1 at the top. */
  air: number
  squash: number
  speed: number
  /** Where the shine on the glasses is, from 0 to 1. */
  shine: number
}
/** The kangaroo with Jesse, standing on (0, 0) and about 540 high. */
function drawRoo(c: C, jesse: HTMLImageElement, { air, squash, speed, shine }: Pose) {
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  const fur = c.createLinearGradient(0, -490, 0, 0)
  for (const [stop, color] of [[0, '#f2a55c'], [0.5, '#e08c45'], [1, '#b8652a']] as const) fur.addColorStop(stop, color)
  /** Sunlight along both sides, and darker toward the ground. */
  const light = (shape: string, wide: number) =>
    inside(c, shape, () => {
      c.save()
      c.strokeStyle = 'rgba(255,226,150,.75)'
      c.lineWidth = wide
      c.stroke(new Path2D(shape))
      c.restore()
    })

  // Tail
  c.save()
  c.translate(80, -60)
  c.rotate(speed * 0.16)
  path(c, 'M-10 -10 Q70 40 126 -2 Q142 -16 132 -28 Q120 -36 106 -24 Q70 -2 30 -70 Z', '#b8652a', 5)
  c.restore()
  // Ears
  for (const side of [-1, 1]) {
    c.save()
    c.translate(side * 36, -446)
    c.rotate(side * (0.24 + speed * 0.2 + squash * 0.1))
    blob(c, '#ef9f56', 0, -42, 22, 54, 0, 5)
    blob(c, '#ffb796', 0, -37, 11, 38)
    c.restore()
  }
  path(c, BODY, fur, 5)
  light(BODY, 16)
  // The shadow of the head and of Jesse
  inside(c, BODY, () => {
    blob(c, 'rgba(90,36,10,.32)', 0, -368, 74, 34)
    blob(c, 'rgba(90,36,10,.26)', 6, -236, 112, 116)
  })
  path(c, BODY, 'rgba(0,0,0,0)', 5)

  // The head nods along, with his glasses on
  c.save()
  c.translate(0, squash * 7 - air * 3)
  path(c, HEAD, fur, 5)
  light(HEAD, 13)
  path(c, HEAD, 'rgba(0,0,0,0)', 5)
  path(c, 'M-9 -481 Q-14 -497 -3 -501 Q-2 -492 4 -503 Q14 -499 10 -481 Z', '#f2a55c', 4)
  blob(c, '#ffe6c6', 0, -387, 38, 25)
  for (const side of [-1, 1]) blob(c, 'rgba(255,120,90,.4)', side * 45, -396, 10, 7)
  blob(c, '#2a1206', 0, -402, 13, 8.5)
  blob(c, 'rgba(255,255,255,.7)', -4, -405, 4, 2)
  c.lineWidth = 4
  c.beginPath()
  c.moveTo(-18, -384)
  c.quadraticCurveTo(2, -368, 20, -388)
  c.stroke()
  const glass = c.createLinearGradient(-60, 0, 60, 0)
  for (const [stop, color] of [[0, '#3fb6e8'], [0.22, '#7be3a0'], [0.42, '#f1a5e2'], [0.7, '#a86fe0'], [1, '#5fd8b8']] as const) glass.addColorStop(stop, color)
  path(c, VISOR, glass, 4.5)
  inside(c, VISOR, () => {
    // A shine that crosses them once per loop
    c.fillStyle = 'rgba(255,255,255,.65)'
    const x = -150 + shine * 420
    c.beginPath()
    c.moveTo(x, -400)
    c.lineTo(x + 26, -460)
    c.lineTo(x + 44, -460)
    c.lineTo(x + 18, -400)
    c.fill()
    c.fillStyle = 'rgba(255,255,255,.35)'
    c.fillRect(-70, -452, 140, 7)
  })
  c.lineWidth = 7
  c.strokeStyle = '#f4f1ff'
  c.beginPath()
  c.moveTo(-58, -448)
  c.quadraticCurveTo(0, -459, 58, -448)
  c.stroke()
  c.strokeStyle = '#000'
  c.restore()

  // The inside of the pouch, and Jesse in it. The photo stays as it is: it only moves along
  path(c, 'M-118 -144 Q-122 -204 0 -204 Q122 -204 118 -144 Z', '#5c2b10', 5)
  const tall = (JESSE.wide * jesse.naturalHeight) / jesse.naturalWidth
  c.save()
  c.beginPath()
  c.rect(-116, -440, 232, 350)
  c.clip()
  c.imageSmoothingQuality = 'high'
  c.translate(0, squash * 8 - air * 4)
  c.rotate(speed * 0.02)
  c.drawImage(jesse, -JESSE.wide * JESSE.middle, JESSE.top, JESSE.wide, tall)
  c.restore()

  const cream = c.createLinearGradient(0, -150, 0, -20)
  cream.addColorStop(0, '#ffd9a8')
  cream.addColorStop(1, '#e8a668')
  path(c, POUCH, cream, 5)
  c.lineWidth = 4
  c.strokeStyle = 'rgba(140,70,25,.6)'
  c.setLineDash([11, 10])
  c.beginPath()
  c.moveTo(-108, -124)
  c.quadraticCurveTo(0, -80, 108, -124)
  c.stroke()
  c.setLineDash([])
  c.strokeStyle = '#000'

  for (const side of [-1, 1]) {
    c.save()
    c.scale(side, 1)
    // Arms that hold the pouch
    c.save()
    c.translate(112, -258)
    c.rotate(-speed * 0.05)
    c.translate(-112, 258)
    path(c, 'M98 -254 Q104 -280 124 -266 Q155 -230 150 -168 Q147 -128 118 -120 Q92 -118 90 -139 Q92 -156 109 -162 Q116 -206 101 -236 Q96 -246 98 -254 Z', '#d17f3c', 5)
    c.lineWidth = 3.5
    for (const x of [102, 113]) {
      c.beginPath()
      c.moveTo(x, -130)
      c.lineTo(x - 2, -121)
      c.stroke()
    }
    c.restore()
    // Feet: the toes drop while it flies
    c.save()
    c.translate(60, -20)
    c.rotate(air * 0.2)
    c.translate(-60, 20)
    path(c, 'M44 -36 Q58 -54 98 -48 Q156 -38 164 -12 Q164 4 144 4 L52 4 Q34 2 34 -14 Q34 -28 44 -36 Z', '#d17f3c', 5)
    c.lineWidth = 3.5
    for (const x of [124, 143]) {
      c.beginPath()
      c.moveTo(x, -18)
      c.lineTo(x + 3, 0)
      c.stroke()
    }
    c.restore()
    c.restore()
  }
}
