// The club of games/shared/, without spoilers.
import { createClub, type ClubApi, type ClubState } from '../games/shared/club'

/**
 * The server knows how a drop or a spin ends before you see it. `createClub` already holds back your coins and records until then.
 * This also holds back your big wins and your place in the week, which gave the result away.
 */
export function createQuietClub(api: ClubApi) {
  const hide = (state: ClubState): ClubState => {
    const before = club.data
    if (!club.pending || !before) return state
    return { ...state, wins: state.wins.filter((win) => !win.mine || before.wins.some((w) => w.id === win.id)), week: before.week, best: before.best }
  }
  const club = createClub({ state: async () => hide(await api.state()), react: async (...args) => hide(await api.react(...args)) })
  return club
}
