<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useClub } from '../../games/shared/club'
import BetPicker from '../../games/shared/BetPicker.vue'
import { vPop } from '../../games/shared/fx'
import GameError from '../../games/shared/GameError.vue'
import ClubSheet from '../../games/shared/ClubSheet.vue'
import ClubSide from '../../games/shared/ClubSide.vue'
import GameHeader from '../../games/shared/GameHeader.vue'
import { createSound } from '../../games/shared/sound'
import { backdrop, isWide } from './backdrop'
import CrewSheet from './CrewSheet.vue'
import NextGoal from '../shared/NextGoal.vue'
import { GOALS, have, LAST, reached, SECRET } from './goals'
import MilestoneSheet from './MilestoneSheet.vue'
import { game, type CrashApi, type CrashState, type CrewState } from './game'
import { fall, startDrop, windAt, type Drop } from './landing'
import { BET_MS, BETS, bonusOf, CHEER_MS, CHEERS, climbAt, FIREWORKS, FRIENDS, GATES, MAX, multiplierAt, PUMPS, sameGate, spotAt, timeTo, TOUCH } from './rules'
import { createScene } from './scene'
import StatBoxes from './StatBoxes.vue'
import StatIcon from './StatIcon.vue'

const HOW_TO = [
  'Bet before takeoff. Everyone rides the same flight.',
  'The higher Brand flies, the more your bet is worth. The Moon is at 50x.',
  'Bail out before his rocket blows up, or lose your bet.',
]
const EXTRAS = {
  pump: 'Before takeoff, tap the rocket to pump it up.',
  land: 'Once you’re out, steer your parachute into the spa.',
  meet: 'Still aboard? Tap the friends you fly past.',
}
const props = defineProps<{ api: CrashApi; /** The cut-out photo of his Nullos 22 card. Without it, he's drawn. */ brand?: string; /** The friends in the spa, in the order of `BATHERS` in `scene.ts`. */ spa?: string[]; /** The photos of the friends in the sky, by their id in `FRIENDS`. */ crew?: Record<string, string>; /** The site has the milestones of `goals.ts`. Without it, the game never mentions them. */ milestones?: boolean; /** Brand's commemorative card, for the end of the milestones. */ card?: string }>()
/** For the site's own haptics. */
const emit = defineEmits<{ feel: [kind: 'light' | 'success' | 'error'] }>()

/** Only the highest gates say something: the picture shows the rest. */
const CALLS: Record<number, string> = { 10: 'Space station!', 40: 'Almost there!' }

const data = ref<CrashState>()
const phase = ref<'loading' | 'betting' | 'flying' | 'crashed'>('loading')
const amount = ref(BETS[0]!)
/** The big number: the same on every phone. */
const shown = ref(1)
const seconds = ref(0)
const counted = ref(0)
const pulse = ref(0)
const busy = ref(false)
/** You asked to bail out. */
const leaving = ref(false)
/** A bet waiting for the next flight. */
const queued = ref(0)
/** Ignores taps for a moment, so a frantic "Cash out" can't place the next bet. */
const resting = ref(false)
/** On a phone, one button opens the three emojis. */
const cheering = ref(false)
/** Emojis on their way up. */
const floats = ref<{ key: number; emoji: string; name: string; left: number }[]>([])
const callout = ref<{ key: number; text: string }>()
const error = ref('')
const canvas = ref<HTMLCanvasElement>()
const root = ref<HTMLElement>()
const bar = ref<HTMLElement>()
const boxes = ref<HTMLElement>()
const riders = ref<HTMLElement>()
/** Where the countdown and the number start: below the bar, and higher once the boxes are gone. */
const textTop = ref(0)
const clubOpen = ref(false)
/** Its own name, so everyone sees the new rules once. */
const GUIDE = 'nullo-crash-air'
/** A new header shows the rules again. */
const headers = ref(0)

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const club = useClub()
const scene = createScene(calm)
const sound = createSound()

/** Which minigames the server knows. */
const can = { pump: !!props.api.pump, land: !!props.api.land && !!props.api.crew, meet: !!props.api.meet && !!props.api.crew }
const howToPlay = [...HOW_TO, ...(['pump', 'land', 'meet'] as const).filter((x) => can[x]).map((x) => EXTRAS[x])]
const crew = ref<CrewState>()
const crewOpen = ref(false)
const met = computed(() => FRIENDS.filter((f) => crew.value?.met[f.id]).length)
const progress = computed(() => ({ best: club?.records[game.title]?.best ?? 0, met: met.value, secret: !!crew.value?.secret }))
/** Milestones reached since you came in, waiting for a quiet moment. */
let prizes: string[] = []
/** The one that's on screen. */
const prize = ref<{ key: number; over: string; title: string; text: string }>()
let prizeTimer = 0
const goalsOpen = ref(false)
/** Without friends to meet, their milestones stay out. */
const GOALS_HERE = GOALS.filter((goal) => can.meet || goal.of === 'best')
const steps = computed(() => (props.milestones && club?.data ? GOALS_HERE.map((goal) => ({ detail: goal.detail, need: goal.need, have: have(goal, progress.value) })) : []))
const goalsDone = computed(() => steps.value.filter((goal) => goal.have >= goal.need).length)
/** What was reached before. Unknown until both the records and the crew are here. */
let known: string[] | undefined
watch(
  () => (club?.data && crew.value ? [...reached(progress.value), ...(progress.value.secret ? [SECRET.id] : [])] : undefined),
  (now) => {
    if (!now) return
    prizes.push(...(known ? now.filter((id) => !known!.includes(id)) : []))
    known = now
  },
)
function tellNews() {
  // Not right after the flight: that moment belongs to the bang, or to the Moon. And it has to be gone before takeoff, or it waits for the next one
  if (!props.milestones || !prizes.length || prize.value || landing.value || callout.value || goalsOpen.value || crewOpen.value || clubOpen.value || phase.value !== 'betting' || seconds.value < 4) return
  const found = [...GOALS, LAST].filter((goal) => prizes.includes(goal.id))
  const key = performance.now()
  if (found.length > 1) prize.value = { key, over: `${found.length} milestones!`, title: found.at(-1)!.title, text: `Also ${found.slice(0, -1).map((goal) => goal.title).join(', ')}. ${found.length} free Shack Packs wait in your binder` }
  else if (found[0]) prize.value = { key, over: 'Milestone!', title: found[0].title, text: 'A free Shack Pack waits in your binder' }
  else prize.value = { key, over: 'Secret mission!', title: SECRET.title, text: SECRET.detail }
  // The secret gets its own card, after the others
  prizes = found.length ? prizes.filter((id) => id === SECRET.id) : []
  clearTimeout(prizeTimer)
  prizeTimer = window.setTimeout(() => (prize.value = undefined), found.length > 1 ? 2900 : 2600)
  sound.win(true)
  emit('feel', 'success')
}
/** Your own taps show right away, before the server counted them. */
const fuel = ref(0)
let pumps = 0
let sending = false
let pumpedAt = 0
let fullRound = 0
/** Only while testing: where the rocket blows up. Empty is random. */
const goal = ref<number | ''>('')
/** Only while testing: play like on the real site, without these buttons, until the page is reloaded. */
const asReal = ref(false)
function playReal() {
  asReal.value = true
  shout('Reload the page to test again', 2500)
  leaveByItself()
}
/** The server waits for a launch while testing, so this asks for one as soon as a round opens. */
function leaveByItself() {
  if (!asReal.value || !data.value?.held) return
  const sent = performance.now()
  void props.api.launch(undefined, true).then((state) => receive(state, sent)).catch(() => {})
}
/** Your way down. */
const landing = ref(false)
let drop: (Drop & { round: number; height: number; rest: number; sent: boolean }) | undefined
let steer = 0
let grip: { id: number; x: number } | undefined
const keys = { left: false, right: false }
const tapped = new Set<string>()

/** Server clock minus ours. It drifts to `target` so the climb never jumps. */
let ahead = 0
let target = 0
let bestTrip = Infinity
let climb = 0
let passed = 0
let fellAt = 0
let shownAtFall = 1
let wonAt = 0
let wonRound = 0
let nextBeat = 0
/** Your record when you took off, for the gold gate. 0 is none. */
let record = 0
let beaten = false
/** The last whole number of times your bet that you heard. */
let counting = 1
let countedAt = 0
let lastSecond = 0
let restTimer = 0
let callTimer = 0
let calls = 0
let floated = 0
let cheeredAt = -Infinity
let lastCheer: number | undefined
let last = 0
let frame = 0
let timer = 0
let loading = false
let lastLoad = 0
let loadFailed = false
/** Slower phones get a coarser picture instead of a slower one. */
let quality = 2
let pace = 16

const mine = computed(() => data.value?.players.find((p) => p.mine))
/** You first, so you never have to look for yourself. Alone, there's nobody to show: the panel already has your bet. */
const aboard = computed(() => (data.value?.players.some((p) => !p.mine) ? [...data.value.players].sort((a, b) => Number(b.mine) - Number(a.mine)) : []))
const riding = computed(() => phase.value === 'flying' && !!mine.value && mine.value.cashedAt === undefined)

const aloft = computed(() => phase.value === 'flying' || phase.value === 'crashed')
/** All the way to the Moon: that's not a crash. */
const made = computed(() => data.value?.crashedAt === MAX)
const best = computed(() => club?.records[game.title]?.text ?? '')
const place = computed(() => (club?.data?.week.findIndex((x) => x.mine) ?? -1) + 1)

/** White in the air: there, only the button changes colour. */
const badge = computed(() => (phase.value !== 'crashed' ? 'bg-white' : made.value ? 'bg-gold' : 'bg-reddy'))
const size = computed(() => (calm ? 1 : 1 + Math.min(0.2, Math.log(shown.value) * 0.13) + pulse.value * 0.12))

function shout(text: string, ms = 1300) {
  callout.value = { key: ++calls, text }
  clearTimeout(callTimer)
  callTimer = window.setTimeout(() => (callout.value = undefined), ms)
}

function float(emoji: string, name: string) {
  floats.value = [...floats.value, { key: ++floated, emoji, name, left: 8 + Math.random() * 55 }].slice(-12)
}
/** Sends an emoji up the sky, then takes it away. */
const vFloat = {
  mounted(el: HTMLElement, { value }: { value: number }) {
    const up = calm ? 0 : -el.parentElement!.clientHeight * 0.6
    const flight = el.animate(
      [
        { transform: `scale(${calm ? 1 : 0.4})`, opacity: 0 },
        { transform: `translateY(${up * 0.15}px) scale(1.15)`, opacity: 1, offset: 0.12 },
        { transform: `translateY(${up * 0.75}px)`, opacity: 1, offset: 0.75 },
        { transform: `translateY(${up}px)`, opacity: 0 },
      ],
      { duration: 2400, easing: 'linear', fill: 'both' },
    )
    flight.onfinish = () => (floats.value = floats.value.filter((f) => f.key !== value))
  },
}
function cheer(emoji: string) {
  const now = performance.now()
  // A little longer than the server's wait, so what you see is what they see
  if (now - cheeredAt < CHEER_MS + 100) return
  cheeredAt = now
  cheering.value = false
  sound.unlock()
  sound.tone(520, 900, 0.08, 0.06)
  emit('feel', 'light')
  float(emoji, 'You')
  void props.api.cheer(emoji).catch(() => {})
}

/** The party on the Moon: first where he is, then what you won, counting up. */
const moon = ref<{ text: string; won?: number }>()
const riches = ref(0)
/** Room for the big text below the multiplier. Without it, the text takes its place, so it never covers Brand. */
const roomy = ref(false)
let moonAt = 0
let moonTicks = 0
const moonTimers: number[] = []
const COUNT_AT = 2300
const COUNT_MS = 1700
function noParty() {
  moonTimers.splice(0).forEach(clearTimeout)
  moon.value = undefined
}
function party(won?: number) {
  noParty()
  moonAt = performance.now()
  moonTicks = 0
  riches.value = 0
  scene.moon(won !== undefined)
  sound.hush()
  // A rush down, then the ground
  sound.tone(1600, 90, TOUCH, 0.12, 'sawtooth')
  sound.tone(110, 26, 0.9, 0.36, 'square', TOUCH)
  sound.tone(60, 24, 1.3, 0.36, 'triangle', TOUCH)
  // The fanfare: three short ones and a long chord, twice
  const horn = (f: number, at: number, length: number) => [1, 1.26, 1.5].forEach((x) => sound.tone(f * x, f * x, length, 0.07, 'sawtooth', TOUCH + at))
  for (const [f, at, length] of [[392, 0.15, 0.13], [392, 0.3, 0.13], [392, 0.45, 0.13], [523, 0.6, 0.6], [466, 1.2, 0.3], [523, 1.5, 0.3], [659, 1.8, 0.9]] as const) horn(f, at, length)
  for (const { at } of FIREWORKS) {
    sound.tone(500, 1500, 0.4, 0.02, 'sine', at - 0.45)
    sound.tone(130, 34, 0.45, 0.2, 'square', at)
    for (let i = 0; i < 4; i++) sound.tone(2600 - i * 300, 1400, 0.04, 0.03, 'square', at + 0.12 + i * 0.07)
  }
  const later = (ms: number, act: () => void) => moonTimers.push(window.setTimeout(act, calm ? 0 : ms))
  later(TOUCH * 1000, () => {
    moon.value = { text: 'On the Moon!' }
    emit('feel', 'success')
  })
  if (won !== undefined) {
    moonTimers.push(window.setTimeout(() => (moon.value = { text: '50 times your bet!', won }), COUNT_AT))
    moonTimers.push(window.setTimeout(() => emit('feel', 'success'), COUNT_AT + COUNT_MS))
  }
}
function countRiches(now: number) {
  const won = moon.value?.won
  if (won === undefined) return
  const t = calm ? 1 : Math.min(1, (now - moonAt - COUNT_AT) / COUNT_MS)
  riches.value = Math.round(won * (1 - (1 - Math.max(0, t)) ** 2))
  // 16 coins, each a little higher, then the big one
  if (Math.floor(t * 16) > moonTicks) {
    moonTicks = Math.floor(t * 16)
    pulse.value = 1
    if (moonTicks < 16) sound.tone(700 + moonTicks * 70, 900 + moonTicks * 90, 0.07, 0.08)
    else [1047, 1319, 1568, 2093].forEach((f, i) => sound.tone(f, f, 0.5, 0.1, 'triangle', i * 0.05))
  }
}

/** The bang, bits of tub, and the tarp that opens. */
function boom() {
  sound.hush()
  sound.tone(150, 28, 0.9, 0.34, 'sawtooth')
  sound.tone(75, 24, 1.1, 0.3, 'square')
  for (let i = 0; i < 5; i++) sound.tone(420 - i * 40, 160, 0.06, 0.07, 'square', 0.12 + i * 0.09)
  sound.tone(240, 620, 0.16, 0.1, 'triangle', 0.36)
}
async function pump() {
  const now = performance.now()
  if (phase.value !== 'betting' || !can.pump) return
  sound.unlock()
  pumps++
  fuel.value = Math.min(1, fuel.value + 1 / PUMPS.full)
  scene.pump()
  sound.tone(170 + fuel.value * 420, 300 + fuel.value * 620, 0.07, 0.09, 'square')
  emit('feel', 'light')
  if (now - pumpedAt > 400) await sendPumps()
}
async function sendPumps() {
  if (!pumps || sending || !data.value) return
  const count = Math.min(PUMPS.once, pumps)
  pumps = 0
  sending = true
  pumpedAt = performance.now()
  await props.api.pump?.(data.value.round, count).catch(() => {})
  sending = false
}
async function greet(id: string) {
  if (!data.value || tapped.has(id)) return
  tapped.add(id)
  scene.greet(id)
  sound.win()
  emit('feel', 'success')
  const who = FRIENDS.find((f) => f.id === id)!
  const before = crew.value?.met[id] ?? 0
  const { round, startAt } = data.value
  // They show up a moment before their height, and the server only answers for sure once you're there
  const early = startAt + timeTo(who.at) - performance.now() - ahead
  if (early > -60) await new Promise((done) => setTimeout(done, early + 60))
  try {
    crew.value = await props.api.meet!(round, id)
    const now = crew.value.met[id] ?? 0
    if (now > before) shout(before ? `${who.name} again!` : `${who.name} joins your crew!`)
  } catch {
    // Only an album: never in the way of the flight
  }
}
/** The picture is for playing, and the panel below for coins. So a thumb that pumps can never bail out. */
function touch(e: PointerEvent) {
  if (landing.value) {
    grip = { id: e.pointerId, x: e.clientX }
    canvas.value?.setPointerCapture(e.pointerId)
    return
  }
  const { left, top } = canvas.value!.getBoundingClientRect()
  const hit = scene.at(e.clientX - left, e.clientY - top)
  if (hit && 'friend' in hit) void greet(hit.friend)
  else if (hit) void pump()
}
function slide(e: PointerEvent) {
  if (grip?.id !== e.pointerId) return
  steer = Math.max(-1, Math.min(1, (e.clientX - grip.x) / 46))
  // The middle follows a thumb that goes too far, so turning back is quick
  if (Math.abs(e.clientX - grip.x) > 60) grip.x = e.clientX - Math.sign(e.clientX - grip.x) * 60
}
function release(e: PointerEvent) {
  if (grip?.id !== e.pointerId) return
  grip = undefined
  steer = 0
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft') keys.left = e.type === 'keydown'
  else if (e.key === 'ArrowRight') keys.right = e.type === 'keydown'
  else return
  if (landing.value) e.preventDefault()
}
function descend(dt: number) {
  if (!drop) return
  if (drop.t < 1) {
    fall(drop, drop.round, grip ? steer : Number(keys.right) - Number(keys.left), dt)
    if (drop.t < 1) return
    const spot = spotAt(drop.x)
    const points = spot.points * bonusOf(drop.height)
    shout(points ? `${spot.text} +${points}` : spot.text)
    if (spot.points === 10) {
      sound.tone(900, 160, 0.35, 0.16, 'sine')
      sound.win(true)
    } else if (points) sound.win()
    else sound.tone(260, 70, 0.4, 0.16, 'sawtooth')
    emit('feel', points ? 'success' : 'error')
  }
  drop.rest += dt / 1000
  if (!drop.sent) {
    drop.sent = true
    props.api.land!(drop.round, Math.round(drop.x)).then((x) => (crew.value = x)).catch(() => {})
  }
  if (drop.rest > 1.5) {
    drop = undefined
    landing.value = false
    grip = undefined
    steer = 0
  }
}
function howTo() {
  clubOpen.value = false
  localStorage.removeItem(`nullos.games.seen.${GUIDE}`)
  headers.value++
}

function rest() {
  resting.value = true
  clearTimeout(restTimer)
  restTimer = window.setTimeout(() => (resting.value = false), 900)
}

function receive(state: CrashState, sent: number) {
  const before = data.value
  // Answers can overtake each other: never go back in time.
  if (before && state.serverNow < before.serverNow) return
  const got = performance.now()
  bestTrip *= 1.05
  // The fastest answer has the most trustworthy clock.
  if (got - sent <= bestTrip) {
    bestTrip = got - sent
    target = state.serverNow - (sent + got) / 2
    if (!before || Math.abs(target - ahead) > 1000) ahead = target
  }
  data.value = state
  leaveByItself()
  fuel.value = pumps || sending ? Math.max(fuel.value, state.fuel ?? 0) : (state.fuel ?? 0)
  if (fuel.value === 1 && fullRound !== state.round && state.crashedAt === undefined && got + ahead < state.startAt) {
    fullRound = state.round
    shout('Full tank!')
    sound.win()
  }
  for (const { id, emoji, name, mine: own } of state.cheers) {
    if (lastCheer === undefined || own || id <= lastCheer) continue
    float(emoji, name)
    sound.tone(420, 700, 0.06, 0.03)
  }
  lastCheer = Math.max(lastCheer ?? 0, ...state.cheers.map((x) => x.id))

  const fresh = before?.round !== state.round
  if (fresh) {
    // The Moon and the secret mission are only counted once the flight is over
    if (before?.players.some((p) => p.mine)) void props.api.crew?.().then((x) => (crew.value = x)).catch(() => {})
    scene.reset()
    noParty()
    tapped.clear()
    pumps = 0
    fuel.value = state.fuel ?? 0
    error.value = ''
    const height = multiplierAt(got + ahead - state.startAt)
    passed = GATES.filter((g) => g.at <= height).length
    record = 0
    beaten = false
    counting = 1
  }
  if (before && !fresh) {
    state.players.forEach((player, i) => {
      if (player.mine || player.cashedAt === undefined || before.players[i]?.cashedAt !== undefined) return
      scene.jump(player.name, `+${player.won}`)
      sound.tone(700, 1000, 0.1, 0.06)
    })
  }
  if (state.crashedAt !== undefined && (fresh || before?.crashedAt === undefined)) {
    fellAt = got
    shownAtFall = fresh ? state.crashedAt : shown.value
    climb = Math.log(state.crashedAt)
    if (before && !document.hidden) {
      if (state.crashedAt === MAX) {
        party(mine.value?.cashedAt === MAX && !drop ? mine.value.won : undefined)
      } else {
        scene.crash()
        boom()
      }
      rest()
      callout.value = undefined
      if (mine.value?.cashedAt !== undefined && state.crashedAt < MAX) {
        const spare = timeTo(state.crashedAt) - timeTo(mine.value.cashedAt)
        if (spare < 1000) {
          shout(`${(Math.max(10, spare) / 1000).toFixed(2)}s to spare!`)
          scene.win()
          sound.win()
        }
        emit('feel', 'light')
      } else if (mine.value && mine.value.cashedAt === undefined) {
        sound.tone(320, 35, 0.7, 0.16, 'sawtooth', 0.25)
        emit('feel', 'error')
      }
    }
  }
  if (mine.value?.cashedAt !== undefined && wonRound !== state.round) {
    wonRound = state.round
    wonAt = got
    rest()
    pulse.value = 1
    if (can.land && before && mine.value.cashedAt < MAX && !document.hidden) {
      drop = { ...startDrop(state.round), round: state.round, height: mine.value.cashedAt, rest: 0, sent: false }
      landing.value = true
      shout('Steer into the spa!')
    } else if (mine.value.cashedAt < MAX) scene.jump('You', `+${mine.value.won}`, true)
    // The Moon has its own party
    if (!moonTimers.length) {
      scene.win()
      sound.win(mine.value.cashedAt >= 5)
    }
    emit('feel', 'success')
    void club?.refresh()
  }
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

async function act(call: (round: number) => Promise<CrashState>) {
  if (busy.value || !data.value) return
  sound.unlock()
  busy.value = true
  error.value = ''
  loadFailed = false
  emit('feel', 'light')
  try {
    const sent = performance.now()
    receive(await call(data.value.round), sent)
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    busy.value = false
    void club?.refresh()
    // Tapped while the last call was still on its way
    if (leaving.value) void bailOut()
  }
}
function placeBet() {
  if (resting.value) return
  if (!queued.value) {
    error.value = club?.refuse(amount.value) ?? ''
    if (error.value) return emit('feel', 'error')
  }
  sound.unlock()
  if (phase.value === 'betting') {
    const coins = amount.value
    void act((round) => props.api.bet(round, coins))
  } else {
    queued.value = queued.value ? 0 : amount.value
    sound.tone(330, queued.value ? 620 : 220, 0.1)
    emit('feel', 'light')
  }
}
function pickAmount(coins: number) {
  amount.value = coins
  if (queued.value) queued.value = coins
}
function cashOut() {
  if (!riding.value || leaving.value) return
  leaving.value = true
  if (!busy.value) void bailOut()
}
function bailOut() {
  leaving.value = false
  // Asking twice can't pay twice, so a lost call is sent again right away
  if (riding.value) return act((round) => props.api.cashOut(round).catch(() => props.api.cashOut(round)))
}

function advance(now: number, dt: number) {
  const d = data.value
  if (!d) return
  // At most 5% faster or slower than real time.
  ahead += Math.max(-dt * 0.05, Math.min(dt * 0.05, target - ahead))
  const ms = now + ahead - d.startAt
  if (d.crashedAt !== undefined) {
    phase.value = 'crashed'
    // The news arrives a moment late, so glide to the true number instead of snapping.
    shown.value = shownAtFall + (d.crashedAt - shownAtFall) * Math.min(1, Math.max(0, (now - fellAt) / 220))
  } else if (ms < 0) {
    phase.value = 'betting'
    if (queued.value && !mine.value && !busy.value) {
      const coins = queued.value
      queued.value = 0
      void act((round) => props.api.bet(round, coins))
    }
    shown.value = 1
    climb = 0
    seconds.value = Math.min(BET_MS / 1000, Math.ceil(-ms / 1000))
    // It warms up
    if (ms > -3000) sound.crowd((1 + ms / 3000) * 0.07)
    if (seconds.value !== lastSecond) {
      lastSecond = seconds.value
      if (lastSecond <= 3) {
        sound.tone(440, 440, 0.12, 0.14)
        if (mine.value) emit('feel', 'light')
      }
    }
  } else {
    if (phase.value === 'betting') {
      lastSecond = 0
      scene.liftoff(fuel.value)
      void sendPumps()
      sound.tone(120, 880, 0.5, 0.16)
      sound.tone(60, 34, 0.9, 0.3, 'sawtooth')
    }
    if (phase.value !== 'flying' && mine.value) {
      // Kept for the whole flight: cashing out sets a new one
      const old = club?.records[game.title]?.best ?? 0
      record = old >= 1.5 && old < MAX && multiplierAt(ms) < old ? old : 0
    }
    phase.value = 'flying'
    climb = climbAt(ms)
    shown.value = multiplierAt(ms)
    sound.hum(110 * Math.exp(climb * 0.6), 0.05 + Math.min(0.05, climb * 0.02))
    sound.crowd(0.08 + Math.min(0.05, climb * 0.02))
    if (riding.value && now > nextBeat) {
      nextBeat = now + Math.max(300, 950 - climb * 260)
      sound.heartbeat()
      emit('feel', 'light')
    }
    const gate = GATES[passed]
    if (gate && shown.value >= gate.at) {
      pulse.value = 1
      const text = CALLS[gate.at]
      if (text && !(record && sameGate(record, gate.at))) shout(text)
      if (!record || !sameGate(record, gate.at)) scene.gate(gate.color, gate.at <= 10)
      // A chord, higher at every gate, over a whoosh
      const note = 392 * 1.122 ** passed++
      ;[1, 1.26, 1.5, 2].forEach((x, i) => sound.tone(note * x, note * x, 0.34, 0.07, 'triangle', i * 0.045))
      sound.tone(200, 900, 0.3, 0.05, 'sawtooth')
      if (riding.value) emit('feel', gate.at <= 10 ? 'success' : 'light')
    }
    if (riding.value && record && !beaten && shown.value > record) {
      beaten = true
      pulse.value = 1
      shout('Past your best!')
      scene.gate('255,205,60', true)
      ;[784, 1047, 1319, 1568].forEach((f, i) => sound.tone(f, f, 0.26, 0.1, 'triangle', i * 0.06))
      emit('feel', 'success')
    }
    // Another time your bet: a soft coin, never a rattle
    if (riding.value && Math.floor(shown.value) > counting && now - countedAt > 130) {
      counting = Math.floor(shown.value)
      countedAt = now
      sound.tick(Math.min(14, counting), 0.045)
    }
  }
  if (mine.value?.won !== undefined) {
    counted.value = Math.round(mine.value.won * (1 - (1 - Math.min(1, Math.max(0, now - wonAt) / 700)) ** 3))
  }
}

function draw(now: number) {
  frame = requestAnimationFrame(draw)
  const dt = Math.min(100, Math.max(0, now - last))
  last = now
  pulse.value = pulse.value < 0.01 ? 0 : pulse.value * Math.exp(-dt / 130)
  advance(now, dt)
  countRiches(now)
  descend(dt)
  tellNews()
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
  const pose = phase.value === 'crashed' ? (made.value ? 'top' : 'crashed') : phase.value === 'flying' ? 'flying' : 'ground'
  // On a phone the picture fills the screen, with everything else on top of it
  const wide = isWide()
  roomy.value = wide
  const short = !wide && el.clientHeight <= 640
  const head = wide ? 24 : (bar.value?.offsetHeight ?? 0) - (boxes.value?.offsetHeight ?? 0) + 6
  textTop.value = wide || aloft.value ? head : (bar.value?.offsetHeight ?? 0) + 2
  const top = head + (wide ? 130 : short ? 72 : 116)
  const bottom = wide ? 0 : (root.value?.offsetHeight ?? 0) - (riders.value?.offsetTop ?? 0)
  const wait = data.value ? (data.value.startAt - now - ahead) / 1000 : 9
  scene.draw(c, el.clientWidth, el.clientHeight, { phase: pose, climb, time: now, wait, top, bottom, fuel: fuel.value, aboard: riding.value && can.meet, met: crew.value?.met,
    record: riding.value ? record : 0, round: data.value?.round,
    landing: drop && {
      t: drop.t, rest: drop.rest, x: drop.x, v: drop.v, wind: windAt(drop.round, drop.t), bonus: bonusOf(drop.height),
      others: (data.value?.landings ?? []).filter((l) => !l.mine),
    },
  })
}

function poll() {
  if (pumps && performance.now() - pumpedAt > 400) void sendPumps()
  const waited = performance.now() - lastLoad
  if (waited >= (phase.value === 'flying' ? 240 : phase.value === 'crashed' ? 400 : 1000)) void load()
}

function onVisibility() {
  if (document.hidden) {
    sound.hush()
    // Don't bet for someone who isn't looking.
    queued.value = 0
  } else void load()
}

let undress: (() => void) | undefined
onMounted(() => {
  undress = backdrop('#1f2560')
  if (props.brand) {
    const picture = new Image()
    picture.onload = () => scene.dress(picture)
    picture.src = props.brand
  }
  props.spa?.forEach((src, i) => {
    const picture = new Image()
    picture.onload = () => scene.join(i, picture)
    picture.src = src
  })
  for (const [id, src] of Object.entries(can.meet ? (props.crew ?? {}) : {})) {
    const picture = new Image()
    picture.onload = () => scene.meet(id, picture)
    picture.src = src
  }
  void props.api.crew?.().then((x) => (crew.value ??= x)).catch(() => {})
  window.addEventListener('keydown', onKey)
  window.addEventListener('keyup', onKey)
  void load()
  frame = requestAnimationFrame(draw)
  timer = window.setInterval(poll, 60)
  document.addEventListener('visibilitychange', onVisibility)
})
onBeforeUnmount(() => {
  noParty()
  undress?.()
  cancelAnimationFrame(frame)
  clearInterval(timer)
  clearTimeout(restTimer)
  clearTimeout(callTimer)
  clearTimeout(prizeTimer)
  document.removeEventListener('visibilitychange', onVisibility)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('keyup', onKey)
  sound.close()
})
</script>

<template>
  <div
    ref="root"
    class="relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#1f2560] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
  >
    <div ref="bar" class="relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white">
      <!-- Its own row of coins makes room for the boxes -->
      <GameHeader :key="headers" class="max-lg:[&_h1]:text-white [&>.h-11]:hidden" :sound="sound" :game="{ ...game, id: GUIDE }" :how-to="howToPlay" :quiet="aloft">
        <slot name="header"><h1 class="py-2 text-center font-tusker-7600 text-3xl uppercase">Nullo Crash</h1></slot>
      </GameHeader>
      <!-- On a phone, they make room for the flight -->
      <div ref="boxes" class="transition-opacity duration-300" :class="aloft && 'max-lg:pointer-events-none max-lg:opacity-0'">
        <StatBoxes v-if="club?.data" :coins="club.coins" :best="best" :place="place" :of="club.data.week.length" :goals="milestones && steps.length ? `${goalsDone}/${steps.length}` : undefined" @club="clubOpen = true" @goals="goalsOpen = true" />
      </div>
    </div>
    <ClubSheet v-if="clubOpen && club" :club="club" @close="clubOpen = false" @how-to="howTo" />
    <MilestoneSheet v-if="goalsOpen && milestones" :progress="progress" :card="card" :album="can.meet" @close="goalsOpen = false" />
    <CrewSheet v-if="crewOpen && crew" :crew="crew" :photos="props.crew ?? {}" :album="can.meet" :landings="can.land" @close="crewOpen = false" />
    <ClubSide :keys="can.land ? 'Space to bet and to bail out, arrows to steer' : 'Space to bet and to bail out'" />

    <div class="overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black">
      <canvas ref="canvas" class="absolute inset-0 block h-full w-full touch-none" role="img" @pointerdown="touch" @pointermove="slide" @pointerup="release" @pointercancel="release" aria-label="Brand in a homemade rocket, with his headlamp on"></canvas>
      <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span v-for="f in floats" :key="f.key" v-float="f.key" class="absolute bottom-[36%] flex flex-col items-center lg:bottom-10" :style="{ left: `${f.left}%` }">
          <span class="text-4xl leading-none">{{ f.emoji }}</span>
          <span class="rounded-full border-2 border-black bg-white px-1.5 text-xs font-black">{{ f.name }}</span>
        </span>
      </div>
      <div class="pointer-events-none absolute inset-x-0 text-center" :style="{ top: `${textTop}px` }">
        <template v-if="phase === 'betting'">
          <!-- Only while testing -->
          <div v-if="data?.held && !asReal" class="flex flex-wrap items-stretch justify-center gap-2 [&>*]:pointer-events-auto">
            <button type="button" class="rounded-2xl border-[3px] border-black bg-yellowy px-4 pt-[0.12em] font-tusker-7600 text-2xl leading-[1.5] uppercase shadow-cartoon active:translate-y-0.5" :disabled="busy" @click="act(() => props.api.launch(goal || undefined))">Launch</button>
            <label class="flex items-center gap-1 rounded-2xl border-[3px] border-black bg-white px-3 font-black shadow-cartoon">
              to <input v-model.number="goal" type="number" inputmode="decimal" min="1" :max="MAX" step="any" placeholder="random" class="w-18 [appearance:textfield] bg-transparent text-center outline-none select-text" aria-label="Testing: how high it goes. Empty is random" /> x
            </label>
            <span class="basis-full"></span>
            <button type="button" class="rounded-full border-[3px] border-black bg-white px-3 py-0.5 text-sm font-black active:translate-y-0.5" @click="playReal">See the real game</button>
          </div>
          <div v-else class="text-white [paint-order:stroke_fill] [-webkit-text-stroke:6px_#000] max-lg:[@media(max-height:760px)]:flex max-lg:[@media(max-height:760px)]:items-center max-lg:[@media(max-height:760px)]:justify-center max-lg:[@media(max-height:760px)]:gap-2">
            <p class="pt-[0.12em] font-tusker-7600 text-2xl leading-[1.15] uppercase">Takeoff in</p>
            <p v-pop="seconds" class="-mt-[0.2em] pt-[0.3em] font-tusker-7600 text-7xl leading-none lg:text-8xl max-lg:[@media(max-height:760px)]:text-4xl" :class="seconds <= 3 && 'text-yellowy'">{{ seconds }}</p>
          </div>
          <ol v-if="data?.history.length" class="mt-2 flex justify-center gap-1 max-lg:[@media(max-height:860px)]:hidden" aria-label="Last flights">
            <li v-for="(high, i) in data.history.slice(0, 5)" :key="i" class="rounded-full border-2 border-black px-1.5 text-xs font-black" :class="high >= 10 ? 'bg-pinky' : high >= 2 ? 'bg-greeny' : 'bg-white'">
              {{ high.toFixed(2) }}x
            </li>
          </ol>
        </template>
        <span
          v-else-if="phase !== 'loading'"
          v-show="!moon || landing || roomy"
          data-multiplier
          class="inline-block min-w-40 origin-top rounded-2xl border-[3px] border-black px-4 pt-[0.12em] font-tusker-7600 text-5xl leading-[1.15] tabular-nums shadow-cartoon transition-colors duration-300 will-change-transform lg:text-7xl"
          :class="badge"
          :style="{ transform: `scale(${size})` }"
          >{{ shown.toFixed(2) }}x</span
        >
        <p v-if="moon && !landing" :key="moon.text" class="font-tusker-7600 leading-[1.1] whitespace-nowrap text-yellowy uppercase [-webkit-text-stroke:9px_#000] [paint-order:stroke_fill] lg:mt-10" role="status">
          <span v-pop="moon.text" class="block pt-[0.25em]" :class="moon.won === undefined ? 'text-[clamp(2rem,11vw,3rem)] lg:text-7xl' : 'text-xl text-white lg:text-4xl'">{{ moon.text }}</span>
          <span v-if="moon.won !== undefined" class="-mt-[0.1em] block pt-[0.25em] text-6xl tabular-nums lg:text-8xl" :aria-label="`You won ${moon.won}`" :style="{ transform: `scale(${1 + pulse * 0.09})` }">+{{ riches.toLocaleString('en-CA') }}</span>
        </p>
        <p v-else-if="phase === 'crashed' && !callout && !(made && moonTimers.length)" class="mt-4 lg:mt-8">
          <span v-pop="data?.round" class="inline-block rounded-full border-[3px] border-black bg-white px-4 py-1 text-lg font-black shadow-cartoon">
            {{ made ? 'Brand landed on the Moon!' : 'Kaboom! Brand is fine.' }}
          </span>
        </p>
        <p v-if="callout" :key="callout.key" class="mt-6 max-lg:[@media(max-height:640px)]:mt-4 lg:mt-10" aria-live="polite">
          <span v-pop="callout.key" class="inline-block rounded-full border-[3px] border-black bg-white px-4 py-1 text-lg font-black max-lg:[@media(max-height:640px)]:text-base">{{ callout.text }}</span>
        </p>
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
    </div>

    <ul
      ref="riders"
      class="relative z-10 flex h-13 shrink-0 items-center gap-1.5 overflow-x-auto px-2 pb-1 max-lg:mt-auto lg:col-start-2 lg:row-start-2 lg:pb-2 flat:hidden"
      aria-label="Who's in"
    >
      <li
        v-for="(player, i) in aboard"
        :key="i"
        v-pop="player.cashedAt"
        class="shrink-0 rounded-xl border-[3px] border-black px-2 text-center text-xs leading-tight font-bold transition-colors"
        :class="player.cashedAt !== undefined ? 'bg-greeny' : phase === 'crashed' ? 'bg-reddy' : player.mine ? 'bg-yellowy' : 'bg-white'"
      >
        {{ player.mine ? 'You' : player.name }}<br />
        {{ player.cashedAt !== undefined ? `${player.cashedAt.toFixed(2)}x +${player.won}` : phase === 'crashed' ? `-${player.bet}` : player.bet }}
      </li>
    </ul>

    <div class="relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:col-start-2 lg:row-start-4 lg:px-4 flat:pb-2 flat:text-center">
      <GameError :text="error" />
      <div v-if="phase !== 'loading'" class="absolute right-3 bottom-full mb-14 flex flex-col gap-1.5 transition-opacity duration-300 lg:static lg:mb-2 lg:flex-row lg:justify-center flat:inline-flex flat:mr-2 flat:align-top" :class="[landing && 'max-lg:pointer-events-none max-lg:opacity-0', error && 'flat:hidden!']" role="group" aria-label="React to the flight">
        <button
          v-for="emoji in CHEERS"
          :key="emoji"
          type="button"
          class="size-11 rounded-full border-[3px] border-black bg-white text-xl leading-none active:scale-90"
          :class="!cheering && 'max-lg:hidden'"
          :aria-label="`React ${emoji}`"
          @click="cheer(emoji)"
        >
          {{ emoji }}
        </button>
        <button type="button" class="size-11 rounded-full border-[3px] border-black bg-white text-xl leading-none active:scale-90 lg:hidden" :aria-expanded="cheering" aria-label="React" @click="cheering = !cheering">{{ cheering ? '×' : '🙂' }}</button>
      </div>
      <button
        v-if="crew && (can.meet || can.land)"
        type="button"
        class="absolute bottom-full left-3 mb-14 flex h-11 items-center gap-1.5 rounded-full border-[3px] border-black bg-white px-3 font-black text-black transition-opacity duration-300 active:scale-95 lg:static lg:mx-auto lg:mb-2 flat:inline-flex"
        :class="[(aloft || landing) && 'max-lg:pointer-events-none max-lg:opacity-0', error && 'flat:hidden!']"
        aria-label="Your crew, and the best landings"
        @click="crewOpen = true"
      >
        <StatIcon name="crew" class="size-5" />{{ can.meet ? `${met}/${FRIENDS.length}` : 'Landings' }}
      </button>
      <!-- Always the same height, so no button moves under a thumb -->
      <div class="mx-auto flex h-46 w-full max-w-sm flex-col justify-center gap-2 text-center max-lg:rounded-[20px] max-lg:border-[3px] max-lg:p-2.5 lg:h-52 flat:h-41" :class="riding ? 'max-lg:border-transparent' : 'max-lg:border-black max-lg:bg-white max-lg:shadow-cartoon'">
        <button
          v-if="riding"
          type="button"
          class="min-h-0 w-full flex-1 touch-none rounded-2xl border-[3px] border-black font-tusker-7600 uppercase shadow-cartoon transition-colors duration-300 active:translate-y-0.5"
          :class="shown >= 10 ? 'bg-pinky' : shown >= 5 ? 'bg-orangey' : shown >= 2 ? 'bg-yellowy' : 'bg-greeny'"
          :disabled="leaving"
          data-key="Space"
          @pointerdown.prevent="cashOut"
          @click="cashOut"
        >
          <span class="block pt-[0.12em] text-2xl leading-[1.15]">{{ busy || leaving ? 'Jumping…' : 'Bail out' }}</span>
          <span v-pop="Math.floor(shown)" class="-mt-[0.2em] flex items-center justify-center gap-2 pt-[0.32em] text-6xl leading-[1.1] tabular-nums"><StatIcon name="coin" class="size-11" />{{ Math.floor(mine!.bet * shown + 1e-9) }}</span>
        </button>
        <template v-else-if="mine && phase === 'betting'">
          <p v-pop="mine.bet" class="-mt-[0.2em] pt-[0.32em] font-tusker-7600 text-[2rem] leading-[1.15] whitespace-nowrap uppercase max-[359px]:text-[1.7rem]">You're in for {{ mine.bet }}!</p>
          <p class="font-bold">{{ landing ? 'Slide on the picture to steer!' : can.pump ? (fuel < 1 ? 'Tap the rocket to pump it up!' : 'Full tank! Hold on tight.') : 'Hold on tight, and bail out in time.' }}</p>
          <div v-if="can.pump" :class="landing && 'opacity-30'" class="mx-auto h-5 w-full max-w-60 overflow-hidden rounded-full border-[3px] border-black bg-white" role="progressbar" aria-label="Tank" :aria-valuenow="Math.round(fuel * 100)">
            <div class="h-full origin-left transition-transform duration-150" :class="fuel < 1 ? 'bg-pinky' : 'bg-yellowy'" :style="{ transform: `scaleX(${fuel})` }"></div>
          </div>
        </template>
        <template v-else-if="phase !== 'loading'">
          <p v-if="mine?.cashedAt === MAX" class="font-tusker-7600 text-2xl leading-none whitespace-nowrap uppercase">You reached the Moon!</p>
          <p v-else-if="mine?.cashedAt !== undefined" class="truncate font-bold">
            <b class="font-tusker-7600 text-2xl leading-none font-normal uppercase tabular-nums">+{{ counted }}</b>
            at {{ mine.cashedAt.toFixed(2) }}x.
            {{ phase !== 'crashed' ? 'How far will it go?' : made ? 'All the way up!' : `It went to ${data?.crashedAt?.toFixed(2)}x.` }}
          </p>
          <p v-else-if="mine" class="font-tusker-7600 text-2xl leading-none uppercase">You lost {{ mine.bet }}</p>
          <NextGoal v-else-if="phase === 'betting' && goalsDone < steps.length" :goals="steps" @open="goalsOpen = true" />
          <p v-else class="font-bold">{{ phase === 'betting' ? 'Get in before takeoff!' : 'Get in on the next flight!' }}</p>
          <BetPicker
            :model-value="amount"
            :bets="BETS"
            :disabled="busy || resting"
            @update:model-value="pickAmount"
          />
          <button
            type="button"
            class="h-18 w-full shrink-0 rounded-2xl border-[3px] border-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50"
            :class="queued ? 'bg-yellowy' : 'bg-greeny'"
            :disabled="busy || resting"
            data-key="Space"
            @click="placeBet"
          >
            <span class="flex items-center justify-center gap-2 pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] uppercase"><StatIcon name="rocket" class="size-6" />{{ queued ? `In for ${queued}` : `Bet ${amount}` }}</span>
            <span class="text-xs font-bold">{{ queued ? 'Next flight. Tap to cancel' : phase === 'betting' ? 'On this flight' : 'On the next flight' }}</span>
          </button>
        </template>
        <p v-else-if="!error" class="font-bold">Loading…</p>
      </div>
    </div>
  </div>
</template>
