// Only for `npm run dev`: a player who is already signed in, so nothing needs a login while testing.
// Nothing in public/ is edited for this: server.mjs sends these answers in place of the real ones.
import { readFile } from 'node:fs/promises'

const TESTER = { uid: 'tester', displayName: 'Tester', email: 'tester@example.com' }

/** Stands in for Firebase, so testing never touches the real accounts. Signing out works, until the page is reloaded. */
const firebaseApp = 'export const initializeApp = () => ({})'
const firebaseAuth = `
const tester = { ...${JSON.stringify(TESTER)}, getIdToken: async () => 'testing' }
const auth = { currentUser: tester }
let tell = () => {}
const become = (user) => {
  auth.currentUser = user
  tell(user)
  return { user }
}
export const getAuth = () => auth
export const onAuthStateChanged = (_, listener) => {
  tell = listener
  queueMicrotask(() => listener(auth.currentUser))
}
export const signOut = async () => void become(null)
export const signInWithEmailAndPassword = async () => become(tester)
export const createUserWithEmailAndPassword = async () => become(tester)
export const signInWithPopup = async () => become(tester)
export const sendPasswordResetEmail = async () => {}
export const updateProfile = async () => {}
export class GoogleAuthProvider {}
`
/** Files of the site that are answered with something else while testing. */
export const testFiles = {
  '/assets/index.esm-BlljdvZ8.js': firebaseApp,
  '/assets/index.esm-DKmoQ8f2.js': firebaseAuth,
}

/** The site only looks for an account right away if someone was signed in the last time. */
export const testPage = (html) => html.replace('<head>', `<head><script>localStorage.setItem('nullos.signedIn', '1')</script>`)

/** Every card there is, some twice so there are spares to trade or burn. Most special ones are only listed in the site's own code. */
async function allCards() {
  const read = (file) => readFile(new URL(file, import.meta.url), 'utf8')
  const [seasons, packs, site] = await Promise.all([
    read('data/season.all.json').then(JSON.parse),
    read('data/packs.json').then(JSON.parse),
    read('public/assets/index-BoLM1i0I.js'),
  ])
  const yearly = seasons.flatMap(({ year, players }) => players.map((player) => `${year}-${player}`))
  const special = [...site.matchAll(/\{id:`([\w-]+)`,(?:sound:`[^`]*`,)?(?:title:`[^`]*`,)?year:/g)].map((match) => match[1])
  const added = packs.cards.map((card) => card.id)
  return Object.fromEntries([...yearly, ...special, ...added].map((id, i) => [id, i % 3 === 0 ? 2 : 1]))
}

/** Made-up players and scores, so the leaderboards have something to show. */
const sample = (i, scores) => ({ id: `sample-${i}`, name: `Player ${i}`, ...scores })
const sampleLeaders = {
  bird: [sample(1, { best: 42, today: 12, runs: 31 }), sample(2, { best: 27, today: 0, runs: 18 }), sample(3, { best: 9, today: 9, runs: 4 })],
  jockey: [sample(2, { best: 118, today: 64, runs: 22 }), sample(1, { best: 90, today: 0, runs: 12 })],
  slots: [sample(3, { net: 340, spins: 120 }), sample(1, { net: -80, spins: 45 })],
  baccarat: [sample(1, { net: 150, spins: 30 }), sample(2, { net: -60, spins: 15 })],
}

/** What the server says to a signed-in player. Undefined for anything else: that's answered as usual. */
export async function testAnswer(method, name, query) {
  if (method !== 'GET') return
  if (name === 'trades') return []
  if (name !== 'collection') return
  if (query.has('leaders')) return sampleLeaders
  if (query.has('all')) return []
  if (!query.size) return { name: TESTER.displayName, cards: await allCards(), coins: 1000, packs: 3, special: {}, opened: 20, claimed: ['first-pack', 'lore'], secrets: [], created: '2026-01-01T12:00:00Z' }
}
