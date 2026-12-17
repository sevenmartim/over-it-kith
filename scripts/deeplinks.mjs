#!/usr/bin/env node
/**
 * GitHub Pages deep links: Pages has no SPA rewrites, so every client route that can be opened
 * directly needs a physical <route>/index.html (a copy of dist/index.html; the router takes over).
 *
 * 1. Route list → scripts/routes.json, parsed (no TS runtime) from src/data/*.ts:
 *    - product slugs: every `slug: '…'` literal in the product data files, plus the archive
 *      factory calls `hoodie(n, '<s>', …)` / `crew(n, '<s>', …)` (slug = prefix + s)
 *    - collection slugs: every `slug: '…'` in src/data/collections.ts
 *    - plus the static app routes and any route already deployed on origin/gh-pages.
 * 2. Copies dist/index.html to dist/<route>/index.html for each route, and dist/404.html.
 *
 * Usage: node scripts/deeplinks.mjs [distDir=dist]
 */
import { execSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, process.argv[2] ?? 'dist')
const read = (f) => readFileSync(join(root, f), 'utf8')
const slugLiterals = (src) => [...src.matchAll(/\bslug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1])

const PRODUCT_FILES = ['src/data/overitBrand.ts', 'src/data/overitPilot.ts', 'src/data/overitArchive.ts']
const products = new Set()
for (const f of PRODUCT_FILES) {
  const src = read(f)
  slugLiterals(src).forEach((s) => products.add(s))
  // Archive factories: `slug: \`over-it-essentials-hoodie-${slug}\`` + `hoodie(1, 'ash-black', …)`
  for (const [, fn, prefix] of src.matchAll(/const (\w+) = \([^)]*\): Product => \(\{[\s\S]*?slug: `([a-z0-9-]+)\$\{slug\}`/g)) {
    for (const m of src.matchAll(new RegExp(`\\b${fn}\\(\\d+,\\s*'([a-z0-9-]+)'`, 'g'))) products.add(prefix + m[1])
  }
}
const collections = new Set(slugLiterals(read('src/data/collections.ts')))

const STATIC = ['', 'collections', 'catalog', 'lookbook', 'journal', 'account', 'stores', 'hospitality', 'investors', 'releases', 'watch', 'search', 'checkout']

let deployed = []
try {
  deployed = execSync('git ls-tree -r --name-only origin/gh-pages', { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
    .split('\n')
    .filter((f) => f.endsWith('index.html'))
    .map((f) => f.replace(/\/?index\.html$/, ''))
} catch {
  console.warn('[deeplinks] origin/gh-pages not available — skipping deployed routes')
}

const routes = [
  ...new Set([
    ...STATIC,
    ...deployed,
    ...[...collections].map((s) => `collections/${s}`),
    ...[...products].map((s) => `products/${s}`),
  ]),
].sort()

writeFileSync(
  join(root, 'scripts/routes.json'),
  JSON.stringify({ products: [...products].sort(), collections: [...collections].sort(), routes }, null, 2) + '\n',
)

const index = join(dist, 'index.html')
if (!existsSync(index)) {
  console.error(`[deeplinks] ${index} not found — run vite build first`)
  process.exit(1)
}
let written = 0
for (const r of routes) {
  if (!r) continue
  const dir = join(dist, r)
  mkdirSync(dir, { recursive: true })
  copyFileSync(index, join(dir, 'index.html'))
  written++
}
copyFileSync(index, join(dist, '404.html'))
console.log(`[deeplinks] products=${products.size} collections=${collections.size} routes=${written} (+404.html) → scripts/routes.json`)
