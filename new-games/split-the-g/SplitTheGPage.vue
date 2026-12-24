<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { backdrop, isWide } from './backdrop'
import { shareOf, useClub } from '../../games/shared/club'
import ConfettiLayer from '../../games/shared/ConfettiLayer.vue'
import { isCalm, shake, vPop } from '../../games/shared/fx'
import ClubSheet from '../../games/shared/ClubSheet.vue'
import ClubSide from '../../games/shared/ClubSide.vue'
import GameHeader from '../../games/shared/GameHeader.vue'
import { createSound } from '../../games/shared/sound'
import { game, type DayView, type SplitTheGApi } from './game'
import { have, MILESTONES, reached, SECRET, type Progress } from './milestones'
import NextGoal from '../shared/NextGoal.vue'
import MilestoneSheet from './MilestoneSheet.vue'
import { drawPov } from './pov'
import { drawMarks, drawScene, drawTarget, HEIGHT, TARGET_Y, WIDTH } from './scene'
import { BREATH_MS, createGlass, DEPTH, endOf, MAX_TICKS, MOUTH, newGulp, shapeAt, SHAPES, START, step, TARGET, TICK_MS, TILT_STEPS, type End, type Glass } from './sim'
import { createSession } from './session'
import StatBoxes from './StatBoxes.vue'
import StatIcon from './StatIcon.vue'
import { createRealView, type RealPicture } from './view'

/** Its own id, so whoever knows the pouring version sees the new rules once. */
const GUIDE = 'split-the-g-pov'
const HOW_TO = [
  'Hold, and slide up to bring the pint to your lips and tip it. The further, the faster it runs.',
  "Let go when the black line will sit across the middle of the G, once the glass is back down. The foam doesn't count.",
  "Every day is another glass, the same for everyone. One breath, a few good swallows. You can't see the G while you drink, so feel it. Spilling is fine: only where the line ends up counts.",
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
const best = computed(() => Math.max(club?.records[game.title]?.best ?? 0, settled.value ? (result.value?.score ?? 0) : 0))
const clubOpen = ref(false)
/** Undefined if the server has no milestones. */
const progress = ref<Progress>()
const goalsOpen = ref(false)
const goalsDone = computed(() => progress.value && MILESTONES.filter((goal) => have(goal, progress.value!) >= goal.need).length)
/** For the line with the one you're closest to. */
const steps = computed(() => (progress.value ? MILESTONES.map((goal) => ({ detail: goal.detail, need: goal.need, have: have(goal, progress.value!) })) : []))
/** Days in a row with a pint, to come back for. */
const streakText = computed(() => {
  const { streak, drank } = progress.value ?? { streak: 0, drank: false }
  if (drank) return streak > 1 ? `${streak} days in a row!` : ''
  return streak ? `${streak === 1 ? 'You drank yesterday' : `${streak} days in a row`}. Drink today to make it ${streak + 1}!` : ''
})
/** What was just reached. */
const won = ref<{ key: number; over: string; title: string; text: string }>()
let wonTimers: number[] = []
/** Asked once the score is out: the answer would give it away. */
async function countGoals() {
  const all = (p: Progress) => [...reached(p), ...(p.secret ? [SECRET.id] : [])]
  try {
    const now = await props.api.progress?.()
    if (!now) return
    const before = progress.value && all(progress.value)
    progress.value = now
    if (!before) return
    const found = MILESTONES.filter((goal) => reached(now).includes(goal.id) && !before.includes(goal.id))
    const cards = []
    if (found.length > 1) cards.push({ over: `${found.length} milestones!`, title: found.at(-1)!.title, text: `Also ${found.slice(0, -1).map((goal) => goal.title).join(', ')}. ${found.length} free Shack Packs wait in your binder` })
    else if (found[0]) cards.push({ over: 'Milestone!', title: found[0].title, text: 'A free Shack Pack waits in your binder' })
    if (now.secret && !before.includes(SECRET.id)) cards.push({ over: 'Secret mission!', title: SECRET.title, text: SECRET.detail })
    // After the verdict had its moment, one at a time
    wonTimers.forEach(clearTimeout)
    wonTimers = cards.flatMap((card, i) => [
      window.setTimeout(() => {
        won.value = { key: performance.now(), ...card }
        confetti.value?.burst(0.5, 0.35, 160)
        sound.win(true)
        emit('feel', 'success')
      }, 1600 + i * 3700),
      window.setTimeout(() => (won.value = undefined), 5000 + i * 3700),
    ])
  } catch {
    // The next pint asks again
  }
}
/** The header explains the game to whoever didn't see that yet, so it has to start again. */
const headers = ref(0)
function howTo() {
  clubOpen.value = false
  localStorage.removeItem(`nullos.games.seen.${GUIDE}`)
  headers.value++
}
const lastShares = computed(() => club?.data?.jackpot?.shares.map((s) => `${s.mine ? 'You' : s.name} +${s.won}`).join(', '))

const calm = isCalm()
const sound = createSound()
const session = createSession(sound)
let doneAt = 0
let settledAt = 0
/** When the pub last lifted its glasses, and for how long. */
let toastAt = -Infinity
let toastFor = 0
const toasting = ref('')
let toastTimer = 0
function toast(text: string, loud: number, long: number) {
  toastAt = performance.now()
  toastFor = long
  session.cheer(loud)
  toasting.value = text
  clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => (toasting.value = ''), Math.min(1600, long))
}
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
/** The finger that holds the glass. A second one does nothing. */
let finger: number | undefined
const keys = new Set<string>()
/** What's drawn follows the gulp smoothly. */
let shownAngle = 0
let raise = 0
let swallows = 0
let level = 0
const breath = ref(1)
/** From 0 to 1: how much runs down your shirt now, for the drawing. */
let mess = 0
/** Why the glass went down. */
const end = ref<End>('you')
let nextSplash = 0
const ENDS: Record<End, string> = { you: 'Ahhh…', breath: 'Out of breath!', dry: 'It stopped running: one gulp only' }
let middle = 0
/** On a phone, the picture fills the screen, and the bar and the text lie on it. This is how much they cover. */
const bar = ref<HTMLElement>()
const panel = ref<HTMLElement>()
const cover = { top: 0, bottom: 0 }
const quietBar = computed(() => ['waiting', 'drinking', 'saving'].includes(state.value))
const isCard = computed(() => ['ready', 'starting', 'done', 'unsaved'].includes(state.value))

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
  if (r.score >= 99) return 'Split it!'
  if (r.score >= 95) return 'So close!'
  if (r.score >= 80) return 'Not bad'
  return r.offBy > 0 ? 'Too scared' : 'Too greedy'
})

const detail = computed(() => {
  const r = result.value
  if (!r) return ''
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
  mess = 0
  end.value = 'you'
}

async function takePint() {
  if (state.value !== 'ready' && !(state.value === 'done' && settled.value && today.value?.redo)) return
  sound.unlock()
  state.value = 'starting'
  error.value = ''
  wonTimers.forEach(clearTimeout)
  won.value = undefined
  try {
    const pint = await props.api.start(today.value?.redo ? chosen.value : undefined)
    run = { id: pint.id, glass: createGlass(pint.seed, pint.shape) }
    shape.value = run.glass.shape
    fresh()
    settled.value = false
    state.value = 'waiting'
    toast('Sláinte!', 0.35, 1500)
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
  finger = e?.pointerId
  holding.value = true
  tilt = 0
  if (state.value === 'waiting') playedTo = performance.now()
  state.value = 'drinking'
  emit('feel', 'light')
}
function slide(e: PointerEvent) {
  if (!holding.value || e.pointerId !== finger) return
  const range = reach()
  // Going back past the start moves the start, so the glass always answers right away
  thumbZero = Math.max(thumbZero, e.clientY)
  thumbZero = Math.min(thumbZero, e.clientY + range)
  tilt = ((thumbZero - e.clientY) / range) * TILT_STEPS
}
/** Without an event, whatever holds it. */
function letGo(e?: PointerEvent) {
  if (!holding.value || (e && e.pointerId !== finger)) return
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
    sound.tone(300, 120, 0.3, 0.15)
  }
  // More than you can swallow runs down your shirt: a mess, but it doesn't matter
  if (gulp.flow > MOUTH && now > nextSplash) {
    nextSplash = now + 150
    sound.tone(330, 130, 0.09, 0.07, 'triangle')
    emit('feel', 'light')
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
  const { score } = result.value!
  settled.value = true
  counted.value = score
  settledAt = performance.now()
  marksShown = 0
  void countGoals()
  if (score >= 95) {
    confetti.value?.burst(0.5, 0.5, score >= 99 ? 240 : 120)
    shake(stage.value, score >= 99 ? 14 : 7)
    sound.win(score >= 99)
    toast('', 1, 4200)
  } else if (score >= 80) {
    confetti.value?.burst(0.5, 0.5, 30)
    sound.tone(523, 784, 0.25, 0.14)
    toast('', 0.5, 2200)
  } else {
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
  const over = !isWide()
  const ease = cover.bottom ? 1 - Math.exp(-passed / 120) : 1
  cover.top += ((over ? (bar.value?.offsetHeight ?? 0) : 0) - cover.top) * ease
  cover.bottom += ((over ? (panel.value?.offsetHeight ?? 0) : 0) - cover.bottom) * ease
  /** Where the result stands. */
  const floor = height - cover.bottom * ratio
  const scale = Math.min(width / WIDTH, floor / HEIGHT)
  c.setTransform(1, 0, 0, 1, 0, 0)
  c.clearRect(0, 0, width, height)
  if (real?.lost()) {
    real = undefined
    isReal.value = false
    if (++realTry.value < 6) void nextTick(makeReal)
  }
  const shown = state.value === 'loading' ? START : level
  middle = shape.value.surfaceOf(shape.value.volumeOf(shown), shownAngle, middle || DEPTH / 2)
  const over60 = state.value === 'drinking' ? gulp.flow - MOUTH : 0
  mess += ((over60 > 0 ? Math.min(1, 0.3 + over60 / 120) : 0) - mess) * (1 - Math.exp(-passed / 70))
  const spill = mess > 0.02 ? mess : 0
  // Put down on the bar, the beer rocks for a moment. It's still by the time the score is in
  const landed = (now - doneAt) / 1000
  const rock = state.value === 'done' && !calm && landed < 1.3 ? 0.13 * Math.exp(-landed * 2.4) * Math.sin(landed * 13) * (1 - landed / 1.3) : 0
  // Quieter while you drink, so you hear your own gulps
  session.play(now, state.value === 'drinking' ? 0.4 : 1)
  const cheers = Math.min(1, Math.max(0, (now - toastAt) / 260)) * Math.min(1, Math.max(0, (toastAt + toastFor - now) / 500))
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
    top: cover.top,
    bottom: cover.bottom,
    middle: state.value === 'done' ? (level / 100) * DEPTH : middle,
    foam: state.value === 'done' ? 1.1 : gulp.foam,
    angle: shownAngle,
    raise,
    grip: raise,
    spill,
    rock,
    flow: Math.min(1, gulp.flow / MOUTH),
    drank: gulp.drank,
    lace: state.value === 'done' ? 1 : Math.min(1, gulp.drank / 50),
    // Always the same while you hold it, so the beer never changes colour. On the bar it has nearly settled
    stir: state.value === 'done' ? 0.2 : 0.5,
    dizzy: state.value === 'drinking' ? 1 - breath.value : 0,
    time: now,
    calm,
    toast: cheers,
    side: state.value === 'done' ? { size: (330 / DEPTH) * (scale / ratio) * zoom, y: floor / ratio - (HEIGHT - TARGET_Y) * (scale / ratio) } : undefined,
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
  c.setTransform(scale, 0, 0, scale, (width - WIDTH * scale) / 2, floor - HEIGHT * scale)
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
  c.setTransform(scale, 0, 0, scale, (width - WIDTH * scale) / 2, floor - HEIGHT * scale)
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
    Math.max(0, (cover.top * ratio - (floor - HEIGHT * scale)) / scale),
  )
}

let undress: (() => void) | undefined
onMounted(() => {
  undress = backdrop('#22120a')
  makeReal()
  void load()
  void countGoals()
  frame = requestAnimationFrame(draw)
  document.addEventListener('visibilitychange', onHide)
  document.addEventListener('keydown', onKey)
  document.addEventListener('keyup', onKey)
})
onBeforeUnmount(() => {
  undress?.()
  cancelAnimationFrame(frame)
  document.removeEventListener('visibilitychange', onHide)
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('keyup', onKey)
  clearTimeout(toastTimer)
  wonTimers.forEach(clearTimeout)
  sound.close()
  real?.close()
})
</script>

<template>
  <div class="relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col lg:pb-[env(safe-area-inset-bottom)] overflow-hidden select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] bg-bluey flat:bg-white">
    <div ref="bar" class="relative z-50 transition-opacity duration-300 lg:col-start-2 lg:row-start-1 lg:bg-white" :class="quietBar && 'max-lg:pointer-events-none max-lg:opacity-0'">
      <!-- Its own row of coins makes room for the boxes -->
      <GameHeader
        :key="headers"
        class="max-lg:[&_h1]:text-white [&>.h-11]:hidden"
        :sound="sound"
        :game="{ ...game, id: GUIDE }"
        :how-to="HOW_TO"
        :quiet="state !== 'ready' && !(state === 'done' && settled)"
      >
        <slot name="header"><h1 class="py-2 text-center font-tusker-7600 text-3xl uppercase">Split the G</h1></slot>
      </GameHeader>
      <StatBoxes v-if="club?.data" :pot="club.data.pot" :best="best" :place="settled ? place : 0" :poured="today?.poured ?? 0" :goals="progress && `${goalsDone}/${MILESTONES.length}`" @goals="goalsOpen = true" @club="clubOpen = true" />
    </div>
    <MilestoneSheet v-if="goalsOpen && progress" :progress="progress" @close="goalsOpen = false" />
    <ClubSheet v-if="clubOpen && club" :club="club" @close="clubOpen = false" @how-to="howTo" />
    <ClubSide keys="Hold Space, tip with ↑ and ↓, let go to stop" />

    <div
      ref="stage"
      class="touch-none overflow-hidden select-none max-lg:absolute max-lg:inset-0 lg:relative lg:min-h-0 lg:col-start-1 lg:row-span-full lg:row-start-1 lg:border-y-0 lg:border-r-[3px] lg:border-black"
      @pointerdown.prevent="hold($event)"
      @pointermove="slide"
      @pointerup="letGo"
      @pointercancel="letGo"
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
        class="pointer-events-none absolute inset-x-0 bottom-20 mx-auto lg:bottom-3 w-fit rounded-full border-[3px] border-black bg-yellowy px-4 py-1 font-black shadow-cartoon"
      >
        Hold, and slide up to drink
      </p>
      <p v-if="toasting" v-pop="toasting" class="pointer-events-none absolute inset-x-0 top-[16%] mx-auto w-fit rounded-2xl border-[3px] border-black bg-greeny px-5 pt-[0.12em] font-tusker-7600 text-4xl leading-[1.25] text-black uppercase shadow-cartoon">{{ toasting }}</p>
      <div v-if="won" :key="won.key" class="pointer-events-none absolute inset-x-3 top-[22%] z-30 flex justify-center" role="status">
        <div v-pop="won.key" class="flex w-full max-w-xs items-center gap-3 rounded-2xl border-[3px] border-black bg-yellowy p-3 text-black shadow-cartoon">
          <span class="flex size-13 shrink-0 items-center justify-center rounded-full border-[3px] border-black bg-white"><StatIcon name="trophy" class="size-7" /></span>
          <span class="min-w-0 leading-tight">
            <b class="block text-xs font-black uppercase">{{ won.over }}</b>
            <span class="block pt-[0.15em] font-tusker-7600 text-2xl leading-[1.1] uppercase">{{ won.title }}</span>
            <span class="block text-xs font-bold">{{ won.text }}</span>
          </span>
        </div>
      </div>
      <ConfettiLayer ref="confetti" />
    </div>

    <div
      ref="panel"
      class="relative z-10 flex shrink-0 items-center justify-center px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:h-72 lg:bg-white flat:h-auto flat:min-h-52 flat:pt-0 flat:pb-1"
      :class="[
        !isCard && 'max-lg:bg-linear-to-t max-lg:from-black/80 max-lg:to-transparent max-lg:pt-10 max-lg:text-white',
        quietBar && 'pointer-events-none max-lg:min-h-24',
      ]"
    >
      <div class="w-full max-w-sm" :class="isCard && 'max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-3 max-lg:shadow-cartoon'" aria-live="polite">
        <template v-if="state === 'done' && result && !settled">
          <p class="font-tusker-7600 text-6xl tabular-nums">{{ counted.toFixed(2) }}%</p>
        </template>
        <template v-else-if="state === 'done' && result">
          <h2 v-pop="headline" class="-mt-[0.2em] pt-[0.32em] font-tusker-7600 text-[1.7rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-[1.35rem]">{{ headline }} {{ result.score.toFixed(2) }}%</h2>
          <p class="text-sm font-bold">
            {{ detail }}{{ detail.endsWith('.') ? '' : '.' }}
            {{ result.shirt > 4 ? `${result.shirt} ml on your shirt.` : '' }}
            {{ place === 1 && result.score ? "You're in the lead!" : `${ordinal(place)} of ${today!.board.length} so far.` }}
            {{ prize(place - 1) ? `Worth ${prize(place - 1)} coins if it holds.` : '' }}
          </p>
          <p class="flex items-center justify-center gap-1 text-sm font-bold text-black/60 [@media(max-height:600px)]:hidden">
            <StatIcon name="trophy" class="size-4" />Best ever: {{ best.toFixed(2) }}%{{ best && result.score >= best ? ' (new!)' : '' }}
          </p>
          <p v-if="streakText" class="text-sm font-black">{{ streakText }}</p>
          <NextGoal class="mt-1 [@media(max-height:600px)]:hidden" :goals="steps" @open="goalsOpen = true" />
          <ol class="mt-2 [@media(max-height:600px)]:hidden touch-pan-y overflow-y-auto overscroll-contain rounded-xl border-[3px] border-black text-left" :class="today!.redo ? 'max-h-14 [@media(min-height:700px)]:max-h-29' : 'max-h-28 [@media(min-height:700px)]:max-h-39'">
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
                <span class="w-16 text-right tabular-nums">{{ entry.score.toFixed(2) }}%</span>
              </button>
            </li>
          </ol>
          <div v-if="today!.redo" class="mt-2 flex gap-2">
            <select :value="chosen" aria-label="Glass, for testing" class="min-h-11 w-32 max-[359px]:w-24 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-2 text-base font-black" @change="choose">
              <option v-for="(glass, i) in SHAPES" :key="glass.name" :value="i">{{ glass.name }}</option>
            </select>
          <button
            type="button"
            class="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl border-[3px] border-black bg-greeny font-black whitespace-nowrap shadow-cartoon max-[359px]:text-sm active:translate-y-0.5"
            data-key="Space"
            @click="takePint"
          >
            <StatIcon name="again" class="size-5" />Drink another
          </button>
          </div>
          <p v-else class="mt-1.5 text-sm font-bold tabular-nums">Next pint in {{ nextPint }}</p>
        </template>
        <template v-else-if="state === 'ready' || state === 'starting'">
          <h2 class="pt-[0.12em] font-tusker-7600 text-4xl leading-[1.15] uppercase">Split the G</h2>
          <p class="text-sm font-bold">{{ today?.redo ? '' : `Today's glass: ${shape.name}. ` }}Get the black line across the middle of the G, in one go. {{ club?.data ? 'The 3 closest share the jackpot at midnight.' : 'A last mouthful goes down after you stop.' }}</p>
          <label v-if="today?.redo" class="mt-2 flex items-center justify-center gap-2 text-sm font-black">
            Glass (testing)
            <select :value="chosen" :disabled="state === 'starting'" class="min-h-11 cursor-pointer rounded-2xl border-[3px] border-black bg-white px-3 text-base font-black text-black" @change="choose">
              <option v-for="(glass, i) in SHAPES" :key="glass.name" :value="i">{{ glass.name }}</option>
            </select>
          </label>
          <p v-else class="mt-1 text-sm font-bold text-black/60">
            {{ today?.poured ? `${today.poured} drank theirs today. Drink yours to see where they landed.` : 'Be the first to drink today.' }}
            </p>
          <p v-if="streakText" class="mt-1 text-sm font-black">{{ streakText }}</p>
          <NextGoal class="mt-1 [@media(max-height:600px)]:hidden" :goals="steps" @open="goalsOpen = true" />
          <p v-if="lastShares && !today?.redo" class="truncate text-sm font-bold text-black/60">Last time: {{ lastShares }}</p>
          <p v-else-if="today?.champion && !today.redo" class="truncate text-sm font-bold text-black/60">
            Yesterday's winner: {{ today.champion.name }}, {{ today.champion.score.toFixed(2) }}%
          </p>
        </template>
        <p v-else-if="state === 'loading' && !error" class="font-bold">Loading…</p>
        <p v-else-if="state === 'waiting'" class="font-bold">Your glass: {{ shape.name }}. Ready when you are.</p>
        <p v-else-if="state === 'drinking' && (holding || end === 'you')" class="font-tusker-7600 text-4xl uppercase [paint-order:stroke_fill] max-lg:[-webkit-text-stroke:6px_#000]">
          {{ breath < 0.3 ? 'Out of air…' : 'Let go to stop' }}
        </p>
        <p v-else-if="state === 'drinking' || state === 'saving'" :class="end === 'you' ? 'font-bold' : 'font-tusker-7600 text-3xl uppercase'">{{ ENDS[end] }}</p>

        <p v-if="error" role="alert" class="rounded-xl bg-white px-3 py-1 font-bold text-red-700">{{ error }}</p>

        <button
          v-if="state === 'ready' || state === 'starting'"
          type="button"
          class="mt-3 h-16 w-full rounded-2xl border-[3px] border-black flex items-center justify-center gap-2 bg-greeny font-tusker-7600 text-2xl whitespace-nowrap text-black max-[359px]:text-xl shadow-cartoon active:translate-y-0.5 disabled:opacity-60"
          :disabled="state === 'starting' || preparing"
          data-key="Space"
          @click="takePint"
        >
          <StatIcon name="play" class="size-6" /><span class="pt-[0.12em]">{{ preparing ? 'Pouring…' : "Grab today's pint" }}</span>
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
