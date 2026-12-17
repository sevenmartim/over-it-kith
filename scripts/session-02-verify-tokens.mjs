// Session 02: compile docs/kith-tokens.css with the project's Tailwind v4 and
// assert the new tokens generate the expected utilities without hijacking
// built-ins such as max-w-sm. Usage: node scripts/session-02-verify-tokens.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { compile } = await import(pathToFileURL(path.join(root, 'node_modules/tailwindcss/dist/lib.mjs')).href)
const twBase = fs.readFileSync(path.join(root, 'node_modules/tailwindcss/index.css'), 'utf8')
const tokens = fs.readFileSync(path.join(root, 'docs/kith-tokens.css'), 'utf8')

const compiler = await compile(`@import "tailwindcss";\n${tokens}`, {
  base: root,
  loadStylesheet: async () => ({ content: twBase, base: root, path: 'tailwindcss/index.css' }),
})
const css = compiler.build([
  'max-w-sm', 'max-w-md', 'max-w-lg', 'w-sm', 'p-k-sm', 'gap-k-sm', 'tabletl:px-k-md',
  'text-12', 'tracking-nav', 'font-serif', 'btn-kith', 'h1-kith', 'hero-scrim', 'text-body', 'widescreen:text-14',
])

const checks = [
  ['max-w-sm uses container', /\.max-w-sm\s*\{\s*max-width:\s*var\(--container-sm\)/],
  ['max-w-md uses container', /\.max-w-md\s*\{\s*max-width:\s*var\(--container-md\)/],
  ['p-k-sm = 18px token', /\.p-k-sm\s*\{\s*padding:\s*var\(--spacing-k-sm\)/],
  ['tabletl:px-k-md at 64rem', /@media \(width >= 64rem\)\s*\{\s*\.tabletl\\:px-k-md/],
  ['text-12', /\.text-12\s*\{\s*font-size:\s*var\(--text-12\)/],
  ['tracking-nav', /\.tracking-nav\s*\{[^}]*letter-spacing:\s*var\(--tracking-nav\)/],
  ['font-serif', /\.font-serif\s*\{\s*font-family:\s*var\(--font-serif\)/],
  ['btn-kith', /\.btn-kith\s*\{[^}]*min-width:\s*7\.5rem/],
  ['hero-scrim', /\.hero-scrim\s*\{/],
]
let failed = 0
for (const [name, re] of checks) {
  const ok = re.test(css)
  if (!ok) failed++
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`)
}
process.exit(failed ? 1 : 0)
