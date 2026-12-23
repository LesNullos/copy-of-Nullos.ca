// The games page: the tiles of the new games, and the line under every tile with who's in first place.
import { Co as createVNode, Io as resolveComponent, Uo as withCtx, go as createElementVNode, qo as ref } from '../assets/index-BoLM1i0I.js'
import { t as CrownIcon } from '../assets/crown-B5URV-zp.js'
import { newGames } from '../site-options.js'

const h = createElementVNode

/** Every game's ranking. The site's own four need an account, the new ones don't. */
const boards = ref()
export const isNewGame = (game) => newGames.some(({ id }) => id === game)

/** For the page and for the popup. `site` asks the site's own server, and `uid` is who's signed in. */
export async function loadBoards(site, uid) {
  const [own, added] = await Promise.allSettled([
    uid ? site() : {},
    fetch('/api/new-games', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ game: 'leaders', call: 'all', args: [] }),
    }).then((answer) => (answer.ok ? answer.json() : Promise.reject(new Error('No ranking')))),
  ])
  const failed = [own.status === 'rejected' && 'own', added.status === 'rejected' && 'added']
  boards.value = {
    signedIn: Boolean(uid),
    failed,
    bird: [], jockey: [], slots: [], baccarat: [],
    ...own.value,
    added: Object.fromEntries(
      newGames.map(({ id }) => [id, (added.value?.[id] ?? []).map(({ name, mine, text }, i) => ({ id: mine ? 'me' : i, mine, name, score: text, note: '' }))]),
    ),
  }
  return boards.value
}

const signed = (net) => (net > 0 ? `+${net}` : String(net))
/** Who's first, and their score as it's shown. */
function leaderOf(game) {
  const all = boards.value
  if (!all) return
  if (isNewGame(game)) return all.added[game][0]
  if (game === 'slots' || game === 'baccarat') {
    const [first] = all[game] ?? []
    return first && { name: first.name, score: signed(first.net) }
  }
  const first = [...(all[game] ?? [])].filter(({ best }) => best > 0).sort((a, b) => b.best - a.best)[0]
  return first && { name: first.name, score: String(first.best) }
}

/** The bottom of a tile. It's also the button that opens the whole ranking. */
const LeaderLine = {
  props: ['game', 'title', 'open'],
  setup: (props) => () => {
    const leader = leaderOf(props.game)
    const all = boards.value
    const failed = all?.failed.includes(isNewGame(props.game) ? 'added' : 'own')
    const signIn = all && !all.signedIn && !isNewGame(props.game)
    const text = leader?.name ?? (!all ? '' : signIn ? 'Sign in to see' : failed ? 'Leaderboard' : 'No score yet')
    const line = [
      createVNode(CrownIcon, { class: leader ? 'leader-crown' : 'leader-crown leader-none', 'stroke-width': 2.75, 'aria-hidden': 'true' }),
      h('span', { class: leader ? 'leader-name' : 'leader-name leader-none' }, text),
      leader && h('span', { class: 'leader-score' }, leader.score),
    ]
    if (signIn) return createVNode(resolveComponent('RouterLink'), { to: '/account', class: 'leader', 'aria-label': `Sign in to see the ${props.title} leaderboard` }, { default: () => line })
    return h(
      'button',
      {
        type: 'button',
        class: 'leader',
        'aria-label': `${props.title} leaderboard${leader ? `. First: ${leader.name}, ${leader.score}` : ''}`,
        onClick: () => props.open(props.game),
      },
      line,
    )
  },
}
export const leaderLine = (game, title, open) => createVNode(LeaderLine, { game, title, open })

const picture = (id, moving) => {
  const still = `/new-games/${id}.webp`
  const image = (src) => h('img', { src, alt: '', class: 'h-full w-full object-cover' })
  if (!moving) return image(still)
  return h('picture', { class: 'contents' }, [
    h('source', { srcset: still, media: '(prefers-reduced-motion: reduce)' }),
    image(`/new-games/${id}-moving.webp`),
  ])
}

export const newGameTiles = (open) =>
  newGames.map(({ id, title, moving }) =>
    h('div', { key: id, class: 'tile' }, [
      createVNode(
        resolveComponent('RouterLink'),
        { to: `/${id}`, class: 'tile-link', 'aria-label': `Play ${title}` },
        {
          default: withCtx(() => [
            h('span', { class: 'screen bg-[#5ec8ff]' }, [picture(id, moving), h('span', { class: 'bird-logo two-lines' }, title)]),
          ]),
          _: 1,
        },
      ),
      leaderLine(id, title, open),
    ]),
  )
