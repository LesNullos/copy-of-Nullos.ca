import { stockOf } from '../../games/shack-street/rules'

// What each day's ticker is called here, and its own headlines. The order of the days comes from the rules. GOON is a crypto coin.
type Ticker = 'PEEP' | 'PINT' | 'ROO' | 'WOLF' | 'SHAK' | 'GOON'
interface Company {
  name: string
  up: string[]
  down: string[]
}
export const COMPANIES: Record<Ticker, Company> = {
  PEEP: {
    name: 'Peep Airlines',
    up: ['lands on time for once', 'adds legroom', 'finds everyone\'s luggage', 'brings back free peanuts'],
    down: ['lost every suitcase', 'flew to the wrong Paris', 'ran out of peanuts', 'pilot is asking for directions'],
  },
  PINT: {
    name: 'Split G Breweries',
    up: ['invents a second flavour', 'splits the G perfectly', 'opens a pub on the Moon', 'signs a deal with Costco'],
    down: ['spilled the whole batch', 'forgot the foam', 'delivered it warm', 'factory is full of raccoons'],
  },
  ROO: {
    name: 'Bongaroo Racing',
    up: ['breaks the lap record', 'signs a faster kangaroo', 'wins by a pouch', 'sells out the grandstand'],
    down: ['hopped the wrong way', 'fell asleep at the start', 'jumped over the finish line', 'loses a race to a duck'],
  },
  WOLF: {
    name: 'Huff & Sons Demolition',
    up: ['blows down a whole block', 'buys a bigger wrecking ball', 'huffs AND puffs', 'gets the straw house contract'],
    down: ['beaten by a brick house', 'is out of breath', 'demolished its own office', 'loses a lawsuit to three pigs'],
  },
  SHAK: {
    name: 'Shack Real Estate',
    up: ['adds a second spa', 'finishes phase 3', 'gets more solar panels', 'has a bidding war'],
    down: ['was a shed all along', 'has a leaky roof', 'lost the key', 'spa is cold'],
  },
  GOON: {
    name: 'Goon Coin · crypto',
    up: ['goes to the moon', 'whale just bought in', 'is "basically free money", says a cousin', 'finds a lost wallet', 'diamond hands hold the line'],
    down: ['whale just sold', 'forgot its password', 'dev went on vacation', 'gets rug pulled', 'miners tripped on the plug'],
  },
}
export const tickerOf = (day: number) => stockOf(day).ticker as Ticker
export const nameOf = (day: number) => COMPANIES[tickerOf(day)].name

/** The headline for a big jump: the same on every phone. */
export function headline(day: number, tick: number, up: boolean) {
  const ticker = tickerOf(day)
  const list = COMPANIES[ticker][up ? 'up' : 'down']
  return `${ticker} ${list[(day * 7 + tick * 5) % list.length]}`
}
