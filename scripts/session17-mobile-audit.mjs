// Session 17 — headless mobile audit: horizontal overflow at 390/768 + PDP buy bar.
// Usage: node scripts/session17-mobile-audit.mjs <baseUrl> [outDir]
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync } from 'node:fs'

const base = process.argv[2] ?? 'http://localhost:4173'
const out = process.argv[3] ?? '/tmp/s17-shots'
mkdirSync(out, { recursive: true })
const port = 9400 + (process.pid % 500)
const chrome = spawn('google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${port}`, `--user-data-dir=/tmp/s17-chrome-${process.pid}`, 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let targets
for (let i = 0; i < 50; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break } catch { await sleep(200) }
}
const page = targets.find((t) => t.type === 'page')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r))
let id = 0
const pending = new Map()
ws.addEventListener('close', () => console.log('ws closed'))
chrome.on('exit', (c, s) => console.log('chrome exit', c, s))
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) } })
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value

const paths = ['/', '/collections/mens', '/collections/womens', '/collections/lookbook', '/collections/winter-2026', '/pages/size-guide', '/pages/returns', '/nope']
const slug = await (async () => {
  await send('Page.enable')
  await send('Page.navigate', { url: base + '/collections/mens' }); await sleep(1200)
  return evaluate(`document.querySelector('a[href^="/products/"]')?.getAttribute('href')`)
})()
if (slug) paths.push(slug)
let failures = 0
for (const width of [390, 768]) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 844, deviceScaleFactor: 1, mobile: true })
  await send('Emulation.setTouchEmulationEnabled', { enabled: true })
  for (const p of paths) {
    await send('Page.navigate', { url: base + p }); await sleep(1200)
    const r = await evaluate(`(() => {
      const w = document.documentElement.clientWidth
      const offenders = [...document.querySelectorAll('body *')].filter(el => { const b = el.getBoundingClientRect(); return b.width && b.right > w + 1 && getComputedStyle(el).position !== 'fixed' && !el.closest('.snap-x, .overflow-x-auto, [aria-hidden=true]') }).slice(0,3).map(el => el.tagName + '.' + String(el.className).slice(0,60))
      const broken = [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map(i => i.src)
      return { scrollW: document.documentElement.scrollWidth, w, mobileClass: document.documentElement.classList.contains('oi-mobile'), offenders, broken }
    })()`)
    const overflow = r.scrollW > r.w
    if (overflow || r.broken.length) failures++
    console.log(`${width} ${p.padEnd(40)} scrollW=${r.scrollW} w=${r.w} ${overflow ? 'OVERFLOW' : 'ok'} oi-mobile=${r.mobileClass} broken=${r.broken.length} ${r.offenders.length ? 'visual-offenders(clipped)=' + r.offenders.join(',') : ''}`)
    if (p === slug) {
      const before = await evaluate(`document.querySelector('.oi-buybar')?.classList.contains('is-visible') ?? 'missing'`)
      await evaluate(`window.scrollTo(0, 1600)`); await sleep(700)
      const after = await evaluate(`document.querySelector('.oi-buybar')?.classList.contains('is-visible')`)
      const shot = await send('Page.captureScreenshot', { format: 'png' })
      writeFileSync(`${out}/pdp-${width}-bar.png`, Buffer.from(shot.result.data, 'base64'))
      await evaluate(`[...document.querySelectorAll('.oi-buybar button')].pop().click()`); await sleep(500)
      const sheet = await evaluate(`!!document.querySelector('.oi-sheet')`)
      const shot2 = await send('Page.captureScreenshot', { format: 'png' })
      writeFileSync(`${out}/pdp-${width}-sheet.png`, Buffer.from(shot2.result.data, 'base64'))
      console.log(`   buybar top=${before} scrolled=${after} sheetOpens=${sheet}`)
      if (before !== false || after !== true || !sheet) failures++
    }
  }
}
console.log(failures ? `FAILURES: ${failures}` : 'ALL CHECKS PASSED')
ws.close(); chrome.kill()
process.exit(failures ? 1 : 0)
