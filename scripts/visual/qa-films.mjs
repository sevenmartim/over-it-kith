// QA for the OVER IT Films platform (/films) — console errors, broken images, overflow,
// redirects, zero user-facing "nowness", store header "Films" nav + logo overlap.
// Usage: npm run build && node scripts/visual/qa-films.mjs   (starts/stops `vite preview` itself)
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs'

const PORT = 4321
const BASE = `http://localhost:${PORT}`
mkdirSync('screenshots', { recursive: true })

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', '--bypass-lock'], { stdio: 'pipe', detached: true })
const stop = () => {
  try { process.kill(-server.pid, 'SIGTERM') } catch {}
}
process.on('exit', stop)

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(BASE)
      if (r.ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error('vite preview did not start')
}

async function scrollFully(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, innerHeight * 0.8)
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 120))
    }
    scrollTo(0, document.documentElement.scrollHeight)
    await new Promise((r) => setTimeout(r, 400))
    scrollTo(0, 0)
  })
  await page.waitForLoadState('networkidle').catch(() => {})
}

async function auditRoute(browser, viewport, route) {
  const ctx = await browser.newContext({ viewport })
  const page = await ctx.newPage()
  const consoleErrors = []
  const bad404 = []
  page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()))
  page.on('pageerror', (e) => consoleErrors.push(String(e)))
  page.on('response', (r) => r.status() >= 400 && bad404.push(`${r.status()} ${r.url().replace(BASE, '')}`))
  await page.goto(BASE + route, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  await scrollFully(page)
  const r = await page.evaluate(() => {
    const re = /nowness/i
    const hits = []
    if (re.test(document.body.innerText)) {
      const m = document.body.innerText.match(/.{0,30}nowness.{0,30}/i)
      hits.push(`text: ${m?.[0]}`)
    }
    if (re.test(document.title)) hits.push(`document.title: ${document.title}`)
    for (const el of document.querySelectorAll('[aria-label],[alt],[title]')) {
      for (const a of ['aria-label', 'alt', 'title']) {
        const v = el.getAttribute(a)
        if (v && re.test(v)) hits.push(`${a}: ${v}`)
      }
    }
    const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map((i) => i.getAttribute('src'))
    return {
      finalPath: location.pathname + location.search + location.hash,
      title: document.title,
      overflow: document.documentElement.scrollWidth > innerWidth ? `${document.documentElement.scrollWidth}>${innerWidth}` : '',
      broken,
      hits,
    }
  })
  await ctx.close()
  return { route, ...r, consoleErrors, bad404 }
}

async function headerCheck(browser, width) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  const r = await page.evaluate(() => {
    const nav = document.querySelector('nav[aria-label="Primary"]')
    const labels = nav ? [...nav.querySelectorAll('a,button')].map((a) => a.textContent.trim()).filter(Boolean) : []
    const logo = document.querySelector('header a[href$="/"][aria-label$="home"]')
    const items = nav ? [...nav.querySelectorAll('li')] : []
    const lastRight = items.length ? Math.max(...items.map((li) => li.getBoundingClientRect().right)) : 0
    const logoLeft = logo?.getBoundingClientRect().left ?? 0
    const filmsLink = nav?.querySelector('a[href$="/films"]')
    return {
      labels,
      hasFilms: labels.includes('Films') && !!filmsLink,
      hasNowness: labels.some((l) => /nowness/i.test(l)),
      gap: Math.round(logoLeft - lastRight),
    }
  })
  await ctx.close()
  return { width, ...r, overlap: r.gap < 0 }
}

try {
  await waitForServer()
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })

  // Resolve the first film slug via the /films/watch redirect.
  const probe = await browser.newPage()
  await probe.goto(BASE + '/films/watch', { waitUntil: 'networkidle' })
  const firstSlug = new URL(probe.url()).pathname.split('/').pop()
  await probe.close()

  const routes = ['/', '/films', `/films/watch/${firstSlug}`, '/films/series', '/films/topics', '/films/playlists', '/films/picks', '/nowness', '/nowness/series']
  const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } }
  const rows = []
  let fail = 0
  for (const [vpName, vp] of Object.entries(viewports)) {
    for (const route of routes) {
      const r = await auditRoute(browser, vp, route)
      const ok = !r.consoleErrors.length && !r.broken.length && !r.bad404.length && !r.overflow && !r.hits.length
      if (!ok) fail++
      rows.push({ vp: vpName, route, final: r.finalPath, errors: r.consoleErrors.length, broken: r.broken.length + r.bad404.length, overflow: r.overflow || '-', nowness: r.hits.length, ok: ok ? 'OK' : 'FAIL' })
      if (!ok) console.log(`  ✗ ${vpName} ${route}`, JSON.stringify({ errors: r.consoleErrors, broken: r.broken, bad: r.bad404, hits: r.hits }))
    }
  }
  console.table(rows)

  const headers = [await headerCheck(browser, 1440), await headerCheck(browser, 1280)]
  for (const h of headers) {
    const ok = h.hasFilms && !h.hasNowness && !h.overlap
    if (!ok) fail++
    console.log(`header @${h.width}: ${ok ? 'OK' : 'FAIL'} — Films=${h.hasFilms} Nowness=${h.hasNowness} nav→logo gap=${h.gap}px  [${h.labels.join(' | ')}]`)
  }

  // Screenshots
  const shot = async (vp, route, file) => {
    const ctx = await browser.newContext({ viewport: vp })
    const p = await ctx.newPage()
    await p.goto(BASE + route, { waitUntil: 'networkidle' })
    await p.waitForTimeout(500)
    await p.screenshot({ path: `screenshots/${file}` })
    await ctx.close()
  }
  await shot(viewports.desktop, '/films', 'overit-films-desktop.png')
  await shot(viewports.desktop, `/films/watch/${firstSlug}`, 'overit-films-player.png')
  await shot(viewports.mobile, '/films', 'overit-films-mobile.png')
  await shot({ width: 1280, height: 900 }, '/', 'overit-films-store-header-1280.png')

  await browser.close()
  console.log(fail ? `\n${fail} check(s) failed` : '\nAll checks passed')
  process.exitCode = fail ? 1 : 0
} finally {
  stop()
}
