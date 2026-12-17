// Session 19 — bundle size report + budget check. Run after `npm run build`:
//   node scripts/session-19-bundle-report.mjs [--budget-js=250] [--budget-css=60]
// Budgets are gzip KB for the *initial* JS (entry + modulepreloads) / total CSS. Exit 1 if over budget.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const arg = (k, d) => Number(process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d)
const budgetJs = arg('budget-js', 250)
const budgetCss = arg('budget-css', 60)

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/ not found — run `npm run build` first.')
  process.exit(1)
}

const html = readFileSync(join(dist, 'index.html'), 'utf8')
// Initial JS = entry <script> + every <link rel="modulepreload"> (vendor/shared chunks fetched up front).
const entries = new Set([
  ...[...html.matchAll(/<script[^>]+src="\/?([^"]+\.js)"/g)].map((m) => m[1]),
  ...[...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="\/?([^"]+\.js)"/g)].map((m) => m[1]),
])
const assetsDir = join(dist, 'assets')
const kb = (n) => (n / 1024).toFixed(1).padStart(8)

const rows = readdirSync(assetsDir)
  .filter((f) => /\.(js|css)$/.test(f))
  .map((f) => {
    const buf = readFileSync(join(assetsDir, f))
    return { f, raw: statSync(join(assetsDir, f)).size, gz: gzipSync(buf, { level: 9 }).length, entry: entries.has(`assets/${f}`) }
  })
  .sort((a, b) => b.gz - a.gz)

console.log('  raw KB   gzip KB  file')
for (const r of rows) console.log(`${kb(r.raw)}  ${kb(r.gz)}  ${r.f}${r.entry ? '  (initial)' : ''}`)

const entryGz = rows.filter((r) => r.entry).reduce((s, r) => s + r.gz, 0) / 1024
const cssGz = rows.filter((r) => r.f.endsWith('.css')).reduce((s, r) => s + r.gz, 0) / 1024
const chunks = rows.filter((r) => r.f.endsWith('.js')).length
console.log(`\nJS chunks: ${chunks}   initial JS gzip: ${entryGz.toFixed(1)} KB (budget ${budgetJs})   CSS gzip: ${cssGz.toFixed(1)} KB (budget ${budgetCss})`)
if (chunks === 1) console.log('hint: single JS chunk — route-level code splitting (src/features/perf) is not wired in yet.')

let fail = 0
if (entryGz > budgetJs) { console.error(`✗ initial JS over budget by ${(entryGz - budgetJs).toFixed(1)} KB`); fail = 1 }
if (cssGz > budgetCss) { console.error(`✗ CSS over budget by ${(cssGz - budgetCss).toFixed(1)} KB`); fail = 1 }
if (!fail) console.log('✓ within budget')
process.exit(fail)
