<script setup lang="ts">
// The site's own coin and icons. On the real site, use GoonCoin and the lucide icons instead.
defineProps<{ name: 'coin' | 'trophy' | 'crown' | 'rocket' | 'crew' }>()
const LINES = {
  trophy: 'M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978M18 9h1.5a1 1 0 0 0 0-5H18M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6 9H4.5a1 1 0 0 1 0-5H6',
  crown: 'M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5zM5 21h14',
  crew: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750',
  rocket: 'M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1z',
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
