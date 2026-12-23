<script setup lang="ts">
import { vPop } from '../../games/shared/fx'
import StatIcon from './StatIcon.vue'

// The three boxes at the top, as in BK Bird and Jockey Road.
defineProps<{ pot: number; /** 0 until the first pint. */ best: number; /** From 1, or 0 before you drank. */ place: number; poured: number }>()
defineEmits<{ club: [] }>()
const BOX = 'flex min-w-0 flex-col items-center rounded-2xl border-[3px] border-black py-1.5 text-center text-black'
const VALUE = 'flex items-center gap-1 pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] max-[359px]:text-lg'
const LABEL = 'text-[11px] leading-tight font-bold text-black/60'
</script>

<template>
  <div class="mx-auto grid w-full max-w-sm grid-cols-3 gap-2 px-2 pb-2">
    <div :class="BOX" class="bg-yellowy">
      <span v-pop="pot" :class="VALUE"><StatIcon name="coin" class="size-5" />{{ pot.toLocaleString('en-CA') }}</span>
      <span :class="LABEL">jackpot today</span>
    </div>
    <div :class="BOX" class="bg-white">
      <span :class="VALUE"><StatIcon name="trophy" class="size-5" />{{ best ? `${Math.floor(best * 10) / 10}%` : '–' }}</span>
      <span :class="LABEL">best ever</span>
    </div>
    <button type="button" :class="BOX" class="bg-white active:translate-y-0.5" aria-label="The club: this week, and big wins" @click="$emit('club')">
      <span :class="VALUE"><StatIcon name="crown" class="size-5" />{{ place ? `#${place}` : poured }}</span>
      <span :class="LABEL">{{ place ? `of ${poured} today` : 'drank today' }}</span>
    </button>
  </div>
</template>
