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

/** Cards of the finished years: most of them, some twice, so the binder shows both found and missing ones. */
async function someCards() {
  const seasons = JSON.parse(await readFile(new URL('data/season.all.json', import.meta.url), 'utf8'))
  const ids = seasons.flatMap(({ year, players }) => players.map((player) => `${year}-${player}`))
  return Object.fromEntries(ids.filter((_, i) => i % 4 !== 3).map((id, i) => [id, i % 3 === 0 ? 2 : 1]))
}

/** What the server says to a signed-in player. Undefined for anything else: that's answered as usual. */
export async function testAnswer(method, name, query) {
  if (method !== 'GET') return
  if (name === 'trades') return []
  if (name !== 'collection') return
  if (query.has('leaders')) return { bird: [], jockey: [], slots: [], baccarat: [] }
  if (query.has('all')) return []
  if (!query.size) return { name: TESTER.displayName, cards: await someCards(), coins: 1000, packs: 3, special: {}, opened: 20, claimed: ['first-pack', 'lore'], secrets: [], created: '2026-01-01T12:00:00Z' }
}
