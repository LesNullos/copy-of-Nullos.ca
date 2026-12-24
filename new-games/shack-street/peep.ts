import type { Side } from '../../games/shack-street/rules'
import type { Sound } from '../../games/shared/sound'

/** His drawn mouth. `shut` shows the photo as it is. */
export type Mouth = 'shut' | 'wide' | 'open' | 'round'
interface Call {
  /** For screen readers. */
  label: string
  /** The three lines in his balloon, and when each comes, in milliseconds. */
  words: readonly [Word, Word, Word]
  /** The colour of the last word. */
  color: string
  /** Syllable by syllable. */
  mouths: { at: number; is: Mouth }[]
  /** His voice, one honk for each syllable: when, from and to which note, how long, how loud. */
  voice: [number, number, number, number, number][]
}
interface Word {
  text: string
  at: number
}

/** "BK," starts both. */
const BK_MOUTHS: Call['mouths'] = [
  { at: 0, is: 'shut' },
  { at: 320, is: 'wide' },
  { at: 430, is: 'open' },
  { at: 510, is: 'wide' },
  { at: 570, is: 'shut' },
]
const BK_VOICE: Call['voice'] = [
  [320, 250, 330, 0.11, 0.13],
  [440, 330, 260, 0.13, 0.13],
]
/** What Peep yells when you buy, and when you short. */
export const CALLS: Record<Side, Call> = {
  up: {
    label: 'Peep yells: BK, buy this!',
    words: [{ text: 'BK,', at: 320 }, { text: 'buy', at: 640 }, { text: 'this!', at: 1080 }],
    color: '#0a8f5b',
    mouths: [
      ...BK_MOUTHS,
      { at: 660, is: 'open' },
      { at: 830, is: 'wide' },
      { at: 960, is: 'shut' },
      { at: 1080, is: 'wide' },
      { at: 1170, is: 'open' },
      { at: 1450, is: 'wide' },
      { at: 1540, is: 'shut' },
    ],
    // It goes up, like the price should
    voice: [...BK_VOICE, [640, 260, 400, 0.26, 0.14], [1080, 300, 620, 0.42, 0.18]],
  },
  down: {
    label: 'Peep yells: BK, sell this shit!',
    words: [{ text: 'BK,', at: 320 }, { text: 'sell this', at: 640 }, { text: 'shit!', at: 1080 }],
    color: '#e01e37',
    mouths: [
      ...BK_MOUTHS,
      { at: 640, is: 'wide' },
      { at: 700, is: 'open' },
      { at: 790, is: 'round' },
      { at: 850, is: 'wide' },
      { at: 1000, is: 'shut' },
      { at: 1080, is: 'round' },
      { at: 1170, is: 'open' },
      { at: 1470, is: 'wide' },
      { at: 1540, is: 'shut' },
    ],
    voice: [...BK_VOICE, [640, 300, 360, 0.17, 0.13], [850, 280, 250, 0.13, 0.13], [1080, 430, 170, 0.42, 0.18]],
  },
}
export const CALL_MS = 2700
/** How often he yells when you buy or short: about once in three. */
export const YELL_ODDS = 1 / 3

/** A cartoon voice through a megaphone. */
export function honk(sound: Sound, side: Side) {
  for (const [at, from, to, length, volume] of CALLS[side].voice) {
    sound.tone(from, to, length, volume, 'sawtooth', at / 1000)
    sound.tone(from * 1.5, to * 1.5, length, volume * 0.45, 'square', at / 1000)
  }
}
