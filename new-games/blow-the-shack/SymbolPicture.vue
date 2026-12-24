<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { SymbolId } from '../../games/blow-the-shack/rules'
import { picture } from './art'

const props = defineProps<{ symbol: SymbolId }>()
const canvas = ref<HTMLCanvasElement>()
onMounted(() => canvas.value?.getContext('2d')?.drawImage(picture(props.symbol, 132), 0, 0))
</script>

<template>
  <canvas ref="canvas" width="132" height="132" aria-hidden="true"></canvas>
</template>
