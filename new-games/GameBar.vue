<script setup lang="ts">
// The same bar as the site's own games. The right side stays free for the game's sound button.
defineProps<{ title: string }>()
defineEmits<{ quit: [] }>()
</script>

<template>
  <header class="flex items-center gap-2 px-2 pt-[max(0.25rem,env(safe-area-inset-top))] pb-1.5">
    <a
      href="/games"
      aria-label="Quit, back to the games"
      class="flex min-h-11 shrink-0 items-center gap-1.5 rounded-[0.875rem] border-[3px] border-black bg-white px-3 font-tusker-7600 text-lg whitespace-nowrap uppercase shadow-[2px_2px_0_0_#000] active:translate-y-0.5"
      @click.exact.prevent="$emit('quit')"
    >
      <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m12 19-7-7 7-7M19 12H5" />
      </svg>
      <span class="pt-[0.12em] leading-[1.15]">Quit</span>
    </a>
    <h1 class="min-w-0 flex-1 truncate pt-[0.12em] text-center font-tusker-7600 text-xl leading-[1.15] uppercase sm:text-2xl flat:text-[1.05rem]" :class="title.length > 12 ? 'max-[359px]:text-[0.8rem]' : title.length > 10 && 'max-[359px]:text-[1.05rem]'">{{ title }}</h1>
    <span class="w-11 shrink-0"></span>
  </header>
</template>
