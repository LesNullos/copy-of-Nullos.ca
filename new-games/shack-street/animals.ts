// The bull and the bear on the tip of the line. Drawn once each, then reused.

/** Half the width of the drawing, in its own units. The head itself is about 40 wide on each side, the horns stick out. */
const HALF = 72
const SHARP = 3

function sheet(draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = HALF * 2 * SHARP
  const c = canvas.getContext('2d')!
  c.scale(SHARP, SHARP)
  c.translate(HALF, HALF)
  c.lineWidth = 5
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = '#000'
  draw(c)
  return canvas
}
function shape(c: CanvasRenderingContext2D, path: string, fill?: string) {
  const p = new Path2D(path)
  if (fill) {
    c.fillStyle = fill
    c.fill(p)
  }
  c.stroke(p)
}
function dot(c: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, fill: string, line = false) {
  c.beginPath()
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
  c.fillStyle = fill
  c.fill()
  if (line) c.stroke()
}
/** Draws the same on both sides. */
function both(c: CanvasRenderingContext2D, draw: () => void) {
  for (const side of [1, -1]) {
    c.save()
    c.scale(side, 1)
    draw()
    c.restore()
  }
}

const bull = () =>
  sheet((c) => {
    both(c, () => {
      shape(c, 'M22 -22 C44 -20 54 -34 50 -60 C70 -42 68 -4 28 -4 Z', '#fff3d6')
      shape(c, 'M30 -6 C48 -14 60 -6 62 4 C50 12 38 10 30 4 Z', '#e0812a')
    })
    shape(c, 'M-34 -14 C-34 -40 34 -40 34 -14 C34 6 30 22 24 34 C18 52 -18 52 -24 34 C-30 22 -34 6 -34 -14 Z', '#ffa733')
    shape(c, 'M-13 -33 C-9 -22 -3 -24 0 -15 C4 -24 10 -22 13 -33 C6 -40 -6 -40 -13 -33 Z', '#8a4412')
    shape(c, 'M-28 28 C-28 10 28 10 28 28 C28 52 -28 52 -28 28 Z', '#ffdcae')
    both(c, () => {
      dot(c, 14, -6, 8, 9, '#fff', true)
      dot(c, 12, -4, 4, 5, '#000')
      // Determined
      c.lineWidth = 6
      shape(c, 'M4 -14 L24 -21')
      c.lineWidth = 5
      dot(c, 11, 26, 4.5, 5.5, '#000')
    })
    // The ring in his nose
    c.strokeStyle = '#000'
    c.lineWidth = 9
    shape(c, 'M-7 33 C-9 47 9 47 7 33')
    c.strokeStyle = '#ffe927'
    c.lineWidth = 4
    shape(c, 'M-7 33 C-9 47 9 47 7 33')
  })

const bear = () =>
  sheet((c) => {
    both(c, () => {
      dot(c, 32, -32, 16, 16, '#7a4a2e', true)
      dot(c, 32, -31, 7.5, 7.5, '#e8a98a')
    })
    shape(c, 'M-46 2 C-46 -44 46 -44 46 2 C46 34 26 46 0 46 C-26 46 -46 34 -46 2 Z', '#96603c')
    shape(c, 'M-23 20 C-23 2 23 2 23 20 C23 40 -23 40 -23 20 Z', '#f1cfa5')
    dot(c, 0, 12, 9.5, 6.5, '#000')
    // A growl
    shape(c, 'M-12 29 C-7 21 7 21 12 29 C7 35 -7 35 -12 29 Z', '#8c1626')
    c.lineWidth = 3
    shape(c, 'M-8 25 L-5 30 L-2 24.500 M8 25 L5 30 L2 24.500', '#fff')
    c.lineWidth = 5
    both(c, () => {
      dot(c, 20, -7, 7.5, 8, '#fff', true)
      dot(c, 18, -5, 4, 4.5, '#000')
      c.lineWidth = 6
      shape(c, 'M9 -15 L31 -22')
      c.lineWidth = 5
    })
  })

export type Animal = 'bull' | 'bear'
export function createAnimals() {
  const heads = { bull: bull(), bear: bear() }
  /** `r` is about the radius of the head. */
  return (c: CanvasRenderingContext2D, which: Animal, r: number) => {
    const half = (HALF / 44) * r
    c.drawImage(heads[which], -half, -half, half * 2, half * 2)
  }
}
