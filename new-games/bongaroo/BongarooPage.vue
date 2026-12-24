<script setup lang="ts">
// Bongaroo: Plinko, around Jesse and the Bongaroo Race. The rules, the odds and the server are those of games/plinko/.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useClub, type Ticket } from '../../games/shared/club'
import BetPicker from '../../games/shared/BetPicker.vue'
import ConfettiLayer from '../../games/shared/ConfettiLayer.vue'
import { isCalm, shake, vPop } from '../../games/shared/fx'
import GameError from '../../games/shared/GameError.vue'
import ClubSheet from '../../games/shared/ClubSheet.vue'
import ClubSide from '../../games/shared/ClubSide.vue'
import GameHeader from '../../games/shared/GameHeader.vue'
import { createSound } from '../../games/shared/sound'
import type { Drop } from '../../games/plinko/game'
import { BETS, ROWS, SLOTS, slotOf } from '../../games/plinko/rules'
import type { RooApi } from './api'
import { backdrop, isWide } from './backdrop'
import { have, LAST, MILESTONES, reached, SECRET, type Progress } from './milestones'
import NextGoal from '../shared/NextGoal.vue'
import MilestoneSheet from './MilestoneSheet.vue'
import { createScene, JOEYS, layout, slotColor, type BallView } from './scene'
import StatBoxes from './StatBoxes.vue'
import StatIcon from './StatIcon.vue'

/** Its records are kept under the title. */
const game = { id: 'bongaroo', title: 'Bongaroo', route: '/bongaroo' }
const HOW_TO = [
  'Pick a bet, and the Bongaroo lets a kangaroo out.',
  'The cup it lands in multiplies your bet. The edges pay 30x.',
  'Drop two fast and they race tied leg to leg. Only for show: each has its own bet.',
  'Up to 12 at once, or let Auto drop 25 for you.',
  'Once in a while, a golden kangaroo hops out. It only looks rich: it pays the same.',
]
const props = defineProps<{ api: RooApi; /** Jesse's cut-out photo. Without it, the board stands alone. */ jesse?: string; /** The drawing of the Shack, in the back. */ shack?: string; /** Jesse's commemorative card, for the end of the milestones. */ card?: string }>()
/** For the site's own haptics. */
const emit = defineEmits<{ feel: [kind: 'light' | 'success' | 'error'] }>()

interface Ball extends BallView {
  bet: number
  drop?: Drop
  ticket?: Ticket
  /** Which bounce it's on, and how far through it. */
  hop: number
  t: number
  partner?: Ball
  /** What it made, once it landed. */
  net?: number
}

const MAX_BALLS = 12
const AUTO_DROPS = 25
const AUTO_MS = 450
/** One kangaroo in this many is golden. Pure looks: it's picked here, and the server doesn't know. */
const GOLDEN = 40
/** Two drops this close together are partners. */
const PAIR_MS = 700

const bet = ref(BETS[0]!)
const inPlay = ref(0)
/** Automatic drops left. */
const auto = ref(0)
/** Up or down since the page opened: bets come off at the drop, winnings go on at the landing. */
const tally = ref(0)
const big = ref<{ key: number; text: string }>()
/** The last slots hit, newest first. */
const recent = ref<{ key: number; slot: number }[]>([])
const error = ref('')
const root = ref<HTMLElement>()
const bar = ref<HTMLElement>()
const panel = ref<HTMLElement>()
/** Where the header ends. */
const textTop = ref(0)
const clubOpen = ref(false)
/** Undefined if the server has no milestones. */
const progress = ref<Progress>()
const goalsOpen = ref(false)
/** The milestone that was just reached. */
const prize = ref<{ key: number; over: string; title: string; text: string }>()
/** A new header shows the rules again. */
const headers = ref(0)
const box = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()
const confetti = ref<InstanceType<typeof ConfettiLayer>>()

const club = useClub()
const best = computed(() => club?.records[game.title]?.text ?? '')
const goalsDone = computed(() => progress.value && MILESTONES.filter((goal) => have(goal, progress.value!) >= goal.need).length)
/** For the line with the one you're closest to. */
const steps = computed(() => (progress.value ? MILESTONES.map((goal) => ({ detail: goal.detail, need: goal.need, have: have(goal, progress.value!) })) : []))
const place = computed(() => (club?.data?.week.findIndex((x) => x.mine) ?? -1) + 1)
const scene = createScene(isCalm())
const sound = createSound()
let balls: Ball[] = []
let floats: { x: number; y: number; age: number; won: number; up: boolean }[] = []
let landings = 0
let frame = 0
let last = 0
let dropped = 0
let bigTimer = 0
let shouts = 0
let nextAuto = 0
let single: { ball: Ball; at: number } | undefined
/** Drops in a row that made money. */
let row = 0
let undress: (() => void) | undefined
/** Milestones reached since you came in, waiting for a quiet moment. */
let prizes: string[] = []
let prizeTimer = 0
/** Something landed that isn't counted here yet. */
let uncounted = false

/** The server knows every result before the kangaroo lands. So only ask when nothing is falling, or the answer gives it away. */
async function count() {
  uncounted = false
  const all = (p: Progress) => [...reached(p), ...(p.secret ? [SECRET.id] : [])]
  try {
    const now = await props.api.progress?.()
    if (!now) return
    if (balls.length) {
      uncounted = true
      return
    }
    if (progress.value) {
      const before = all(progress.value)
      prizes.push(...all(now).filter((id) => !before.includes(id) && !prizes.includes(id)))
    }
    progress.value = now
  } catch {
    // The next drop asks again
  }
}
function givePrize() {
  if (!prizes.length || prize.value || big.value || goalsOpen.value || clubOpen.value) return
  const found = [...MILESTONES, LAST].filter((goal) => prizes.includes(goal.id))
  const key = ++shouts
  if (found.length > 1) prize.value = { key, over: `${found.length} milestones!`, title: found.at(-1)!.title, text: `Also ${found.slice(0, -1).map((goal) => goal.title).join(', ')}. ${found.length} free Shack Packs wait in your binder` }
  else if (found[0]) prize.value = { key, over: 'Milestone!', title: found[0].title, text: 'A free Shack Pack waits in your binder' }
  else prize.value = { key, over: 'Secret mission!', title: SECRET.title, text: SECRET.detail }
  // The secret gets its own card, after the others
  prizes = found.length ? prizes.filter((id) => id === SECRET.id) : []
  confetti.value?.burst(0.5, 0.42, 220)
  sound.win(true)
  ;[523, 659, 784, 1047].forEach((f, i) => sound.tone(f, f, 0.2, 0.09, 'triangle', i * 0.09))
  emit('feel', 'success')
  clearTimeout(prizeTimer)
  prizeTimer = window.setTimeout(() => (prize.value = undefined), found.length > 1 ? 3600 : 2600)
}
let quality = 2
let pace = 16

function howTo() {
  clubOpen.value = false
  localStorage.removeItem(`nullos.games.seen.${game.id}`)
  headers.value++
}
function shout(text: string, ms = 1500) {
  big.value = { key: ++shouts, text }
  clearTimeout(bigTimer)
  bigTimer = window.setTimeout(() => (big.value = undefined), ms)
}

function toggleAuto() {
  auto.value = auto.value ? 0 : AUTO_DROPS
  nextAuto = 0
}

/** Don't spend coins for someone who isn't looking. */
function onHide() {
  if (document.hidden) auto.value = 0
}

async function drop() {
  // Not before your coins are here
  if (balls.length >= MAX_BALLS || (club && !club.data)) return
  sound.unlock()
  error.value = club?.refuse(bet.value) ?? ''
  if (error.value) {
    auto.value = 0
    return emit('feel', 'error')
  }
  const ball: Ball = { bet: bet.value, ticket: club?.play(game.title, bet.value), color: JOEYS[dropped++ % JOEYS.length]!, golden: Math.random() < 1 / GOLDEN, hop: 0, t: 0, x: 0, y: 0, squash: 0, side: 0 }
  const now = performance.now()
  if (single && now - single.at < PAIR_MS) {
    ball.partner = single.ball
    single.ball.partner = ball
    single = undefined
  } else single = { ball, at: now }
  balls.push(ball)
  tally.value -= ball.bet
  inPlay.value = balls.length
  // Glug, glug, hop
  sound.tone(190, 260, 0.07, 0.12)
  sound.tone(230, 330, 0.07, 0.12, 'sine', 0.08)
  sound.tone(300, 620, 0.12, 0.1, 'triangle', 0.16)
  emit('feel', 'light')
  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
  const ask = () => props.api.drop(id, ball.bet)
  try {
    // The same id again can't be charged twice, so one quiet retry is safe.
    ball.drop = await ask().catch(() => new Promise((done) => setTimeout(done, 400)).then(ask))
  } catch (e) {
    error.value = (e as Error).message
    auto.value = 0
    tally.value += ball.bet
    ball.ticket?.cancel()
    if (ball.partner) ball.partner.partner = undefined
    if (single?.ball === ball) single = undefined
    balls = balls.filter((b) => b !== ball)
    inPlay.value = balls.length
  }
}

function land(ball: Ball, x: number, y: number) {
  const slot = slotOf(ball.drop!.path)
  const pays = SLOTS[slot]!
  const won = ball.drop!.won
  const net = won - ball.bet
  tally.value += won
  ball.ticket?.win(won)
  ball.ticket?.done()
  ball.net = net
  scene.hitSlot(slot, x, y, net > 0)
  row = net > 0 ? row + 1 : 0
  // Both of a pair made money: whoever lands last says it
  const team = net > 0 && (ball.partner?.net ?? 0) > 0
  recent.value = [{ key: ++landings, slot }, ...recent.value].slice(0, 6)
  floats.push({ x, y: y - 26, age: 0, won, up: net > 0 })
  const [px, py] = [x / box.value!.clientWidth, y / box.value!.clientHeight]
  if (pays >= 6) {
    shout(pays >= 30 ? 'Bongaroo! 30x' : `${pays}x!`, pays >= 30 ? 2400 : 1500)
    confetti.value?.burst(px, py, pays >= 30 ? 260 : 110)
    if (pays >= 30) confetti.value?.burst(0.5, 0.3, 160)
    shake(box.value, pays >= 30 ? 16 : 9)
    sound.win(pays >= 30)
    // It hops away, higher and higher
    if (pays >= 30) for (let i = 0; i < 7; i++) sound.tone(260 * 1.19 ** i, 520 * 1.19 ** i, 0.16, 0.12, 'triangle', 0.25 + i * 0.13)
    emit('feel', 'success')
  } else if (net > 0) {
    confetti.value?.burst(px, py, team ? 60 : 18)
    // Higher with every win in a row
    const note = 660 * 1.122 ** Math.min(6, row - 1)
    sound.tone(note, note * 1.5, 0.18, 0.14)
    if (team) shout('Team win!', 1100)
    else if (row >= 3 && !auto.value) shout(`${row} in a row!`, 1000)
    emit('feel', 'success')
  } else {
    sound.tone(190, 120, 0.15, 0.12)
  }
}

function draw(now: number) {
  frame = requestAnimationFrame(draw)
  const dt = Math.min(50, Math.max(0, now - last))
  last = now
  if (auto.value && now >= nextAuto && balls.length < MAX_BALLS) {
    nextAuto = now + AUTO_MS
    auto.value--
    void drop()
  }
  const el = canvas.value
  const c = el?.getContext('2d')
  if (!el || !c) return
  const width = el.clientWidth
  const height = el.clientHeight
  // Slower phones get a coarser picture instead of a slower one
  if (dt > 0 && dt < 50) pace += (dt - pace) * 0.05
  if (pace > 24 && quality > 1.4) {
    quality = Math.max(1.4, quality - 0.3)
    pace = 16
  }
  const ratio = Math.min(quality, window.devicePixelRatio || 1)
  // On a phone the picture fills the screen, with everything else on top of it
  const wide = isWide()
  const room = { top: wide ? 16 : (bar.value?.offsetHeight ?? 0), bottom: wide ? 14 : (root.value?.offsetHeight ?? 0) - (panel.value?.offsetTop ?? 0) }
  textTop.value = room.top
  if (el.width !== Math.round(width * ratio) || el.height !== Math.round(height * ratio)) {
    el.width = Math.round(width * ratio)
    el.height = Math.round(height * ratio)
  }
  c.setTransform(ratio, 0, 0, ratio, 0, 0)

  const { mouth, spot } = layout(width, height, room)
  const landed: [Ball, number, number][] = []
  for (const ball of balls) {
    const path = ball.drop?.path
    ball.squash = Math.max(0, ball.squash - dt / 110)
    if (!path) {
      ball.x = mouth.x
      ball.y = mouth.y + Math.sin(now / 90) * 2
      continue
    }
    const count = (n: number) => path.slice(0, n).filter(Boolean).length
    if (ball.hop === 0 && ball.t === 0) {
      scene.release()
      if (ball.golden) {
        if (!big.value) shout('Golden!', 1100)
        ;[784, 988, 1175, 1568].forEach((f, i) => sound.tone(f, f, 0.16, 0.07, 'triangle', i * 0.07))
        emit('feel', 'light')
      }
    }
    const rights = count(Math.max(0, ball.hop - 1))
    const outside = Math.max(rights, ball.hop - 1 - rights)
    // Close to a big slot: slow down and let them sweat.
    const tense = ball.hop >= ROWS - 1 && outside >= ball.hop - 2 && !isCalm()
    ball.t += dt / (tense ? 330 : 150)
    while (ball.t >= 1 && ball.hop <= ROWS) {
      ball.t -= 1
      if (ball.hop < ROWS) {
        ball.side = path[ball.hop] ? 1 : -1
        scene.hitPeg(ball.hop, count(ball.hop), ball.color)
        ball.squash = 1
        sound.tick(ball.hop, 0.045)
      }
      ball.hop++
    }
    if (ball.hop > ROWS) {
      const end = spot(ROWS, slotOf(path))
      landed.push([ball, end.x, end.y])
      continue
    }
    const from = ball.hop === 0 ? mouth : spot(ball.hop - 1, count(ball.hop - 1))
    const to = spot(ball.hop, count(ball.hop))
    // Kangaroos hop higher than balls
    const bounce = ball.hop === 0 ? ball.t ** 2 : 2.7 * ball.t ** 2 - 1.7 * ball.t
    ball.x = from.x + (to.x - from.x) * ball.t
    ball.y = from.y + (to.y - from.y) * bounce
  }
  if (landed.length) {
    balls = balls.filter((b) => !landed.some(([done]) => done === b))
    inPlay.value = balls.length
    for (const [ball, x, y] of landed) land(ball, x, y)
    uncounted = true
  }
  if (!balls.length && !auto.value) {
    if (uncounted) void count()
    givePrize()
  }
  scene.draw(c, width, height, ratio, now, balls, room)

  floats = floats.filter((f) => (f.age += dt / 900) < 1)
  c.textAlign = 'center'
  c.strokeStyle = '#000'
  c.lineJoin = 'round'
  c.font = '26px tusker-7600, Impact, sans-serif'
  c.lineWidth = 6
  for (const f of floats) {
    const text = `+${f.won}`
    const x = Math.max(28, Math.min(width - 28, f.x))
    c.globalAlpha = Math.min(1, (1 - f.age) * 2)
    c.strokeText(text, x, f.y - f.age * 46)
    // Green only when the ball made a profit.
    c.fillStyle = f.up ? '#5fd0b4' : '#d5dce4'
    c.fillText(text, x, f.y - f.age * 46)
  }
  c.globalAlpha = 1
}

onMounted(() => {
  undress = backdrop('#ff9130')
  void count()
  for (const [src, use] of [[props.jesse, scene.meet], [props.shack, scene.build]] as const) {
    if (!src) continue
    const picture = new Image()
    picture.onload = () => use(picture)
    picture.src = src
  }
  frame = requestAnimationFrame(draw)
  document.addEventListener('visibilitychange', onHide)
})
onBeforeUnmount(() => {
  undress?.()
  cancelAnimationFrame(frame)
  clearTimeout(bigTimer)
  clearTimeout(prizeTimer)
  document.removeEventListener('visibilitychange', onHide)
  for (const ball of balls) ball.ticket?.leave()
  sound.close()
})
</script>

<template>
  <div
    ref="root"
    class="relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#c2571d] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
  >
    <div ref="bar" class="relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white">
      <!-- Its own row of coins makes room for the boxes -->
      <GameHeader :key="headers" class="max-lg:[&_h1]:text-white max-lg:[&_h1]:[-webkit-text-stroke:5px_#000] max-lg:[&_h1]:[paint-order:stroke_fill] [&>.h-11]:hidden" :sound="sound" :game="game" :how-to="HOW_TO">
        <slot name="header"><h1 class="py-2 text-center font-tusker-7600 text-3xl uppercase">Bongaroo</h1></slot>
      </GameHeader>
      <StatBoxes v-if="club?.data" :coins="club.coins" :best="best" :place="place" :of="club.data.week.length" :goals="progress && `${goalsDone}/${MILESTONES.length}`" @club="clubOpen = true" @goals="goalsOpen = true" />
    </div>
    <ClubSheet v-if="clubOpen && club" :club="club" @close="clubOpen = false" @how-to="howTo" />
    <MilestoneSheet v-if="goalsOpen && progress" :progress="progress" :card="card" @close="goalsOpen = false" />
    <ClubSide keys="Space to drop a kangaroo" />

    <div ref="box" class="overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black">
      <canvas ref="canvas" class="absolute inset-0 block h-full w-full" role="img" aria-label="A board full of bottle caps, with Jesse next to it. Little kangaroos hop down into the cups"></canvas>
      <div class="pointer-events-none absolute right-2 flex w-16 flex-col items-end gap-1" :style="{ top: `${textTop + 6}px` }">
        <p
          class="max-w-full rounded-full border-[3px] border-black px-2.5 font-black whitespace-nowrap tabular-nums"
          :class="[tally > 0 ? 'bg-greeny' : tally < 0 ? 'bg-reddy' : 'invisible', String(tally).length > 4 ? 'text-xs' : 'text-base']"
          aria-label="Up or down so far"
        >
          {{ tally > 0 ? `+${tally}` : tally }}
        </p>
        <TransitionGroup tag="ol" class="flex w-10 flex-col gap-1" enter-from-class="-translate-y-3 scale-50 opacity-0" enter-active-class="transition duration-200" move-class="transition duration-200" aria-label="Last drops">
          <li v-for="hit in recent.slice(0, 4)" :key="hit.key" class="rounded-lg border-2 border-black text-center text-xs font-black text-black" :style="{ background: slotColor(hit.slot) }">{{ SLOTS[hit.slot] }}x</li>
        </TransitionGroup>
      </div>
      <p v-if="big" :key="big.key" class="pointer-events-none absolute inset-x-2 top-[42%] z-30 text-center" aria-live="polite">
        <span v-pop="big.key" class="inline-block pt-[0.2em] font-tusker-7600 leading-[1.05] text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]" :class="big.text.length > 9 ? 'text-[min(3rem,13vw)] sm:text-7xl' : big.text.length > 5 ? 'text-6xl' : 'text-[7rem]'">{{ big.text }}</span>
      </p>
      <div v-if="prize" :key="prize.key" class="pointer-events-none absolute inset-x-3 top-[36%] z-30 flex justify-center" role="status">
        <div v-pop="prize.key" class="flex w-full max-w-xs items-center gap-3 rounded-2xl border-[3px] border-black bg-yellowy p-3 text-black shadow-cartoon">
          <span class="flex size-13 shrink-0 items-center justify-center rounded-full border-[3px] border-black bg-white"><StatIcon name="trophy" class="size-7" /></span>
          <span class="min-w-0 leading-tight">
            <b class="block text-xs font-black uppercase">{{ prize.over }}</b>
            <span class="block pt-[0.15em] font-tusker-7600 text-2xl leading-[1.1] uppercase">{{ prize.title }}</span>
            <span class="block text-xs font-bold">{{ prize.text }}</span>
          </span>
        </div>
      </div>
      <ConfettiLayer ref="confetti" />
    </div>

    <div ref="panel" class="relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:px-4">
      <GameError :text="error" />
      <div class="mx-auto flex w-full max-w-sm flex-col gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-2.5 max-lg:shadow-cartoon lg:gap-3 lg:py-4">
        <NextGoal :goals="steps" @open="goalsOpen = true" />
        <BetPicker v-model="bet" :bets="BETS" />
        <div class="flex h-18 gap-2">
          <button
            type="button"
            class="w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black text-black shadow-cartoon active:translate-y-0.5"
            :class="auto ? 'bg-reddy' : 'bg-white'"
            :aria-pressed="auto > 0"
            @click="toggleAuto"
          >
            <template v-if="auto"><span class="block text-2xl tabular-nums">{{ auto }}</span><span class="text-xs">Stop auto</span></template>
            <template v-else>Auto<span class="block text-xs">{{ AUTO_DROPS }} drops</span></template>
          </button>
          <button
            type="button"
            class="min-w-0 flex-1 rounded-2xl border-[3px] border-black bg-yellowy pt-[0.12em] font-tusker-7600 text-4xl leading-[1.1] text-black uppercase shadow-cartoon active:translate-y-0.5 disabled:opacity-50"
            :disabled="inPlay >= MAX_BALLS"
            data-key="Space"
            @click="drop"
          >
            Drop {{ bet }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
