import { expect, test, vi } from 'vitest'
import type { ClubState } from '../games/shared/club'
import { createQuietClub } from './club'

test('a big win and a new place in the week stay secret until the kangaroo lands', async () => {
  const win = (id: number, mine: boolean) => ({ id, mine, name: 'Ann', game: 'Bongaroo', text: '30x', won: 300, at: 0, reactions: { '🔥': [], '💀': [] } })
  let state: ClubState = { serverNow: 1, coins: 1000, pot: 500, wins: [win(1, true)], records: {}, week: [{ name: 'Bob', mine: false, profit: 5 }, { name: 'Ann', mine: true, profit: 0 }] }
  const club = createQuietClub({ state: async () => state, react: async () => state })
  await club.refresh()
  const ticket = club.play('Bongaroo', 10)
  // The server already knows: 30x, and first place
  state = { ...state, serverNow: 2, coins: 1290, wins: [win(3, true), win(2, false), win(1, true)], week: [{ name: 'Ann', mine: true, profit: 290 }, { name: 'Bob', mine: false, profit: 5 }] }
  await club.refresh()
  expect(club.coins).toBe(990)
  expect(club.data!.wins.map((w) => w.id)).toEqual([2, 1])
  expect(club.data!.week[0]!.mine).toBe(false)
  ticket.win(300)
  ticket.done()
  await vi.waitFor(() => expect(club.data!.week[0]!.mine).toBe(true))
  expect(club.coins).toBe(1290)
  expect(club.data!.wins).toHaveLength(3)
})
