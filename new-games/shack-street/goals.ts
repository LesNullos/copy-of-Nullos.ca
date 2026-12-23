import { FEE, type Side } from '../../games/shack-street/rules'

/** The gold lines on the chart while you hold: what you get back, after the fee, times what you put in. */
export const GOALS = [
  { at: 1.25, text: '+25%', shout: 'Stonks!' },
  { at: 1.5, text: '+50%', shout: 'Up 50%!' },
  { at: 2, text: 'Double', shout: 'Doubled!' },
  { at: 3, text: 'Triple', shout: 'Tripled!' },
  { at: 5, text: '5 times', shout: 'To the moon!' },
] as const

/** The price where a trade gives back that much. A short can't double, so there it's undefined. */
export function priceFor(side: Side, opened: number, times: number): number | undefined {
  const value = times / (1 - FEE)
  const price = opened * (side === 'up' ? value : 2 - value)
  return price > 0 ? price : undefined
}
