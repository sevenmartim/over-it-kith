#!/usr/bin/env node
// Asserts every image referenced in src/features/nowness/data.ts exists under public/images/,
// and every shopProducts slug is a real product slug in the catalog sources.
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = readFileSync(join(root, 'src/features/nowness/data.ts'), 'utf8')

const imagePaths = new Set()
for (const m of src.matchAll(/(?:image|cover):\s*'([^']+)'/g)) imagePaths.add(m[1])

let failures = 0
for (const p of imagePaths) {
  const file = join(root, 'public/images', p.replace(/^\/+/, '').replace(/^images\//, ''))
  if (!existsSync(file)) {
    console.error(`✗ missing image: ${p}`)
    failures++
  }
}

const catalogSrc = ['src/data/products.ts', 'src/features/catalog/catalog.ts']
  .map((f) => readFileSync(join(root, f), 'utf8'))
  .join('\n')
const knownSlugs = new Set([...catalogSrc.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]))
const shopSlugs = new Set()
for (const m of src.matchAll(/shopProducts:\s*\[([^\]]*)\]/g)) {
  for (const s of m[1].matchAll(/'([^']+)'/g)) shopSlugs.add(s[1])
}
for (const s of shopSlugs) {
  if (!knownSlugs.has(s)) {
    console.error(`✗ unknown product slug: ${s}`)
    failures++
  }
}

if (failures) {
  console.error(`\n${failures} problem(s) found.`)
  process.exit(1)
}
console.log(`✓ ${imagePaths.size} NOWNESS images exist; ${shopSlugs.size} shop product slugs are real.`)
