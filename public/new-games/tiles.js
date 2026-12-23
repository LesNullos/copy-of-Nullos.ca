// The new games' tiles on the games page, in the same style as the others. Called while that page draws itself.
import { Co as createVNode, Io as resolveComponent, Uo as withCtx, go as createElementVNode } from '../assets/index-BoLM1i0I.js'
import { newGames } from '../site-options.js'

const span = (className, children) => createElementVNode('span', { class: className }, children)

export const newGameTiles = () =>
  newGames.map(({ id, title, cost, note, play, color }) =>
    createElementVNode('div', { key: id, class: 'flex flex-col gap-2' }, [
      createVNode(
        resolveComponent('RouterLink'),
        { to: `/${id}`, class: 'tile group', 'aria-label': `Play ${title}` },
        {
          default: withCtx(() => [
            span('screen bg-[#5ec8ff]', [
              createElementVNode('img', { src: `/new-games/${id}.webp`, alt: '', class: 'h-full w-full object-cover' }),
              span('bird-logo two-lines', title),
            ]),
            span('info', [span('line', cost), span('line text-black/60', note), span(`play ${color}`, play)]),
          ]),
          _: 1,
        },
      ),
    ]),
  )
