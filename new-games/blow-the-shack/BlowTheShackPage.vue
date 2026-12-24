<script setup lang="ts">
// Blow the Shack with Max, who builds the houses, and Manef, the wolf who blows them down. The rules, the odds and the server are those of games/blow-the-shack/.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useClub, type Ticket } from '../../games/shared/club'
import BetPicker from '../../games/shared/BetPicker.vue'
import ConfettiLayer from '../../games/shared/ConfettiLayer.vue'
import { shake, vPop } from '../../games/shared/fx'
import GameError from '../../games/shared/GameError.vue'
import ClubSheet from '../../games/shared/ClubSheet.vue'
import ClubSide from '../../games/shared/ClubSide.vue'
import GameHeader from '../../games/shared/GameHeader.vue'
import { createSound } from '../../games/shared/sound'
import { game, type Spin } from '../../games/blow-the-shack/game'
import type { BlowApi } from './api'
import { meet } from './art'
import { backdrop, isWide } from './backdrop'
import { have, LAST, MILESTONES, reached, SECRET, type Progress } from './milestones'
import NextGoal from '../shared/NextGoal.vue'
import MilestoneSheet from './MilestoneSheet.vue'
import PrizeSheet from './PrizeSheet.vue'
import { BETS, BRICK, costOf, FLOORS, FREE_SPINS, HATS, isFeature, WOLVES } from '../../games/blow-the-shack/rules'
import type { Act, Bought, SymbolId, Win } from '../../games/blow-the-shack/rules'
import { drawClimb, drawHouses, drawReels, FEATURE_NAMES } from './scene'
import StatBoxes from './StatBoxes.vue'
import StatIcon from './StatIcon.vue'

const HOW_TO = [
  'Match a symbol on 3 or more reels in a row, from the left.',
  '6 hard hats: free spins. Max builds houses, then Manef blows them down for the prizes.',
  '3 Manefs: he climbs the mansion. The higher he gets, the more you win.',
]
const props = defineProps<{ api: BlowApi; /** Their cut-out photos. Without them, the game has a wolf and a pig. */ manef?: string; max?: string; /** Manef's commemorative card, for the end of the milestones. */ card?: string }>()
/** For the site's own haptics. */
const emit = defineEmits<{ feel: [kind: 'light' | 'success' | 'error'] }>()

/** Symbols per millisecond at full speed. */
const SPEED = 0.024
const AUTO_SPINS = 25
/** What Max says about his own work, on the sign. */
const MAX_SAYS = ['It\'s solid!', 'Trust me.', 'That\'ll hold.', 'More tape!', 'Up to code!', 'Good enough!']

const state = ref<'idle' | 'spinning' | 'bonus'>('idle')
const bet = ref(BETS[0]!)
/** Up or down since the page opened: bets come off at the spin, winnings go on when they show. */
const tally = ref(0)
const banner = ref<{ key: number; text: string; /** Under a big win. */ approved?: boolean; won?: number; /** Above Manef, who's busy turning down a ham. */ high?: boolean }>()
const error = ref('')
const showPays = ref(false)
/** Automatic spins left. */
const auto = ref(0)
/** Bonuses play three times faster. */
const fast = ref(false)
const buying = ref(false)
const turbo = ref(false)
const box = ref<HTMLElement>()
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
const canvas = ref<HTMLCanvasElement>()
const confetti = ref<InstanceType<typeof ConfettiLayer>>()

interface Reel {
  turned: number
  from: number
  to: number
  stopAt: number
  length: number
  spinning: boolean
  landedAt: number
  /** The real symbols, by position. Everything else is a blur of fillers. */
  faces: Map<number, SymbolId>
}

const sound = createSound()
const FIRST: SymbolId[][] = [
  ['hay', 'strawPig', 'brick'],
  ['pint', 'woodPig', 'log'],
  ['brick', 'brickPig', 'pint'],
  ['log', 'wild', 'hay'],
  ['pint', 'wolf', 'brick'],
]
const facesAt = (symbols: SymbolId[], turned: number) => new Map(symbols.map((symbol, row) => [turned - row, symbol]))
const reels: Reel[] = FIRST.map((symbols) => ({
  turned: 0,
  from: 0,
  to: 0,
  stopAt: 0,
  length: 0,
  spinning: false,
  landedAt: -9999,
  faces: facesAt(symbols, 0),
}))
/** What blurs past while the reels turn. The real result always comes from the server. */
const BLUR: SymbolId[] = ['hay', 'brick', 'strawPig', 'log', 'pint', 'hat', 'hay', 'woodPig', 'log', 'brick', 'brickPig', 'hay', 'wolf', 'log', 'pint']

function blurAt(index: number) {
  const symbol = BLUR[((index % BLUR.length) + BLUR.length) % BLUR.length]!
  // No wolves in free spins
  return symbol === 'wolf' && frames ? 'pint' : symbol
}

/** Where the reels are heading, once the server has answered. */
let landing: { symbols: SymbolId[][]; done: () => void } | undefined
const club = useClub()
const best = computed(() => club?.records[game.title]?.text ?? '')
const place = computed(() => (club?.data?.week.findIndex((x) => x.mine) ?? -1) + 1)
const goalsDone = computed(() => progress.value && MILESTONES.filter((goal) => have(goal, progress.value!) >= goal.need).length)
/** For the line with the one you're closest to. */
const steps = computed(() => (progress.value ? MILESTONES.map((goal) => ({ detail: goal.detail, need: goal.need, have: have(goal, progress.value!) })) : []))
/** Not enough coins for this bonus. */
const poor = (buy: Bought) => !!club?.data && club.coins < costOf(bet.value, buy)
let undress: (() => void) | undefined
/** Milestones reached since you came in, waiting for a quiet moment. */
let prizes: string[] = []
let prizeTimer = 0
/** Goes up with every spin, so whatever waited for an older one knows it's over. */
let runs = 0
/** When the last spin was over. */
let overAt = -9999
/** A spin that got no answer. The server may have played it: the same one again shows it, and doesn't charge twice. */
let unanswered: { id: string; bet: number; buy?: Bought } | undefined
const coins = (n: number) => n.toLocaleString('en-CA')
/** Rules, prizes, milestones or the club are open. */
const reading = () => !!document.querySelector('[role=dialog]')
let said = 0
let ticket: Ticket | undefined
let paid = 0
let hurry = false
let tense = -1
let wins: Win[] = []
let sign = 'Good luck!'
let counting: { to: number; at: number; length: number } | undefined
let ticks = 0
let nextBeat = 0

/** What the canvas shows, and when that step began. */
let stage: 'reels' | 'climb' | 'houses' = 'reels'
let since = 0
let rows = 3
let hot: SymbolId | undefined
let hud: { total: number; text: string } | undefined
let frames: number[] | undefined
let builtAt: number[] = []
let thrown: number[] = []
let climbing = { floor: 0, length: 0 }
let floorsPassed = 0
let opened = new Map<number, { text: string; at: number }>()
/** When the last house fell. */
let fellAt = Infinity
let holding = -1
let blownAt = -9999
let wonAt = -9999
let bigWin = false

let banners = 0
let bannerTimer = 0
let frame = 0
let last = 0
let waits: { until: number; done: () => void }[] = []

/** Runs on the same clock as the drawing, so it pauses with it when the app is in the background. */
let clock = 0
/** Set while a tap on the picture goes on right away. */
let onTap: (() => void) | undefined
const waitOrTap = (ms: number) =>
  new Promise<void>((done) => {
    const go = () => {
      onTap = undefined
      done()
    }
    onTap = go
    waits.push({ until: clock + ms, done: () => onTap === go && go() })
  })
const wait = (ms: number) => new Promise<void>((done) => waits.push({ until: clock + ms, done }))

const buttonText = computed(() =>
  state.value === 'spinning' ? 'Stop' : state.value === 'bonus' ? (fast.value ? 'Fast!' : 'Faster') : `Spin ${bet.value}`,
)


function howTo() {
  clubOpen.value = false
  localStorage.removeItem(`nullos.games.seen.${game.id}`)
  headers.value++
}
function shout(text: string, length = 1500, won?: number) {
  banner.value = { key: ++banners, text, approved: won !== undefined, won, high: stage === 'climb' }
  clearTimeout(bannerTimer)
  bannerTimer = window.setTimeout(() => (banner.value = undefined), length)
}

function press() {
  if (state.value === 'spinning') {
    // Once per spin: planning again puts the stop off, so tapping fast would keep the reels turning
    if (hurry) return
    hurry = true
    plan()
  } else if (state.value === 'bonus') fast.value = true
  // One tap too many on Stop isn't a new bet
  else if (!hurry || clock - overAt > 300) void play()
}

/** The picture works too: a tap stops the reels, and blows at the next house. It never bets. */
function tapPicture() {
  if (state.value === 'spinning') press()
  else onTap?.()
}

function startReels() {
  landing = undefined
  hurry = false
  wins = []
  blownAt = clock
  for (const reel of reels) {
    reel.spinning = true
    reel.length = 0
  }
  // A breath, and off they go
  sound.tone(180, 420, 0.18, 0.12)
  sound.tone(700, 260, 0.35, 0.03, 'sawtooth')
}

const land = (symbols: SymbolId[][]) =>
  new Promise<void>((done) => {
    landing = { symbols, done }
    plan()
  })

const count = (symbols: SymbolId[], symbol: SymbolId) => symbols.filter((s) => s === symbol).length
/** One more would start a bonus. */
const close = (wolves: number, hats: number) => !frames && (wolves === WOLVES - 1 || hats === HATS - 1)

/** Decides when each reel stops. When a bonus is close, the next ones take their time. */
function plan() {
  if (!landing) return
  const quick = hurry || turbo.value
  let end = clock + (hurry ? 60 : quick ? 130 : 380)
  let wolves = 0
  let hats = 0
  reels.forEach((reel, i) => {
    const symbols = landing!.symbols[i]!
    if (reel.spinning) {
      end += hurry ? 70 : close(wolves, hats) ? 1100 : quick ? 80 : 210
      reel.from = reel.turned
      reel.length = end - clock
      reel.stopAt = end
      reel.to = Math.ceil(reel.turned + Math.max(3, (SPEED * reel.length) / 2))
      reel.faces = new Map([...reel.faces].filter(([index]) => index <= reel.turned + 1))
      for (const [index, symbol] of facesAt(symbols, reel.to)) reel.faces.set(index, symbol)
    }
    wolves += count(symbols, 'wolf')
    hats += count(symbols, 'hat')
  })
}

/** Only between two spins: the server already knows how a spin ends, and the answer would give it away. */
async function countGoals() {
  const run = runs
  const all = (p: Progress) => [...reached(p), ...(p.secret ? [SECRET.id] : [])]
  try {
    const now = await props.api.progress?.()
    // The spin that started since then asks again
    if (!now || run !== runs || state.value !== 'idle') return
    if (progress.value) {
      const before = all(progress.value)
      prizes.push(...all(now).filter((id) => !before.includes(id) && !prizes.includes(id)))
    }
    progress.value = now
  } catch {
    // The next spin asks again
  }
}
function givePrize() {
  if (!prizes.length || prize.value || banner.value || state.value !== 'idle' || reading()) return
  const found = [...MILESTONES, LAST].filter((goal) => prizes.includes(goal.id))
  const key = ++banners
  if (found.length > 1) prize.value = { key, over: `${found.length} milestones!`, title: found.at(-1)!.title, text: `Also ${found.slice(0, -1).map((goal) => goal.title).join(', ')}. ${found.length} free Shack Packs wait in your binder` }
  else if (found[0]) prize.value = { key, over: 'Milestone!', title: found[0].title, text: 'A free Shack Pack waits in your binder' }
  else prize.value = { key, over: 'Secret mission!', title: SECRET.title, text: SECRET.detail }
  // The secret gets its own card, after the others
  prizes = found.length ? prizes.filter((id) => id === SECRET.id) : []
  confetti.value?.burst(0.5, 0.42, 220)
  sound.win(true)
  emit('feel', 'success')
  clearTimeout(prizeTimer)
  prizeTimer = window.setTimeout(() => (prize.value = undefined), found.length > 1 ? 3600 : 2600)
}

function toggleAuto() {
  auto.value = auto.value ? 0 : AUTO_SPINS
  if (auto.value && state.value === 'idle') void play()
}

/** Plays once, then keeps going while there are automatic spins left. */
async function play(buy?: Bought) {
  buying.value = showPays.value = false
  if (state.value !== 'idle') return
  if (!buy && auto.value) auto.value--
  const run = ++runs
  await playOnce(buy)
  overAt = clock
  void countGoals()
  if (!auto.value) return
  // Nothing is bet while you read, or before you saw a milestone
  do await wait((wins.length ? 1000 : 350) / (turbo.value ? 2 : 1))
  while (reading() || prize.value)
  if (auto.value && run === runs && state.value === 'idle') void play()
}

async function playOnce(buy?: Bought) {
  sound.unlock()
  finishCount()
  error.value = ''
  banner.value = undefined
  const cost = costOf(bet.value, buy)
  const again = unanswered?.bet === bet.value && unanswered.buy === buy ? unanswered : undefined
  // One that's paid already doesn't need coins
  error.value = again ? '' : (club?.refuse(cost) ?? '')
  if (error.value) {
    auto.value = 0
    return emit('feel', 'error')
  }
  state.value = 'spinning'
  sign = 'Good luck!'
  paid = bet.value
  tally.value -= cost
  ticket = club?.play(game.title, cost)
  startReels()
  emit('feel', 'light')
  const id = again?.id ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
  unanswered = { id, bet: paid, buy }
  const ask = () => props.api.spin(id, paid, buy)
  let result: Spin
  try {
    // The same id again can't be charged twice, so one quiet retry is safe.
    result = await ask().catch(() => new Promise((done) => setTimeout(done, 400)).then(ask))
  } catch (e) {
    error.value = (e as Error).message
    tally.value += cost
    ticket?.cancel()
    auto.value = 0
    state.value = 'idle'
    for (const reel of reels) {
      reel.turned = Math.ceil(reel.turned)
      reel.spinning = false
    }
    return
  }
  unanswered = undefined
  const landed = result.reels.map((reel) => [...reel])
  for (const { spot, under } of result.thrown) landed[spot % 5]![Math.floor(spot / 5)] = under
  await land(landed)
  if (result.thrown.length) await throwHats(result)
  const { acts } = result
  const won = result.won - acts.reduce((sum, act) => sum + act.won, 0)
  showWins(result.wins, won)
  if (!acts.length) {
    if (won) celebrate(won)
    else sign = missed(result.reels.flat())
    ticket?.done()
    state.value = 'idle'
    return
  }
  state.value = 'bonus'
  hot = acts[0]!.kind === 'climb' ? 'wolf' : 'hat'
  shout(`${count(result.reels.flat(), hot)} ${hot === 'wolf' ? 'Manefs' : 'hats'}!`, 1600)
  shake(box.value, 12)
  sound.win(true)
  sound.tone(90, 45, 0.8, 0.3, 'sawtooth')
  emit('feel', 'success')
  await wait(1700)
  finishCount()
  await playBonus(acts, cost)
  ticket?.done()
  fast.value = false
  state.value = 'idle'
}

/** Max throws his hats onto the reels. */
async function throwHats(result: Spin) {
  shout('Thanks, Max!', 1100)
  thrown = result.thrown.map((t) => t.spot)
  since = clock
  thrown.forEach((_, i) => sound.tone(500 + i * 90, 900 + i * 90, 0.16, 0.12, 'triangle', 0.1 + i * 0.1))
  emit('feel', 'success')
  await wait(1100)
  reels.forEach((reel, i) => (reel.faces = facesAt(result.reels[i]!, reel.turned)))
  thrown = []
  shake(box.value, 6)
  sound.tone(150, 60, 0.14, 0.3, 'square')
}

/** How close it was, if it was. */
function missed(symbols: SymbolId[]) {
  const [manefs, hats] = [count(symbols, 'wolf'), count(symbols, 'hat')]
  if (manefs === WOLVES - 1) return `${manefs} of ${WOLVES} Manefs!`
  return hats >= HATS - 2 ? `${hats} of ${HATS} hats!` : 'Spin again!'
}

function showWins(list: Win[], won: number) {
  wins = list
  tense = -1
  if (!won) return
  tally.value += won
  ticket?.win(won)
  wonAt = clock
  bigWin = won >= paid * 10
  counting = { to: won, at: clock, length: Math.min(1400, 300 + (won / paid) * 120) }
  ticks = 0
}
function finishCount() {
  if (counting) sign = `Win ${coins(counting.to)}`
  counting = undefined
}

function celebrate(won: number) {
  const times = won / paid
  if (times >= 10) {
    shout(times >= 50 ? 'Monster win!' : 'Big win!', 2600, won)
    confetti.value?.burst(0.5, 0.5, times >= 50 ? 320 : 200)
    shake(box.value, 14)
    sound.win(true)
    emit('feel', 'success')
  } else if (times > 1) {
    confetti.value?.burst(0.5, 0.55, 24 + times * 12)
    sound.win()
    emit('feel', 'success')
  }
}

async function playBonus(acts: Act[], cost: number) {
  hud = { total: 0, text: '' }
  const total = acts.reduce((sum, act) => sum + act.won, 0)
  for (const [i, act] of acts.entries()) {
    if (act.kind === 'climb') {
      if (i) {
        shout(`Combo ${acts.slice(0, i + 1).filter((a) => a.kind === 'climb').length}x!`, 1300)
        sound.win(true)
      }
      await playClimb(act)
    } else await playFeature(act)
    sound.hush()
  }
  hud.text = 'Total win'
  tally.value += total
  ticket?.win(total)
  if (total >= Math.max(cost * 1.5, paid * 10)) celebrate(total)
  else {
    shout(`+${coins(total)}`, 1700)
    if (total > cost) {
      confetti.value?.burst(0.5, 0.4, 90)
      sound.win()
    }
    emit('feel', 'success')
  }
  await wait(2300)
  sign = `Win ${coins(total)}`
  hud = frames = hot = undefined
  wins = []
  if (rows !== 3) {
    rows = 3
    reels.forEach((reel) => reel.faces.clear())
  }
  stage = 'reels'
}

async function playClimb({ floor, won }: Extract<Act, { kind: 'climb' }>) {
  stage = 'climb'
  since = clock
  floorsPassed = 0
  climbing = { floor, length: 1500 + floor * 260 }
  hud!.text = 'How high will he climb?'
  await wait(climbing.length + 250)
  const { prize } = FLOORS[floor]!
  hud!.text = isFeature(prize) ? 'Let Max build!' : 'What a view!'
  hud!.total += won
  shout(isFeature(prize) ? `${FEATURE_NAMES[prize]}!` : typeof prize === 'number' ? `+${coins(won)}` : `${prize}! +${coins(won)}`, 1600)
  const big = isFeature(prize) || won >= paid * 20
  confetti.value?.burst(0.5, 0.4, won >= paid * 200 ? 400 : big ? 200 : 60)
  if (big) shake(box.value, 14)
  sound.win(big)
  emit('feel', 'success')
  // Time to turn down the ham
  await wait(2300)
}

async function playFeature({ kind, start, spins, houses }: Extract<Act, { houses: unknown }>) {
  stage = 'reels'
  hot = undefined
  wins = []
  frames = start.map(() => 0)
  builtAt = start.map(() => -9999)
  if (rows * 5 !== start.length) {
    rows = start.length / 5
    reels.forEach((reel) => reel.faces.clear())
  }
  sign = `${FEATURE_NAMES[kind]}!`
  let left = FREE_SPINS
  hud!.text = `${left} spins left`
  await wait(350)
  build(start)
  await wait(900)
  for (const spin of spins) {
    left--
    hud!.text = left ? `${left} spin${left > 1 ? 's' : ''} left` : 'Last spin!'
    sign = MAX_SAYS[said++ % MAX_SAYS.length]!
    startReels()
    await wait(220)
    await land(spin.reels)
    build(spin.frames)
    if (spin.more) {
      left++
      hud!.text = `${left} spin${left > 1 ? 's' : ''} left`
      shout('+1 spin!', 900)
      sound.win()
    }
    wins = spin.wins
    if (spin.won) {
      wonAt = clock
      bigWin = spin.won >= paid * 10
      hud!.total += spin.won
      sign = `Win ${coins(spin.won)}`
      sound.tick(Math.min(12, Math.round((spin.won / paid) * 4)), 0.12)
      if (spin.won > paid) {
        confetti.value?.burst(0.5, 0.6, Math.min(200, 20 + (spin.won / paid) * 15))
        sound.win(spin.won >= paid * 10)
      }
    }
    await wait(spin.more ? 1000 : spin.won ? 800 : 350)
  }

  // Huff and puff: straw first, brick last
  stage = 'houses'
  opened = new Map()
  fellAt = Infinity
  hud!.text = 'Huff… and puff!'
  sound.tone(120, 420, 0.8, 0.12, 'sine')
  await wait(1000)
  hud!.text = 'Tap to blow!'
  const order = [...houses].sort((a, b) => frames![a.spot]! - frames![b.spot]!)
  for (const [i, { spot, prize, won }] of order.entries()) {
    const brick = frames[spot] === BRICK
    if (brick) {
      holding = spot
      sound.heartbeat()
      sound.tone(90, 200, 0.4, 0.1, 'sawtooth')
      await waitOrTap(480)
      holding = -1
    }
    opened.set(spot, { text: prize === 'climb' ? 'Climb!' : typeof prize === 'number' ? `+${coins(won)}` : prize.toUpperCase(), at: clock })
    hud!.total += won
    sound.crowd(0.25)
    sound.tick(Math.min(i, 14), 0.13)
    emit('feel', 'light')
    if (brick) {
      shake(box.value, 6)
      confetti.value?.burst(0.5, 0.4, prize === 'climb' ? 200 : 30)
    }
    if (typeof prize === 'string') {
      shout(prize === 'climb' ? 'Climb again!' : `${prize}! +${coins(won)}`, 1300)
      sound.win(true)
      emit('feel', 'success')
      await wait(1100)
    }
    await waitOrTap(brick ? 480 : 240)
  }
  sound.crowd(0)
  // The three little pigs, with no house left, and a wolf who doesn't eat pork
  fellAt = clock
  hud!.text = 'And the pigs?'
  await wait(1000)
  sound.tone(300, 210, 0.22, 0.12, 'triangle')
  for (let i = 0; i < 3; i++) sound.tone(620 + i * 130, 880 + i * 130, 0.1, 0.09, 'square', 0.35 + i * 0.12)
  emit('feel', 'light')
  await wait(1300)
}

function build(next: number[]) {
  const changed = [...next.keys()].filter((spot) => next[spot] !== frames![spot])
  if (!changed.length) return
  const brick = changed.some((spot) => next[spot] === BRICK)
  for (const spot of changed) builtAt[spot] = clock
  frames = [...next]
  changed.forEach((spot, i) => sound.tone(240 * next[spot]!, 90, 0.09, 0.2, 'square', i * 0.05))
  if (brick) {
    sound.tick(10, 0.14)
    shake(box.value, 7)
  }
  emit('feel', brick ? 'success' : 'light')
}

function turnReels(dt: number) {
  let wolves = 0
  let hats = 0
  tense = -1
  reels.forEach((reel, i) => {
    const symbols = landing?.symbols[i] ?? []
    if (reel.spinning) {
      if (!landing || !reel.length) {
        reel.turned += SPEED * dt
        return
      }
      if (close(wolves, hats) && tense < 0 && !hurry) tense = i
      const t = Math.min(1, 1 - (reel.stopAt - clock) / reel.length)
      reel.turned = reel.from + (reel.to - reel.from) * (1 - (1 - t) ** 2)
      if (t < 1) return
      reel.turned = reel.to
      reel.spinning = false
      reel.landedAt = clock
      reel.faces = facesAt(symbols, reel.to)
      sound.tone(150, 60, 0.1, 0.24, 'sine')
      const special = count(symbols, 'wolf') * 2 + count(symbols, 'hat')
      if (special) sound.tick(3 + special + i, 0.12)
      if (count(symbols, 'wolf') && !frames) shake(box.value, 4)
      emit('feel', 'light')
    }
    wolves += count(symbols, 'wolf')
    hats += count(symbols, 'hat')
  })
  if (tense >= 0) {
    sign = wolves === WOLVES - 1 ? 'One more Manef…' : 'One more hat…'
    sound.hum(180 + tense * 40 + Math.sin(clock / 60) * 14, 0.05)
    if (clock > nextBeat) {
      nextBeat = clock + 380
      sound.heartbeat()
      emit('feel', 'light')
    }
  } else sound.hush()
  if (landing && reels.every((reel) => !reel.spinning)) {
    const { done } = landing
    landing = undefined
    tense = -1
    sound.hush()
    done()
  }
}

function draw(now: number) {
  frame = requestAnimationFrame(draw)
  let dt = Math.min(50, Math.max(0, now - last))
  last = now
  // The clock runs faster, so everything on it does too
  if (fast.value) dt *= 3
  clock += dt
  const due = waits.filter((w) => w.until <= clock)
  waits = waits.filter((w) => w.until > clock)
  due.forEach((w) => w.done())
  if (prizes.length) givePrize()
  if (reels.some((reel) => reel.spinning)) turnReels(dt)
  if (counting) {
    const t = Math.min(1, (clock - counting.at) / counting.length)
    sign = `Win ${coins(Math.round(counting.to * (1 - (1 - t) ** 2)))}`
    if (t * 12 > ticks) sound.tick(ticks++, 0.05)
    if (t === 1) finishCount()
  }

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
  c.setTransform(ratio, 0, 0, ratio, 0, 0)
  // On a phone the picture fills the screen, with everything else on top of it
  const wide = isWide()
  textTop.value = wide ? 10 : (bar.value?.offsetHeight ?? 0)
  const room = { w: el.clientWidth, h: el.clientHeight, ratio, top: textTop.value, bottom: wide ? el.clientHeight - 12 : (panel.value?.offsetTop ?? el.clientHeight) - 6 }
  if (!room.w || room.bottom - room.top < 60) return
  const view = [c, room, clock] as const
  if (stage === 'climb') {
    const t = Math.min(1, (clock - since) / climbing.length)
    const at = climbing.floor * (1 - (1 - t) ** 2.4)
    if (Math.round(at) > floorsPassed) {
      floorsPassed = Math.round(at)
      sound.tick(floorsPassed, 0.12)
      emit('feel', 'light')
    }
    drawClimb(...view, at, clock - since - climbing.length, paid, hud!)
  } else if (stage === 'houses') {
    const shown = new Map([...opened].map(([spot, o]) => [spot, { text: o.text, for: clock - o.at }]))
    drawHouses(...view, { levels: frames!, opened: shown, over: clock - fellAt, holding }, hud!)
  } else {
    drawReels(...view, {
      rows,
      turned: reels.map((reel) => reel.turned),
      symbolAt: (reel, index) => reels[reel]!.faces.get(index) ?? blurAt(index * 7 + reel * 4),
      spinning: reels.map((reel) => reel.spinning),
      landedFor: reels.map((reel) => clock - reel.landedAt),
      tense,
      wins,
      hot,
      frames,
      builtFor: builtAt.map((at) => clock - at),
      thrown,
      throwing: (clock - since) / 1000,
      sign,
      hud,
      blownFor: clock - blownAt,
      wonFor: clock - wonAt,
      bigWin,
    })
  }
}

function onHide() {
  if (!document.hidden) return
  sound.hush()
  // Don't spend coins for someone who isn't looking.
  auto.value = 0
}
onMounted(() => {
  undress = backdrop('#1f8fe6')
  void countGoals()
  for (const who of ['manef', 'max'] as const) {
    if (!props[who]) continue
    const photo = new Image()
    photo.onload = () => meet(who, photo)
    photo.src = props[who]
  }
  frame = requestAnimationFrame(draw)
  document.addEventListener('visibilitychange', onHide)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearTimeout(bannerTimer)
  clearTimeout(prizeTimer)
  undress?.()
  ticket?.leave()
  document.removeEventListener('visibilitychange', onHide)
  sound.close()
})
</script>

<template>
  <div
    class="relative flex h-svh touch-manipulation lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_auto_minmax(0,1fr)_auto] [&_button]:cursor-pointer flex-col overflow-hidden bg-[#c98a4b] lg:bg-white lg:pb-[env(safe-area-inset-bottom)] select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
  >
    <div ref="bar" class="relative z-40 lg:col-start-2 lg:row-start-1 lg:bg-white">
      <!-- Its own row of coins makes room for the boxes -->
      <GameHeader :key="headers" class="max-lg:[&_h1]:text-white max-lg:[&_h1]:[-webkit-text-stroke:5px_#000] max-lg:[&_h1]:[paint-order:stroke_fill] [&>.h-11]:hidden" :sound="sound" :game="game" :how-to="HOW_TO" :quiet="state === 'bonus'">
        <slot name="header"><h1 class="py-2 text-center font-tusker-7600 text-3xl uppercase">Blow the Shack</h1></slot>
      </GameHeader>
      <StatBoxes v-if="club?.data" :coins="club.coins" :best="best" :place="place" :of="club.data.week.length" :goals="progress && `${goalsDone}/${MILESTONES.length}`" @club="clubOpen = true" @goals="goalsOpen = true" />
    </div>
    <MilestoneSheet v-if="goalsOpen && progress" :progress="progress" :card="card" @close="goalsOpen = false" />
    <ClubSheet v-if="clubOpen && club" :club="club" @close="clubOpen = false" @how-to="howTo" />
    <ClubSide keys="Space to spin" />

    <div ref="box" class="overflow-hidden max-lg:absolute max-lg:inset-0 lg:relative lg:col-start-1 lg:row-span-full lg:row-start-1 lg:min-h-0 lg:border-r-[3px] lg:border-black">
      <canvas ref="canvas" class="absolute inset-0 block h-full w-full" @pointerdown="tapPicture" role="img" aria-label="A slot machine in a shack held together with tape. Manef, in a wolf costume, and Max, in a hard hat, look over the roof"></canvas>
      <p
        class="absolute right-2 rounded-full border-[3px] border-black px-2.5 font-black tabular-nums"
        :class="[tally > 0 ? 'bg-greeny' : tally < 0 ? 'bg-reddy' : 'invisible', state === 'bonus' && 'invisible']"
        :style="{ top: `${textTop + 4}px` }"
        aria-label="Up or down so far"
      >
        {{ tally > 0 ? `+${coins(tally)}` : coins(tally) }}
      </p>
      <div v-if="banner" :key="banner.key" class="pointer-events-none absolute inset-x-2 z-30 text-center" :class="banner.high ? 'top-[30%]' : 'top-[40%]'" aria-live="polite">
        <p
          v-pop="banner.key"
          class="inline-block pt-[0.2em] flat:text-5xl! font-tusker-7600 leading-[1.05] text-yellowy uppercase [-webkit-text-stroke:10px_#000] [paint-order:stroke_fill]"
          :class="banner.text.length > 9 ? 'text-[min(3.5rem,14vw)] sm:text-7xl' : 'text-7xl sm:text-8xl'"
        >
          {{ banner.text }}<span v-if="banner.won" class="block tabular-nums">+{{ coins(banner.won) }}</span>
        </p>
        <p v-if="banner.approved" class="mx-auto mt-2 w-fit -rotate-6 rounded-lg border-4 border-red-600 bg-white px-3 pt-[0.15em] font-tusker-7600 text-2xl leading-[1.3] text-red-600 uppercase">Approved by Max</p>
      </div>
      <div v-if="prize" :key="prize.key" class="pointer-events-none absolute inset-x-3 top-[36%] z-30 flex justify-center flat:top-[24%]" role="status">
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
      <button
        v-if="state !== 'bonus'"
        type="button"
        class="absolute left-2 z-10 min-h-9 rounded-full border-[3px] border-black px-2.5 text-sm font-black after:absolute after:-inset-2"
        :class="turbo ? 'bg-yellowy' : 'bg-white'"
        :style="{ top: `${textTop + 4}px` }"
        :aria-pressed="turbo"
        @click="turbo = !turbo"
      >
        Turbo
      </button>
    </div>

    <div v-if="buying" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="dialog" aria-label="Buy a bonus" @click.self="buying = false">
      <div class="w-full max-w-xs rounded-2xl border-[3px] border-black bg-white p-3 text-center font-bold text-black shadow-cartoon">
        <p class="font-tusker-7600 text-3xl uppercase">Buy a bonus?</p>
        <p class="text-sm">{{ poor('climb') ? `You have ${coins(club!.coins)} coins.` : 'It can pay less than it costs.' }}</p>
        <button type="button" class="mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-yellowy text-lg font-black disabled:opacity-40" :disabled="poor('free')" @click="play('free')">Free spins for {{ coins(costOf(bet, 'free')) }}</button>
        <button type="button" class="mt-2 min-h-13 w-full rounded-xl border-[3px] border-black bg-pinky text-lg font-black disabled:opacity-40" :disabled="poor('climb')" @click="play('climb')">Mansion climb for {{ coins(costOf(bet, 'climb')) }}</button>
        <button type="button" class="mt-1 min-h-11 w-full font-black" @click="buying = false">No thanks</button>
      </div>
    </div>

    <div ref="panel" class="relative z-20 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:mt-auto lg:col-start-2 lg:row-start-4 lg:px-4">
      <GameError :text="error" />
      <div class="mx-auto flex w-full max-w-sm flex-col gap-2 text-center text-black max-lg:rounded-[20px] max-lg:border-[3px] max-lg:border-black max-lg:bg-white max-lg:p-2.5 max-lg:shadow-cartoon lg:gap-3 lg:py-4">
        <NextGoal :goals="steps" @open="goalsOpen = true" />
        <BetPicker v-model="bet" :bets="BETS" :disabled="state !== 'idle' || auto > 0">
          <button type="button" class="min-h-11 rounded-full border-[3px] border-black bg-white px-3 text-sm font-black" @click="showPays = true">Prizes</button>
        </BetPicker>
        <div class="flex h-18 gap-2">
          <button
            type="button"
            class="w-18 shrink-0 rounded-2xl border-[3px] border-black leading-tight font-black shadow-cartoon active:translate-y-0.5"
            :class="auto ? 'bg-reddy' : 'bg-white'"
            :aria-pressed="auto > 0"
            @click="toggleAuto"
          >
            <template v-if="auto"><span class="block text-2xl tabular-nums">{{ auto }}</span><span class="text-xs">Stop auto</span></template>
            <template v-else>Auto<span class="block text-xs">{{ AUTO_SPINS }} spins</span></template>
          </button>
          <button
            type="button"
            class="min-w-0 flex-1 rounded-2xl border-[3px] border-black pt-[0.12em] font-tusker-7600 text-3xl leading-[1.1] whitespace-nowrap uppercase max-[359px]:text-2xl flat:text-2xl shadow-cartoon active:translate-y-0.5 disabled:opacity-50"
            :class="[state === 'spinning' ? 'bg-reddy' : 'bg-yellowy']"
            :disabled="state === 'bonus' && fast"
            data-key="Space"
            @click="press()"
          >
            {{ buttonText }}
          </button>
          <button
            type="button"
            class="w-18 shrink-0 rounded-2xl border-[3px] border-black bg-pinky leading-tight font-black shadow-cartoon active:translate-y-0.5 disabled:opacity-50"
            :disabled="state !== 'idle' || auto > 0"
            @click="buying = true"
          >
            Buy<span class="block text-xs">bonus</span>
          </button>
        </div>
      </div>
    </div>
    <PrizeSheet v-if="showPays" :bet="bet" @close="showPays = false" />
  </div>
</template>
