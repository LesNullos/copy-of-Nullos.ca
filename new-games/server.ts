// The server side of the new games: loads, decides, moves the coins, saves. Used by server.mjs.
import { randomInt, randomUUID } from 'node:crypto'
import { readFileSync, renameSync, writeFileSync } from 'node:fs'
import { costOf, type Bought } from '../games/blow-the-shack/rules'
import type { Spin } from '../games/blow-the-shack/game'
import { spin } from '../games/blow-the-shack/server'
import type { BlowApi } from './blow-the-shack/api'
import { reached as blowReached } from './blow-the-shack/milestones'
import * as blow from './blow-the-shack/record'
import type { CrashApi } from './nullo-crash/game'
import * as air from './nullo-crash/air'
import { reached } from './nullo-crash/goals'
import * as crash from './nullo-crash/server'
import type { RooApi } from './bongaroo/api'
import { reached as rooReached } from './bongaroo/milestones'
import * as roo from './bongaroo/record'
import type { Drop } from '../games/plinko/game'
import { drop } from '../games/plinko/server'
import * as market from '../games/shack-street/server'
import type { StreetApi } from './shack-street/api'
import { reached as streetReached } from './shack-street/milestones'
import * as street from './shack-street/record'
import type { ClubApi } from '../games/shared/club'
import * as club from '../games/shared/clubServer'
import type { SplitTheGApi } from './split-the-g/game'
import * as split from './split-the-g/server'
import { reached as splitReached } from './split-the-g/milestones'
import * as pints from './split-the-g/record'

/** New players get this, and whoever has less gets back to it once a day, so nobody is stuck at 0. */
const START_COINS = 1000
/** Results kept for each player, to answer a phone that asks again. */
const KEPT_RESULTS = 100
const SAVE_MS = 1000

type Synced<Api> = { [Call in keyof Api]: Api[Call] extends (...args: infer Args) => Promise<infer Answer> ? (...args: Args) => Answer : never }

interface Saved {
  club: club.Club
  /** The last day each player was topped up. */
  topUps: Record<string, string>
  /** Split the G: today first. (`days`, in older files, has the scores of the version where you poured.) */
  pints: split.Day[]
  round?: crash.Round
  /** The bets of `round` that are paid or counted already. */
  paidBets: string[]
  /** Nullo Crash: landings, and friends met. */
  air: air.Air
  market?: market.Day
  marketBefore?: market.Day
  /** Shack Street: what each player did, for the milestones. */
  street: street.Records
  /** Bongaroo: the same. */
  roo: roo.Records
  /** Blow the Shack, and Split the G. */
  blow: blow.Records
  split: pints.Records
  /** Drops and spins by player and id, oldest first. */
  drops: [string, Drop][]
  spins: [string, Spin][]
}

interface Options {
  /** Where everything is kept. Without it, only in memory. */
  file?: string
  clock?: () => number
  /** From 0 up to, but not including, 1. */
  random?: () => number
  /** For testing only: Split the G as often as you like, with the glass you choose, and Nullo Crash only takes off when you say so. */
  redo?: boolean
}

/** Bongaroo was called Plinko: scores and wins saved under that name move along. */
function renamed(saved: Saved): Saved {
  const wins = [...saved.club.wins]
  for (const { records, best } of saved.club.accounts) {
    if (best) wins.push(best)
    if (!records?.Plinko) continue
    records.Bongaroo ??= records.Plinko
    delete records.Plinko
  }
  for (const win of wins) if (win.game === 'Plinko') win.game = 'Bongaroo'
  return saved
}

function load(file: string | undefined, now: number): Saved {
  const fresh: Saved = { club: club.newClub(now), topUps: {}, pints: [], paidBets: [], air: air.newAir(), street: {}, roo: {}, blow: {}, split: {}, drops: [], spins: [] }
  if (!file) return fresh
  try {
    return renamed({ ...fresh, ...JSON.parse(readFileSync(file, 'utf8')) })
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return fresh
    throw new Error(`Can't read ${file}. Fix it, or delete it to start over.`, { cause: e })
  }
}

/** The games by their address, and the names their records are kept under. */
const TITLES = {
  'split-the-g': 'Split the G',
  'nullo-crash': 'Nullo Crash',
  'blow-the-shack': 'Blow the Shack',
  'shack-street': 'Shack Street',
  bongaroo: 'Bongaroo',
}

/** Coins the house adds to the jackpot for every finished pint, since a pint is free. The other games add a share of each bet. */
const PINT_ADDS = 10

export function createGames({ file, clock = Date.now, random = () => randomInt(2 ** 32) / 2 ** 32, redo = false }: Options = {}) {
  const saved = load(file, clock())
  const bank = saved.club

  let written = JSON.stringify(saved)
  /** Everything goes in one file at once, so coins and results always match. */
  function save() {
    const text = JSON.stringify(saved)
    if (!file || text === written) return
    try {
      writeFileSync(`${file}.new`, text)
      renameSync(`${file}.new`, file)
      written = text
    } catch (e) {
      // Such as a backup program holding the file: the next save tries again
      console.error(`Couldn't save the games: ${(e as Error).message}`)
    }
  }
  if (file) setInterval(save, SAVE_MS).unref()

  function join(id: string) {
    const now = clock()
    club.roll(bank, now)
    const today = split.dayOf(now)
    let account = bank.accounts.find((a) => a.id === id)
    if (!account) {
      account = { id, name: `Guest ${bank.accounts.length + 1}`, coins: START_COINS, week: 0, played: false }
      bank.accounts.push(account)
    } else if (saved.topUps[id] !== today) account.coins = Math.max(account.coins, START_COINS)
    saved.topUps[id] = today
    return account
  }

  /** Tells everyone when a win is at least `min` times the bet. */
  function brag(id: string, game: string, bet: number, won: number, min: number, text = `${Number((won / bet).toFixed(1))}x`) {
    if (won >= bet * min) club.announce(bank, id, game, text, won, clock())
  }

  /** The same id again gives the same result, without running `play`. */
  function once<Result>(results: [string, Result][], playerId: string, id: string, play: () => Result): Result {
    if (typeof id !== 'string' || !id || id.length > 100) throw new Error('That play has no id.')
    const key = `${playerId} ${id}`
    const before = results.find(([k]) => k === key)
    if (before) return before[1]
    const result = play()
    results.push([key, result])
    const mine = results.filter(([k]) => k.startsWith(`${playerId} `))
    if (mine.length > KEPT_RESULTS) results.splice(results.indexOf(mine[0]!), 1)
    return result
  }

  function daysNow() {
    const now = clock()
    const key = split.dayOf(now)
    if (saved.pints[0]?.key !== key) saved.pints.unshift({ key, pours: [] })
    for (const day of saved.pints) {
      const players = split.closeDay(day, now)
      if (!players) continue
      club.sharePot(bank, day.key, players, now)
      if (players.length) for (const { playerId, won } of bank.jackpot!.shares) if (won) pints.share(saved.split, playerId)
    }
    // Never drop a day that isn't shared out yet
    saved.pints = saved.pints.filter((day, i) => i < 2 || !day.closed)
    const noon = Date.parse(`${key}T12:00:00Z`)
    const yesterday = new Date(noon - 86_400_000).toISOString().slice(0, 10)
    return { now, today: saved.pints[0]!, yesterday: saved.pints.find((d) => d.key === yesterday) }
  }

  function payBets(round: crash.Round | undefined, now: number) {
    for (const bet of round ? crash.finished(round, now) : []) {
      if (saved.paidBets.includes(bet.playerId)) continue
      saved.paidBets.push(bet.playerId)
      club.recordBet(bank, bet.playerId, 'Nullo Crash', bet.amount, bet.won ?? 0)
      club.feedPot(bank, bet.amount)
      if (bet.won === undefined) continue
      club.pay(bank, bet.playerId, bet.won)
      air.out(saved.air, round!.id, bet.playerId, bet.cashedAt!, now)
      brag(bet.playerId, 'Nullo Crash', bet.amount, bet.won, 5)
    }
  }
  function roundNow() {
    const now = clock()
    const last = saved.round
    const round = (redo ? crash.advanceHeld : crash.advance)(last, now, random)
    payBets(last, now)
    if (round.id !== last?.id) {
      saved.paidBets = []
      if (last) air.over(saved.air, last)
    }
    saved.round = round
    air.open(saved.air, round, club.weekOf(now), now)
    return { round, now }
  }

  function payTrades(day: number, trades: market.SavedTrade[]) {
    for (const trade of trades) {
      const { playerId, amount, won = 0 } = trade
      street.count(saved.street, day, trade)
      club.pay(bank, playerId, won)
      const text = `+${Math.round((won / amount - 1) * 100)}%`
      club.recordBet(bank, playerId, 'Shack Street', amount, won, text)
      club.feedPot(bank, amount)
      brag(playerId, 'Shack Street', amount, won, 1.5, text)
    }
  }
  function marketNow() {
    const now = clock()
    const today = market.dayOf(now)
    if (saved.market && saved.market.day !== today) {
      payTrades(saved.market.day, market.settle(saved.market, now))
      street.over(saved.street, saved.market)
      saved.marketBefore = saved.market
      saved.market = undefined
    }
    const day = (saved.market ??= { day: today, prices: market.drawPrices(random), trades: [] })
    payTrades(today, market.settle(day, now))
    return { day, now }
  }

  /** Their best in one game, from the club. It's older than the milestones. */
  const bestOf = (playerId: string, game: keyof typeof TITLES) => bank.accounts.find((a) => a.id === playerId)?.records?.[TITLES[game]]?.best ?? 0
  const blowOf = (playerId: string) => blow.progressOf(saved.blow, playerId, bestOf(playerId, 'blow-the-shack'))
  function splitOf(playerId: string) {
    // Shares out yesterday's jackpot first
    const { today } = daysNow()
    return pints.progressOf(saved.split, playerId, today.key, bestOf(playerId, 'split-the-g'))
  }

  type Me = { id: string; name: string }
  const games = {
    club: (me: Me): Synced<ClubApi> => {
      const state = () => {
        // Pays yesterday's jackpot, whichever game people are in
        daysNow()
        return club.view(bank, me.id, clock())
      }
      return {
        state,
        react(winId, reaction) {
          club.react(bank, me.id, winId, reaction)
          return state()
        },
      }
    },

    /** Who's best in each game, for the tiles of the games page. */
    leaders: (me: Me) => ({
      all: () =>
        Object.fromEntries(
          Object.entries(TITLES).map(([id, title]) => [
            id,
            bank.accounts
              .map((account) => ({ name: account.name, mine: account.id === me.id, best: 0, text: '', ...account.records?.[title] }))
              .filter(({ best }) => best > 0)
              .sort((a, b) => b.best - a.best)
              .slice(0, 20)
              .map(({ name, mine, text }) => ({ name, mine, text })),
          ]),
        ),
    }),

    'split-the-g': (me: Me): Synced<Required<SplitTheGApi>> => {
      const state = () => {
        const { now, today, yesterday } = daysNow()
        return split.view(today, yesterday, me.id, now, redo)
      }
      return {
        state,
        progress: () => splitOf(me.id),
        start(shape) {
          const { now, today } = daysNow()
          return split.start(today, me.id, me.name, randomUUID(), Math.floor(random() * 2 ** 32), now, redo, shape)
        },
        finish(id, tilts) {
          const { now } = daysNow()
          const again = saved.pints.some((day) => day.pours.some((pour) => pour.id === id && pour.verdict))
          const verdict = split.finish(saved.pints, me.id, id, tilts, now)
          const { score } = verdict
          if (!again) {
            club.feedPot(bank, PINT_ADDS / club.POT_SHARE)
            const day = saved.pints.find((d) => d.pours.some((pour) => pour.id === id))!
            pints.count(saved.split, me.id, day.key, day.pours.find((pour) => pour.id === id)!.shape ?? 0, verdict)
          }
          club.recordScore(bank, me.id, 'Split the G', score, `${score.toFixed(2)}%`)
          return state()
        },
      }
    },

    'nullo-crash': (me: Me): Synced<Required<CrashApi>> => {
      const state = () => {
        const { round, now } = roundNow()
        return { ...crash.view(round, me.id, now), ...air.view(saved.air, me.id, now) }
      }
      const crew = () => air.crew(saved.air, me.id)
      return {
        state,
        bet(roundId, amount) {
          const { round, now } = roundNow()
          if (!round.bets.some((b) => b.playerId === me.id)) {
            club.check(bank, me.id, amount)
            crash.placeBet(round, me.id, me.name, roundId, amount, now)
            club.take(bank, me.id, amount)
          }
          return state()
        },
        cashOut(roundId) {
          const { round, now } = roundNow()
          crash.cashOut(round, me.id, roundId, now)
          payBets(round, now)
          return state()
        },
        launch(height, real) {
          if (!redo) throw new Error('Only while testing.')
          const { round, now } = roundNow()
          crash.launch(round, now, height, real === true)
          return state()
        },
        cheer(emoji) {
          const { round, now } = roundNow()
          crash.cheer(round, me.id, me.name, emoji, now)
        },
        crew,
        pump(roundId, count) {
          const { round, now } = roundNow()
          air.pump(saved.air, round, me.id, roundId, count, now)
        },
        land(roundId, x) {
          const { now } = roundNow()
          air.land(saved.air, me.id, me.name, roundId, x, now)
          return crew()
        },
        meet(roundId, friend) {
          const { round, now } = roundNow()
          air.meet(saved.air, round, me.id, roundId, friend, now)
          return crew()
        },
      }
    },

    bongaroo: (me: Me): Synced<Required<RooApi>> => ({
      progress: () => roo.progressOf(saved.roo, me.id),
      drop: (id, bet) =>
        once(saved.drops, me.id, id, () => {
          const result = drop(bet, random)
          club.take(bank, me.id, bet)
          club.pay(bank, me.id, result.won)
          club.recordBet(bank, me.id, 'Bongaroo', bet, result.won)
          brag(me.id, 'Bongaroo', bet, result.won, 6)
          roo.count(saved.roo, me.id, bet, result)
          club.feedPot(bank, bet)
          return result
        }),
    }),

    'blow-the-shack': (me: Me): Synced<Required<BlowApi>> => ({
      progress: () => blowOf(me.id),
      spin: (id: string, bet: number, buy?: Bought) =>
        once(saved.spins, me.id, id, () => {
          // A list like ['free'] has the price of one bonus, but would play the other
          if (buy != null && typeof buy !== 'string') throw new Error('Unknown bonus.')
          const result = spin(bet, random, buy)
          const cost = costOf(bet, buy)
          club.take(bank, me.id, cost)
          club.pay(bank, me.id, result.won)
          club.recordBet(bank, me.id, 'Blow the Shack', cost, result.won)
          // Against the price of the bonus, like the records: 2x is 2x
          brag(me.id, 'Blow the Shack', cost, result.won, buy ? 2 : 10)
          blow.count(saved.blow, me.id, cost, result)
          club.feedPot(bank, cost)
          return result
        }),
    }),

    'shack-street': (me: Me): Synced<Required<StreetApi>> => {
      const state = () => {
        const { day, now } = marketNow()
        return market.view(day, saved.marketBefore, me.id, now)
      }
      return {
        state,
        progress() {
          marketNow()
          return street.progressOf(saved.street, me.id)
        },
        open(side, amount, target) {
          const { day, now } = marketNow()
          club.check(bank, me.id, amount)
          market.open(day, me.id, me.name, side, amount, now, target)
          club.take(bank, me.id, amount)
          return state()
        },
        close(id) {
          const { day, now } = marketNow()
          payTrades(day.day, [market.close(day, me.id, id, now)])
          return state()
        },
      }
    },
  }

  return {
    save,
    /** What a player did in Nullo Crash, and the milestones they reached: for the player's collection, and to check a claim. */
    crashProgress(playerId: string) {
      roundNow()
      const { met, secret } = air.crew(saved.air, playerId)
      const best = bank.accounts.find((a) => a.id === playerId)?.records?.[TITLES['nullo-crash']]?.best ?? 0
      const progress = { best, met: Object.keys(met).length, secret }
      return { ...progress, reached: reached(progress) }
    },
    /** The same for Shack Street. */
    streetProgress(playerId: string) {
      marketNow()
      const progress = street.progressOf(saved.street, playerId)
      return { ...progress, reached: streetReached(progress) }
    },
    /** The same for Bongaroo. */
    rooProgress(playerId: string) {
      const progress = roo.progressOf(saved.roo, playerId)
      return { ...progress, reached: rooReached(progress) }
    },
    /** The same for Blow the Shack. */
    blowProgress(playerId: string) {
      const progress = blowOf(playerId)
      return { ...progress, reached: blowReached(progress) }
    },
    /** The same for Split the G. */
    splitProgress(playerId: string) {
      const progress = splitOf(playerId)
      return { ...progress, reached: splitReached(progress) }
    },
    /** Runs from start to end without waiting for anything, so two calls can never mix. */
    handle(playerId: string, game: string, call: string, args: unknown[]): unknown {
      const me = join(playerId)
      const api = (Object.hasOwn(games, game) ? games[game as keyof typeof games](me) : {}) as Record<string, (...args: unknown[]) => unknown>
      if (!Object.hasOwn(api, call) || !Array.isArray(args)) throw new Error('Unknown call')
      return api[call]!(...args) ?? null
    },
  }
}
