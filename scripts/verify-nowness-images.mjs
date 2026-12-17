#!/usr/bin/env node
// Asserts, for src/features/nowness/data.ts:
//  - every image path referenced (image/cover/shopImages/imageFocus) exists under public/images/
//  - every OVER IT brand image in public/images/nowness/ is actually used somewhere in the hub
//  - every brand image has a focal point in `imageFocus`
//  - every shopProducts / shopImages slug is a real product slug in the catalog sources
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = readFileSync(join(root, 'src/features/nowness/data.ts'), 'utf8')

let failures = 0
const fail = (msg) => {
  console.error(`✗ ${msg}`)
  failures++
}

// Any quoted path ending in an image extension.
const imagePaths = new Set([...src.matchAll(/'([A-Za-z0-9_./-]+\.(?:jpe?g|png|webp|avif))'/g)].map((m) => m[1]))
for (const p of imagePaths) {
  const file = join(root, 'public/images', p.replace(/^\/+/, '').replace(/^images\//, ''))
  if (!existsSync(file)) fail(`missing image: ${p}`)
}

// Image paths used as content (not just as imageFocus keys).
const focusBlock = src.match(/export const imageFocus[^{]*\{([\s\S]*?)\n\}/)?.[1] ?? ''
const focusKeys = new Set([...focusBlock.matchAll(/'([^']+\.jpg)'\s*:/g)].map((m) => m[1]))
const contentSrc = src.replace(focusBlock, '')
const usedPaths = new Set([...contentSrc.matchAll(/'([A-Za-z0-9_./-]+\.(?:jpe?g|png|webp|avif))'/g)].map((m) => m[1]))

const brandFiles = readdirSync(join(root, 'public/images/nowness')).filter((f) => /^oi-.*\.jpg$/.test(f))
let brandUsed = 0
for (const f of brandFiles) {
  const key = `nowness/${f}`
  if (usedPaths.has(key)) brandUsed++
  else fail(`brand image never used: ${key}`)
  if (!focusKeys.has(key)) fail(`brand image has no focal point in imageFocus: ${key}`)
}

const nonBrand = [...usedPaths].filter((p) => !p.startsWith('nowness/'))

const catalogSrc = ['src/data/products.ts', 'src/features/catalog/catalog.ts']
  .map((f) => readFileSync(join(root, f), 'utf8'))
  .join('\n')
const knownSlugs = new Set([...catalogSrc.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]))
const shopSlugs = new Set()
for (const m of src.matchAll(/shopProducts:\s*\[([^\]]*)\]/g)) {
  for (const s of m[1].matchAll(/'([^']+)'/g)) shopSlugs.add(s[1])
}
for (const m of src.matchAll(/shopImages:\s*\{([^}]*)\}/g)) {
  for (const s of m[1].matchAll(/'([a-z0-9-]+)'\s*:/g)) shopSlugs.add(s[1])
}
for (const s of shopSlugs) {
  if (!knownSlugs.has(s)) fail(`unknown product slug: ${s}`)
}

if (failures) {
  console.error(`\n${failures} problem(s) found.`)
  process.exit(1)
}
console.log(
  `✓ ${imagePaths.size} NOWNESS images exist; ${brandUsed}/${brandFiles.length} OVER IT brand images used, all with focal points;` +
    ` ${nonBrand.length} non-brand images; ${shopSlugs.size} shop product slugs are real.`,
)
