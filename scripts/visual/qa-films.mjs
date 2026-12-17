// QA for OVER IT Watch (/watch) — the editorial video platform integrated in the store Layout.
// Per route: final URL, console errors, broken images/4xx, horizontal overflow, user-facing "nowness",
// store header (eye logo + nav) + store footer present, header solid/white, Watch sub-nav present.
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
    const header = document.querySelector('header.fixed')
    const logo = header?.querySelector('a[aria-label$=" home"] img, a[aria-label$=" home"] svg')
    const primary = header?.querySelector('nav[aria-label="Primary"]')
    const burger = header?.querySelector('button[aria-label="Open menu"]')
    const navVisible = !!(primary && primary.getBoundingClientRect().width > 0) || !!(burger && burger.getBoundingClientRect().width > 0)
    const bar = header?.querySelector('.bg-white, .bg-transparent')
    const bg = bar ? getComputedStyle(bar).backgroundColor : ''
    const footer = document.querySelector('footer')
    const subnav = document.querySelector('.nw-watchnav')
    const subTop = subnav ? Math.round(subnav.getBoundingClientRect().top) : null
    const headerBottom = header ? Math.round(header.getBoundingClientRect().bottom) : null
    const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map((i) => i.getAttribute('src'))
    return {
      finalPath: location.pathname + location.search + location.hash,
      title: document.title,
      overflow: document.documentElement.scrollWidth > innerWidth ? `${document.documentElement.scrollWidth}>${innerWidth}` : '',
      broken,
      hits,
      storeHeader: !!logo && navVisible,
      storeFooter: !!footer && footer.getBoundingClientRect().height > 100,
      solid: bg === 'rgb(255, 255, 255)',
      subnav: subnav ? (subTop >= headerBottom ? 'ok' : `overlap ${subTop}<${headerBottom}`) : '-',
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
    const watchLink = nav?.querySelector('a[href$="/watch"]')
    return {
      labels,
      hasWatch: labels.includes('Watch') && !!watchLink,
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

  // Resolve the first film slug via the /watch/film redirect, and sample slugs from the index pages.
  const probe = await browser.newPage()
  await probe.goto(BASE + '/watch/film', { waitUntil: 'networkidle' })
  const firstSlug = new URL(probe.url()).pathname.split('/').pop()
  const firstHref = async (path, prefix) => {
    await probe.goto(BASE + path, { waitUntil: 'networkidle' })
    return probe.evaluate((pre) => [...document.querySelectorAll('.nw-main a[href]')].map((a) => new URL(a.href).pathname).find((h) => h.startsWith(pre) && h.length > pre.length), prefix)
  }
  const seriesPath = await firstHref('/watch/series', '/watch/series/')
  const topicPath = await firstHref('/watch/topics', '/watch/topics/')
  const playlistPath = await firstHref('/watch/playlists', '/watch/playlists/')
  await probe.close()

  const routes = [
    '/', '/collections/all', '/watch', `/watch/film/${firstSlug}`, '/watch/series', seriesPath, '/watch/topics', topicPath,
    '/watch/playlists', playlistPath, '/watch/picks', '/films', `/films/watch/${firstSlug}`, `/films/${firstSlug}`, '/nowness', '/nowness/series',
  ]
  const expectFinal = {
    '/films': '/watch', [`/films/watch/${firstSlug}`]: `/watch/film/${firstSlug}`, [`/films/${firstSlug}`]: `/watch/film/${firstSlug}`,
    '/nowness': '/watch', '/nowness/series': '/watch/series',
  }
  const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } }
  const rows = []
  let fail = 0
  for (const [vpName, vp] of Object.entries(viewports)) {
    for (const route of routes) {
      const r = await auditRoute(browser, vp, route)
      const redirectOk = !expectFinal[route] || r.finalPath === expectFinal[route]
      const watchOk = !r.finalPath.startsWith('/watch') || r.subnav === 'ok'
      const ok = !r.consoleErrors.length && !r.broken.length && !r.bad404.length && !r.overflow && !r.hits.length &&
        r.storeHeader && r.storeFooter && (route === '/' || r.solid) && redirectOk && watchOk
      if (!ok) fail++
      rows.push({
        vp: vpName, route, final: r.finalPath, errors: r.consoleErrors.length, broken: r.broken.length + r.bad404.length,
        overflow: r.overflow || '-', nowness: r.hits.length, header: r.storeHeader ? 'Y' : 'N', footer: r.storeFooter ? 'Y' : 'N',
        solid: r.solid ? 'Y' : 'N', subnav: r.subnav, title: r.title, ok: ok ? 'OK' : 'FAIL',
      })
      if (!ok) console.log(`  ✗ ${vpName} ${route}`, JSON.stringify({ errors: r.consoleErrors, broken: r.broken, bad: r.bad404, hits: r.hits }))
    }
  }
  console.table(rows)

  const headers = [await headerCheck(browser, 1440), await headerCheck(browser, 1280)]
  for (const h of headers) {
    const ok = h.hasWatch && !h.hasNowness && !h.overlap
    if (!ok) fail++
    console.log(`header @${h.width}: ${ok ? 'OK' : 'FAIL'} — Watch=${h.hasWatch} Nowness=${h.hasNowness} nav→logo gap=${h.gap}px  [${h.labels.join(' | ')}]`)
  }

  // Screenshots
  const shot = async (vp, route, file, before) => {
    const ctx = await browser.newContext({ viewport: vp })
    const p = await ctx.newPage()
    await p.goto(BASE + route, { waitUntil: 'networkidle' })
    await p.waitForTimeout(500)
    if (before) await before(p)
    await p.screenshot({ path: `screenshots/${file}` })
    await ctx.close()
  }
  await shot(viewports.desktop, '/watch', 'overit-watch-desktop.png')
  await shot(viewports.desktop, `/watch/film/${firstSlug}`, 'overit-watch-player.png')
  await shot(viewports.mobile, '/watch', 'overit-watch-mobile.png')
  await shot(viewports.mobile, '/watch', 'overit-watch-mobile-menu.png', async (p) => {
    await p.click('header button[aria-label="Open menu"]')
    await p.waitForTimeout(600)
  })
  await shot({ width: 1280, height: 900 }, '/', 'overit-watch-store-header-1280.png')
  if (process.env.QA_EXTRA) {
    await shot(viewports.desktop, '/watch/series', 'qa-watch-series.png')
    await shot(viewports.mobile, `/watch/film/${firstSlug}`, 'qa-watch-player-mobile.png')
    await shot(viewports.desktop, '/watch', 'qa-watch-desktop-full.png', async (p) => { await scrollFully(p) ; await p.screenshot({ path: 'screenshots/qa-watch-desktop-full.png', fullPage: true }) })
  }

  await browser.close()
  console.log(fail ? `\n${fail} check(s) failed` : '\nAll checks passed')
  process.exitCode = fail ? 1 : 0
} finally {
  stop()
}
