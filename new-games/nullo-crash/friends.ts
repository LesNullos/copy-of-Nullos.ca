// The friends you meet on the way up, each in something homemade that flies. The photos are cut out, but never changed.
import { fixed, lines, dot, shape, sprite, type Paint, type Sprite } from './art'

/** Which part of the photo shows, as shares of its width and height: x, y, width, height. */
type Cut = readonly [number, number, number, number]
interface Look {
  cut: Cut
  /** How wide the photo is, and where the middle of its bottom goes. */
  w: number
  x: number
  y: number
  behind?: (c: Paint) => void
  front?: (c: Paint) => void
  /** Only shows the photo inside this. */
  clip?: (c: Paint) => void
}

const wood = '#b97a42'
const tank = (c: Paint, x: number, y: number, r: number, color: string) => {
  dot(c, color, x, y, r, 2.5)
  c.fillStyle = '#ffffff70'
  c.beginPath()
  c.ellipse(x - r * 0.35, y - r * 0.4, r * 0.22, r * 0.34, 0.5, 0, Math.PI * 2)
  c.fill()
}
const curve = (c: Paint, fill: string, draw: () => void, line = 3) => {
  c.beginPath()
  draw()
  c.fillStyle = fill
  c.fill()
  c.lineWidth = line
  c.stroke()
}
const puffs = (c: Paint, color: string, list: readonly (readonly [number, number, number])[]) => {
  for (const [x, y, r] of list) dot(c, '#000', x, y, r + 2.5)
  for (const [x, y, r] of list) dot(c, color, x, y, r)
}

const LOOKS: Record<string, Look> = {
  // A laundry basket under too many balloons
  peep: {
    cut: [0, 0, 1, 1], w: 62, x: 0, y: 44,
    behind(c) {
      const balloons = [[-34, -62, '#ff6161'], [30, -66, '#5fd0b4'], [-14, -78, '#ffe927'], [12, -82, '#70acfe'], [-50, -40, '#ff9cdd'], [48, -44, '#ffa24b']] as const
      for (const [x, y] of balloons) lines(c, '#000', 1.6, [[x, y + 14], [Math.sign(x) * 30, 26]])
      for (const [x, y, color] of balloons) tank(c, x, y, 16, color)
    },
    front(c) {
      shape(c, wood, [[-38, 24], [38, 24], [30, 56], [-30, 56]], 3)
      for (let i = 0; i < 3; i++) lines(c, '#00000055', 1.8, [[-36 + i * 2, 32 + i * 8], [36 - i * 2, 32 + i * 8]])
      for (let i = -3; i <= 3; i++) lines(c, '#00000055', 1.8, [[i * 10, 26], [i * 8.4, 55]])
      shape(c, '#d9995a', [[-41, 21], [41, 21], [41, 28], [-41, 28]], 2.6)
    },
  },
  // He already flies by himself on the site
  bk: { cut: [0, 0.07, 0.8, 0.44], w: 124, x: 0, y: 40 },
  // The flying canoe of the old Quebec story
  manef: {
    cut: [0, 0, 0.45, 0.46], w: 56, x: 12, y: 28,
    front(c) {
      // His paddle, held upright
      lines(c, '#000', 8.5, [[-16, -44], [-16, 56]])
      lines(c, '#d9995a', 4.5, [[-16, -44], [-16, 56]])
      curve(c, '#d9995a', () => c.ellipse(-16, 58, 6, 12, 0, 0, Math.PI * 2), 2.4)
      curve(c, '#e8453c', () => {
        c.moveTo(-66, -12)
        c.bezierCurveTo(-16, -22, -34, 24, 0, 24)
        c.bezierCurveTo(34, 24, 48, 24, 66, -2)
        c.bezierCurveTo(66, 40, 40, 50, 0, 50)
        c.bezierCurveTo(-44, 50, -66, 34, -66, -12)
      })
      lines(c, '#fff', 3, [[-44, 32], [-20, 38], [16, 38], [48, 30]])
      for (const [x, y] of [[-52, 58], [-36, 66], [40, 62]] as const) dot(c, '#ffe927', x, y, 2.4)
    },
  },
  // An old saucer, with his raincoat on
  thomas: {
    cut: [0.1, 0, 0.9, 1], w: 62, x: 1, y: 33,
    clip: (c) => {
      c.beginPath()
      c.arc(0, 6, 38, 0, Math.PI * 2)
    },
    behind: (c) => dot(c, '#253a6e', 0, 6, 38, 3),
    front(c) {
      c.lineWidth = 3
      c.beginPath()
      c.arc(0, 6, 38, 0, Math.PI * 2)
      c.stroke()
      c.lineWidth = 4
      c.strokeStyle = '#ffffff90'
      c.beginPath()
      c.arc(0, 6, 32, -2.7, -1.9)
      c.stroke()
      c.strokeStyle = '#000'
      curve(c, '#aab3c2', () => c.ellipse(0, 36, 64, 17, 0, 0, Math.PI * 2))
      curve(c, '#d5dbe6', () => c.ellipse(0, 31, 50, 9, 0, 0, Math.PI * 2), 2)
      ;[-46, -24, 0, 24, 46].forEach((x, i) => dot(c, ['#ff6161', '#ffe927', '#5fd0b4', '#ff9cdd', '#70acfe'][i]!, x, 42 - Math.abs(x) * 0.1, 4, 1.8))
    },
  },
  // A snowmobile, with nothing under its skis
  jesse: {
    cut: [0.18, 0, 0.82, 0.86], w: 88, x: -12, y: 27,
    behind: (c) => curve(c, '#2a2233', () => c.roundRect(-60, 14, 60, 20, 8)),
    front(c) {
      curve(c, '#2a2233', () => c.roundRect(-64, 12, 44, 24, 8))
      curve(c, '#9fe3ff', () => {
        c.moveTo(24, 16)
        c.lineTo(38, -14)
        c.quadraticCurveTo(48, -4, 48, 14)
      }, 2.6)
      curve(c, '#ffe927', () => {
        c.moveTo(-34, 22)
        c.lineTo(20, 14)
        c.quadraticCurveTo(58, 10, 66, 34)
        c.lineTo(-30, 42)
        c.closePath()
      })
      lines(c, '#111', 5, [[-14, 30], [34, 25]])
      dot(c, '#fff', 57, 27, 4, 2)
      curve(c, '#2a2233', () => c.roundRect(-60, 38, 74, 17, 8))
      for (const x of [-48, -30, -12, 4]) dot(c, '#8d95a5', x, 46.5, 5, 2)
      lines(c, '#000', 7, [[26, 56], [62, 56], [72, 46]], [[46, 38], [46, 56]])
      lines(c, '#ff6161', 3, [[26, 56], [62, 56], [72, 46]])
    },
  },
  // Asleep, as always
  karl: {
    cut: [0, 0, 1, 1], w: 92, x: 2, y: 38,
    behind: (c) => puffs(c, '#aeb4e6', [[-50, 24, 18], [52, 26, 17], [-20, 14, 22], [26, 18, 20]]),
    front(c) {
      puffs(c, '#dfe2ff', [[-58, 40, 15], [-34, 38, 19], [-6, 42, 19], [24, 39, 20], [50, 42, 16]])
      c.font = '900 20px -apple-system, sans-serif'
      c.lineWidth = 4
      c.fillStyle = '#fff'
      ;(['z', 'Z', 'Z'] as const).forEach((z, i) => {
        c.save()
        c.translate(30 + i * 9, -44 - i * 14)
        c.scale(0.7 + i * 0.25, 0.7 + i * 0.25)
        c.strokeText(z, 0, 0)
        c.fillText(z, 0, 0)
        c.restore()
      })
    },
  },
  // Fishing from an asteroid
  max: {
    cut: [0, 0, 1, 0.9], w: 60, x: 0, y: 30,
    front(c) {
      shape(c, '#8b7f95', [[-52, 28], [-34, 17], [-8, 23], [18, 16], [44, 22], [58, 40], [40, 60], [8, 66], [-28, 62], [-54, 48]], 3)
      shape(c, '#00000022', [[-54, 48], [-20, 46], [10, 52], [58, 40], [40, 60], [8, 66], [-28, 62]])
      for (const [x, y, r] of [[-26, 36, 7], [14, 34, 5], [32, 46, 8], [-4, 54, 5]] as const) {
        dot(c, '#6b6078', x, y, r)
        dot(c, '#a397ad', x + 1, y + r * 0.35, r * 0.7)
      }
    },
  },
  // Riding the comet, and showing the way
  charles: {
    cut: [0, 0, 1, 0.68], w: 66, x: 4, y: 28,
    behind(c) {
      for (const [color, k] of [['#ff9cdd', 1], ['#ffe927', 0.7], ['#fff', 0.4]] as const) shape(c, color, [[-6, 40 - 22 * k], [-68, 18 + 14 * (1 - k)], [-52, 40], [-70, 60 - 6 * (1 - k)], [-6, 40 + 22 * k]], k === 1 ? 3 : 0)
    },
    front(c) {
      dot(c, '#ffd98a', 8, 42, 25, 3)
      dot(c, '#fff4c8', 2, 35, 13)
      for (const [x, y, r] of [[18, 46, 5], [4, 54, 4], [22, 33, 3]] as const) dot(c, '#e0a44e', x, y, r)
    },
  },
  // At home on the Moon
  sim: {
    cut: [0, 0, 1, 1], w: 62, x: 0, y: 40,
    front(c) {
      shape(c, '#bcbfd3', [[-52, 60], [-46, 38], [-26, 27], [2, 33], [24, 25], [46, 36], [54, 60]], 3)
      for (const [x, y, r] of [[-26, 44, 7], [18, 42, 6]] as const) {
        dot(c, '#8c8fae', x, y, r)
        dot(c, '#d5d8e6', x + 1, y + 2, r * 0.7)
      }
      for (let i = 0; i < 5; i++) dot(c, '#a3a6c4', -36 + i * 18, 54 + fixed(i) * 3, 1.6)
    },
  },
}

export function friend(id: string, picture: HTMLImageElement): Sprite | undefined {
  const look = LOOKS[id]
  if (!look) return
  const [pw, ph] = [picture.naturalWidth, picture.naturalHeight]
  const [x, y, w, h] = [look.cut[0] * pw, look.cut[1] * ph, look.cut[2] * pw, look.cut[3] * ph]
  const high = (look.w * h) / w
  return sprite(-76, -104, 152, 176, (c) => {
    look.behind?.(c)
    c.save()
    if (look.clip) {
      look.clip(c)
      c.clip()
    }
    c.imageSmoothingQuality = 'high'
    c.drawImage(picture, x, y, w, h, look.x - look.w / 2, look.y - high, look.w, high)
    c.restore()
    look.front?.(c)
  })
}
