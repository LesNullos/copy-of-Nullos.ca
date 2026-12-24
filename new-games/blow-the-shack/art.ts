// The pictures of Blow the Shack. Most come from games/blow-the-shack/art.ts. Max, Manef, the blueprint and the ham are from here.
import { picture as base, type Picture as Base } from '../../games/blow-the-shack/art'

export type Picture = Base | 'ham' | 'coin' | 'manef' | 'max'
type C = CanvasRenderingContext2D
type Fill = string | CanvasGradient

const FUR = '#7d8aa8'
const DARK = '#5c6784'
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

/**
 * Manef in a wolf costume, in the pixels of his photo: his face is around (100, 190), and he blows over his hand. The photo stays as it is, the
 * costume is a cartoon around it. `head` is only the hood, closed under his chin.
 */
export function drawManef(c: C, head = false) {
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  const line = head ? 20 : 9
  if (!head) shape(c, DARK, 'M-52 250 Q-104 420 -96 640 L60 640 L60 250 Z', line)
  // Ears, and the hood behind his head
  for (const side of [-1, 1]) {
    shape(c, FUR, `M${100 + side * 142} 60 L${100 + side * 150} -138 Q${100 + side * 76} -112 ${100 + side * 34} -44 Z`, line)
    shape(c, '#ffb3d1', `M${100 + side * 126} 0 L${100 + side * 130} -92 Q${100 + side * 92} -76 ${100 + side * 70} -42 Z`)
  }
  shape(c, FUR, 'M100 -78 C232 -78 268 40 262 180 C258 300 200 388 100 388 C0 388 -58 300 -62 180 C-68 40 -32 -78 100 -78 Z', line)
  c.save()
  c.beginPath()
  c.ellipse(100, 200, 108, 172, 0, 0, Math.PI * 2)
  c.closePath()
  if (!head) c.rect(0, 318, 400, 322)
  c.clip()
  if (head) oval(c, '#1c1f2c', 100, 200, 108, 172)
  c.drawImage(photos.manef!, 0, 0)
  c.restore()
  // The edge of the hood, over his hair. It stays open where his hand is
  const [from, to] = head ? [0, Math.PI * 2] : [Math.PI * 0.8, Math.PI * 2.1]
  for (const [color, wide] of [['#000', head ? 44 : 30], [DARK, head ? 24 : 16]] as const) {
    c.strokeStyle = color
    c.lineWidth = wide
    c.beginPath()
    c.ellipse(100, 200, 110, 176, 0, from, to)
    c.stroke()
  }
  c.strokeStyle = '#000'
  if (!head) shape(c, FUR, 'M-70 300 Q-10 330 14 372 Q34 470 26 640 L-96 640 Q-104 420 -70 300 Z', line)
  // The wolf's own face, on top
  for (const side of [-1, 1]) {
    oval(c, '#ffe927', 100 + side * 62, -22, 21, 17, side * 0.35, line * 0.7)
    oval(c, '#000', 100 + side * 56, -18, 8, 9)
  }
  oval(c, '#222', 100, 4, 27, 19, 0, line * 0.5)
  oval(c, 'rgba(255,255,255,.55)', 91, -3, 7, 4)
  for (const x of [58, 142]) shape(c, '#fff', `M${x - 13} 22 L${x + 13} 22 L${x} 52 Z`, line * 0.5)
}

/** Max with a cartoon hard hat over his cap, in the pixels of his photo: his face is around (322, 140). */
export function drawMax(c: C) {
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  c.save()
  c.beginPath()
  // Next to him, someone's sleeve is in the photo
  c.rect(0, 0, 484, 649)
  c.clip()
  c.drawImage(photos.max!, 0, 0)
  c.restore()
  const shell = c.createLinearGradient(210, -60, 430, 60)
  for (const [stop, color] of [[0, '#ffe46b'], [0.5, '#ffd23f'], [1, '#f0a51c']] as const) shell.addColorStop(stop, color)
  shape(c, shell, 'M214 84 C206 -92 424 -104 428 98 Q330 6 214 84 Z', 10)
  shape(c, '#fff0a0', 'M296 -44 Q318 -56 344 -46 L352 36 Q322 26 292 38 Z', 7)
  c.strokeStyle = 'rgba(255,255,255,.75)'
  c.lineWidth = 9
  c.beginPath()
  c.moveTo(238, 34)
  c.quadraticCurveTo(242, -4, 264, -24)
  c.stroke()
  c.strokeStyle = '#000'
  shape(c, '#ffb01f', 'M196 92 Q190 76 210 66 Q326 -18 432 78 Q456 100 440 114 Q428 120 414 106 Q324 24 222 96 Q204 106 196 92 Z', 10)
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
    c.scale(0.188, 0.188)
    c.translate(-100, -126)
    drawManef(c, true)
  },
  manef(c) {
    c.scale(0.125, 0.125)
    c.translate(-140, -246)
    drawManef(c)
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
    c.scale(0.3, 0.3)
    c.translate(-322, -106)
    drawMax(c)
    c.restore()
    word(c, 'WILD', 34, 24, '#ffe927')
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
