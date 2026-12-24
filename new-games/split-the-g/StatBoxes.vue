<script setup lang="ts">
import { vPop } from '../../games/shared/fx'
import StatIcon from './StatIcon.vue'

// The three boxes at the top, as in BK Bird and Jockey Road.
defineProps<{ pot: number; /** 0 until the first pint. */ best: number; /** From 1, or 0 before you drank. */ place: number; poured: number; /** How many milestones, such as 3/9. Without it, the game has none. */ goals?: string }>()
defineEmits<{ club: []; goals: [] }>()
const BOX = 'flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black px-2 py-1.5 text-center text-black [container-type:inline-size]'
const VALUE = 'flex h-[1.9rem] items-center gap-1 pt-[0.12em] font-tusker-7600 leading-[1.15] whitespace-nowrap max-[359px]:h-6'
const LABEL = '-mx-2 text-[11px] max-[359px]:text-[10px] leading-tight whitespace-nowrap font-bold text-black/60'
/** As big as fits next to its icon, so a long number never touches the sides. */
const fit = (text: string | number) => ({ fontSize: `min(1.5rem, calc((100cqw - 6px) / ${(String(text).length * 0.62 + 0.95).toFixed(2)}))` })
</script>

<template>
  <div class="mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2">
    <div :class="BOX" class="bg-yellowy">
      <span v-pop="pot" :class="VALUE" :style="fit(pot.toLocaleString('en-CA'))"><StatIcon name="coin" class="size-[0.83em]" />{{ pot.toLocaleString('en-CA') }}</span>
      <span :class="LABEL">jackpot today</span>
    </div>
    <component :is="goals ? 'button' : 'div'" :type="goals && 'button'" :class="[BOX, goals && 'active:translate-y-0.5']" class="bg-white" :aria-label="goals && `Milestones: ${goals}. Best ever: ${best ? `${best.toFixed(2)}%` : 'none yet'}`" @click="goals && $emit('goals')">
      <span :class="VALUE" :style="fit(`${Math.floor(best * 10) / 10}%%`)"><StatIcon name="trophy" class="size-[0.83em]" />{{ best ? `${Math.floor(best * 10) / 10}%` : '–' }}</span>
      <span :class="LABEL">{{ goals ? `best · ${goals} goals` : 'best ever' }}</span>
    </component>
    <button type="button" :class="BOX" class="bg-white active:translate-y-0.5" aria-label="The club: this week, and big wins" @click="$emit('club')">
      <span :class="VALUE" :style="fit(place ? `#${place}` : poured)"><StatIcon name="crown" class="size-[0.83em]" />{{ place ? `#${place}` : poured }}</span>
      <span :class="LABEL">{{ place ? `of ${poured} today` : 'drank today' }}</span>
    </button>
  </div>
</template>
