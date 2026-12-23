// The new games' tiles on the games page, in the same style as the others. Called while that page draws itself.
import { Co as createVNode, Io as resolveComponent, Uo as withCtx, go as createElementVNode } from '../assets/index-BoLM1i0I.js'
import { newGames } from '../site-options.js'

const span = (className, children) => createElementVNode('span', { class: className }, children)
const picture = (id, moving) => {
  const still = `/new-games/${id}.webp`
  const image = (src) => createElementVNode('img', { src, alt: '', class: 'h-full w-full object-cover' })
  if (!moving) return image(still)
  return createElementVNode('picture', { class: 'contents' }, [
    createElementVNode('source', { srcset: still, media: '(prefers-reduced-motion: reduce)' }),
    image(`/new-games/${id}-moving.webp`),
  ])
}

export const newGameTiles = () =>
  newGames.map(({ id, title, cost, note, play, color, moving }) =>
    createElementVNode('div', { key: id, class: 'flex flex-col gap-2' }, [
      createVNode(
        resolveComponent('RouterLink'),
        { to: `/${id}`, class: 'tile group', 'aria-label': `Play ${title}` },
        {
          default: withCtx(() => [
            span('screen bg-[#5ec8ff]', [
              picture(id, moving),
              span('bird-logo two-lines', title),
            ]),
            span('info', [span('line', cost), span('line text-black/60', note), span(`play ${color}`, play)]),
          ]),
          _: 1,
        },
      ),
    ]),
  )
