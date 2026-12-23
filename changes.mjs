// `npm run changes`: what is different in public/ from the original nullos.ca.
// original/checksums.json has the fingerprint of every file as it was on nullos.ca, and original/ has the ones we edited.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const original = JSON.parse(readFileSync(new URL('original/checksums.json', import.meta.url), 'utf8'))
const log = readFileSync(new URL('CHANGES.md', import.meta.url), 'utf8')
const publicDir = new URL('public/', import.meta.url)
const hash = (url) => createHash('sha256').update(readFileSync(url)).digest('hex')

const now = readdirSync(publicDir, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => relative(fileURLToPath(publicDir), join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
const changes = [
  ...now.filter((file) => original[file] && original[file] !== hash(new URL(file, publicDir))).map((file) => ['edited', file]),
  ...now.filter((file) => !original[file]).map((file) => ['added', file]),
  ...Object.keys(original).filter((file) => !now.includes(file)).map((file) => ['removed', file]),
]
for (const [kind, file] of changes) {
  const missing = log.includes(file) ? '' : '   <- not in CHANGES.md yet'
  if (missing) process.exitCode = 1
  console.log(`${kind.padEnd(8)}${file}${missing}`)
}
console.log(`${Object.keys(original).length} original files, ${changes.length} changes`)
