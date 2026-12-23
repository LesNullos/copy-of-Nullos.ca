<script setup lang="ts">
import type { CrewState } from './game'
import { GOALS, have, type Progress } from './goals'
import { FRIENDS, MAX } from './rules'

// The friends you met on the way up, your milestones, and this week's landings.
const props = defineProps<{ crew: CrewState; photos: Record<string, string>; album: boolean; landings: boolean; /** Without it, no milestones. */ progress?: Progress }>()
defineEmits<{ close: [] }>()
const count = (id: string) => props.crew.met[id] ?? 0
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-end justify-center bg-black/60 text-black lg:items-center" @click.self="$emit('close')">
    <div role="dialog" aria-label="Your crew" class="max-h-[88svh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-3xl border-[3px] border-b-0 border-black bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
      <div class="flex items-center justify-between">
        <h2 class="font-tusker-7600 text-[1.7rem] whitespace-nowrap uppercase max-[359px]:text-xl">{{ album ? `Your crew ${FRIENDS.filter((f) => count(f.id)).length}/${FRIENDS.length}` : 'Landings' }}</h2>
        <button type="button" class="min-h-11 rounded-xl border-[3px] border-black px-4 font-black" @click="$emit('close')">Close</button>
      </div>
      <template v-if="album">
        <p class="mt-1 text-sm font-bold text-black/60">Everyone has their own odds of showing up. Tap them when you fly past, while you're still aboard.</p>
        <ul class="mt-3 grid grid-cols-3 gap-2">
          <li v-for="f in FRIENDS" :key="f.id" class="flex flex-col items-center overflow-hidden rounded-2xl border-[3px] border-black pb-1 text-center" :class="count(f.id) ? 'bg-yellowy' : 'bg-black/10'">
            <span class="flex h-20 w-full items-end justify-center pt-1.5">
              <img v-if="photos[f.id]" :src="photos[f.id]" alt="" class="max-h-full max-w-[85%] object-contain" :class="!count(f.id) && 'opacity-25 brightness-0'" />
            </span>
            <b class="w-full border-t-[3px] border-black bg-white pt-1 leading-tight font-black">{{ count(f.id) ? f.name : '?' }}</b>
            <span class="-mb-1 w-full bg-white pb-1 text-xs font-bold text-black/60">{{ f.at === MAX ? 'on the Moon' : `${f.at}x · ${Math.round(f.chance * 100)}%` }}{{ count(f.id) > 1 ? ` · ×${count(f.id)}` : '' }}</span>
          </li>
        </ul>
      </template>
      <template v-if="progress">
        <h3 class="mt-4 font-tusker-7600 text-xl whitespace-nowrap uppercase">Milestones</h3>
        <p class="text-sm font-bold text-black/60">A free Shack Pack for each. Collect them in your binder.</p>
        <ul class="mt-1 divide-y-2 divide-black/10 rounded-2xl border-[3px] border-black">
          <li v-for="goal in GOALS.filter((g) => album || g.of === 'best')" :key="goal.id" class="flex items-center gap-2 px-3 py-1.5" :class="have(goal, progress) >= goal.need && 'bg-greeny first:rounded-t-xl last:rounded-b-xl'">
            <span class="min-w-0 flex-1 leading-tight">
              <b class="font-black">{{ goal.title }}</b>
              <span class="block text-xs font-bold text-black/60">{{ goal.detail }}</span>
            </span>
            <b class="shrink-0 font-black tabular-nums">{{ have(goal, progress) >= goal.need ? 'Done' : `${have(goal, progress)}/${goal.need}` }}</b>
          </li>
        </ul>
      </template>
      <template v-if="landings">
        <h3 class="mt-4 font-tusker-7600 text-xl whitespace-nowrap uppercase">{{ album ? 'Best landers this week' : 'This week' }}</h3>
        <ol v-if="crew.week.length" class="mt-1 divide-y-2 divide-black/10 rounded-2xl border-[3px] border-black">
          <li v-for="(row, i) in crew.week" :key="i" class="flex items-center gap-2 px-3 py-1.5 font-bold" :class="row.mine && 'bg-yellowy first:rounded-t-xl last:rounded-b-xl'">
            <span class="w-6 font-black">{{ i + 1 }}</span>
            <span class="min-w-0 flex-1 truncate">{{ row.mine ? 'You' : row.name }}</span>
            <span class="font-black tabular-nums">{{ row.points }} {{ row.points === 1 ? 'point' : 'points' }}</span>
          </li>
        </ol>
        <p v-else class="mt-1 font-bold">Nobody landed yet. Bail out, then steer into the spa.</p>
        <p class="mt-2 text-sm font-bold text-black/60">Spa 10, deck 3, grass 1. Double from 2x, triple from 5x, five times from 10x. Only points, no coins.</p>
      </template>
    </div>
  </div>
</template>
