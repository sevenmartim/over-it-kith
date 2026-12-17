// Session 19 — catalog / data integrity smoke tests.
// Zero dependencies: node:test + Node's built-in TypeScript type stripping (Node >= 22.18 / 23.6).
//
//   node --test scripts/session-19-smoke-test.mjs
//   node scripts/session-19-smoke-test.mjs          (same thing, node:test auto-runs)
//
// The src/ TS modules use extensionless relative imports ('./products'), which Node's ESM
// resolver rejects, so a tiny synchronous resolve hook appends `.ts`/`.tsx` when the file exists.
import { registerHooks } from 'node:module'
import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

registerHooks({
  resolve(specifier, context, next) {
    if (/^\.{1,2}\//.test(specifier) && !/\.[cm]?[jt]sx?$/.test(specifier) && context.parentURL?.startsWith('file:')) {
      for (const ext of ['.ts', '.tsx', '/index.ts']) {
        const url = new URL(specifier + ext, context.parentURL)
        if (existsSync(fileURLToPath(url))) return next(url.href, context)
      }
    }
    return next(specifier, context)
  },
})

const root = fileURLToPath(new URL('..', import.meta.url))
const load = (rel) => import(pathToFileURL(join(root, rel)).href)

const { products, productBySlug, siblingForColor, categoryLabels } = await load('src/data/products.ts')
const { collections, collectionBySlug, productsIn, lookbookLooks } = await load('src/data/collections.ts')
const { infoPages } = await load('src/data/pages.ts')
const { brand, campaigns, navigation, footer } = await load('src/config/brand.ts')

// ---------- helpers ----------
function imageDims(file) {
  const buf = readFileSync(file)
  const ext = extname(file).toLowerCase()
  if (ext === '.png') return buf.readUInt32BE(0) === 0x89504e47 ? [buf.readUInt32BE(16), buf.readUInt32BE(20)] : null
  if (ext === '.svg') return buf.toString('utf8', 0, 400).includes('<svg') ? [1, 1] : null
  if (ext === '.webp') return buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP' ? [1, 1] : null
  if (ext === '.jpg' || ext === '.jpeg') {
    if (buf[0] !== 0xff || buf[1] !== 0xd8) return null
    let i = 2
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) return null
      const marker = buf[i + 1]
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]
      }
      i += 2 + buf.readUInt16BE(i + 2)
    }
  }
  return null
}
const checkedImages = new Map()
function assertImage(url, ctx) {
  assert.ok(typeof url === 'string' && url.startsWith('/images/'), `${ctx}: image path must start with /images/ (got ${url})`)
  if (!checkedImages.has(url)) {
    const file = join(root, 'public', url)
    checkedImages.set(url, existsSync(file) && statSync(file).size > 0 ? imageDims(file) : null)
  }
  const d = checkedImages.get(url)
  assert.ok(d && d[0] > 0 && d[1] > 0, `${ctx}: ${url} is missing or not a valid image`)
}
const pageSlugs = new Set(Object.keys(infoPages))
function assertInternalLink(to, ctx) {
  assert.equal(typeof to, 'string', `${ctx}: link must be a string`)
  const path = to.split(/[?#]/)[0]
  if (path === '/' || path === '/collections') return
  let m
  if ((m = path.match(/^\/collections\/([\w-]+)$/))) return assert.ok(collectionBySlug(m[1]), `${ctx}: unknown collection "${m[1]}" (${to})`)
  if ((m = path.match(/^\/products\/([\w-]+)$/))) return assert.ok(productBySlug(m[1]), `${ctx}: unknown product "${m[1]}" (${to})`)
  if ((m = path.match(/^\/pages\/([\w-]+)$/))) return assert.ok(pageSlugs.has(m[1]), `${ctx}: unknown info page "${m[1]}" (${to})`)
  assert.fail(`${ctx}: link "${to}" does not match any route in src/App.tsx`)
}

// ---------- products ----------
describe('products', () => {
  test('catalog is non-empty', () => assert.ok(products.length >= 20, `only ${products.length} products`))

  test('ids and slugs are unique and URL-safe', () => {
    const ids = new Set(), slugs = new Set()
    for (const p of products) {
      assert.ok(!ids.has(p.id), `duplicate id ${p.id}`)
      assert.ok(!slugs.has(p.slug), `duplicate slug ${p.slug}`)
      assert.match(p.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `bad slug ${p.slug}`)
      ids.add(p.id); slugs.add(p.slug)
    }
  })

  test('required text fields are present', () => {
    for (const p of products) {
      for (const k of ['title', 'description', 'fabric']) assert.ok(String(p[k] ?? '').trim(), `${p.slug}: empty ${k}`)
      assert.ok(Array.isArray(p.details) && p.details.length > 0, `${p.slug}: no details`)
      assert.ok(categoryLabels[p.category], `${p.slug}: unknown category ${p.category}`)
      assert.ok(['mens', 'womens', 'unisex', 'kids'].includes(p.gender), `${p.slug}: bad gender ${p.gender}`)
    }
  })

  test('prices are sane', () => {
    for (const p of products) {
      assert.ok(Number.isFinite(p.price) && p.price > 0, `${p.slug}: bad price ${p.price}`)
      if (p.compareAt !== undefined) assert.ok(p.compareAt > p.price, `${p.slug}: compareAt ${p.compareAt} <= price ${p.price}`)
    }
  })

  test('sizes and sold-out sizes are consistent', () => {
    for (const p of products) {
      assert.ok(p.sizes.length > 0, `${p.slug}: no sizes`)
      assert.equal(new Set(p.sizes).size, p.sizes.length, `${p.slug}: duplicate sizes`)
      for (const s of p.soldOut ?? []) assert.ok(p.sizes.includes(s), `${p.slug}: soldOut size ${s} not in sizes`)
      assert.ok((p.soldOut ?? []).length < p.sizes.length, `${p.slug}: every size sold out`)
    }
  })

  test('colors are well formed and include the primary color', () => {
    for (const p of products) {
      assert.ok(p.color?.name && p.color?.hex, `${p.slug}: missing color`)
      assert.ok(p.colors.some((c) => c.name === p.color.name), `${p.slug}: colors[] lacks primary ${p.color.name}`)
      for (const c of p.colors) assert.match(c.hex, /^(#[0-9a-f]{6}|linear-gradient\(.+\))$/i, `${p.slug}: bad hex ${c.hex}`)
    }
  })

  // The PDP renders swatches without a sibling as disabled, so orphans are reported, not failed.
  test('swatch colors resolve to sibling products (orphans reported as diagnostics)', (t) => {
    const orphans = []
    for (const p of products) {
      for (const c of p.colors) {
        if (c.name !== p.color.name && !siblingForColor(p, c.name)) orphans.push(`${p.slug} → ${c.name}`)
      }
    }
    for (const o of orphans) t.diagnostic(`orphan swatch (rendered disabled): ${o}`)
    assert.ok(orphans.length < products.length, 'nearly every swatch is orphaned — siblingForColor is probably broken')
  })

  test('createdAt is a valid date', () => {
    for (const p of products) assert.ok(!Number.isNaN(Date.parse(p.createdAt)), `${p.slug}: bad createdAt ${p.createdAt}`)
  })

  test('every product image exists and is a valid image', () => {
    for (const p of products) {
      assert.ok(p.images.length > 0, `${p.slug}: no images`)
      p.images.forEach((src, i) => assertImage(src, `${p.slug}.images[${i}]`))
    }
  })

  test('productBySlug round-trips', () => {
    for (const p of products) assert.equal(productBySlug(p.slug), p)
    assert.equal(productBySlug('does-not-exist'), undefined)
  })
})

// ---------- collections ----------
describe('collections', () => {
  test('slugs are unique', () => {
    const s = collections.map((c) => c.slug)
    assert.equal(new Set(s).size, s.length)
  })

  test('every collection contains at least one product', () => {
    for (const c of collections) assert.ok(productsIn(c.slug).length > 0, `collection "${c.slug}" is empty`)
  })

  test('"all" contains the whole catalog', () => assert.equal(productsIn('all').length, products.length))

  test('every product is reachable from some non-"all" collection', () => {
    const reachable = new Set(collections.filter((c) => c.slug !== 'all').flatMap((c) => productsIn(c.slug).map((p) => p.slug)))
    for (const p of products) assert.ok(reachable.has(p.slug), `${p.slug} only appears in "all"`)
  })

  test('hero images exist', () => {
    for (const c of collections) if (c.heroImage) assertImage(c.heroImage, `collection ${c.slug}`)
  })

  test('lookbook looks reference real products and images', () => {
    assert.ok(lookbookLooks.length > 0)
    for (const l of lookbookLooks) {
      assertImage(l.image, l.title)
      for (const slug of l.products) assert.ok(productBySlug(slug), `${l.title}: unknown product ${slug}`)
    }
  })
})

// ---------- brand config / links ----------
describe('brand config', () => {
  test('brand basics', () => {
    assert.equal(brand.name, 'OVER IT')
    assert.ok(brand.currency.rates[brand.currency.default] === 1, 'default currency rate must be 1')
    for (const cur of Object.keys(brand.currency.rates)) {
      assert.ok(brand.currency.symbols[cur], `no symbol for ${cur}`)
      assert.ok(brand.currency.locales[cur], `no locale for ${cur}`)
    }
    assert.ok(brand.freeShippingThreshold > 0)
  })

  test('campaign images and CTAs resolve', () => {
    for (const c of campaigns) {
      assertImage(c.image, `campaign ${c.slug}`)
      assertImage(c.mobileImage, `campaign ${c.slug} (mobile)`)
      c.ctas.forEach((cta) => assertInternalLink(cta.to, `campaign ${c.slug}`))
    }
  })

  test('navigation links and promos resolve', () => {
    for (const n of navigation) {
      assertInternalLink(n.to, `nav ${n.label}`)
      for (const col of n.columns) for (const l of col.links) assertInternalLink(l.to, `nav ${n.label} › ${col.title} › ${l.label}`)
      if (n.promo) {
        assertImage(n.promo.image, `nav ${n.label} promo`)
        assertInternalLink(n.promo.to, `nav ${n.label} promo`)
      }
    }
  })

  test('footer links resolve', () => {
    for (const col of footer.columns) for (const l of col.links) assertInternalLink(l.to, `footer ${col.title} › ${l.label}`)
    for (const s of footer.social) assert.match(s.href, /^https:\/\//, `footer social ${s.label}`)
  })

  test('info pages have content', () => {
    for (const [slug, page] of Object.entries(infoPages)) {
      assert.ok(page.title, `page ${slug}: no title`)
      assert.ok(page.sections.length > 0 && page.sections.every((s) => s.body.length > 0), `page ${slug}: empty section`)
    }
  })
})

// ---------- static image references across src/ ----------
describe('assets', () => {
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]))

  test('every literal /images/... path in src/ is a valid file', () => {
    const refs = new Set()
    for (const f of walk(join(root, 'src'))) {
      for (const m of readFileSync(f, 'utf8').matchAll(/['"`](\/images\/[\w\-/.]+\.(?:jpg|jpeg|png|svg|webp))['"`]/g)) refs.add(m[1])
    }
    for (const r of refs) assertImage(r, 'src reference')
  })

  test('every file in public/images decodes', () => {
    for (const f of walk(join(root, 'public/images'))) {
      if (!/\.(jpe?g|png|svg|webp)$/i.test(f)) continue
      const d = imageDims(f)
      assert.ok(d && d[0] > 0, `${f.slice(root.length)} is not a valid image`)
    }
  })
})

// ---------- perf module contract (Session 19) ----------
describe('perf module', () => {
  const dir = join(root, 'src/features/perf')
  test('exports the documented API', () => {
    const idx = readFileSync(join(dir, 'index.ts'), 'utf8')
    for (const name of ['LazyImage', 'PreloadLink', 'RouteFallback', 'lazyWithPreload', 'preloadRoute', 'preloadRoutesWhenIdle', 'registerRoutePreload', 'preloadImages', 'useHeroPreload']) {
      assert.match(idx, new RegExp(`\\b${name}\\b`), `index.ts missing ${name}`)
    }
  })
  test('lazy route imports point at existing page files', () => {
    const src = readFileSync(join(dir, 'lazyRoute.ts'), 'utf8')
    const imports = [...src.matchAll(/import\('(\.\.\/[^']+)'\)/g)].map((m) => m[1])
    assert.ok(imports.length >= 4)
    for (const rel of imports) {
      const base = join(dir, rel)
      assert.ok(['.tsx', '.ts'].some((e) => existsSync(base + e)), `lazy import ${rel} not found`)
    }
  })
})
