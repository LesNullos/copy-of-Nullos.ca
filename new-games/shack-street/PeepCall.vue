<script setup lang="ts">
// Peep pops up and yells at BK. His photo stays as it is: it hops around, with a drawn mouth, a megaphone and a balloon on top.
// The mouth is a flat cartoon on purpose. Never make it look real.
import { onMounted, ref } from 'vue'
import { isCalm } from '../../games/shared/fx'
import type { Side } from '../../games/shack-street/rules'
import { CALL_MS, CALLS } from './peep'

const props = defineProps<{ photo?: string; side: Side }>()
const call = CALLS[props.side]
const body = ref<HTMLElement>()
const horn = ref<SVGElement>()
const rays = ref<HTMLElement>()
const balloon = ref<HTMLElement>()
const words = ref<HTMLElement[]>([])
const mouth = ref<SVGElement>()
const SHAPES = ['wide', 'open', 'round'] as const
const shapes = ref<SVGElement[]>([])
const calm = isCalm()

onMounted(() => {
  const ms = CALL_MS
  const at = (t: number) => t / ms
  if (calm) return
  // Only transforms and opacity: cheap on a phone. The times of each animation must go up, or the browser refuses it
  body.value?.animate(
    [
      { transform: 'translateY(110%) rotate(9deg)' },
      { transform: 'translateY(-5%) rotate(-4deg)', offset: at(210) },
      { transform: 'none', offset: at(300) },
      ...call.words.flatMap(({ at: t }) => [
        { transform: 'none', offset: at(t) },
        { transform: 'translateY(-5%) rotate(-3deg) scale(1.05, 1.03)', offset: at(t + 80) },
        { transform: 'translateY(1%) rotate(1deg)', offset: at(t + 190) },
      ]),
      ...[0, 1, 2, 3, 4, 5].map((i) => ({ transform: `translateX(${i % 2 ? -1.6 : 1.6}%) rotate(${i % 2 ? -1.5 : 1.5}deg)`, offset: at(1290 + i * 55) })),
      { transform: 'none', offset: at(1640) },
      { transform: 'none', offset: at(ms - 230) },
      { transform: 'translateY(110%) rotate(6deg)' },
    ],
    { duration: ms, fill: 'both' },
  )
  shapes.value.forEach((el, i) =>
    el.animate(
      [...call.mouths.map((m) => ({ opacity: m.is === SHAPES[i] ? 1 : 0, offset: at(m.at), easing: 'step-end' })), { opacity: 0 }],
      { duration: ms, fill: 'both' },
    ),
  )
  mouth.value?.animate(
    [
      { transform: 'none' },
      ...call.mouths.slice(1).flatMap((m) => [
        { transform: 'scale(.86, .7)', offset: at(m.at) },
        { transform: m.is === 'open' ? 'scale(1.06, 1.14)' : 'none', offset: at(m.at + 45) },
      ]),
      { transform: 'none' },
    ],
    { duration: ms, fill: 'both' },
  )
  horn.value?.animate([{ transform: 'rotate(-5deg)' }, { transform: 'rotate(5deg) scale(1.1)' }], { duration: 130, iterations: 14, direction: 'alternate', delay: 280 })
  rays.value?.animate([{ transform: 'rotate(0) scale(.6)', opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.85 }, { transform: 'rotate(50deg) scale(1.1)', opacity: 0 }], { duration: ms, fill: 'both' })
  balloon.value?.animate(
    [
      { transform: 'scale(0)' }, { transform: 'scale(0)', offset: at(call.words[0].at - 60) }, { transform: 'scale(1.12)', offset: at(call.words[0].at + 60) },
      { transform: 'none', offset: at(call.words[0].at + 150) }, { transform: 'none', offset: at(ms - 230) }, { transform: 'scale(0)' },
    ],
    { duration: ms, fill: 'both' },
  )
  words.value.forEach((el, i) =>
    el.animate([{ transform: 'scale(0) rotate(-14deg)', opacity: 0 }, { transform: 'scale(1.45) rotate(4deg)', opacity: 1, offset: 0.5 }, { transform: 'none', opacity: 1 }], { duration: 230, delay: call.words[i]!.at, fill: 'both', easing: 'ease-out' }),
  )
})
</script>

<template>
  <div class="absolute bottom-0 left-0 aspect-[10/9] h-[min(78%,19rem)] max-w-[25rem]" role="status" :aria-label="call.label">
    <div ref="rays" class="absolute -bottom-[12%] -left-[14%] aspect-square h-[118%] rounded-full bg-[repeating-conic-gradient(#ffe927_0_12deg,#ff9c2e_12deg_24deg)] [mask-image:radial-gradient(#000_25%,transparent_68%)]"></div>
    <div ref="body" class="absolute -bottom-[6%] -left-[7%] h-[88%] origin-bottom">
      <img v-if="photo" :src="photo" alt="" class="block h-full w-auto max-w-none" draggable="false" />
      <svg v-if="photo" ref="mouth" viewBox="0 0 120 96" class="absolute top-[52.4%] left-[34.7%] w-[24%] origin-[50%_40%] overflow-visible" stroke="#000" stroke-width="5" stroke-linejoin="round" aria-hidden="true">
        <g v-for="shape in SHAPES" :key="shape" ref="shapes" :opacity="calm && shape === 'open' ? 1 : 0">
          <template v-if="shape === 'wide'">
            <path d="M5 40 Q30 14 60 21 Q90 14 115 40 Q90 68 60 68 Q30 68 5 40 Z" fill="#ff7d8f" />
            <path d="M18 40 Q38 28 60 31 Q82 28 102 40 Q82 56 60 56 Q38 56 18 40 Z" fill="#fff" stroke-width="4" />
            <path d="M22 42 H98 M46 31 V55 M60 31 V56 M74 31 V55" fill="none" stroke-width="2.5" />
          </template>
          <template v-else-if="shape === 'open'">
            <path d="M6 36 Q30 8 60 15 Q90 8 114 36 Q104 94 60 94 Q16 94 6 36 Z" fill="#ff7d8f" />
            <path d="M18 37 Q38 22 60 26 Q82 22 102 37 Q94 82 60 82 Q26 82 18 37 Z" fill="#5a0f1f" stroke-width="4" />
            <path d="M20 36 Q38 24 60 27 Q82 24 100 36 L95 45 H25 Z" fill="#fff" stroke-width="3" />
            <path d="M35 74 Q44 58 60 62 Q76 58 85 74 Q74 82 60 82 Q46 82 35 74 Z" fill="#ff5470" stroke-width="3" />
          </template>
          <template v-else>
            <path d="M8 42 Q20 8 60 10 Q100 8 112 42 Q100 78 60 78 Q20 78 8 42 Z" fill="#ff7d8f" />
            <ellipse cx="60" cy="44" rx="25" ry="20" fill="#5a0f1f" stroke-width="4" />
            <path d="M42 33 Q60 26 78 33 L76 39 H44 Z" fill="#fff" stroke-width="3" />
          </template>
        </g>
      </svg>
      <svg ref="horn" viewBox="0 0 100 80" class="absolute bottom-[8%] left-[62%] w-[46%] origin-[10%_60%] overflow-visible" fill="none" stroke="#000" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
        <path d="M22 46 L28 74 L40 71 L35 43" fill="#c9c9d6" />
        <path d="M12 32 L66 6 L78 58 L18 50 Z" fill="#ff6161" />
        <path d="M12 32 L18 50 L8 50 L4 36 Z" fill="#fff" />
        <ellipse cx="72" cy="32" rx="9" ry="27" transform="rotate(-13 72 32)" fill="#ffe927" />
        <path d="M89 20 L98 14 M92 33 L104 32 M90 46 L99 52" stroke="#fff" />
      </svg>
    </div>
    <div ref="balloon" class="absolute top-0 left-[56%] origin-[15%_110%] rounded-[1.4rem] border-[3px] border-black bg-white px-3.5 pt-2.5 pb-1.5 text-center font-tusker-7600 leading-[1.05] whitespace-nowrap text-black uppercase shadow-cartoon">
      <svg viewBox="0 0 30 26" class="absolute top-[calc(100%-3px)] left-4 w-7" aria-hidden="true"><path d="M3 0 L2 23 L24 0" fill="#fff" stroke="#000" stroke-width="3.2" stroke-linejoin="round" /><path d="M4.600 -2 H22" stroke="#fff" stroke-width="5" /></svg>
      <span v-for="(word, i) in call.words" :key="i" ref="words" class="-mt-[0.15em] block pt-[0.25em]" :style="i === 2 && { color: call.color }" :class="i === 2 ? 'text-[2.6rem]' : i ? 'text-2xl' : 'text-4xl'">{{ word.text }}</span>
    </div>
  </div>
</template>
