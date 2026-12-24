<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useClub } from '../../games/shared/club'
import BetPicker from '../../games/shared/BetPicker.vue'
import ConfettiLayer from '../../games/shared/ConfettiLayer.vue'
import ClubSheet from '../../games/shared/ClubSheet.vue'
import { shake, vPop } from '../../games/shared/fx'
import GameError from '../../games/shared/GameError.vue'
import ClubSide from '../../games/shared/ClubSide.vue'
import GameHeader from '../../games/shared/GameHeader.vue'
import { createSound } from '../../games/shared/sound'
import { game, type MarketState, type Trade } from '../../games/shack-street/game'
import { BETS, FEE, OPEN_MS, RUSH_TICKS, START_PRICE, TARGETS, TICK_MS, TICKS, valueOf, worthOf, type Side } from '../../games/shack-street/rules'
import { backdrop, isWide } from './backdrop'
import type { StreetApi } from './api'
import { GOALS, priceFor } from './goals'
import { headline, nameOf, tickerOf } from './market'
import { have, LAST, MILESTONES, reached, SECRET, type Progress } from './milestones'
import MilestoneSheet from './MilestoneSheet.vue'
import { PLACES } from './places'
import { CALL_MS, honk, YELL_ODDS } from './peep'
import PeepCall from './PeepCall.vue'
import { createScene } from './scene'
import StatBoxes from './StatBoxes.vue'
import StatIcon from './StatIcon.vue'

const HOW_TO = [
  'Buy if you think the price goes up. Short if you think it goes down.',
  'Sell while your number is green. It costs 3%.',
  'A short ends by itself if the price climbs 50%.',
  'Rush hour is twice as wild, then the bell closes everything.',
]
const props = defineProps<{ api: StreetApi; /** Peep's cut-out photo: a square, his head at the top. Without it, he's only a megaphone. */ peep?: string; /** The drawing of the Shack, behind SHAK. Without it, there are only trees and the river. */ shack?: string; /** Peep's commemorative card, for the end of the milestones. */ card?: string }>()
/** For the site's own haptics. */
const emit = defineEmits<{ feel: [kind: 'light' | 'success' | 'error'] }>()

const data = ref<MarketState>()
const amount = ref(BETS[0]!)
/** Close by itself at this return, or 0 for never. */
const goal = ref(0)
const price = ref(START_PRICE)
const phase = ref<'loading' | 'open' | 'closed'>('loading')
const rush = ref(false)
/** Until the bell, or until the next day. */
const seconds = ref(0)
const busy = ref(false)
/** Ignores taps for a moment, so a double tap on "Buy" can't close it, or the other way around. */
const resting = ref(false)
const streak = ref(0)
/** A trade to make when the market opens. */
const queued = ref<Side>()
const callout = ref<{ key: number; text: string }>()
const news = ref<{ key: number; text: string; up: boolean }>()
const error = ref('')
const box = ref<HTMLElement>()
const root = ref<HTMLElement>()
const bar = ref<HTMLElement>()
const boxes = ref<HTMLElement>()
const panel = ref<HTMLElement>()
const label = ref<HTMLElement>()
/** Where the price starts: below the boxes, and higher once they're gone. */
const textTop = ref(0)
/** How much the panel covers. */
const covered = ref(0)
const clubOpen = ref(false)
/** Its own name, so everyone sees the new rules once. */
const GUIDE = 'shack-street-peep'
/** A new header shows the rules again. */
const headers = ref(0)
/** Peep is yelling. */
const yell = ref(0)
const canvas = ref<HTMLCanvasElement>()
/** Undefined if the server has no milestones. */
const progress = ref<Progress>()
const goalsOpen = ref(false)
/** The milestone that was just reached. */
const prize = ref<{ key: number; over: string; title: string; text: string }>()
const confetti = ref<InstanceType<typeof ConfettiLayer>>()

const club = useClub()
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const scene = createScene(calm)
const sound = createSound()

/** Server clock minus ours. It drifts to `target` so the chart never jumps. */
let ahead = 0
let target = 0
let bestTrip = Infinity
/** How far into the day the chart is, in ticks. */
let tick = 0
/** How many gold lines this trade broke through. */
let passed = 0
let yellTimer = 0
let yells = 0
let yellSide: Side = 'down'
/** My last good sale, to look back at a moment later. */
let sale: { at: number; price: number; side: Side; day: number } | undefined
/** Slower phones get a coarser picture instead of a slower one. */
let quality = 2
let pace = 16
let undress: (() => void) | undefined
let deepest = 1
/** Milestones reached since you came in, waiting for a quiet moment. */
let prizes: string[] = []
let prizeTimer = 0
let nextBeat = 0
let calls = 0
let calloutTimer = 0
let newsTimer = 0
let restTimer = 0
let frame = 0
let timer = 0
let last = 0
let lastLoad = 0
let loading = false
let loadFailed = false

const newest = computed(() => data.value?.prices.at(-1) ?? START_PRICE)
const holding = computed(() => data.value?.trades.find((t) => t.mine && t.closedAt === undefined))
const worthNow = (t: Trade) => t.won ?? worthOf(t.side, t.amount, t.price, newest.value)
/** What closing right now gives back. */
const worth = computed(() => (holding.value ? worthNow(holding.value) : 0))
/** Return on investment, after the fee: what closing right now makes, compared to what was put in. */
const roi = computed(() => {
  const trade = holding.value
  return trade ? `${signed(Math.round((worth.value / trade.amount - 1) * 100))}%` : ''
})
/** From 0 to 4: the hotter, the better it goes. */
const heat = computed(() => {
  const trade = holding.value
  if (!trade || worth.value <= trade.amount) return 0
  const times = worth.value / trade.amount
  return times >= 2 ? 4 : times >= 1.5 ? 3 : times >= 1.25 ? 2 : 1
})
/** All my trades of this run, from the opening bell to the closing bell: what they made or lost together, the open one included. */
const run = computed(() => {
  const mine = data.value?.trades.filter((t) => t.mine) ?? []
  return { trades: mine.length, profit: mine.reduce((sum, t) => sum + worthNow(t) - t.amount, 0) }
})
const best = computed(() => club?.records[game.title]?.text ?? '')
const place = computed(() => (club?.data?.week.findIndex((x) => x.mine) ?? -1) + 1)
const change = computed(() => Math.round((newest.value / START_PRICE - 1) * 100))
const stock = computed(() => ({ ticker: tickerOf(data.value?.day ?? 0), name: nameOf(data.value?.day ?? 0) }))
const signed = (n: number) => (n > 0 ? `+${n}` : String(n))

/** Everyone in the market: open trades first, then those that just closed. */
const traders = computed(() => {
  const d = data.value
  if (!d) return []
  const recent = d.trades.filter((t) => t.closedAt === undefined || t.closedAt > d.prices.length - 17)
  // Alone, there's nobody to show: the button already has your trade
  if (!recent.some((t) => !t.mine)) return []
  return recent.sort((a, b) => Number(a.closedAt !== undefined) - Number(b.closedAt !== undefined) || Number(b.mine) - Number(a.mine))
})

/** Today's best traders. You're always on it. */
const ranking = computed(() => {
  const totals = new Map<string, { name: string; mine: boolean; profit: number }>()
  for (const trade of data.value?.trades ?? []) {
    const name = trade.mine ? 'You' : trade.name
    const row = totals.get(name) ?? { name, mine: trade.mine, profit: 0 }
    row.profit += worthNow(trade) - trade.amount
    totals.set(name, row)
  }
  const rows = [...totals.values()].sort((a, b) => b.profit - a.profit).map((row, i) => ({ ...row, place: i + 1 }))
  return rows.filter((row) => row.place <= 3 || row.mine)
})

const goalsDone = computed(() => progress.value && MILESTONES.filter((goal) => have(goal, progress.value!) >= goal.need).length)
/** The one you're closest to, for the break between two days. */
const nextGoal = computed(() => {
  const mine = progress.value
  if (!mine) return
  const part = (goal: (typeof MILESTONES)[number]) => have(goal, mine) / goal.need
  return MILESTONES.filter((goal) => part(goal) < 1)
    .map((goal) => ({ title: goal.title, detail: goal.detail, part: part(goal) }))
    .sort((a, b) => b.part - a.part)[0]
})
async function count() {
  const all = (p: Progress) => [...reached(p), ...(p.secret ? [SECRET.id] : [])]
  try {
    const now = await props.api.progress?.()
    if (!now) return
    if (progress.value) {
      const before = all(progress.value)
      prizes.push(...all(now).filter((id) => !before.includes(id) && !prizes.includes(id)))
    }
    progress.value = now
  } catch {
    // The next trade asks again
  }
}
function givePrize() {
  // Between trades, and once the sale had its moment
  if (!prizes.length || prize.value || callout.value || yell.value || holding.value || goalsOpen.value || clubOpen.value) return
  const found = [...MILESTONES, LAST].filter((goal) => prizes.includes(goal.id))
  const key = ++calls
  if (found.length > 1) prize.value = { key, over: `${found.length} milestones!`, title: found.at(-1)!.title, text: `Also ${found.slice(0, -1).map((goal) => goal.title).join(', ')}. ${found.length} free Shack Packs wait in your binder` }
  else if (found[0]) prize.value = { key, over: 'Milestone!', title: found[0].title, text: found[0].id === LAST.id ? 'His card waits in your binder' : 'A free Shack Pack waits in your binder' }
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

function shout(text: string) {
  callout.value = { key: ++calls, text }
  clearTimeout(calloutTimer)
  calloutTimer = window.setTimeout(() => (callout.value = undefined), 1400)
}
/** Now and then, Peep yells at BK to do what you just did. Pure luck: it says nothing about the price. */
function peepYells(side: Side) {
  if (yell.value || Math.random() >= YELL_ODDS) return
  yell.value = ++yells
  yellSide = side
  callout.value = undefined
  honk(sound, side)
  emit('feel', 'success')
  clearTimeout(yellTimer)
  yellTimer = window.setTimeout(() => (yell.value = 0), CALL_MS)
}
function howTo() {
  clubOpen.value = false
  localStorage.removeItem(`nullos.games.seen.${GUIDE}`)
  headers.value++
}
function rest() {
  resting.value = true
  clearTimeout(restTimer)
  restTimer = window.setTimeout(() => (resting.value = false), 600)
}

function closed(trade: Trade) {
  const profit = trade.won! - trade.amount
  void club?.refresh()
  void count()
  rest()
  sound.hush()
  if (profit > 0) {
    streak.value++
    const times = trade.won! / trade.amount
    shout(deepest < 0.75 ? `Diamond hands! +${profit}` : streak.value > 2 ? `${streak.value} in a row! +${profit}` : `Sold! +${profit}`)
    scene.pay(Math.min(26, 7 + Math.round((times - 1) * 26)))
    confetti.value?.burst(0.5, 0.4, Math.min(320, 40 + times * 60))
    if (times >= 1.5) shake(box.value, 14)
    sound.win(times >= 1.4)
    // The coins land one after the other
    for (let i = 0; i < 8; i++) sound.tone(1250 + i * 60, 1500 + i * 60, 0.05, 0.05, 'triangle', 0.6 + i * 0.05)
    emit('feel', 'success')
    if (trade.closedAt! < TICKS - 8) sale = { at: trade.closedAt!, price: trade.closedPrice!, side: trade.side, day: data.value!.day }
    return
  }
  streak.value = 0
  if (trade.forced) {
    shout(trade.side === 'down' ? 'Short squeezed!' : 'Wiped out!')
    shake(box.value, 16)
    sound.lose()
    emit('feel', 'error')
  } else {
    sound.tone(300, 140, 0.35, 0.12)
    emit('feel', 'light')
  }
}

function receive(state: MarketState, sent: number) {
  const before = data.value
  // Answers can overtake each other: never go back in time.
  if (before && state.serverNow < before.serverNow) return
  const got = performance.now()
  bestTrip *= 1.02
  // The fastest answer has the most trustworthy clock.
  if (got - sent <= bestTrip) {
    bestTrip = got - sent
    target = state.serverNow - (sent + got) / 2
    if (!before || Math.abs(target - ahead) > 1000) ahead = target
  }
  const last = holding.value
  const fresh = before?.day !== state.day
  if (fresh) {
    price.value = before ? START_PRICE : state.prices.at(-1)!
    news.value = undefined
    error.value = ''
    sale = undefined
    scene.reset()
    // Also how the secret mission is found: only once the day is over
    if (before) void count()
  }
  data.value = state

  const all = [...state.yesterday, ...state.trades]
  const latest = state.prices.length - 1
  if (before && !fresh && !document.hidden) {
    for (let at = Math.max(before.prices.length, latest - 3); at <= latest; at++) {
      const ratio = state.prices[at]! / state.prices[at - 1]!
      if (ratio > 1.2 || ratio < 0.8) breaking(at, ratio > 1)
      else if (at === latest) sound.tone(ratio > 1 ? 620 : 380, ratio > 1 ? 760 : 310, 0.06, holding.value ? 0.07 : 0.03)
    }
  }
  const trade = holding.value
  if (trade && trade.id !== last?.id) {
    passed = GOALS.filter((m) => worth.value / trade.amount >= m.at).length
    deepest = 1
    sale = undefined
  }
  const over = last && all.find((t) => t.id === last.id && t.closedAt !== undefined)
  if (over) closed(over)
  // Looking back at a good sale. Only ever the good news
  if (sale && !holding.value && latest >= sale.at + 7) {
    const move = Math.round((state.prices[latest]! / sale.price - 1) * 100)
    if (sale.side === 'up' ? move <= -8 : move >= 8) {
      shout(`Good call! It ${move < 0 ? 'fell' : 'rose'} ${Math.abs(move)}% since`)
      sound.win()
    }
    sale = undefined
  }
}

function breaking(at: number, up: boolean) {
  news.value = { key: at, text: headline(data.value!.day, at, up), up }
  clearTimeout(newsTimer)
  newsTimer = window.setTimeout(() => (news.value = undefined), 3200)
  const good = holding.value && (holding.value.side === 'up') === up
  shake(box.value, holding.value ? 14 : 5)
  scene.jolt(up)
  if (up) [523, 659, 784].forEach((f, i) => sound.tone(f, f * 1.2, 0.14, 0.12, 'square', i * 0.06))
  else sound.tone(420, 60, 0.5, 0.2, 'sawtooth')
  if (holding.value) emit('feel', good ? 'success' : 'error')
}

async function load() {
  if (loading || document.hidden) return
  loading = true
  lastLoad = performance.now()
  try {
    const sent = performance.now()
    receive(await props.api.state(), sent)
    if (loadFailed) error.value = ''
    loadFailed = false
  } catch (e) {
    loadFailed = true
    error.value = (e as Error).message
  } finally {
    loading = false
  }
}

async function act(call: () => Promise<MarketState>) {
  if (busy.value || resting.value || !data.value) return
  sound.unlock()
  busy.value = true
  error.value = ''
  loadFailed = false
  emit('feel', 'light')
  const before = holding.value
  try {
    const sent = performance.now()
    receive(await call(), sent)
  } catch (e) {
    // The market may have closed it first: only complain if nothing changed.
    await load()
    if (holding.value?.id === before?.id) error.value = (e as Error).message
  } finally {
    busy.value = false
    void club?.refresh()
  }
}

async function open(side: Side) {
  error.value = club?.refuse(amount.value) ?? ''
  if (error.value) return emit('feel', 'error')
  await act(() => props.api.open(side, amount.value, goal.value || undefined))
  if (!holding.value) return
  rest()
  if (side === 'up') sound.tone(300, 900, 0.18, 0.14)
  else sound.tone(700, 240, 0.18, 0.14)
  peepYells(side)
}
function queue(side: Side) {
  sound.unlock()
  error.value = queued.value === side ? '' : (club?.refuse(amount.value) ?? '')
  if (error.value) return emit('feel', 'error')
  queued.value = queued.value === side ? undefined : side
  sound.tone(330, queued.value ? 620 : 220, 0.1)
  emit('feel', 'light')
}
function close() {
  const trade = holding.value
  if (trade && phase.value === 'open') void act(() => props.api.close(trade.id))
}

function advance(now: number, dt: number) {
  givePrize()
  const d = data.value
  if (!d) return
  ahead += (target - ahead) * (1 - Math.exp(-dt / 400))
  const time = now + ahead
  const isOpen = time >= d.openAt && time < d.closeAt
  if (phase.value === 'open' && !isOpen) {
    // The closing bell
    for (const delay of [0, 0.22, 0.44]) sound.tone(1300, 1250, 0.5, 0.12, 'triangle', delay)
    sound.hush()
    rest()
  }
  phase.value = isOpen ? 'open' : 'closed'
  tick = Math.min(TICKS, Math.max(d.prices.length - 1, (time - d.openAt) / TICK_MS))
  price.value += (newest.value - price.value) * (1 - Math.exp(-dt / 110))
  const left = Math.max(0, Math.ceil(((isOpen ? d.closeAt : d.nextAt) - time) / 1000))
  if (isOpen && left !== seconds.value && left <= 5) sound.tone(660, 660, 0.09, 0.12)
  seconds.value = left
  const rushing = isOpen && tick > TICKS - RUSH_TICKS
  if (rushing && !rush.value) {
    shout('Rush hour!')
    ;[440, 554, 659, 880].forEach((f, i) => sound.tone(f, f, 0.14, 0.12, 'square', i * 0.08))
  }
  rush.value = rushing
  if (isOpen && queued.value && !busy.value && !resting.value) {
    const side = queued.value
    queued.value = undefined
    if (!holding.value) void open(side)
  }
  if (!isOpen) return

  const trade = holding.value
  if (!trade) return
  const value = valueOf(trade.side, trade.price, price.value)
  const times = value * (1 - FEE)
  deepest = Math.min(deepest, value)
  sound.hum(150 * Math.min(4, Math.max(0.5, value)), 0.035)
  const next = GOALS[passed]
  if (next && times >= next.at) {
    // A chord, higher at every line
    const note = 440 * 1.122 ** passed++
    ;[1, 1.26, 1.5, 2].forEach((x, i) => sound.tone(note * x, note * x, 0.32, 0.08, 'triangle', i * 0.045))
    scene.smash(passed > 1)
    shake(box.value, 6)
    // One voice at a time
    if (!yell.value) shout(next.shout)
    emit('feel', 'success')
  }
  // Close to losing it all, or far ahead
  const danger = trade.side === 'down' ? price.value / trade.price > 1.3 : value < 0.4
  if ((rush.value || value > 1.4 || danger) && now > nextBeat) {
    nextBeat = now + (danger ? 420 : 750)
    sound.heartbeat()
    emit('feel', 'light')
  }
}

function draw(now: number) {
  frame = requestAnimationFrame(draw)
  const dt = Math.min(100, Math.max(0, now - last))
  last = now
  advance(now, dt)
  const el = canvas.value
  const c = el?.getContext('2d')
  if (!el || !c) return
  if (dt > 0 && dt < 100) pace += (dt - pace) * 0.05
  if (pace > 24 && quality > 1.4) {
    quality = Math.max(1.4, quality - 0.3)
    pace = 16
  }
  const ratio = Math.min(quality, window.devicePixelRatio || 1)
  const width = Math.round(el.clientWidth * ratio)
  const height = Math.round(el.clientHeight * ratio)
  if (el.width !== width || el.height !== height) {
    el.width = width
    el.height = height
  }
  c.setTransform(ratio, 0, 0, ratio, 0, 0)
  // On a phone the picture fills the screen, with everything else on top of it
  const wide = isWide()
  const head = wide ? 14 : (bar.value?.offsetHeight ?? 0) - (boxes.value?.offsetHeight ?? 0) + 2
  textTop.value = wide || holding.value ? head : (bar.value?.offsetHeight ?? 0)
  covered.value = wide ? 0 : (root.value?.offsetHeight ?? 0) - (panel.value?.offsetTop ?? 0)
  const trade = holding.value
  const next = trade && GOALS[passed]
  const goalAt = next && priceFor(trade.side, trade.price, next.at)
  scene.draw(c, el.clientWidth, el.clientHeight, ratio, dt, {
    ticker: stock.value.ticker,
    prices: data.value?.prices ?? [],
    tick,
    price: price.value,
    trades: data.value?.trades ?? [],
    mine: trade,
    roi: roi.value,
    goal: goalAt ? { price: goalAt, text: next!.text } : undefined,
    rush: rush.value,
    open: phase.value === 'open',
    time: now,
    top: head + (label.value?.offsetHeight ?? 60),
    bottom: covered.value,
  }, wide ? { x: el.clientWidth + 60, y: 90 } : { x: el.clientWidth * 0.17, y: head + 28 })
}

function poll() {
  const d = data.value
  const newDay = d && performance.now() + ahead >= d.nextAt
  if (performance.now() - lastLoad >= (newDay ? 200 : phase.value === 'closed' ? 1000 : 350)) void load()
}

function onVisibility() {
  if (document.hidden) {
    sound.hush()
    // Don't trade for someone who isn't looking.
    queued.value = undefined
  } else void load()
}

/** Safari's bars take the colour of the sky. */
function dressPage() {
  undress?.()
  undress = backdrop(PLACES[stock.value.ticker]!.sky[0])
}
watch(() => stock.value.ticker, dressPage)
onMounted(() => {
  dressPage()
  if (props.shack) {
    const picture = new Image()
    picture.onload = () => scene.build(picture)
    picture.src = props.shack
  }
  if (props.peep) {
    // Ready for his first yell
    new Image().src = props.peep
  }
  void load()
  void count()
  frame = requestAnimationFrame(draw)
  timer = window.setInterval(poll, 60)
  document.addEventListener('visibilitychange', onVisibility)
})
onBeforeUnmount(() => {
  undress?.()
  cancelAnimationFrame(frame)
  clearInterval(timer)
  for (const t of [calloutTimer, newsTimer, restTimer, yellTimer, prizeTimer]) clearTimeout(t)
  document.removeEventListener('visibilitychange', onVisibility)
  sound.close()
})
</script>

<template>
  <div
    ref="root"
    class="relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#12082f] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
  >
    <div ref="bar" class="relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white">
      <!-- Its own row of coins makes room for the boxes -->
      <GameHeader :key="headers" class="max-lg:[&_h1]:text-white [&>.h-11]:hidden" :sound="sound" :game="{ ...game, id: GUIDE }" :how-to="HOW_TO" :quiet="!!holding">
        <slot name="header"><h1 class="py-2 text-center font-tusker-7600 text-3xl uppercase">Shack Street</h1></slot>
      </GameHeader>
      <!-- On a phone, they make room for the chart while you hold -->
      <div ref="boxes" class="transition-opacity duration-300" :class="holding && 'max-lg:pointer-events-none max-lg:opacity-0'">
        <StatBoxes v-if="club?.data" :coins="club.coins" :best="best" :place="place" :of="club.data.week.length" :goals="progress && `${goalsDone}/${MILESTONES.length}`" @club="clubOpen = true" @goals="goalsOpen = true" />
      </div>
    </div>
    <ClubSheet v-if="clubOpen && club" :club="club" @close="clubOpen = false" @how-to="howTo" />
    <MilestoneSheet v-if="goalsOpen && progress" :progress="progress" :card="card" @close="goalsOpen = false" />
    <ClubSide keys="↑ to buy, ↓ to short, Space to close" />

    <div ref="box" class="overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black">
      <canvas ref="canvas" class="absolute inset-0 block h-full w-full" role="img" aria-label="Price chart, with a bull on the tip of the line while it climbs, and a bear while it falls"></canvas>
      <div v-if="data" ref="label" class="pointer-events-none absolute inset-x-0 text-center text-white transition-[top] duration-300" :style="{ top: `${textTop}px` }">
        <p class="text-xs font-bold text-white/80 max-lg:[@media(max-height:600px)]:hidden">{{ stock.name }}</p>
        <p data-price class="pt-[0.12em] font-tusker-7600 text-4xl leading-[1.15] tabular-nums [-webkit-text-stroke:6px_#000] [paint-order:stroke_fill] lg:text-6xl">
          {{ stock.ticker }} {{ price.toFixed(1) }}
        </p>
        <p class="flex justify-center gap-1.5 text-sm font-black tabular-nums">
          <span class="min-w-14 rounded-full px-2 text-black" :class="change > 0 ? 'bg-greeny' : change < 0 ? 'bg-reddy' : 'bg-white'" aria-label="Change today">{{ signed(change) }}%</span>
          <span v-if="phase === 'open'" v-pop="rush ? seconds : 0" class="relative overflow-hidden rounded-full px-2.5" :class="rush ? 'bg-reddy text-black' : 'bg-white/20'">
            <span class="absolute inset-0 origin-left bg-white/25" :style="{ transform: `scaleX(${(seconds * 1000) / OPEN_MS})`, transition: 'transform 1s linear' }"></span>
            <span class="relative">{{ rush ? `Rush hour! ${seconds}` : `Closes in ${seconds}` }}</span>
          </span>
        </p>
        <p v-if="run.trades" class="mt-1.5" role="status">
          <span
            v-pop="run.trades"
            data-run
            class="inline-block rounded-full border-[3px] border-black px-3 text-base leading-[1.45] font-black text-black tabular-nums"
            :class="run.profit > 0 ? 'bg-greeny' : run.profit < 0 ? 'bg-reddy' : 'bg-white'"
            >Your run {{ signed(run.profit) }}<span class="font-bold opacity-70"> · {{ run.trades }} {{ run.trades === 1 ? 'trade' : 'trades' }}</span></span
          >
        </p>
        <p v-if="news && phase === 'open'" :key="news.key" v-pop="news.key" class="mx-auto mt-1.5 w-fit max-w-[94%] rounded-xl px-3 py-1 text-sm leading-tight font-black text-black" :class="news.up ? 'bg-greeny' : 'bg-reddy'" aria-live="polite">
          {{ news.text }}!
        </p>
      </div>
      <p v-if="callout" :key="callout.key" class="pointer-events-none absolute inset-x-2 top-[47%] z-20 text-center" aria-live="polite">
        <span
          v-pop="callout.key"
          class="inline-block pt-[0.25em] font-tusker-7600 leading-[1.1] text-yellowy uppercase [-webkit-text-stroke:9px_#000] [paint-order:stroke_fill]"
          :class="callout.text.length > 16 ? 'text-3xl' : 'text-5xl'"
          >{{ callout.text }}</span
        >
      </p>
      <!-- Down to just behind the panel, so he comes up from behind it -->
      <div class="pointer-events-none absolute inset-x-0 z-10 overflow-hidden" :style="{ top: `${textTop + 40}px`, bottom: `${Math.max(0, covered - 16)}px` }">
        <PeepCall v-if="yell" :key="yell" :side="yellSide" :photo="peep" />
      </div>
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
      <div v-if="phase === 'closed' && data && !yell && !prize" class="absolute inset-x-3 flex items-center justify-center" :style="{ top: `${textTop + (label?.offsetHeight ?? 70) + 4}px`, bottom: `${covered + 8}px` }">
        <div class="max-h-full w-full max-w-xs overflow-hidden rounded-2xl border-[3px] border-black bg-white p-3 text-center shadow-cartoon">
          <h2 class="pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] uppercase">Closing bell!</h2>
          <ol class="mt-1 space-y-1">
            <li v-for="row in ranking" :key="row.name" class="flex justify-between rounded-lg px-2.5 py-0.5 text-sm font-black" :class="row.mine ? 'bg-yellowy' : 'bg-black/5'">
              <span class="truncate">{{ row.place }}. {{ row.name }}</span>
              <span class="tabular-nums" :class="row.profit > 0 ? 'text-emerald-700' : 'text-red-700'">{{ signed(row.profit) }}</span>
            </li>
            <li v-if="!ranking.length" class="text-sm font-bold">Nobody traded today.</li>
          </ol>
          <p v-if="nextGoal" class="mt-2 border-t-2 border-black/10 pt-1.5 text-left text-xs leading-tight font-bold">
            <b class="font-black">Next: {{ nextGoal.title }}.</b> {{ nextGoal.detail }}
            <span class="mt-1 block h-2 overflow-hidden rounded-full bg-black/10" aria-hidden="true"><span class="block h-full origin-left rounded-full bg-greeny" :style="{ transform: `scaleX(${nextGoal.part})` }"></span></span>
          </p>
        </div>
      </div>
    </div>

    <div ref="panel" class="relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:px-4">
      <GameError :text="error" />
      <ul v-if="traders.length" class="flex gap-1.5 overflow-x-auto pb-2 max-lg:absolute max-lg:inset-x-3 max-lg:bottom-full" aria-label="Who's in">
        <li
          v-for="trade in traders"
          :key="trade.id"
          class="shrink-0 rounded-xl px-2 py-0.5 text-center text-xs leading-tight font-bold tabular-nums"
          :class="[worthNow(trade) > trade.amount ? 'bg-greeny' : 'bg-reddy', trade.closedAt !== undefined && 'opacity-50']"
        >
          {{ trade.mine ? 'You' : trade.name }}<br />
          {{ trade.side === 'up' ? '▲' : '▼' }} {{ signed(worthNow(trade) - trade.amount) }}
        </li>
      </ul>
      <!-- Always the same height, so no button moves under a thumb -->
      <div
        class="mx-auto flex h-46 w-full max-w-sm flex-col justify-center gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:p-2.5 lg:h-52 flat:h-48"
        :class="holding && phase === 'open' ? 'max-lg:border-transparent' : 'max-lg:border-black max-lg:bg-white max-lg:shadow-cartoon'"
      >
        <button
          v-if="holding && phase === 'open'"
          type="button"
          class="min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon transition-colors duration-300 active:translate-y-0.5"
          :class="['bg-reddy', 'bg-greeny', 'bg-yellowy', 'bg-orangey', 'bg-pinky'][heat]"
          :disabled="busy || resting"
          data-key="Space"
          @pointerdown.prevent="close"
          @click="close"
        >
          <span class="block pt-[0.12em] text-2xl leading-[1.15]">{{ busy ? 'Selling…' : holding.side === 'up' ? 'Sell for' : 'Close short for' }}</span>
          <span v-pop="heat" class="-mt-[0.2em] flex items-center justify-center gap-2 pt-[0.32em] text-6xl leading-[1.1] tabular-nums"><StatIcon name="coin" class="size-11" />{{ worth }}</span>
          <span class="block text-lg leading-tight tabular-nums"><span data-roi>{{ roi }}</span> on {{ holding.amount }}{{ holding.target ? ` · Auto +${holding.target}%` : '' }}</span>
        </button>
        <template v-else-if="data">
          <p class="leading-tight font-bold">{{ phase === 'closed' ? `Opens in ${seconds}. Get in early?` : 'Will it go up or down?' }}</p>
          <BetPicker
            v-model="amount"
            v-model:auto="goal"
            :bets="BETS"
            :disabled="busy"
            :autos="TARGETS"
            :auto-text="(x) => `+${x}%`"
            auto-label="Close by itself at"
            @update:auto="emit('feel', 'light')"
          />
          <div class="grid h-18 shrink-0 grid-cols-2 gap-2">
            <button
              v-for="way in [
                { side: 'up', name: 'Buy', hint: 'Wins if it goes up', color: 'bg-greeny' },
                { side: 'down', name: 'Short', hint: 'Wins if it goes down', color: 'bg-reddy' },
              ] as const"
              :key="way.side"
              type="button"
              class="rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50"
              :class="[way.color, queued && queued !== way.side && 'opacity-40']"
              :aria-pressed="queued === way.side"
              :disabled="phase === 'open' && (busy || resting)"
              :data-key="way.side === 'up' ? 'ArrowUp' : 'ArrowDown'"
              @click="phase === 'open' ? open(way.side) : queue(way.side)"
            >
              <span class="block pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] whitespace-nowrap uppercase max-[359px]:text-2xl flat:text-2xl">{{ way.name }} {{ way.side === 'up' ? '▲' : '▼' }}</span>
              <span class="block text-xs leading-tight font-bold max-[359px]:text-[0.68rem]">{{ queued === way.side ? `In for ${amount}! Tap to cancel` : way.hint }}</span>
            </button>
          </div>
        </template>
        <p v-else-if="!error" class="font-bold">Loading…</p>
      </div>
    </div>
  </div>
</template>
