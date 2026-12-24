// The games page: the tiles of the new games, and the line under every tile with who's in first place.
import { Co as createVNode, Io as resolveComponent, Uo as withCtx, go as createElementVNode, qo as ref } from '../assets/index-BoLM1i0I.js'
import { t as CrownIcon } from '../assets/crown-B5URV-zp.js'
import { gameKinds, newGames } from '../site-options.js'

const h = createElementVNode

/** Every game's ranking. The site's own four need an account, the new ones don't. */
const boards = ref()
export const isNewGame = (game) => newGames.some(({ id }) => id === game)

/** You didn't drink today's pint in Split the G yet. False until we know, so it never shows by mistake. */
const thirsty = ref(false)
/** Days in a row with a pint. */
const streak = ref(0)
let midnight = 0
async function checkPint() {
  const ask = (call) =>
    fetch('/api/new-games', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ game: 'split-the-g', call, args: [] }),
    })
  try {
    const [answer, did] = await Promise.all([ask('state'), ask('progress')])
    if (!answer.ok) return
    const day = await answer.json()
    streak.value = did.ok ? (await did.json()).streak : 0
    thirsty.value = !day.board.some((entry) => entry.mine)
    // A new pint for everyone at midnight, also if the page is still open
    clearTimeout(midnight)
    midnight = setTimeout(() => void checkPint(), day.resetsAt - day.serverNow + 1000)
  } catch {
    // Only a reminder: the page works without it
  }
}
/** The reminder on the tile of Split the G, or how many days in a row you came. */
const PintReminder = {
  setup: () => () => {
    if (thirsty.value) return h('span', { class: 'pint-reminder' }, streak.value ? `Day ${streak.value + 1}: drink up!` : "Drink today's pint!")
    return streak.value > 1 ? h('span', { class: 'pint-reminder pint-done' }, `${streak.value} days in a row`) : null
  },
}

/** For the page and for the popup. `site` asks the site's own server, and `uid` is who's signed in. */
export async function loadBoards(site, uid) {
  void checkPint()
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

/** Where the lights of Chad Slots are on its cover, 672 by 850: the arc from left to right, then down each side. */
const LIGHTS = [
  [52, 184], [62, 150], [90, 118], [136, 90], [194, 70], [262, 55], [336, 52], [410, 55], [478, 70], [536, 90], [582, 118], [610, 150], [620, 184],
  ...[224, 268, 314, 358, 404].flatMap((y) => [[52, y], [620, y]]),
]
const light = ([x, y]) => h('i', { style: { left: `${x / 6.72}%`, top: `${y / 8.5}%` } })
/** What moves on the cover of Chad Slots: the lights blink in turn, and the reels stop one by one on three Golden Peeps. */
export const slotsDemo = () =>
  h('span', { class: 'slots-demo', 'aria-hidden': 'true' }, [
    // All of them off, and over that two groups that take turns: only their opacity changes, which costs a phone nothing
    h('span', { class: 'slots-off' }, LIGHTS.map(light)),
    ...[0, 1].map((group) => h('span', { class: `slots-on slots-on-${group}` }, LIGHTS.filter((_, i) => (i < 13 ? i : Math.floor((i - 13) / 2) + 1) % 2 === group).map(light))),
    ...[1, 2, 3].map((n) => h('span', { class: `slots-reel slots-reel-${n}` }, [h('i')])),
    h('i', { class: 'slots-line' }),
    h('i', { class: 'slots-win' }),
  ])

/** The title above a group of games. */
export const gameKind = (kind) => h('h2', { key: kind, class: 'game-kind' }, gameKinds[kind])

/** A title breaks between words, never inside one. So a long word, such as Bongaroo, gets smaller letters to stay on the tile. */
const fitTitle = (title) => (title.split(' ').some((word) => word.length > 7) ? { fontSize: 'clamp(1.1rem, 6.1vw, 1.7rem)' } : undefined)

export const newGameTiles = (kind, open) =>
  newGames.filter((game) => game.kind === kind).map(({ id, title, moving }) =>
    h('div', { key: id, class: 'tile' }, [
      createVNode(
        resolveComponent('RouterLink'),
        // A screen reader reads Split the G as its name and the reminder
        { to: `/${id}`, class: 'tile-link', 'aria-label': id === 'split-the-g' ? undefined : `Play ${title}` },
        {
          default: withCtx(() => [
            h('span', { class: 'screen bg-[#5ec8ff]' }, [picture(id, moving), h('span', { class: 'bird-logo two-lines', style: fitTitle(title) }, title), ' ', id === 'split-the-g' && createVNode(PintReminder)]),
          ]),
          _: 1,
        },
      ),
      leaderLine(id, title, open),
    ]),
  )
