// What moves in the pub around you: people at the bar, a fiddler, someone walking by, the lamps, the flags and the neon sign.
// Drawn very small and stretched over the background, so it's out of focus like the rest.

/** How much of the room it covers, in radians: to each side of what's ahead, and from the bottom to the top. */
export const VIEW = { side: 0.95, low: -0.55, high: 0.65 }
const SCALE = 88
const W = Math.round(VIEW.side * 2 * SCALE)
const H = Math.round((VIEW.high - VIEW.low) * SCALE)

const wave = (t: number, period: number, shift = 0) => Math.sin((t / period + shift) * Math.PI * 2)
/** Up for a moment, once every `period` seconds: a sip. */
const sometimes = (t: number, period: number, shift: number, part: number) => {
  const at = (((t / period + shift) % 1) + 1) % 1
  return at < part ? Math.sin((at / part) * Math.PI) ** 0.6 : 0
}
/** Not everyone jumps up. */
const calmly = (i: number) => i % 3 === 0
/** Seated at the bar: where, how big, their clothes, their hair, and how often they drink. */
const GUESTS = [
  [-0.8, 1.05, '#3b2b3f', '#24140c', 9.5], [-0.58, 0.95, '#2d4436', '#7a4a20', 12], [-0.16, 0.9, '#4a2a20', '#160d08', 10.5],
  [0.14, 0.95, '#2b3548', '#8a5a2a', 13], [0.4, 1.05, '#4d3a22', '#2a170d', 8.5], [0.68, 1, '#33283f', '#a87a45', 11],
] as const

export function createPub() {
  const el = document.createElement('canvas')
  el.width = W
  el.height = H
  const c = el.getContext('2d', { willReadFrequently: true })!
  const dot = (color: string, x: number, y: number, r: number, tall = r) => {
    c.fillStyle = color
    c.beginPath()
    c.ellipse(x, y, r, tall, 0, 0, Math.PI * 2)
    c.fill()
  }
  const glow = (x: number, y: number, r: number, color: string, alpha: number) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(${color},${alpha})`)
    g.addColorStop(1, `rgba(${color},0)`)
    c.fillStyle = g
    c.fillRect(x - r, y - r, r * 2, r * 2)
  }
  const limb = (color: string, width: number, ...points: [number, number][]) => {
    c.strokeStyle = color
    c.lineWidth = width
    c.beginPath()
    for (const [x, y] of points) c.lineTo(x, y)
    c.stroke()
  }
  const pint = (x: number, y: number) => {
    c.fillStyle = '#1c0e08'
    c.fillRect(x - 1.7, y - 3, 3.4, 5.4)
    c.fillStyle = '#f0dcb4'
    c.fillRect(x - 1.7, y - 4, 3.4, 1.6)
  }
  /** Someone from the waist up, standing at 0, 0, with one arm that can lift. */
  const person = (clothes: string, hair: string, lift: number, side: number) => {
    c.fillStyle = clothes
    c.beginPath()
    c.moveTo(-9, 2)
    c.quadraticCurveTo(-9.5, -13, -3.5, -14)
    c.lineTo(3.5, -14)
    c.quadraticCurveTo(9.5, -13, 9, 2)
    c.fill()
    dot('#b87850', 0, -18, 3.9, 4.8)
    dot(hair, 0, -20.6, 4.3, 3.2)
    // A lamp lights one shoulder
    glow(-side * 6, -12, 6, '255,170,90', 0.3)
    const hand: [number, number] = [side * (9 - lift * 6), -4 - lift * 12]
    limb(clothes, 3.6, [side * 7, -10], [side * (11 - lift), -4 - lift * 3], hand)
    dot('#b87850', ...hand, 1.7)
    pint(hand[0] + side * 0.6, hand[1] - 1.6)
  }

  return {
    el,
    /** `t` in seconds. `toast` from 0 to 1: everyone lifts their glass. */
    draw(t: number, toast = 0) {
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.clearRect(0, 0, W, H)
      // From here, 0, 0 is straight ahead, level with your eyes
      c.translate(W / 2, VIEW.high * SCALE)
      c.lineCap = c.lineJoin = 'round'

      // The fire, behind everyone on the right
      const fire = 0.75 + 0.14 * wave(t, 0.53) + 0.09 * wave(t, 0.21, 0.3) + 0.06 * wave(t, 1.9)
      glow(56, 8, 40, '255,120,40', 0.42 * fire)
      glow(57, 14, 17, '255,190,90', 0.6 * fire)

      // The bartender, pulling a pint behind the taps
      const pull = (1 + wave(t, 5.6)) / 2
      c.save()
      c.translate(19 + wave(t, 8.3) * 1.5, 15)
      c.scale(0.92, 0.92)
      person('#d8cdb8', '#3a2415', Math.max(pull * 0.5, toast), 1)
      c.fillStyle = '#1f4a34'
      c.fillRect(-5, -9, 10, 12)
      c.restore()
      for (const [i, x] of [26, 31, 36].entries()) {
        limb('#c9a24a', 1.8, [x, 15], [x + (i ? 0 : pull * 2.4), 8])
        dot(['#1c0e08', '#2f9e5b', '#c23b2e'][i]!, x + (i ? 0 : pull * 2.8), 6.6, 1.8, 2.4)
      }

      GUESTS.forEach(([x, size, clothes, hair, period], i) => {
        c.save()
        c.translate(x * SCALE + wave(t, 6 + i * 0.8, i * 0.37) * 1.3, 26 + Math.abs(wave(t, 3.4 + i * 0.3, i * 0.2)) * 0.6 - toast * (2.4 + (calmly(i) ? 0 : Math.abs(wave(t, 0.62, i * 0.17)) * 2)))
        c.rotate(wave(t, 7.1 + i, i * 0.21) * 0.05)
        c.scale(size, size)
        person(clothes, hair, Math.max(sometimes(t, period, i * 0.31, 0.26), toast), i % 2 ? 1 : -1)
        c.restore()
      })

      // Next to the fiddler, someone beats a round drum
      c.save()
      c.translate(-57, 25)
      c.rotate(wave(t, 2.48, 0.3) * 0.05)
      person('#5a3a22', '#c9b48a', 0, -1)
      dot('#5b3418', 3, -7, 7, 7.4)
      dot('#e6d3ac', 3.4, -7, 5.8, 6.2)
      const beat = wave(t, 0.465) * 2.6
      limb('#5a3a22', 3.2, [8, -10], [11, -5], [6 + beat, -7 - beat])
      c.restore()

      // The fiddler plays a jig, and taps a foot to it
      c.save()
      c.translate(-34, 23 - Math.abs(wave(t, 0.62)) * 1.1)
      c.rotate(wave(t, 2.48) * 0.06)
      c.scale(1.1, 1.1)
      person('#23563a', '#a8481c', 0, 1)
      c.save()
      c.translate(-5, -12)
      c.rotate(0.35)
      dot('#a8501c', -3, 0, 4.2, 2.6)
      dot('#a8501c', 1.4, 0, 3, 2)
      limb('#3a1a0a', 1.2, [2, 0], [9, 0])
      c.restore()
      const bow = wave(t, 0.31) * 3.6 + wave(t, 1.24) * 2
      limb('#23563a', 3.4, [7, -10], [9, -5], [3 + bow, -9])
      limb('#f0dcb4', 0.9, [6 + bow, -7], [-9 + bow, -14])
      c.restore()

      // Someone on their way to the bar, closer to you
      const walk = (t / 11) % 1
      if (walk < 0.55) {
        const u = walk / 0.55
        const way = Math.floor(t / 11) % 2 ? 1 : -1
        c.save()
        c.translate(way * (u * 2 - 1) * (W / 2 + 34), 50 - Math.abs(wave(t, 0.74)) * 2.2)
        c.scale(2.1, 2.1)
        c.globalAlpha = 0.88
        person(way > 0 ? '#2a1d1a' : '#1d2630', way > 0 ? '#160d08' : '#5b3418', 0.12, way)
        c.restore()
      }

      // Everyone sits in the half dark, warm from the lamps
      c.globalCompositeOperation = 'source-atop'
      c.fillStyle = 'rgba(30,12,5,0.24)'
      c.fillRect(-W, -H, W * 2, H * 2)
      c.globalCompositeOperation = 'source-over'

      // A shamrock in green neon. It flickers a little, now and then
      const buzz = sometimes(t, 7.3, 0.2, 0.05) > 0 ? 0.45 + 0.4 * wave(t, 0.09) ** 2 : 0.92 + 0.08 * wave(t, 1.7)
      for (const [x, y, k] of [[-31, -14, 1], [50, -20, 0.9]] as const) {
        glow(x, y, 21 * k, '70,255,130', 0.34 * buzz)
        c.globalAlpha = buzz
        for (const [dx, dy] of [[-3.6, 0.6], [3.6, 0.6], [0, -4.4]] as const) dot('#4dff94', x + dx * k, y + dy * k, 3.1 * k)
        limb('#4dff94', 1.5, [x, y], [x + 1.5 * k, y + 7 * k])
        for (const [dx, dy] of [[-3.6, 0.6], [3.6, 0.6], [0, -4.4]] as const) dot('#d9ffe6', x + dx * k, y + dy * k, 1.3 * k)
        c.globalAlpha = 1
      }

      // Little flags, green, white and orange, in the draught from the door
      for (let row = -2; row < 2; row++) {
        for (let i = 0; i < 7; i++) {
          const u = (i + 0.5) / 7
          const x = (row + u) * 44
          const y = -39 + Math.sin(u * Math.PI) * 6
          const blow = wave(t, 3.1, x / 60) * 1.2
          c.fillStyle = ['#2f9e5b', '#e9e0cc', '#e8853b'][(i + row * 7 + 21) % 3]!
          c.globalAlpha = 0.8
          c.beginPath()
          c.moveTo(x - 2.6, y)
          c.lineTo(x + 2.6, y)
          c.lineTo(x + blow, y + 6.5)
          c.fill()
        }
      }
      c.globalAlpha = 1

      // Lamps on a cord, that swing a little
      for (const [i, x] of [-52, -14, 22, 64].entries()) {
        const at = x + wave(t, 5.2 + i * 0.7, i * 0.3) * 1.6
        const light = 0.86 + 0.09 * wave(t, 1.3 + i * 0.37, i) + 0.05 * wave(t, 0.41, i * 0.6)
        glow(at, -24, 15, '255,176,92', 0.5 * light)
        dot(`rgba(255,226,170,${light})`, at, -25, 2.6)
      }
    },
  }
}
