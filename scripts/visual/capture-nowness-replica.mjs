// Screenshots of the local /nowness replica (run `npx vite preview --port 4317` first).
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs'
const out = '/workspace/over-it-kith-wt/nowness/screenshots'
const base = process.env.NW_BASE ?? 'http://localhost:4317'
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true })
const errors = []
async function page(w, h) {
  const p = await browser.newPage({ viewport: { width: w, height: h } })
  p.on('pageerror', (e) => errors.push(String(e)))
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  return p
}
const d = await page(1440, 900)
await d.goto(`${base}/nowness`, { waitUntil: 'networkidle' })
await d.waitForTimeout(600)
await d.screenshot({ path: `${out}/nw-home.png` })
await d.screenshot({ path: `${out}/nw-home-full.png`, fullPage: true })
await d.click('.nw-mast__burger')
await d.waitForTimeout(500)
await d.screenshot({ path: `${out}/nw-menu.png` })
await d.keyboard.press('Escape')
await d.keyboard.press('/')
await d.keyboard.type('lisbon')
await d.waitForTimeout(300)
await d.screenshot({ path: `${out}/nw-search.png` })
await d.keyboard.press('Escape')
await d.goto(`${base}/nowness/watch/in-residence-atelier-lisboa`, { waitUntil: 'networkidle' })
await d.waitForTimeout(400)
await d.screenshot({ path: `${out}/nw-film.png` })
await d.click('.nw-bigplay')
await d.waitForTimeout(2200)
await d.mouse.move(720, 500)
await d.screenshot({ path: `${out}/nw-film-playing.png` })
const t1 = await d.textContent('.nw-controls__time')
await d.keyboard.press('ArrowRight')
const t2 = await d.textContent('.nw-controls__time')
await d.click('.nw-actions__btn >> nth=2')
await d.screenshot({ path: `${out}/nw-film-full.png`, fullPage: true })
console.log('player time', t1, '->', t2)
for (const path of ['/nowness/series', '/nowness/series/in-motion', '/nowness/topics', '/nowness/topics/music-and-dance', '/nowness/playlists', '/nowness/playlists/made-by-hand', '/nowness/picks', '/nowness/nope']) {
  await d.goto(base + path, { waitUntil: 'networkidle' })
  await d.screenshot({ path: `${out}/nw${path.replace(/\//g, '-').replace('-nowness', '')}.png` })
  console.log(path, '→', await d.title())
}
const m = await page(390, 844)
await m.goto(`${base}/nowness`, { waitUntil: 'networkidle' })
await m.waitForTimeout(400)
await m.screenshot({ path: `${out}/nw-mobile.png` })
await m.screenshot({ path: `${out}/nw-mobile-full.png`, fullPage: true })
await m.goto(`${base}/nowness/watch/in-motion-night-shift`, { waitUntil: 'networkidle' })
await m.screenshot({ path: `${out}/nw-mobile-film.png` })
// store header still has the Nowness link
await d.goto(`${base}/`, { waitUntil: 'networkidle' })
console.log('store nav has Nowness:', await d.locator('header a[href="/nowness"]').count())
console.log('errors:', errors.length ? errors : 'none')
await browser.close()
