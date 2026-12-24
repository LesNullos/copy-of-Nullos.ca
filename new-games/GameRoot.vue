<script setup lang="ts">
// A game with the site's bar on top. Checks that its server answers first, so a problem shows as a message, not a blank page.
import { onBeforeUnmount, onMounted, ref, type Component } from 'vue'
import GameBar from './GameBar.vue'

const props = defineProps<{ page: Component; pageProps: object; title: string; check: () => Promise<unknown> }>()
defineEmits<{ quit: [] }>()

const state = ref<'checking' | 'ready' | 'failed'>('checking')
const problem = ref('')
async function check() {
  state.value = 'checking'
  try {
    await props.check()
    state.value = 'ready'
  } catch (e) {
    problem.value = (e as Error).message
    state.value = 'failed'
  }
}
void check()

/** Escape closes whatever window is open, like its own button. */
function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape') return
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[role=dialog] button')]
  buttons.reverse().find((button) => /^(Close|No thanks|Let's go!)$/.test(button.textContent!.trim()))?.click()
}
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
</script>

<template>
  <component :is="page" v-if="state === 'ready'" v-bind="pageProps">
    <template #header><GameBar :title="title" @quit="$emit('quit')" /></template>
  </component>
  <div v-else class="flex h-svh flex-col">
    <GameBar :title="title" @quit="$emit('quit')" />
    <div v-if="state === 'failed'" class="m-auto w-full max-w-sm p-4 text-center">
      <div role="alert" class="rounded-2xl border-[3px] border-black bg-bluey p-5 shadow-cartoon">
        <h2 class="font-tusker-7600 text-3xl uppercase">{{ title }} can't start</h2>
        <p class="mt-1 font-bold">{{ problem }}</p>
        <button
          type="button"
          class="mt-4 min-h-14 w-full rounded-2xl border-[3px] border-black bg-yellowy text-xl font-black shadow-cartoon active:translate-y-0.5"
          @click="check"
        >
          Try again
        </button>
      </div>
    </div>
  </div>
</template>
