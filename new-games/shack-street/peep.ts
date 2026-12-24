import type { Side } from '../../games/shack-street/rules'
import type { Sound } from '../../games/shared/sound'
import type { Mouths } from './mouth'

interface Call {
  /** For screen readers. */
  label: string
  /** The three lines in his balloon, and when each comes, in milliseconds. */
  words: readonly [Word, Word, Word]
  /** The colour of the last word. */
  color: string
  /** His drawn mouth, sound by sound. */
  mouths: Mouths
  /** His voice, one honk for each syllable: when, from and to which note, how long, how loud. */
  voice: [number, number, number, number, number][]
}
interface Word {
  text: string
  at: number
}

/** "BK," starts both. */
const BK_MOUTHS: Mouths = [
  { at: 0, is: 'none' },
  { at: 230, is: 'shut' },
  { at: 330, is: 'ee' },
  { at: 430, is: 'ah' },
  { at: 510, is: 'ee' },
  { at: 580, is: 'shut' },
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
      { at: 660, is: 'ah' },
      { at: 820, is: 'ee' },
      { at: 950, is: 'th' },
      { at: 1080, is: 'eh' },
      { at: 1150, is: 'ah' },
      { at: 1430, is: 'ee' },
      { at: 1600, is: 'shut' },
      { at: 1700, is: 'none' },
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
      { at: 640, is: 'ee' },
      { at: 700, is: 'eh' },
      { at: 790, is: 'th' },
      { at: 860, is: 'eh' },
      { at: 930, is: 'ee' },
      { at: 1030, is: 'sh' },
      { at: 1150, is: 'ah' },
      { at: 1450, is: 'ee' },
      { at: 1600, is: 'shut' },
      { at: 1700, is: 'none' },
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
