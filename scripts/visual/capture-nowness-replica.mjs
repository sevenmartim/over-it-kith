// Screenshots + QA of the local /nowness replica (run `npx vite preview --port 4317` first).
// Logs console errors, broken images per route and mobile (390px) scrollWidth per route.
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs'
const out = '/workspace/over-it-kith-wt/nowness/screenshots'
const base = process.env.NW_BASE ?? 'http://localhost:4317'
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true })
const errors = []
async function page(w, h) {
  const p = await browser.newPage({ viewport: { width: w, height: h } })
  p.on('pageerror', (e) => errors.push(`${p.url()} :: ${e}`))
  p.on('console', (m) => m.type() === 'error' && errors.push(`${p.url()} :: ${m.text()}`))
  return p
}
async function settle(p) {
  // scroll through so lazy images load, then back to top
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
    window.scrollTo(0, 0)
  })
  await p.waitForLoadState('networkidle')
  await p.waitForTimeout(400)
}
const broken = (p) =>
  p.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')))

const d = await page(1440, 900)
await d.goto(`${base}/nowness`, { waitUntil: 'networkidle' })
const firstFilm = new URL(await d.getAttribute('.nw-mast__icons a.nw-icon-btn', 'href'), base).pathname
await d.waitForTimeout(600)
await d.screenshot({ path: `${out}/nw-home.png` })
await d.screenshot({ path: `${out}/overit-nowness-desktop.png` })
await settle(d)
await d.screenshot({ path: `${out}/nw-home-full.png`, fullPage: true })
await d.click('.nw-mast__burger')
await d.waitForTimeout(500)
await d.screenshot({ path: `${out}/nw-menu.png` })
await d.keyboard.press('Escape')
await d.keyboard.press('/')
await d.keyboard.type('studio')
await d.waitForTimeout(500)
await d.screenshot({ path: `${out}/nw-search.png` })
await d.keyboard.press('Escape')

await d.goto(base + firstFilm, { waitUntil: 'networkidle' })
await d.waitForTimeout(500)
await d.screenshot({ path: `${out}/nw-film.png` })
await d.screenshot({ path: `${out}/overit-nowness-film.png` })
await d.click('.nw-bigplay')
await d.waitForTimeout(2200)
await d.mouse.move(720, 400)
await d.screenshot({ path: `${out}/nw-film-playing.png` })
const t1 = await d.textContent('.nw-controls__time')
await d.keyboard.press('ArrowRight')
const t2 = await d.textContent('.nw-controls__time')
await settle(d)
await d.screenshot({ path: `${out}/nw-film-full.png`, fullPage: true })
console.log('first film', firstFilm, '| player time', t1, '->', t2)

const routes = [
  '/nowness',
  firstFilm,
  '/nowness/watch/in-motion-the-street',
  '/nowness/series',
  '/nowness/series/in-residence',
  '/nowness/topics',
  '/nowness/topics/music-and-dance',
  '/nowness/playlists',
  '/nowness/playlists/made-by-hand',
  '/nowness/picks',
  '/nowness/nope',
]
const m = await page(390, 844)
const report = []
for (const path of routes) {
  await d.goto(base + path, { waitUntil: 'networkidle' })
  await settle(d)
  if (!path.startsWith('/nowness/watch') && path !== '/nowness') {
    await d.screenshot({ path: `${out}/nw${path.replace(/\//g, '-').replace('-nowness', '')}.png` })
  }
  const bd = await broken(d)
  await m.goto(base + path, { waitUntil: 'networkidle' })
  await settle(m)
  const sw = await m.evaluate(() => document.documentElement.scrollWidth)
  const bm = await broken(m)
  report.push({ path, title: await d.title(), brokenDesktop: bd.length, brokenMobile: bm.length, mobileScrollWidth: sw })
  for (const b of [...bd, ...bm]) console.log('  broken:', path, b)
}

await m.goto(`${base}/nowness`, { waitUntil: 'networkidle' })
await m.waitForTimeout(500)
await m.screenshot({ path: `${out}/nw-mobile.png` })
await m.screenshot({ path: `${out}/overit-nowness-mobile.png` })
await settle(m)
await m.screenshot({ path: `${out}/nw-mobile-full.png`, fullPage: true })
await m.click('.nw-mast__burger-m')
await m.waitForTimeout(500)
await m.screenshot({ path: `${out}/nw-mobile-menu.png` })
await m.goto(base + '/nowness/watch/in-motion-the-street', { waitUntil: 'networkidle' })
await m.waitForTimeout(400)
await m.screenshot({ path: `${out}/nw-mobile-film.png` })

await d.goto(`${base}/`, { waitUntil: 'networkidle' })
console.log('store nav has Nowness:', await d.locator('header a[href$="/nowness"]').count())
console.table(report)
console.log('console errors:', errors.length ? errors : 'none')
await browser.close()
