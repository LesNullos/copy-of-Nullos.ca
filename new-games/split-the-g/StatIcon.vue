<script setup lang="ts">
// The site's own coin and icons. On the real site, use GoonCoin and the lucide icons instead.
defineProps<{ name: 'coin' | 'trophy' | 'crown' | 'play' | 'again' }>()
const LINES = {
  trophy: 'M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6',
  crown: 'M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14',
  play: 'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
  again: 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5',
}
</script>

<template>
  <svg v-if="name === 'coin'" viewBox="0 0 24 24" fill="none" class="shrink-0" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#ffa24b" stroke="#000" stroke-width="2" />
    <circle cx="12" cy="12" r="7" stroke="#c2580a" stroke-width="1.2" />
    <path d="M15.3 9.3 A4.2 4.2 0 1 0 16.2 12.6 H12.6" stroke="#000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" class="shrink-0" aria-hidden="true">
    <path :d="LINES[name]" />
  </svg>
</template>
