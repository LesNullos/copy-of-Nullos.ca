// Serves the copy of nullos.ca: the site's own files from public/, and its saved public data from data/.
// Nothing here ever calls nullos.ca. The games from LesNullos/new-games are the only thing that saves: see new-games/server.ts.
import { randomUUID } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { networkInterfaces } from 'node:os'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createGames } from './new-games/built/server.mjs'
import { testAnswer, testFiles, testPage } from './testing.mjs'

const root = fileURLToPath(new URL('.', import.meta.url))
const publicDir = join(root, 'public')
const port = Number(process.env.PORT ?? 3000)
/** `npm run dev`: already signed in, and Split the G as often as you like, with the glass you choose. */
const testing = process.argv.includes('--testing')

// Testing has its own file, so its pints and coins never count in the normal one
const games = createGames({ file: process.env.GAMES_FILE ?? join(root, testing ? '.new-games.testing.json' : '.new-games.json'), redo: testing })
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    games.save()
    process.exit()
  })
}

/** There are no accounts here, so each browser gets a secret id of its own. It's never shown to anyone. */
const playerOf = (req) => /(?:^|; )player=([\w-]{36})(?:;|$)/.exec(req.headers.cookie ?? '')?.[1]
const playerCookie = (id) => `player=${id}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax`

async function answerGames(req, res) {
  const player = playerOf(req) ?? randomUUID()
  const json = (status, body) =>
    res.writeHead(status, { ...headers, 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Set-Cookie': playerCookie(player) }).end(JSON.stringify(body))
  if (req.method !== 'POST') return json(405, { message: 'Use POST' })
  try {
    let text = ''
    for await (const chunk of req) {
      text += chunk
      if (text.length > 10_000) return json(413, { message: 'Too big' })
    }
    const { game, call, args } = JSON.parse(text)
    json(200, games.handle(player, game, call, args))
  } catch (e) {
    // The games refuse with a plain Error that the player can read
    const readable = e?.constructor === Error
    if (!readable) console.error(e)
    json(400, { message: readable ? e.message : 'Something went wrong. Try again.' })
  }
}

const types = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.woff': 'application/font-woff',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
}

const headers = { 'X-Frame-Options': 'DENY', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' }

/** The saved answer for a public read, or undefined when the real site needs a login for it. */
function savedFile(name, query) {
  if (name === 'season' && query.has('all')) return 'season.all.json'
  if (name === 'season' && query.has('year')) return `season.${query.get('year')}.json`
  if (name === 'season' && !query.size) return 'season.json'
  if (name === 'polls' && query.has('list')) return 'polls.list.json'
  if (name === 'polls' && query.has('poll')) return `polls.${query.get('poll')}.json`
  if (name === 'collection' && query.has('games')) return 'collection.games.json'
  if (['profile', 'packs', 'cardart'].includes(name)) return `${name}.json`
}

const saved = async (file) => JSON.parse(await readFile(join(root, 'data', file), 'utf8'))

/** What the admin page reads, without a password. Bets, accounts and game stats were never public, so they are empty. */
async function adminAnswer(method, name, query) {
  // The awards tab asks the server to add missing polls when it opens: there are none to add.
  if (method === 'POST' && name === 'polls' && query.has('onboard')) return { added: [] }
  if (method !== 'GET') return
  if (name === 'bets') return []
  if (name === 'collection' && query.has('accounts')) return { accounts: [], cards: 0 }
  if (name === 'collection' && query.has('gameStats')) return { locks: await saved('collection.games.json'), players: [] }
  if (name === 'polls' && query.has('results')) {
    const polls = (await saved('polls.list.json')).map(async ({ state, ...details }) => {
      const { results } = await saved(`polls.${details.id}.json`)
      return { poll: details.id, votes: results.votes, counts: results.counts, details, state }
    })
    return { polls: await Promise.all(polls) }
  }
}

/** What was sent, as JSON. */
async function bodyOf(req) {
  let text = ''
  for await (const chunk of req) if ((text += chunk).length > 10_000) return {}
  try {
    return JSON.parse(text) ?? {}
  } catch {
    return {}
  }
}

async function answerApi(req, res, url) {
  const json = (status, body) => res.writeHead(status, { ...headers, 'Content-Type': 'application/json' }).end(body)
  const name = url.pathname.split('/').pop()
  const admin = await adminAnswer(req.method, name, url.searchParams)
  if (admin) return json(200, JSON.stringify(admin))
  const test = testing && (await testAnswer(req.method, name, url.searchParams, () => ({ crash: games.crashProgress(playerOf(req) ?? ''), street: games.streetProgress(playerOf(req) ?? ''), roo: games.rooProgress(playerOf(req) ?? ''), blow: games.blowProgress(playerOf(req) ?? ''), split: games.splitProgress(playerOf(req) ?? '') }), () => bodyOf(req)))
  if (test?.refused) return json(400, JSON.stringify({ message: test.refused }))
  if (test) return json(200, JSON.stringify(test))
  if (req.method !== 'GET') return json(503, JSON.stringify({ message: 'This is a copy of nullos.ca: nothing can be saved here' }))
  const file = savedFile(name, url.searchParams)
  if (!file) return json(401, JSON.stringify({ message: 'Sign in first' }))
  if (!/^[\w.-]+$/.test(file)) return json(404, JSON.stringify({ message: 'Not found' }))
  const body = await readFile(join(root, 'data', file)).catch(() => undefined)
  return body ? json(200, body) : json(404, JSON.stringify({ message: 'Not found' }))
}

async function answerFile(req, res, url) {
  if (testing && testFiles[url.pathname]) return res.writeHead(200, { ...headers, 'Content-Type': types['.js'], 'Cache-Control': 'no-store' }).end(testFiles[url.pathname])
  let file = normalize(join(publicDir, decodeURIComponent(url.pathname)))
  if (!file.startsWith(publicDir + sep)) file = join(publicDir, 'index.html')
  let info = await stat(file).catch(() => undefined)
  // Like Netlify: every address that isn't a file opens the app, which shows the right page.
  if (!info?.isFile()) info = await stat((file = join(publicDir, 'index.html')))

  const head = { ...headers, 'Content-Type': types[extname(file).toLowerCase()] ?? 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'public,max-age=0,must-revalidate' }
  // Before the first game call, so that calls sent together are all from the same player
  if (extname(file) === '.html' && !playerOf(req)) head['Set-Cookie'] = playerCookie(randomUUID())
  if (testing && extname(file) === '.html') return res.writeHead(200, { ...head, 'Cache-Control': 'no-store' }).end(testPage(await readFile(file, 'utf8')))
  // iPhones only play sounds and videos from servers that can send part of a file.
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '')
  const start = range ? Number(range[1]) : 0
  const end = range?.[2] ? Math.min(Number(range[2]), info.size - 1) : info.size - 1
  if (range && start > end) return res.writeHead(416, { 'Content-Range': `bytes */${info.size}` }).end()
  if (range) head['Content-Range'] = `bytes ${start}-${end}/${info.size}`
  res.writeHead(range ? 206 : 200, { ...head, 'Content-Length': end - start + 1 })
  if (req.method === 'HEAD') return res.end()
  createReadStream(file, { start, end }).pipe(res)
}

createServer((req, res) => {
  Promise.resolve()
    .then(() => {
      const url = new URL(req.url, 'http://localhost')
      if (url.pathname === '/api/new-games') return answerGames(req, res)
      return url.pathname.startsWith('/.netlify/functions/') ? answerApi(req, res, url) : answerFile(req, res, url)
    })
    .catch(() => (res.headersSent ? res.destroy() : res.writeHead(400).end()))
}).listen(port, () => {
  if (testing) console.log('Testing: signed in as Tester, and Split the G has no daily limit.')
  console.log(`On this computer:             http://localhost:${port}`)
  for (const { address } of Object.values(networkInterfaces()).flat().filter((a) => a.family === 'IPv4' && /^(192\.168|10|172\.(1[6-9]|2\d|3[01]))\./.test(a.address)))
    console.log(`On a phone on the same Wi-Fi: http://${address}:${port}`)
})
