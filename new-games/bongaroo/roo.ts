// The drawings that never change: the Bongaroo, the little kangaroos that hop out of it, the bottle caps and the cups.
// Each is drawn once and stamped from then on, which keeps slow phones smooth.
type C = CanvasRenderingContext2D
export interface Stamp {
  el: HTMLCanvasElement
  /** From the middle to each side, in its own units. */
  half: number
}
const SHARP = 4
export function stamp(half: number, draw: (c: C) => void): Stamp {
  const el = document.createElement('canvas')
  el.width = el.height = half * 2 * SHARP
  const c = el.getContext('2d')!
  c.scale(SHARP, SHARP)
  c.translate(half, half)
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  draw(c)
  return { el, half }
}
export const put = (c: C, s: Stamp, scale = 1) => c.drawImage(s.el, -s.half * scale, -s.half * scale, s.half * 2 * scale, s.half * 2 * scale)

export function blob(c: C, fill: string | CanvasGradient, x: number, y: number, rx: number, ry = rx, turn = 0, line = 0) {
  c.beginPath()
  c.ellipse(x, y, rx, ry, turn, 0, Math.PI * 2)
  c.fillStyle = fill
  c.fill()
  if (line) {
    c.lineWidth = line
    c.stroke()
  }
}
export function path(c: C, d: string, fill: string | CanvasGradient, line = 0) {
  const p = new Path2D(d)
  c.fillStyle = fill
  c.fill(p)
  if (line) {
    c.lineWidth = line
    c.stroke(p)
  }
}

/** A little kangaroo's head, about 10 wide on each side, with a bandana in its own colour. */
export const joey = (color: string, fur = '#e0954f', ears = '#c8793a') =>
  stamp(20, (c) => {
    for (const side of [-1, 1]) {
      blob(c, ears, side * 5.4, -11, 3.1, 6.6, side * 0.28, 1.8)
      blob(c, '#ffc9a0', side * 5.4, -10.6, 1.3, 4, side * 0.28)
    }
    blob(c, fur, 0, 0, 10, 9.4, 0, 2)
    path(c, 'M-9 4.500 Q0 9.500 9 4.500 L6 9 L0 14.500 L-6 9 Z', color, 1.8)
    blob(c, '#ffe0bd', 0, 3.2, 5.6, 4.3)
    blob(c, '#2a1206', 0, 0.9, 2.3, 1.6)
    for (const side of [-1, 1]) {
      blob(c, '#000', side * 4.5, -2.4, 1.7, 2.2)
      blob(c, '#fff', side * 4.5 + 0.5, -3.1, 0.7)
    }
  })

/** A whole kangaroo from the side, hopping to the right, with its feet around 0, 0 and about 95 high. `jump` goes from 0 to 1. */
export function kangaroo(c: C, color: string, dark: string, jump: number) {
  c.save()
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  c.rotate(-0.1 + jump * 0.1)
  // The far leg and ear are darker
  const leg = (x: number, fill: string) => {
    c.save()
    c.translate(x, -26)
    c.rotate(jump * 0.75)
    path(c, 'M-13 -8 Q6 -16 12 -2 Q12 8 2 14 L0 19 L24 21 Q30 25 24 28 L-6 28 Q-12 26 -9 19 L-6 12 Q-16 6 -13 -8 Z', fill, 3)
    c.restore()
  }
  leg(6, dark)
  blob(c, dark, 30, -93, 4, 11, 0.35, 3)
  path(c, 'M-70 -12 Q-44 -8 -24 -34 Q-12 -56 14 -62 Q20 -68 21 -78 Q24 -90 36 -88 Q42 -86 53 -78 Q58 -73 51 -69 Q42 -66 37 -66 Q37 -46 24 -30 Q8 -12 -12 -18 Q-36 2 -68 -4 Q-76 -8 -70 -12 Z', color, 3)
  path(c, 'M33 -52 Q33 -38 20 -28 Q10 -20 4 -22 Q18 -36 21 -52 Z', '#fff0c2')
  blob(c, color, 24, -94, 4.4, 12, -0.1, 3)
  blob(c, '#ffc9a0', 24.5, -93, 1.7, 7.5, -0.1)
  // Boxing paws, an eye and a nose
  for (const [x, y] of [[36, -44], [30, -38]] as const) blob(c, color, x, y, 9, 4.6, -0.35, 2.6)
  blob(c, '#000', 38, -79, 2.3, 3)
  blob(c, '#fff', 38.8, -80.2, 0.9)
  blob(c, '#2a1206', 53, -75, 2.8, 2.4)
  leg(-8, color)
  c.restore()
}

/** A bottle cap from above. */
export const cap = (color: string, light: string) =>
  stamp(8, (c) => {
    c.beginPath()
    for (let i = 0; i <= 42; i++) {
      const a = (i / 42) * Math.PI * 2
      const r = i % 3 === 0 ? 6.9 : 6
      c.lineTo(Math.cos(a) * r, Math.sin(a) * r)
    }
    c.closePath()
    c.fillStyle = color
    c.fill()
    c.lineWidth = 1.5
    c.stroke()
    blob(c, light, 0, 0, 3.7)
    blob(c, '#ffffffcc', -1.6, -2, 1.2, 0.8, -0.6)
  })

/** The Bongaroo: a round belly to pour into, and a tail to come out of. The end of the tail is at 0, 0. */
export function bongaroo(c: C, squeeze: number, blink: boolean) {
  const skin = c.createLinearGradient(-34, 0, 40, 0)
  for (const [stop, color] of [[0, '#a85a24'], [0.35, '#e79a55'], [0.6, '#d98540'], [1, '#8f4a1c']] as const) skin.addColorStop(stop, color)
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  const fat = 1 - squeeze * 0.12
  // Ears and head, looking over its shoulder
  for (const [x, turn] of [[35, 0.2], [47, 0.55]] as const) {
    blob(c, skin, x, -88, 4.6, 12, turn, 3)
    blob(c, '#ffc9a0', x, -87, 1.9, 7.5, turn)
  }
  path(c, 'M18 -58 Q22 -78 38 -80 Q56 -80 63 -68 Q66 -60 56 -58 Q46 -55 40 -44 Z', skin, 3)
  blob(c, '#2a1206', 62.500, -67, 3.2, 2.6)
  if (blink) {
    c.lineWidth = 2.4
    c.beginPath()
    c.arc(47, -70, 3.4, 0.2, Math.PI - 0.2)
    c.stroke()
  } else {
    blob(c, '#000', 47, -70, 2.8, 3.6)
    blob(c, '#fff', 48, -71.500, 1.1)
  }
  // Belly and tail in one piece
  c.save()
  c.scale(fat, 1 + squeeze * 0.05)
  path(c, 'M-10 0 C-9 -14 -14 -18 -24 -28 C-42 -46 -34 -78 -4 -80 C26 -82 44 -62 38 -42 C33 -24 14 -20 11 0 Z', skin, 3.5)
  c.strokeStyle = '#ffffff99'
  c.lineWidth = 5
  c.beginPath()
  c.moveTo(-23, -52)
  c.quadraticCurveTo(-22, -66, -9, -71)
  c.stroke()
  c.strokeStyle = '#000'
  // Little paws, and a foot
  blob(c, '#d98540', 20, -44, 9, 5, 0.5, 2.6)
  blob(c, '#c8793a', -22, -24, 9, 5.5, -0.7, 2.6)
  // The hole at the end
  blob(c, '#3a1a08', 0, 0, 10.5, 3.6, 0, 2.6)
  c.restore()
}
/** A can, tipped over. It pours from 0, 0. */
export function can(c: C) {
  c.save()
  c.rotate(2.3)
  c.strokeStyle = '#000'
  c.lineJoin = 'round'
  const tin = c.createLinearGradient(-13, 0, 13, 0)
  for (const [stop, color] of [[0, '#9aa4b5'], [0.35, '#ffffff'], [1, '#8a93a5']] as const) tin.addColorStop(stop, color)
  path(c, 'M-9 0 H9 L13 6 V42 L10 47 H-10 L-13 42 V6 Z', tin, 3)
  path(c, 'M-13 13 H13 V35 H-13 Z', '#ffe927', 2.5)
  c.font = '11px tusker-7600, Impact, sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#000'
  c.rotate(Math.PI)
  c.fillText('ROO', 0, -24)
  c.restore()
}
