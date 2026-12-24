// Shows one of the games inside the site. The site only exists as compiled code, so the games run as their own small Vue app.
import { createApp, h, type Component } from 'vue'
import BlowTheShackPage from './blow-the-shack/BlowTheShackPage.vue'
import { CLUB, type ClubApi } from '../games/shared/club'
import { createQuietClub } from './club'
import NulloCrashPage from './nullo-crash/NulloCrashPage.vue'
import BongarooPage from './bongaroo/BongarooPage.vue'
import ShackStreetPage from './shack-street/ShackStreetPage.vue'
import SplitTheGPage from './split-the-g/SplitTheGPage.vue'
import GameRoot from './GameRoot.vue'
import css from './style.css?inline'

const pages: Record<string, Component> = {
  'split-the-g': SplitTheGPage,
  'nullo-crash': NulloCrashPage,
  'blow-the-shack': BlowTheShackPage,
  'shack-street': ShackStreetPage,
  bongaroo: BongarooPage,
}
const CARDS = 'https://res.cloudinary.com/dhymmbgc8/image/upload/nullos/site/images/cards'
/** The cut-out photo of his Nullos 22 card. */
const BRAND = `${CARDS}/2022/brand.webp`
/** Peep, Jesse and Max, in the spa of Nullo Crash. */
const SPA = ['2022/peep', 'alt/2022-jesse-0', '2024/max'].map((card) => `${CARDS}/${card}.webp`)

/** The friends you pass on the way to the Moon, by their id in `nullo-crash/rules.ts`. */
const CREW = Object.fromEntries(
  Object.entries({
    peep: '2023/peep', bk: 'alt/keo-bird', manef: '2022/manef', thomas: 'alt/2024-thomas-1', jesse: 'alt/2023-jesse-0',
    karl: '2025/karl', max: '2025/max', charles: '2024/charles', sim: '2023/sim',
  }).map(([id, card]) => [id, `${CARDS}/${card}.webp`]),
)

/** Peep on Shack Street, cut out of a photo. */
const PEEP = '/new-games/shack-street-peep.webp'
/** The Shack as drawn for Nullo Crash, behind SHAK. */
const SHACK = '/new-games/shack-street-shack.webp'

/** Jesse, next to the board of Bongaroo. */
const JESSE = `${CARDS}/2022/jesse.webp`

/** The wolf and the builder of Blow the Shack. */
const MANEF = `${CARDS}/2022/manef.webp`
const MAX = `${CARDS}/2022/max.webp`

/** A phone that changes networks can leave a call hanging for a minute, and the game with it: rather give up, and ask again.
 * Soonest for bailing out: the rocket doesn't wait. */
const patience = (call: string) => (call === 'state' ? 4000 : call === 'cashOut' ? 2500 : 8000)
const lost = () => {
  throw new Error('No connection to the server.')
}

/** Sends every call of a game's `api` to the server. */
function connect<Api extends object>(game: string): Api {
  return new Proxy({} as Api, {
    get: (_, call) =>
      typeof call === 'string' && !call.startsWith('__')
        ? async (...args: unknown[]) => {
            const answer = await fetch('/api/new-games', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ game, call, args }),
              signal: AbortSignal.timeout?.(patience(call)),
            }).catch(lost)
            // An older server.mjs doesn't know the games, and answers with a page
            if (!answer.headers.get('Content-Type')?.includes('json')) throw new Error('The server is an older version. Restart it with "npm start".')
            const body = await answer.json().catch(lost)
            if (!answer.ok) throw new Error(body.message ?? 'Something went wrong. Try again.')
            return body
          }
        : undefined,
  })
}

interface Options {
  title: string
  feel: (kind: 'light' | 'success' | 'error') => void
  quit: () => void
  /** The site's own sound setting: the games start with it, and give back what the player changed. */
  sound: { on: boolean }
}
/** Where games/shared/sound.ts keeps its setting. */
const MUTED = 'nullos.games.muted'

/** Gives back what removes the game again. */
export function mount(el: Element, id: string, { title, feel, quit, sound }: Options) {
  // Only on the page while a game is: these styles share names with the site's own.
  const style = document.createElement('style')
  style.textContent = css
  document.head.append(style)
  localStorage.setItem(MUTED, sound.on ? '0' : '1')

  const club = connect<ClubApi>('club')
  const pageProps = { api: connect(id), onFeel: feel, ...(id === 'nullo-crash' && { brand: BRAND, spa: SPA, crew: CREW, milestones: true, card: '/images/cards/alt/brand-crash.webp' }), ...(id === 'shack-street' && { peep: PEEP, shack: SHACK, card: '/images/cards/alt/peep-street.webp' }), ...(id === 'blow-the-shack' && { manef: MANEF, max: MAX, card: '/images/cards/alt/manef-shack.webp' }), ...(id === 'bongaroo' && { jesse: JESSE, shack: SHACK, card: '/images/cards/alt/jesse-roo.webp' }) }
  const app = createApp(() => h(GameRoot, { page: pages[id]!, pageProps, title, check: () => club.state(), onQuit: quit }))
  app.provide(CLUB, createQuietClub(club))
  app.mount(el)
  return () => {
    app.unmount()
    style.remove()
    sound.on = localStorage.getItem(MUTED) !== '1'
  }
}
