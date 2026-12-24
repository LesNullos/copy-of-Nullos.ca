<script setup lang="ts">
import { computed } from 'vue'

// The milestone you're closest to, on one line. Tap it for all of them. Every game shows the same one.
const props = defineProps<{ goals: { detail: string; have: number; need: number }[] }>()
defineEmits<{ open: [] }>()
const next = computed(() => props.goals.filter((goal) => goal.have < goal.need).sort((a, b) => b.have / b.need - a.have / a.need)[0])
</script>

<template>
  <button v-if="next" type="button" class="relative flex h-5 w-full items-center gap-1.5 text-left text-xs font-bold text-black after:absolute after:inset-x-0 after:-inset-y-1.5" :aria-label="`Next milestone: ${next.detail}. ${next.have} of ${next.need}. See them all`" @click="$emit('open')">
    <b class="shrink-0 font-black">Next:</b>
    <span class="min-w-0 truncate">{{ next.detail }}</span>
    <span class="ml-auto block h-2 w-14 shrink-0 overflow-hidden rounded-full bg-black/15" aria-hidden="true"><span class="block h-full origin-left rounded-full bg-greeny" :style="{ transform: `scaleX(${next.have / next.need})` }"></span></span>
    <b class="shrink-0 font-black tabular-nums">{{ next.have }}/{{ next.need }}</b>
  </button>
</template>
