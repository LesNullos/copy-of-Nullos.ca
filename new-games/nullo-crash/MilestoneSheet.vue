<script setup lang="ts">
import { GOALS, have, LAST, reached, SECRET, type Progress } from './goals'
import StatIcon from './StatIcon.vue'

// Your milestones, how far you are, and Brand's card at the end.
const props = defineProps<{ progress: Progress; /** A picture of the card. */ card?: string; /** Friends can be met: without that, those milestones stay out. */ album: boolean }>()
defineEmits<{ close: [] }>()
const goals = GOALS.filter((goal) => props.album || goal.of === 'best')
const TIERS: Record<string, string> = { uncommon: 'bg-greeny', rare: 'bg-bluey', epic: 'bg-purpley', lore: 'bg-orangey', gooner: 'bg-pinky' }
const done = reached(props.progress)
const count = goals.filter((goal) => done.includes(goal.id)).length
const all = done.includes(LAST.id)
const unit = (of: string) => (of === 'best' ? 'x' : '')
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center" @click.self="$emit('close')">
    <div role="dialog" aria-label="Milestones" class="max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:rounded-3xl lg:border-b-[3px]">
      <div class="flex items-center justify-between">
        <h2 class="pt-[0.12em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-xl">Milestones {{ count }}/{{ goals.length }}</h2>
        <button type="button" class="min-h-11 rounded-xl border-[3px] border-black px-4 font-black" @click="$emit('close')">Close</button>
      </div>
      <p class="mt-1 text-sm font-bold text-black/60">A free Shack Pack for each. Collect them in your binder.</p>
      <ul class="mt-3 space-y-2">
        <li v-for="goal in goals" :key="goal.id" class="rounded-2xl border-[3px] border-black px-3 py-2" :class="done.includes(goal.id) ? TIERS[goal.tier] : 'bg-white'">
          <div class="flex items-center gap-2">
            <span class="min-w-0 flex-1 leading-tight">
              <b class="font-black">{{ goal.title }}</b>
              <span class="block text-xs font-bold text-black/70">{{ goal.detail }}</span>
            </span>
            <b class="shrink-0 text-sm font-black tabular-nums">{{ done.includes(goal.id) ? 'Done' : `${have(goal, progress)}/${goal.need}${unit(goal.of)}` }}</b>
          </div>
          <span v-if="!done.includes(goal.id)" class="mt-1.5 block h-2 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
            <span class="block h-full origin-left rounded-full" :class="TIERS[goal.tier]" :style="{ transform: `scaleX(${have(goal, progress) / goal.need})` }"></span>
          </span>
        </li>
      </ul>
      <div class="mt-2 flex items-center gap-3 rounded-2xl border-[3px] border-black p-2.5" :class="all ? 'bg-yellowy' : 'bg-black/5'">
        <img v-if="card" :src="card" alt="" class="h-20 w-14 shrink-0 rounded-lg border-2 border-black bg-[#1f2560] object-cover object-top" :class="!all && 'brightness-0'" />
        <StatIcon v-else name="crown" class="size-10" />
        <span class="min-w-0 leading-tight">
          <b class="font-black">{{ LAST.title }}</b>
          <span class="block text-xs font-bold text-black/70">{{ LAST.detail }}, and this commemorative card is yours</span>
        </span>
      </div>
      <p class="mt-2 rounded-2xl border-[3px] border-dashed border-black/40 px-3 py-2 text-sm leading-tight font-bold text-black/70">
        <b class="font-black text-black">Secret mission: {{ progress.secret ? SECRET.title : '???' }}</b><br />{{ progress.secret ? SECRET.detail : 'Find it by yourself' }}
      </p>
    </div>
  </div>
</template>
