import type { Product } from './products'

/*
 * Organic merchandising order — the default "Featured" sort for every collection grid and the
 * homepage rails. New pilot pieces and signature brand pieces are interleaved so neither reads as
 * a block, with no two neighbours sharing a category, a title (mens/womens twins) or a hero image.
 *
 * Pure and deterministic: a fixed-seed PRNG (no Math.random), so the order is identical on every
 * build, render and reload. Archive pieces always come last in their existing order.
 *
 * Only `import type` from './products' (erased at compile time) — no runtime circular import.
 */

const SEED = 20261217

/** mulberry32 — tiny deterministic 32-bit PRNG. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(list: T[], seed: number): T[] {
  const out = [...list]
  const rand = mulberry32(seed)
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

const isPilot = (p: Product) => p.tags.includes('pilot')
const isHomeish = (p: Product) => p.category === 'home' || p.category === 'books'
/** Mens / womens twins share a title apart from the "— Womens" suffix. */
const baseTitle = (p: Product) => p.title.replace(/\s+—\s+womens$/i, '').trim().toLowerCase()

/** Two products that must not sit side by side. */
function clash(a: Product | undefined, b: Product | undefined): boolean {
  if (!a || !b) return false
  return (
    a.category === b.category ||
    baseTitle(a) === baseTitle(b) ||
    (a.images[0] !== undefined && a.images[0] === b.images[0]) ||
    (isHomeish(a) && isHomeish(b))
  )
}

/**
 * Even proportional merge (Bresenham / error accumulator). The larger pool is the "major" axis:
 * each step emits one major item and adds `minor/major` to an error term; whenever the error
 * crosses ½ a minor item is emitted first. The minority pool is thereby spread evenly across the
 * WHOLE list (e.g. 34 pilot / 7 brand → a brand piece every ~5–6 items, start to finish) instead of
 * front-loading it and leaving a long single-pool tail.
 */
function merge(pilot: Product[], brand: Product[]): Product[] {
  const [major, minor] = pilot.length >= brand.length ? [pilot, brand] : [brand, pilot]
  if (minor.length === 0) return [...major]
  const out: Product[] = []
  const step = minor.length / major.length
  // Start the error at ½ (classic Bresenham rounding) so the minority items are centred: the
  // lead-in before the first and the tail after the last are each about half a gap.
  let err = 0.5
  let mi = 0
  for (const item of major) {
    err += step
    out.push(item)
    if (err >= 1 && mi < minor.length) {
      err -= 1
      out.push(minor[mi++])
    }
  }
  while (mi < minor.length) out.push(minor[mi++])
  return out
}

/**
 * Greedy repair: when item i clashes with item i-1, swap in the nearest later item that fits —
 * preferring one from the same pool so the pilot/brand rhythm of the merge is preserved.
 */
function repair(list: Product[]): Product[] {
  const out = [...list]
  for (let i = 1; i < out.length; i++) {
    if (!clash(out[i - 1], out[i])) continue
    const cur = out[i]
    let found = -1
    for (const samePool of [true, false]) {
      for (let j = i + 1; j < out.length; j++) {
        const cand = out[j]
        if (samePool && isPilot(cand) !== isPilot(cur)) continue
        if (clash(out[i - 1], cand)) continue
        if (i + 1 < out.length && i + 1 !== j && clash(cand, out[i + 1])) continue
        // `cur` moves to j: it must not create a new clash there.
        const prevJ = j - 1 === i ? cand : out[j - 1]
        if (clash(prevJ, cur) || clash(cur, out[j + 1])) continue
        found = j
        break
      }
      if (found !== -1) break
    }
    if (found === -1) {
      // No clean swap: pull the nearest later item that at least fits after i-1.
      for (let j = i + 1; j < out.length; j++) {
        if (!clash(out[i - 1], out[j])) {
          const [moved] = out.splice(j, 1)
          out.splice(i, 0, moved)
          break
        }
      }
      continue
    }
    out[i] = out[found]
    out[found] = cur
  }
  return out
}

/** Default "Featured" order: organic pilot/brand mix, archive last. Pure & stable. */
export function organicOrder(list: Product[]): Product[] {
  const archive = list.filter((p) => p.tags.includes('archive'))
  const rest = list.filter((p) => !p.tags.includes('archive'))
  const pilot = shuffle(rest.filter(isPilot), SEED)
  const brand = shuffle(rest.filter((p) => !isPilot(p)), SEED ^ 0x9e3779b9)
  return [...repair(merge(pilot, brand)), ...archive]
}
