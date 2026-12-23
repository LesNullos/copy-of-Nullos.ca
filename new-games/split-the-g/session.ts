// What you hear in the pub: people talking, and a quiet jig. Made of plain notes, so there's nothing to download.
import type { Sound } from '../../games/shared/sound'

/** One eighth note, in ms. Two of them are one stroke of the fiddler's bow in `pub.ts`. */
const BEAT = 155
/** "The Irish Washerwoman", an old traditional jig: 8 bars, then 8 higher ones. Six notes a bar. */
const TUNE =
  'BGGDGG BGBdcB cAAEAA cAcedc BGGDGG BGBdcB cBcAdc BGGG.. ' +
  'gdggdg gdgbag fdffdf fdfagf eggdgg cggBgg cBcAdc BGGG..'
const NOTES: Record<string, number> = { D: 293.66, E: 329.63, G: 392, A: 440, B: 493.88, c: 523.25, d: 587.33, e: 659.25, f: 739.99, g: 783.99, a: 880, b: 987.77 }
const LINE = [...TUNE.replaceAll(' ', '')]

export function createSession(sound: Sound) {
  let next = 0
  let at = 0
  let roar = 0
  let last = 0
  return {
    /** The whole pub shouts. From 0 to 1. */
    cheer(loud: number) {
      roar = Math.max(roar, loud)
      // Glasses against glasses
      for (let i = 0; i < 3 + loud * 5; i++) sound.tone(1900 + Math.random() * 900, 1700, 0.12, 0.03, 'sine', Math.random() * 0.7)
    },
    /** Call it for every picture. `volume` from 0 to 1: it's quieter while you drink. */
    play(now: number, volume: number) {
      roar *= Math.exp(-Math.min(200, now - last) / 900)
      last = now
      sound.crowd(0.03 * volume + roar * 0.3)
      // After a break, the tune goes on where it was instead of catching up
      if (next < now - 60) next = now + 80
      while (next < now + 180) {
        const note = LINE[at % LINE.length]!
        const accent = at % 3 === 0
        const delay = Math.max(0, (next - now) / 1000)
        if (note !== '.') sound.tone(NOTES[note]!, NOTES[note]! * 0.998, accent ? 0.2 : 0.14, (accent ? 0.034 : 0.022) * volume, 'triangle', delay)
        // The drum
        if (accent) sound.tone(at % 6 ? 105 : 84, 58, 0.1, 0.05 * volume, 'sine', delay)
        at++
        next += BEAT
      }
    },
  }
}
