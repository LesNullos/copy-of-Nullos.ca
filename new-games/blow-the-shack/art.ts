// The pictures of Blow the Shack. Most come from games/blow-the-shack/art.ts. Max, Manef, the blueprint and the ham are from here.
import { picture as base, type Picture as Base } from '../../games/blow-the-shack/art'

export type Picture = Base | 'ham' | 'coin' | 'manef' | 'max'
type C = CanvasRenderingContext2D
type Fill = string | CanvasGradient

/** Their cut-out photos. Until these are in, the wolf and the pig of the original game take their place. */
const photos: { manef?: HTMLImageElement; max?: HTMLImageElement } = {}
const kept = new Map<string, HTMLCanvasElement>()
void document.fonts.load('20px tusker-7600').then(() => kept.clear(), () => {})

/** A photo is in: from now on, he's in the game. */
export function meet(who: 'manef' | 'max', photo: HTMLImageElement) {
  photos[who] = photo
  kept.clear()
}

/** Drawn in a box from -50 to 50, then kept, so each frame only copies images. */
export function picture(id: Picture, size: number): HTMLCanvasElement {
  const pixels = Math.max(16, Math.round(size))
  const draw = OWN[id]
  const ready = draw && !((id === 'wolf' || id === 'manef') && !photos.manef) && !((id === 'wild' || id === 'builder' || id === 'max') && !photos.max)
  if (!ready) return base(id === 'manef' ? 'wolf' : id === 'max' ? 'builder' : id === 'ham' || id === 'coin' ? 'pint' : id, size)
  const key = `${id} ${pixels}`
  let canvas = kept.get(key)
  if (!canvas) {
    if (kept.size > 60) kept.clear()
    canvas = document.createElement('canvas')
    canvas.width = canvas.height = pixels
    const c = canvas.getContext('2d')!
    c.imageSmoothingQuality = 'high'
    c.scale(pixels / 100, pixels / 100)
    c.translate(50, 50)
    c.lineJoin = c.lineCap = 'round'
    c.strokeStyle = '#000'
    c.lineWidth = 4
    draw(c)
    kept.set(key, canvas)
  }
  return canvas
}

function shape(c: C, fill: Fill, d: string, line = 0) {
  const p = new Path2D(d)
  c.fillStyle = fill
  c.fill(p)
  if (!line) return
  c.lineWidth = line
  c.stroke(p)
}
function oval(c: C, fill: Fill, x: number, y: number, rx: number, ry: number, turn = 0, line = 0) {
  c.beginPath()
  c.ellipse(x, y, rx, ry, turn, 0, Math.PI * 2)
  c.fillStyle = fill
  c.fill()
  if (!line) return
  c.lineWidth = line
  c.stroke()
}

/** Draws only on top of what's inside this shape. */
function inside(c: C, d: string, draw: () => void) {
  c.save()
  c.clip(new Path2D(d))
  draw()
  c.restore()
}
/** Short strokes of fur, each from (x, y), leaning this way. */
function tufts(c: C, color: string, wide: number, ...at: [x: number, y: number, dx: number, dy: number][]) {
  c.save()
  c.strokeStyle = color
  c.lineWidth = wide
  c.beginPath()
  for (const [x, y, dx, dy] of at) (c.moveTo(x, y), c.quadraticCurveTo(x + dx * 0.2, y + dy * 0.7, x + dx, y + dy))
  c.stroke()
  c.restore()
}

/** The hat, down to the fur on his forehead: it follows his hairline, a little lower on the left, where his head leans. */
const HAT =
  'M-44 118 C-58 20 -28 -92 96 -96 C214 -96 254 10 244 112 L226 92 L216 122 L198 84 L184 106 L166 70 L150 92 L132 62 L112 86 L92 62 L74 90 L54 68 L38 100 L20 78 L4 112 L-12 90 L-26 126 Z'
/** Its flaps. The left one also hides where his photo stops. */
const LEFT = 'M-46 96 C-76 170 -70 262 -46 344 L-34 326 L-24 362 L-10 330 L4 352 C16 300 -2 262 4 214 C6 170 10 130 22 84 Z'
const RIGHT = 'M184 84 C200 130 202 180 206 226 C208 262 202 284 210 312 L222 292 L234 318 L246 286 C268 220 262 150 246 92 Z'

/** How far a hat leans, around the middle of the face. Measured on the photos: Manef's head leans to the left, Max's to the right. */
function lean(c: C, turn: number, x: number, y: number) {
  c.translate(x, y)
  c.rotate(turn)
  c.translate(-x, -y)
}
const MANEF_LEAN = [-0.085, 92, 190] as const
const MAX_LEAN = [0.075, 322, 112] as const

/**
 * Manef in a wolf hat, in the pixels of his photo: his face is around (100, 190), and he blows over his hand. The photo stays as it is, the hat is
 * a cartoon on top. `head` leaves out his body, for the small pictures.
 */
export function drawManef(c: C, head = false, ears = head ? 0.6 : 0.88) {
  const line = head ? 15 : 9
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  const fur = c.createLinearGradient(-50, -90, 230, 180)
  for (const [stop, color] of [[0, '#a9b6d0'], [0.45, '#7f8dad'], [1, '#56617f']] as const) fur.addColorStop(stop, color)

  // Ears, a bit apart, one of them folded
  c.save()
  lean(c, ...MANEF_LEAN)
  for (const [x, y, turn, fold] of [[14, -62, -0.36, 0], [186, -58, 0.4, 1]] as const) {
    c.save()
    c.translate(x, y)
    c.rotate(turn)
    // Smaller on the reels, where his face needs the room
    c.scale(head ? 0.95 : 1, ears)
    shape(c, fur, 'M-46 30 C-44 -28 -22 -78 2 -112 C26 -76 44 -28 46 30 Z', line)
    shape(c, '#ffb3d1', 'M-23 18 C-22 -22 -10 -52 2 -78 C14 -52 24 -22 24 18 Z')
    if (fold) shape(c, '#6b7898', 'M-15 -80 C-4 -98 0 -108 2 -112 C20 -88 34 -62 38 -36 C22 -48 2 -62 -15 -80 Z', line * 0.8)
    c.restore()
  }
  c.restore()

  c.save()
  if (head) {
    // Only his face, down to under his chin
    c.beginPath()
    c.moveTo(-10, 0)
    c.lineTo(222, 0)
    c.lineTo(218, 290)
    c.bezierCurveTo(200, 392, 40, 392, -12, 300)
    c.closePath()
    c.clip()
  }
  c.drawImage(photos.manef!, 0, 0)
  c.restore()
  if (head) {
    c.lineWidth = line
    c.beginPath()
    c.moveTo(216, 296)
    c.bezierCurveTo(196, 388, 44, 388, 0, 330)
    c.stroke()
  }
  // The shadow of the hat on his forehead
  c.save()
  c.beginPath()
  c.rect(0, 0, 200, 200)
  c.clip()
  c.globalAlpha = 0.28
  c.translate(0, 13)
  lean(c, ...MANEF_LEAN)
  shape(c, '#1a1030', HAT)
  c.restore()

  if (!head) {
    // The tail end of the costume, over his shoulder, where the photo stops
    shape(c, fur, 'M-60 330 C-24 326 6 344 16 384 L2 398 L24 424 L8 446 L28 476 L12 500 L30 530 L16 556 L30 590 L20 640 L-110 640 C-116 500 -110 380 -60 330 Z', line)
    tufts(c, 'rgba(255,255,255,.35)', 7, [-70, 400, -12, 40], [-40, 440, -8, 44], [-72, 500, -8, 46], [-34, 540, -6, 44])
  }
  c.save()
  lean(c, ...MANEF_LEAN)
  for (const flap of [LEFT, RIGHT]) shape(c, fur, flap, line)
  tufts(c, 'rgba(30,35,60,.4)', line * 0.6, [-40, 170, 4, 36], [-26, 236, 2, 34], [232, 150, 2, 34], [230, 214, -4, 34])
  shape(c, fur, HAT, line)
  inside(c, HAT, () => {
    // Darker down the middle, as on a real wolf, with light from the left
    shape(c, 'rgba(50,58,88,.55)', 'M70 -110 L132 -110 C126 -60 122 -30 116 -4 L86 -4 C80 -36 76 -64 70 -110 Z')
    oval(c, 'rgba(255,255,255,.22)', -4, -28, 26, 58, 0.35)
  })
  tufts(c, 'rgba(255,255,255,.5)', line * 0.55, [-20, 50, -2, 28], [4, 34, -2, 28], [34, 24, 0, 24])
  tufts(c, 'rgba(30,35,60,.4)', line * 0.55, [224, 44, 2, 28], [202, 26, 2, 28], [176, 20, 0, 24])
  // His muzzle rests on Manef's hair
  shape(c, '#e6ebf5', 'M58 6 C60 -26 82 -36 101 -36 C122 -36 144 -26 146 6 C146 34 126 48 102 48 C78 48 58 34 58 6 Z', line * 0.8)
  oval(c, '#23202e', 102, -20, 22, 15, 0, line * 0.5)
  oval(c, 'rgba(255,255,255,.7)', 95, -25, 6, 3.5)
  c.lineWidth = line * 0.6
  c.stroke(new Path2D('M102 -4 V14 M76 12 Q90 30 102 14 Q114 30 128 12'))
  for (const x of [84, 120]) shape(c, '#fff', `M${x - 8} 22 L${x + 8} 22 L${x} 44 Z`, line * 0.45)
  // Eyes that mean business
  for (const side of [-1, 1]) {
    c.save()
    c.translate(102 + side * 61, -26)
    c.scale(side, 1)
    oval(c, '#ffe14a', 0, 0, 20, 16, 0.2, line * 0.6)
    oval(c, '#000', -5, 3, 7, 9)
    oval(c, '#fff', -8, -1, 2.600, 2.600)
    shape(c, '#56617f', 'M-28 -6 L24 -30 L28 -12 L-20 4 Z', line * 0.6)
    c.restore()
  }
  c.restore()
}

/** The shell of his hard hat, over the whole cap. */
const SHELL = 'M216 74 C210 -8 252 -64 322 -66 C396 -66 432 -8 424 84 C396 44 362 30 322 30 C282 30 244 42 216 74 Z'
/** The brim, seen from a little below, as his cap is. It leans to the right with his head. */
const BRIM = 'M200 88 C196 78 204 66 216 62 C250 32 286 20 324 20 C366 20 404 36 432 72 C442 84 446 98 436 108 C430 114 420 112 412 104 C388 72 358 58 322 57 C284 57 250 68 220 96 C212 102 204 98 200 88 Z'

/** Max in his hard hat, in the pixels of his photo: his face is around (322, 140). The hat is a cartoon over his cap, the photo stays as it is. */
export function drawMax(c: C, head = false) {
  const line = head ? 11 : 8
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  c.save()
  c.beginPath()
  // Next to him, someone's sleeve is in the photo
  c.rect(0, 0, 484, 649)
  c.clip()
  c.drawImage(photos.max!, 0, 0)
  c.restore()
  const shell = c.createLinearGradient(220, -50, 430, 70)
  for (const [stop, color] of [[0, '#ffe98c'], [0.35, '#ffd22e'], [0.75, '#f7b21c'], [1, '#d98a10']] as const) shell.addColorStop(stop, color)
  c.save()
  lean(c, ...MAX_LEAN)
  shape(c, shell, SHELL, line)
  inside(c, SHELL, () => {
    // Three ribs, from front to back
    for (const [x, bend, wide] of [[322, 0, 30], [268, -26, 15], [378, 28, 15]] as const) {
      const rib = `M${x - wide / 2} 60 C${x - wide / 2 + bend * 0.2} 10 ${x - wide / 2 - bend * 0.4} -40 ${322 + (x - 322) * 0.45 - wide / 2} -76 L${322 + (x - 322) * 0.45 + wide / 2} -76 C${x + wide / 2 - bend * 0.4} -40 ${x + wide / 2 + bend * 0.2} 10 ${x + wide / 2} 60 Z`
      shape(c, wide > 20 ? '#ffe063' : '#ffd94a', rib, line * 0.55)
    }
    oval(c, 'rgba(255,255,255,.75)', 244, -10, 8, 27, 0.42)
    oval(c, 'rgba(255,255,255,.75)', 262, -44, 7, 9, 0.8)
    // Darker toward the brim
    c.strokeStyle = 'rgba(150,80,0,.35)'
    c.lineWidth = 16
    c.stroke(new Path2D('M214 70 C250 34 286 22 324 22 C366 22 404 38 432 76'))
    c.strokeStyle = '#000'
  })
  // His name on the front, held on with tape like everything else
  c.save()
  c.translate(322, -6)
  shape(c, '#fff', 'M-35 -16 H35 V17 H-35 Z', line * 0.6)
  c.font = '27px tusker-7600, Impact, sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#d3222a'
  c.fillText('MAX', 0, 3)
  c.restore()
  c.restore()
  const brim = c.createLinearGradient(200, 40, 440, 100)
  for (const [stop, color] of [[0, '#ffdf5e'], [0.5, '#ffc21f'], [1, '#e2920f']] as const) brim.addColorStop(stop, color)
  shape(c, brim, BRIM, line)
  inside(c, BRIM, () => {
    c.strokeStyle = 'rgba(140,70,0,.45)'
    c.lineWidth = 13
    c.stroke(new Path2D('M206 104 C250 66 284 57 322 57 C360 57 392 72 426 116'))
    c.strokeStyle = 'rgba(255,255,255,.7)'
    c.lineWidth = 5
    c.stroke(new Path2D('M222 70 C254 42 288 31 322 31'))
    c.strokeStyle = '#000'
  })
}

function word(c: C, text: string, y: number, size: number, color = '#fff') {
  c.font = `${size}px tusker-7600, Impact, sans-serif`
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.lineWidth = size * 0.32
  c.strokeText(text, 0, y)
  c.fillStyle = color
  c.fillText(text, 0, y)
}

const OWN: Partial<Record<Picture, (c: C) => void>> = {
  wolf(c) {
    c.scale(0.2, 0.2)
    c.translate(-94, -128)
    drawManef(c, true)
  },
  manef(c) {
    c.scale(0.125, 0.125)
    c.translate(-140, -234)
    // Shorter ears: he looks over a roof, with little room above him
    drawManef(c, false, 0.62)
  },
  max(c) {
    c.scale(0.15, 0.15)
    c.translate(-262, -258)
    drawMax(c)
  },
  /** Max stands in for any symbol. */
  wild(c) {
    c.save()
    c.beginPath()
    c.arc(0, 2, 44, 0, Math.PI * 2)
    c.fillStyle = '#5fd0b4'
    c.fill()
    c.lineWidth = 5
    c.stroke()
    // The hat may stick out of the badge, his shoulders not
    c.beginPath()
    c.rect(-50, -50, 100, 52)
    c.arc(0, 2, 41.5, 0, Math.PI)
    c.clip()
    c.scale(0.255, 0.255)
    c.translate(-322, -122)
    drawMax(c, true)
    c.restore()
    word(c, 'WILD', 37, 20, '#ffe927')
  },
  builder(c) {
    c.scale(0.27, 0.27)
    c.translate(-322, -128)
    drawMax(c)
  },
  /** His blueprint, where the original has a pint. */
  pint(c) {
    c.save()
    c.rotate(-0.08)
    shape(c, '#2f6fd6', 'M-40 -30 H36 V32 H-40 Z', 4)
    c.strokeStyle = 'rgba(255,255,255,.28)'
    c.lineWidth = 1.4
    c.beginPath()
    for (let x = -28; x < 34; x += 12) (c.moveTo(x, -28), c.lineTo(x, 30))
    for (let y = -18; y < 30; y += 12) (c.moveTo(-38, y), c.lineTo(34, y))
    c.stroke()
    c.strokeStyle = '#fff'
    c.lineWidth = 3.4
    c.stroke(new Path2D('M-20 22 V-2 L-1 -19 L18 -2 V22 Z M-6 22 V8 H5 V22'))
    c.strokeStyle = '#000'
    shape(c, '#dbe9ff', 'M33 -34 Q43 -34 43 -25 V29 Q43 37 33 36 Z', 4)
    c.restore()
  },
  coin(c) {
    oval(c, '#c98414', 0, 5, 38, 38, 0, 6)
    oval(c, '#ffc233', 0, -2, 38, 38, 0, 6)
    oval(c, '#ffe27a', 0, -2, 26, 26)
    word(c, 'G', 0, 34, '#fff')
  },
  ham(c) {
    oval(c, '#fff', 0, 27, 46, 13, 0, 4)
    oval(c, '#dfe6f2', 0, 25, 33, 7)
    shape(c, '#f6e2c4', 'M24 0 L36 -13 Q32 -24 41 -26 Q48 -26 47 -17 Q54 -13 48 -6 Q42 -3 38 -7 L29 9 Z', 4)
    shape(c, '#e8668c', 'M-40 10 Q-42 -24 -10 -28 Q24 -30 32 -2 Q34 22 4 26 Q-34 30 -40 10 Z', 4)
    oval(c, '#ffb3c8', -20, 4, 14, 17, 0.2, 3)
    oval(c, '#fff', -21, 4, 4.500, 6, 0.2, 2)
    c.strokeStyle = 'rgba(255,255,255,.6)'
    c.lineWidth = 4
    c.beginPath()
    c.moveTo(0, -20)
    c.quadraticCurveTo(14, -19, 21, -9)
    c.stroke()
    c.strokeStyle = '#000'
  },
}
