import type { Sound } from '../../games/shared/sound'

/** What Peep yells, and when each part comes, in milliseconds. */
export const WORDS = [
  { text: 'BK,', at: 320 },
  { text: 'sell this', at: 640 },
  { text: 'shit!', at: 1080 },
] as const
export const CALL_MS = 2700
/** How often he yells when you short: about once in three. */
export const YELL_ODDS = 1 / 3

/** His drawn mouth, syllable by syllable: Bee, Kay, sell, this, shit. `shut` shows the photo as it is. */
export type Mouth = 'shut' | 'wide' | 'open' | 'round'
export const MOUTHS: { at: number; is: Mouth }[] = [
  { at: 0, is: 'shut' },
  { at: 320, is: 'wide' },
  { at: 430, is: 'open' },
  { at: 510, is: 'wide' },
  { at: 570, is: 'shut' },
  { at: 640, is: 'wide' },
  { at: 700, is: 'open' },
  { at: 790, is: 'round' },
  { at: 850, is: 'wide' },
  { at: 1000, is: 'shut' },
  { at: 1080, is: 'round' },
  { at: 1170, is: 'open' },
  { at: 1470, is: 'wide' },
  { at: 1540, is: 'shut' },
]

/** A cartoon voice through a megaphone: one honk for each syllable. */
export function honk(sound: Sound) {
  const say = (at: number, from: number, to: number, length: number, volume = 0.13) => {
    sound.tone(from, to, length, volume, 'sawtooth', at / 1000)
    sound.tone(from * 1.5, to * 1.5, length, volume * 0.45, 'square', at / 1000)
  }
  say(320, 250, 330, 0.11)
  say(440, 330, 260, 0.13)
  say(640, 300, 360, 0.17)
  say(850, 280, 250, 0.13)
  say(1080, 430, 170, 0.42, 0.18)
}
