// Stops `npm run deploy` while any placeholder text is still in src/data.js.
import { readFileSync } from 'node:fs'

const text = readFileSync(new URL('../src/data.js', import.meta.url), 'utf8')
const lines = text.split('\n')
const hits = lines
  .map((line, i) => ({ line, n: i + 1 }))
  .filter(({ line }) => line.includes('REPLACE:'))

if (hits.length) {
  console.error(`\nFound ${hits.length} placeholder(s) in src/data.js. Fill these in before deploying:\n`)
  hits.forEach(({ line, n }) => console.error(`  line ${n}: ${line.trim()}`))
  console.error('')
  process.exit(1)
}
console.log('No placeholders left in src/data.js.')
