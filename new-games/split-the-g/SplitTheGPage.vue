<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { shareOf, useClub } from '../../games/shared/club'
import ConfettiLayer from '../../games/shared/ConfettiLayer.vue'
import { isCalm, shake, vPop } from '../../games/shared/fx'
import ClubSide from '../../games/shared/ClubSide.vue'
import GameHeader from '../../games/shared/GameHeader.vue'
import { createSound } from '../../games/shared/sound'
import { game, type DayView, type SplitTheGApi } from './game'
import { drawPov } from './pov'
import { drawMarks, drawScene, drawTarget, HEIGHT, TARGET_Y, WIDTH } from './scene'
import { BREATH_MS, createGlass, DEPTH, MAX_TICKS, MOUTH, newGulp, shapeAt, SHAPES, START, step, TARGET, TICK_MS, TILT_STEPS, type Glass } from './sim'
import { dangerOf, endOf, type End } from './spill'
import { createRealView, type RealPicture } from './view'

const HOW_TO = [
  'Hold, and slide up to bring the pint to your lips and tip it. The further, the faster it runs.',
  "Let go when the black line will sit across the middle of the G, once the glass is back down. The foam doesn't count.",
  "Every day is another glass, the same for everyone. One breath, a few good swallows. You can't see the G while you drink, so feel it. Too fast, and it's down your shirt.",
]
const props = defineProps<{ api: SplitTheGApi }>()
/** For the site's own sounds and haptics. */
const emit = defineEmits<{ feel: [kind: 'light' | 'success' | 'error'] }>()

/** Scrolls the list to your own line when it opens. */
const vFind = {
  mounted(el: HTMLElement, { value }: { value: boolean }) {
    const list = el.parentElement!
    if (value) list.scrollTop = el.offsetTop - list.offsetTop - list.clientHeight / 2
  },
}

type State = 'loading' | 'ready' | 'starting' | 'waiting' | 'drinking' | 'saving' | 'unsaved' | 'done'
const state = ref<State>('loading')
const error = ref('')
const today = ref<DayView>()
const result = computed(() => today.value?.board.find((e) => e.mine))
const place = computed(() => (today.value?.board.findIndex((e) => e.mine) ?? -1) + 1)
const nextPint = ref('')
const canvas = ref<HTMLCanvasElement>()
const stage = ref<HTMLElement>()
const confetti = ref<InstanceType<typeof ConfettiLayer>>()
/** The score counts up before the verdict drops. */
const counted = ref(0)
const settled = ref(false)
/** The line on the board that's pointed out in the glass. */
const picked = ref<number>()

const club = useClub()
/** What a line on the board would win if the day ended now. */
const prize = (i: number) => (club?.data && today.value!.board[i]!.score > 0 ? shareOf(club.data.pot, i + 1) : 0)
const lastShares = computed(() => club?.data?.jackpot?.shares.map((s) => `${s.mine ? 'You' : s.name} +${s.won}`).join(', '))

const calm = isCalm()
const sound = createSound()
let doneAt = 0
let settledAt = 0
let marksShown = 0
let resetsAt = 0
let lastLoad = 0
let loading = false
let ticks = 0
let nextBeat = 0
let zoom = 1
let last = 0

let run: { id: string; glass: Glass } | undefined
/** The glass in your hand, or today's before you take it. */
const shape = shallowRef(shapeAt(0))
/** While testing: the glass for the next pint. */
const chosen = ref<number>()
function choose(e: Event) {
  const list = e.target as HTMLSelectElement
  chosen.value = Number(list.value)
  if (state.value === 'ready') shape.value = shapeAt(chosen.value)
  // Space is for drinking
  list.blur()
}
let gulp = newGulp(shape.value)
/** How far the glass was tipped at each tick: what the server scores. */
let tilts: number[] = []
/** The gulp is played up to here. */
let playedTo = 0
/** When the glass started to go down. */
let downAt = 0
const holding = ref(false)
/** From 0 to TILT_STEPS, and where the thumb was when it was 0. */
let tilt = 0
let thumbZero = 0
const keys = new Set<string>()
/** What's drawn follows the gulp smoothly. */
let shownAngle = 0
let raise = 0
let swallows = 0
let level = 0
const breath = ref(1)
/** From 0 to 1: how close it is to being all over your shirt. */
const danger = ref(0)
/** Why the glass went down. */
const end = ref<End>('you')
let nextAlarm = 0
/** The words stay long enough to read, also after a quick flick. */
const warning = ref(false)
let warnedAt = -Infinity
const ENDS: Record<End, string> = { you: 'Ahhh…', shirt: "Too fast! It's all down your shirt", breath: 'Out of breath!', dry: 'It stopped running: one gulp only' }
let middle = 0

/** The realistic picture, when the device can draw it. */
let real: RealPicture | undefined
const isReal = ref(false)
const preparing = ref(false)
const realCanvas = ref<HTMLCanvasElement>()
/** Phones may take the picture away in the background. A new canvas gets a new one. */
const realTry = ref(0)
function makeReal() {
  real = realCanvas.value && createRealView(realCanvas.value)
  isReal.value = !!real
}
let frame = 0

const headline = computed(() => {
  const r = result.value
  if (!r) return ''
  if (r.spilled) return 'Party foul!'
  if (r.score >= 99) return 'Split it!'
  if (r.score >= 95) return 'So close!'
  if (r.score >= 80) return 'Not bad'
  return r.offBy > 0 ? 'Too scared' : 'Too greedy'
})

const detail = computed(() => {
  const r = result.value
  if (!r) return ''
  if (r.spilled) return 'More on your shirt than in your mouth.'
  const mm = Math.abs((r.offBy / 100) * DEPTH * 10)
  return mm < 0.05 ? 'Right through the middle.' : `${mm.toFixed(1)} mm ${r.offBy > 0 ? 'above' : 'below'} the middle of the G`
})

const ordinal = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`

function receive(day: DayView) {
  const changed = today.value && today.value.day !== day.day
  today.value = day
  if (['loading', 'ready', 'saving', 'done'].includes(state.value)) shape.value = shapeAt(state.value === 'ready' ? (chosen.value ?? day.shape) : day.shape)
  // The next glass, unless you choose another
  if (day.redo && (chosen.value === undefined || state.value === 'saving')) chosen.value = (day.shape + (day.board.some((e) => e.mine) ? 1 : 0)) % SHAPES.length
  resetsAt = performance.now() + day.resetsAt - day.serverNow
  if (state.value === 'loading' || (state.value === 'done' && (changed || !result.value))) {
    if (result.value) {
      // Already drank today's: go straight to the results.
      level = TARGET + result.value.offBy
      counted.value = result.value.score
      settled.value = true
      marksShown = Infinity
      state.value = 'done'
    } else {
      fresh()
      settled.value = false
      state.value = 'ready'
    }
  }
}

/** Keeps the board fresh while you look at it. */
async function load() {
  if (loading || document.hidden || !['loading', 'ready', 'done'].includes(state.value)) return
  loading = true
  lastLoad = performance.now()
  try {
    const day = await props.api.state()
    if (['loading', 'ready', 'done'].includes(state.value)) receive(day)
    if (state.value !== 'ready') error.value = ''
  } catch (e) {
    if (!today.value) error.value = (e as Error).message
  } finally {
    loading = false
  }
}

/** A full glass, in your hand. */
function fresh() {
  gulp = newGulp(shape.value)
  tilts = []
  level = START
  tilt = swallows = 0
  holding.value = false
  keys.clear()
  breath.value = 1
  danger.value = 0
  warning.value = false
  end.value = 'you'
}

async function takePint() {
  if (state.value !== 'ready' && !(state.value === 'done' && settled.value && today.value?.redo)) return
  sound.unlock()
  state.value = 'starting'
  error.value = ''
  try {
    const pint = await props.api.start(today.value?.redo ? chosen.value : undefined)
    run = { id: pint.id, glass: createGlass(pint.seed, pint.shape) }
    shape.value = run.glass.shape
    fresh()
    settled.value = false
    state.value = 'waiting'
  } catch (e) {
    error.value = (e as Error).message
    state.value = 'ready'
  }
}

/** Sliding this far tips it all the way. */
const reach = () => Math.max(240, Math.min(340, (stage.value?.clientHeight ?? 0) * 0.75))

function hold(e?: PointerEvent) {
  if (holding.value || !['waiting', 'drinking'].includes(state.value) || gulp.letGo !== undefined) return
  if (e) {
    stage.value?.setPointerCapture(e.pointerId)
    thumbZero = e.clientY
  }
  holding.value = true
  tilt = 0
  if (state.value === 'waiting') playedTo = performance.now()
  state.value = 'drinking'
  emit('feel', 'light')
}
function slide(e: PointerEvent) {
  if (!holding.value || keys.has('Space')) return
  const range = reach()
  // Going back past the start moves the start, so the glass always answers right away
  thumbZero = Math.max(thumbZero, e.clientY)
  thumbZero = Math.min(thumbZero, e.clientY + range)
  tilt = ((thumbZero - e.clientY) / range) * TILT_STEPS
}
function letGo() {
  if (!holding.value) return
  holding.value = false
  // Not a drop yet: it doesn't count, and the glass is still full
  if (!gulp.drank) {
    fresh()
    state.value = 'waiting'
  } else {
    sound.tone(500, 240, 0.1, 0.1)
    emit('feel', 'light')
  }
}
const KEYS = ['Space', 'ArrowUp', 'ArrowDown']
function onKey(e: KeyboardEvent) {
  if (!KEYS.includes(e.code) || !['waiting', 'drinking'].includes(state.value)) return
  if (e.type === 'keydown' && (e.target as Element).closest?.('button, a, [role=dialog]') && !holding.value) return
  e.preventDefault()
  if (e.type === 'keyup') {
    keys.delete(e.code)
    if (e.code === 'Space') letGo()
  } else if (!e.repeat) {
    keys.add(e.code)
    if (e.code === 'Space') hold()
  }
}

/** Plays the gulp up to now, in the same steps as the server. */
function drink(now: number) {
  // A frozen phone: time stood still for the drinker too
  if (now - playedTo > 300) playedTo = now - 300
  while (now - playedTo >= TICK_MS && !gulp.over) {
    playedTo += TICK_MS
    if (keys.has('Space')) tilt = Math.max(0, Math.min(TILT_STEPS, tilt + (Number(keys.has('ArrowUp')) - Number(keys.has('ArrowDown'))) * 8))
    // Never 0 while you hold it: that means letting go
    const tipped = holding.value && tilts.length < MAX_TICKS ? Math.max(1, Math.min(TILT_STEPS, Math.round(tilt))) : 0
    if (tilts.length < MAX_TICKS) tilts.push(tipped)
    const drinking = gulp.letGo === undefined
    step(run!.glass, gulp, tipped)
    if (drinking && gulp.letGo !== undefined) end.value = endOf(gulp, tipped > 0)
  }
  level = gulp.level
  breath.value = Math.max(0, 1 - gulp.breath / BREATH_MS)
  if (gulp.letGo !== undefined && holding.value) {
    // The game put it down, not you: that has to be felt
    holding.value = false
    emit('feel', 'error')
    if (end.value === 'shirt') sound.tone(420, 70, 0.4, 0.2, 'sawtooth')
    else sound.tone(300, 120, 0.3, 0.15)
  }
  danger.value = dangerOf(run!.glass, gulp, tilts)
  if (danger.value > 0) warnedAt = now
  warning.value = holding.value && now - warnedAt < 400
  // Faster and higher as it gets worse
  if (danger.value > 0 && holding.value && now > nextAlarm) {
    nextAlarm = now + 170 - danger.value * 100
    sound.tone(620 + danger.value * 500, 380 + danger.value * 300, 0.09, 0.14, 'square')
    emit('feel', 'error')
  }
  if (!gulp.drank && tilts.length > MAX_TICKS / 2) {
    fresh()
    state.value = 'waiting'
  }
  if (gulp.flow > 0 && gulp.breath > (swallows * 2000 * Math.PI) / run!.glass.rhythm) {
    swallows++
    sound.tone(210, 95, 0.13, 0.2, 'sine')
    emit('feel', 'light')
  }
  if (breath.value < 0.5 && now > nextBeat && !gulp.over) {
    nextBeat = now + 260 + breath.value * 700
    sound.heartbeat()
  }
  if (gulp.over) {
    downAt = now
    sound.tone(150, 60, 0.12, 0.25, 'square', 0.75)
    void save()
  }
}

async function save() {
  if (!run) return
  state.value = 'saving'
  error.value = ''
  try {
    const verdict = await props.api.finish(run.id, tilts)
    // Put the glass down before the verdict.
    const landing = downAt + 1100 - performance.now()
    if (landing > 0) await new Promise((done) => setTimeout(done, landing))
    receive(verdict)
    if (!result.value) {
      // Midnight passed during the gulp: it counts for yesterday, and today's is still to play.
      run = undefined
      fresh()
      state.value = 'ready'
      return
    }
    counted.value = ticks = 0
    settled.value = false
    doneAt = performance.now()
    state.value = 'done'
  } catch (e) {
    error.value = (e as Error).message
    state.value = 'unsaved'
  }
}

/** For a pint the server doesn't know anymore. If it did count, this shows the result instead. */
function giveUp() {
  run = undefined
  state.value = 'loading'
  error.value = ''
  void load()
}

/** The big moment, once the score has counted up. */
function settle() {
  const { score, spilled } = result.value!
  settled.value = true
  counted.value = score
  settledAt = performance.now()
  marksShown = 0
  if (score >= 95) {
    confetti.value?.burst(0.5, 0.5, score >= 99 ? 240 : 120)
    shake(stage.value, score >= 99 ? 14 : 7)
    sound.win(score >= 99)
  } else if (score >= 80) {
    confetti.value?.burst(0.5, 0.5, 30)
    sound.tone(523, 784, 0.25, 0.14)
  } else {
    if (spilled) shake(stage.value, 18)
    sound.lose()
  }
  emit('feel', score >= 80 ? 'success' : 'error')
}

/** A call or an app switch mid-gulp puts the glass down. */
function onHide() {
  if (!document.hidden) void load()
  else letGo()
}

function draw(now: number) {
  frame = requestAnimationFrame(draw)
  if (today.value && state.value === 'done') {
    const left = Math.max(0, Math.ceil((resetsAt - now) / 1000))
    const two = (n: number) => String(n).padStart(2, '0')
    nextPint.value = `${two(Math.floor(left / 3600))}:${two(Math.floor(left / 60) % 60)}:${two(left % 60)}`
  }
  if (now - lastLoad > (now > resetsAt ? 2000 : 10_000)) void load()
  const board = today.value?.board ?? []
  if (settled.value && marksShown < board.length && now > settledAt + 500 + marksShown * 160) {
    sound.tick(marksShown++ + 2, 0.08)
  }
  if (state.value === 'drinking' && run) drink(now)
  if (state.value === 'done' && !settled.value) {
    const t = Math.min(1, (now - doneAt) / 900)
    counted.value = result.value!.score * (1 - (1 - t) ** 3)
    if (counted.value > ticks * 8) sound.tick(ticks++, 0.07)
    if (t === 1) settle()
  }
  // Once everyone lands, get as close as the furthest one allows. Hopeless gulps don't count.
  const spread = Math.max(6, ...board.filter((e) => e.score > 0).map((e) => Math.abs(e.offBy)))
  const photo = state.value === 'done' && settled.value && now > settledAt + 400
  const goal = photo ? Math.min(2, Math.max(1, 50 / spread)) : state.value === 'done' && !calm ? 2 : 1
  const passed = Math.min(100, now - last)
  last = now
  zoom += (goal - zoom) * (1 - Math.exp(-passed / 160))
  const angle = state.value === 'drinking' && !gulp.over ? gulp.angle : 0
  shownAngle += (angle - shownAngle) * (1 - Math.exp(-passed / (gulp.over ? 170 : 40)))
  // It comes to your lips before the first drop
  raise += (Number(state.value === 'drinking' && angle > 4) - raise) * (1 - Math.exp(-passed / 150))
  const el = canvas.value
  const c = el?.getContext('2d')
  if (!el || !c) return
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  const width = Math.round(el.clientWidth * ratio)
  const height = Math.round(el.clientHeight * ratio)
  if (el.width !== width || el.height !== height) {
    el.width = width
    el.height = height
  }
  const scale = Math.min(width / WIDTH, height / HEIGHT)
  c.setTransform(1, 0, 0, 1, 0, 0)
  c.clearRect(0, 0, width, height)
  if (real?.lost()) {
    real = undefined
    isReal.value = false
    if (++realTry.value < 6) void nextTick(makeReal)
  }
  const shown = state.value === 'loading' ? START : level
  middle = shape.value.surfaceOf(shape.value.volumeOf(shown), shownAngle, middle || DEPTH / 2)
  // What runs over your lips now: it wells up with the warning, and stops with the beer
  const spill = state.value === 'drinking' && gulp.flow > 0 ? danger.value : 0
  // Until the picture is ready, the pub's still dark
  const picture = real?.check()
  if (picture === 'failed') {
    real = undefined
    isReal.value = false
  }
  preparing.value = picture === 'preparing'
  real?.draw({
    shape: shape.value,
    width: el.clientWidth,
    height: el.clientHeight,
    middle: state.value === 'done' ? (level / 100) * DEPTH : middle,
    foam: state.value === 'done' ? 1.1 : gulp.foam,
    angle: shownAngle,
    raise,
    grip: raise,
    spill,
    flow: Math.min(1, gulp.flow / MOUTH),
    drank: gulp.drank,
    lace: state.value === 'done' ? 1 : Math.min(1, gulp.drank / 50),
    // Always the same, so the beer never changes colour
    stir: 0.5,
    dizzy: state.value === 'drinking' ? 1 - breath.value : 0,
    time: now,
    calm,
    side: state.value === 'done' ? { size: (330 / DEPTH) * (scale / ratio) * zoom, y: el.clientHeight - (HEIGHT - TARGET_Y) * (scale / ratio) } : undefined,
  })
  if (real && state.value !== 'done') return
  if (state.value !== 'done') {
    drawPov(c, {
      shape: shape.value,
      width,
      height,
      level: shown,
      middle: (middle / DEPTH) * 100,
      angle: shownAngle,
      raise,
      flow: Math.min(1, gulp.flow / MOUTH),
      spill,
      dizzy: state.value === 'drinking' ? 1 - breath.value : 0,
      time: now,
      calm,
    })
    return
  }
  c.setTransform(scale, 0, 0, scale, (width - WIDTH * scale) / 2, height - HEIGHT * scale)
  // Lean in on the G for the verdict.
  c.translate(WIDTH / 2, TARGET_Y)
  c.scale(zoom, zoom)
  c.translate(-WIDTH / 2, -TARGET_Y)
  if (real) {
    if (settled.value) drawTarget(c)
  } else drawScene(c, {
    shape: shape.value,
    level,
    stir: Math.exp(-(now - doneAt) / 260),
    reveal: settled.value,
    time: now,
  })
  if (!settled.value) return
  // Worst first, so the winner lands last.
  const pints = board.map((e, i) => ({ ...e, place: i + 1 })).filter((e) => e.place <= 16 || e.mine)
  c.setTransform(scale, 0, 0, scale, (width - WIDTH * scale) / 2, height - HEIGHT * scale)
  drawMarks(
    c,
    pints.reverse().slice(0, marksShown).map((e) => ({
      name: e.mine ? 'You' : e.name,
      level: TARGET + e.offBy,
      mine: e.mine,
      place: e.place,
      dim: picked.value !== undefined && picked.value !== e.place - 1,
    })),
    zoom,
  )
}

onMounted(() => {
  makeReal()
  void load()
  frame = requestAnimationFrame(draw)
  document.addEventListener('visibilitychange', onHide)
  document.addEventListener('keydown', onKey)
  document.addEventListener('keyup', onKey)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  document.removeEventListener('visibilitychange', onHide)
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('keyup', onKey)
  sound.close()
  real?.close()
})
</script>

<template>
  <div class="flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer pb-[env(safe-area-inset-bottom)] flex-col overflow-hidden select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] bg-bluey">
    <!-- Its own id, so whoever knows the pouring version sees the new rules once -->
    <GameHeader :sound="sound" :game="{ ...game, id: 'split-the-g-pov' }" :how-to="HOW_TO" :quiet="state !== 'ready' && !(state === 'done' && settled)">
      <slot name="header"><h1 class="py-2 text-center font-tusker-7600 text-3xl uppercase">Split the G</h1></slot>
    </GameHeader>
    <ClubSide keys="Hold Space, tip with ↑ and ↓, let go to stop" />

    <div
      ref="stage"
      class="relative min-h-0 flex-1 touch-none overflow-hidden select-none lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] lg:border-black"
      @pointerdown.prevent="hold($event)"
      @pointermove="slide"
      @pointerup="letGo()"
      @pointercancel="letGo()"
    >
      <canvas v-show="isReal" :key="realTry" ref="realCanvas" class="absolute inset-0 block h-full w-full" aria-hidden="true"></canvas>
      <canvas
        ref="canvas"
        class="absolute inset-0 block h-full w-full"
        role="img"
        :aria-label="state === 'done' ? 'A pint glass with a G on it' : 'A pint in your hand, seen through your own eyes'"
      ></canvas>
      <p
        v-if="state === 'waiting'"
        class="pointer-events-none absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full border-[3px] border-black bg-yellowy px-4 py-1 font-black shadow-cartoon"
      >
        Hold, and slide up to drink
      </p>
      <ConfettiLayer ref="confetti" />
    </div>

    <div class="flex h-60 shrink-0 items-center [@media(min-height:700px)]:h-72 lg:col-start-2 lg:row-start-4 lg:border-t-0 justify-center border-t-[3px] border-black bg-white px-4 py-3 text-center">
      <div class="w-full max-w-sm" aria-live="polite">
        <template v-if="state === 'done' && result && !settled">
          <p class="font-tusker-7600 text-6xl tabular-nums">{{ counted.toFixed(2) }}%</p>
        </template>
        <template v-else-if="state === 'done' && result">
          <h2 v-pop="headline" class="font-tusker-7600 text-3xl uppercase">{{ headline }} {{ result.score.toFixed(2) }}%</h2>
          <p class="text-sm font-bold">
            {{ detail }}{{ detail.endsWith('.') ? '' : '.' }}
            {{ place === 1 && result.score ? "You're in the lead!" : `${ordinal(place)} of ${today!.board.length} so far.` }}
            {{ prize(place - 1) ? `Worth ${prize(place - 1)} coins if it holds.` : '' }}
          </p>
          <ol class="mt-2 touch-pan-y overflow-y-auto overscroll-contain rounded-xl border-[3px] border-black text-left" :class="today!.redo ? 'h-14 [@media(min-height:700px)]:h-29' : 'h-28 [@media(min-height:700px)]:h-39'">
            <li v-for="(entry, i) in today!.board" :key="i" v-find="entry.mine" class="border-t border-black/10 first:border-t-0">
              <button
                type="button"
                class="flex min-h-9 w-full items-center gap-2 px-3 text-left text-sm font-bold"
                :class="entry.mine ? 'bg-yellowy' : picked === i && 'bg-black/10'"
                :aria-pressed="picked === i"
                @click="picked = picked === i ? undefined : i"
              >
                <span class="w-6 text-center font-tusker-7600 text-lg leading-none">{{ ['🥇', '🥈', '🥉'][i] ?? i + 1 }}</span>
                <span class="min-w-0 flex-1 truncate">{{ entry.mine ? 'You' : entry.name }}</span>
                <span v-if="prize(i)" class="font-black text-emerald-700 tabular-nums">+{{ prize(i) }}</span>
                <span class="w-16 text-right tabular-nums">{{ entry.spilled ? 'Shirt' : `${entry.score.toFixed(2)}%` }}</span>
              </button>
            </li>
          </ol>
          <div v-if="today!.redo" class="mt-2 flex gap-2">
            <select :value="chosen" aria-label="Glass, for testing" class="min-h-11 w-32 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-2 text-base font-black" @change="choose">
              <option v-for="(glass, i) in SHAPES" :key="glass.name" :value="i">{{ glass.name }}</option>
            </select>
          <button
            type="button"
            class="min-h-11 flex-1 rounded-2xl border-[3px] border-black bg-yellowy font-black shadow-cartoon active:translate-y-0.5"
            data-key="Space"
            @click="takePint"
          >
            Drink another
          </button>
          </div>
          <p v-else class="mt-1.5 text-sm font-bold tabular-nums">Next pint in {{ nextPint }}</p>
        </template>
        <template v-else-if="state === 'ready' || state === 'starting'">
          <p class="font-tusker-7600 text-2xl uppercase">{{ club?.data ? `Split ${club.data.pot.toLocaleString('en-CA')} coins` : 'One gulp. Make it count.' }}</p>
          <p class="text-sm font-bold">{{ today?.redo ? '' : `Today's glass: ${shape.name}. ` }}Get the black line across the middle of the G, in one go. {{ club?.data ? 'The 3 closest share the jackpot at midnight.' : 'A last mouthful goes down after you stop.' }}</p>
          <label v-if="today?.redo" class="mt-2 flex items-center justify-center gap-2 text-sm font-black">
            Glass (testing)
            <select :value="chosen" :disabled="state === 'starting'" class="min-h-11 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-3 text-base font-black" @change="choose">
              <option v-for="(glass, i) in SHAPES" :key="glass.name" :value="i">{{ glass.name }}</option>
            </select>
          </label>
          <p v-else class="mt-1 text-sm font-bold text-black/60">
            {{ today?.poured ? `${today.poured} drank theirs today. Drink yours to see where they landed.` : 'Be the first to drink today.' }}
            </p>
          <p v-if="lastShares && !today?.redo" class="truncate text-sm font-bold text-black/60">Last time: {{ lastShares }}</p>
          <p v-else-if="today?.champion && !today.redo" class="truncate text-sm font-bold text-black/60">
            Yesterday's winner: {{ today.champion.name }}, {{ today.champion.score.toFixed(2) }}%
          </p>
        </template>
        <p v-else-if="state === 'loading' && !error" class="font-bold">Loading…</p>
        <p v-else-if="state === 'waiting'" class="font-bold">Your glass: {{ shape.name }}. Ready when you are.</p>
        <p v-else-if="state === 'drinking' && (holding || end === 'you')" class="font-tusker-7600 uppercase" :class="warning ? 'text-3xl text-red-600' : 'text-4xl'">
          {{ warning ? 'Too fast! Ease off' : breath < 0.3 ? 'Out of air…' : 'Let go to stop' }}
        </p>
        <p v-else-if="state === 'drinking' || state === 'saving'" :class="end === 'you' ? 'font-bold' : 'font-tusker-7600 text-3xl uppercase'">{{ ENDS[end] }}</p>

        <p v-if="error" role="alert" class="font-bold text-red-700">{{ error }}</p>

        <button
          v-if="state === 'ready' || state === 'starting'"
          type="button"
          class="mt-3 h-16 w-full rounded-2xl border-[3px] border-black bg-yellowy font-tusker-7600 text-2xl uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-60 min-[360px]:text-3xl"
          :disabled="state === 'starting' || preparing"
          data-key="Space"
          @click="takePint"
        >
          {{ preparing ? 'Pouring…' : "Grab today's pint" }}
        </button>
        <button
          v-else-if="state === 'unsaved'"
          type="button"
          class="mt-3 w-full rounded-2xl border-[3px] border-black bg-yellowy px-4 py-2.5 text-lg font-black shadow-cartoon active:translate-y-0.5"
          @click="save"
        >
          Send my gulp again
        </button>
        <button v-if="state === 'unsaved'" type="button" class="mt-1 min-h-11 w-full font-black" @click="giveUp">Start over</button>
      </div>
    </div>
  </div>
</template>
