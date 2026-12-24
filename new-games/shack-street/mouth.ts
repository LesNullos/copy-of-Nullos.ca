// Peep's drawn mouth, for the game and for the picture of the Games page. It glides from one sound to the next.
// It's a flat cartoon with a thick black line, on purpose. Never make it look real.

/** How far the mouth is open, in a drawing 120 wide. The lips touch at y = 41. */
interface Pose {
  /** Half as wide as the opening. */
  wide: number
  up: number
  down: number
  /** From 0 to 1: the teeth are on each other. */
  bite: number
  /** From 0 to 1: the tongue is between the teeth. */
  tongue: number
}
/** One for each sound that looks different. */
const POSES = {
  /** B, and between two words. */
  shut: { wide: 40, up: 0.5, down: 0.5, bite: 1, tongue: 0 },
  /** The end of "BK", and S. */
  ee: { wide: 45, up: 10, down: 13, bite: 1, tongue: 0 },
  /** TH */
  th: { wide: 39, up: 10, down: 16, bite: 0, tongue: 1 },
  /** The I of "this", and the E of "sell". */
  eh: { wide: 43, up: 13, down: 25, bite: 0, tongue: 0 },
  /** The A of "buy" and "BK". */
  ah: { wide: 46, up: 19, down: 48, bite: 0, tongue: 0 },
  /** SH */
  sh: { wide: 27, up: 15, down: 20, bite: 0.8, tongue: 0 },
} satisfies Record<string, Pose>
export type Sound = keyof typeof POSES
/** `none` shows the photo as it is. */
export type Mouths = { at: number; is: Sound | 'none' }[]

/** How long it takes to get from one sound to the next, in milliseconds. */
const GLIDE = 75
const smooth = (t: number) => t * t * (3 - 2 * t)

/** The mouth at one moment, and how big it is: it pops up before the first word. Undefined while the photo shows as it is. */
export function mouthAt(mouths: Mouths, ms: number): (Pose & { size: number }) | undefined {
  const i = mouths.filter((m) => m.at <= ms).length - 1
  const now = mouths[i]
  if (!now) return
  const last = mouths[i - 1]
  const part = smooth(Math.min(1, (ms - now.at) / GLIDE))
  if (now.is === 'none') return last && last.is !== 'none' && part < 1 ? { ...POSES[last.is], size: 1 - part } : undefined
  const to = POSES[now.is]
  if (!last || last.is === 'none') return { ...to, size: part }
  const from = POSES[last.is]
  const mix = (key: keyof Pose) => from[key] + (to[key] - from[key]) * part
  // A long shout trembles
  const shake = now.is === 'ah' || now.is === 'eh' ? Math.sin((ms - now.at) / 17) * 2.2 * part : 0
  return { wide: mix('wide') - shake * 0.4, up: mix('up'), down: mix('down') + shake, bite: mix('bite'), tongue: mix('tongue'), size: 1 }
}
/** For someone who doesn't want things to move. */
export const SHOUT = { ...POSES.ah, size: 1 }

/** Draws it 120 wide, from (0, 0). */
export function drawMouth(c: CanvasRenderingContext2D, { wide, up, down, bite, tongue, size }: Pose & { size: number }) {
  if (size <= 0.02) return
  c.save()
  c.translate(60, 41)
  c.scale(size, size)
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'

  // The lips. They always cover the mouth of the photo
  const w = Math.max(54, wide + 9)
  const top = Math.max(17, up + 9)
  const bottom = Math.max(24, down + 10)
  const lips = new Path2D()
  lips.moveTo(-w, 0)
  lips.bezierCurveTo(-w * 0.72, -top * 0.5, -w * 0.42, -top * 1.16, -w * 0.17, -top)
  lips.quadraticCurveTo(0, -top * 0.82, w * 0.17, -top)
  lips.bezierCurveTo(w * 0.42, -top * 1.16, w * 0.72, -top * 0.5, w, 0)
  lips.bezierCurveTo(w * 0.9, bottom * 0.72, w * 0.52, bottom, 0, bottom)
  lips.bezierCurveTo(-w * 0.52, bottom, -w * 0.9, bottom * 0.72, -w, 0)
  lips.closePath()
  // The upper lip is in the shade
  const skin = c.createLinearGradient(0, -top, 0, bottom)
  skin.addColorStop(0, '#bf6257')
  skin.addColorStop(top / (top + bottom), '#d47a6b')
  skin.addColorStop(1, '#ee9c88')
  c.fillStyle = skin
  c.fill(lips)

  const inside = new Path2D()
  inside.moveTo(-wide, 0)
  inside.bezierCurveTo(-wide * 0.72, -up * 0.95, -wide * 0.35, -up * 1.08, 0, -up * 0.9)
  inside.bezierCurveTo(wide * 0.35, -up * 1.08, wide * 0.72, -up * 0.95, wide, 0)
  inside.bezierCurveTo(wide * 0.92, down * 0.72, wide * 0.55, down, 0, down)
  inside.bezierCurveTo(-wide * 0.55, down, -wide * 0.92, down * 0.72, -wide, 0)
  inside.closePath()
  c.save()
  c.clip(inside)
  c.fillStyle = '#5a0f1f'
  c.fillRect(-60, -60, 120, 140)
  const oval = (x: number, y: number, rx: number, ry: number, fill: string) => {
    c.fillStyle = fill
    c.beginPath()
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    c.fill()
  }
  oval(0, down * 0.42, wide * 0.6, down * 0.5, '#2c0610')
  // The tongue: low in a shout, and between the teeth for TH
  const tip = down * (0.5 - tongue * 0.5)
  oval(0, tip + down * 0.62, wide * 0.68, down * 0.62, '#000')
  oval(0, tip + down * 0.62 + 3, wide * 0.68 - 3, down * 0.62, '#ff5f7c')
  if (down > 20) {
    c.lineWidth = 2.5
    c.strokeStyle = '#c93458'
    c.beginPath()
    c.moveTo(0, tip + 9)
    c.lineTo(0, down)
    c.stroke()
  }
  // Two rows of teeth. They meet in the middle when he bites
  const middle = (down - up) / 2
  const upper = bite * middle + (1 - bite) * (up > 14 ? -1 : -up * 0.25)
  const lower = bite * middle + (1 - bite) * (down * 0.84 + tongue * 9)
  const row = (y: number, bend: number, far: number) => {
    c.beginPath()
    c.moveTo(-60, far)
    c.lineTo(-60, y - bend)
    c.quadraticCurveTo(0, y + bend, 60, y - bend)
    c.lineTo(60, far)
    c.closePath()
    c.fillStyle = '#fff'
    c.fill()
    c.strokeStyle = '#000'
    c.lineWidth = 3
    c.stroke()
  }
  row(lower, 3 - bite * 3, 90)
  row(upper, 3 - bite * 3, -60)
  // Only hints of single teeth: a full grid looks like a cage
  c.strokeStyle = 'rgba(40,20,60,.28)'
  c.lineWidth = 2
  c.beginPath()
  for (const x of [-26, -13, 0, 13, 26]) {
    c.moveTo(x * (wide / 44), -up)
    c.lineTo(x * (wide / 44), upper - 3)
  }
  c.stroke()
  c.restore()

  c.strokeStyle = '#000'
  c.lineWidth = 4
  c.stroke(inside)
  // Light on the lower lip
  c.strokeStyle = 'rgba(255,255,255,.6)'
  c.lineWidth = 3.5
  c.beginPath()
  const glow = (bottom + down) / 2 - 0.5
  c.moveTo(-wide * 0.34, glow - 1.5)
  c.quadraticCurveTo(-wide * 0.2, glow, -wide * 0.02, glow)
  c.stroke()
  c.strokeStyle = '#000'
  c.lineWidth = 5
  c.stroke(lips)
  c.restore()
}
