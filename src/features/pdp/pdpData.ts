// Session 08 — Luxury PDP data helpers. Read-only consumers of src/data/*.
import { lookbookLooks } from '../../data/collections'
import { isArchive, isListingPrimary, productBySlug, products, siblingForColor, type Category, type Product, type ProductColor } from '../../data/products'
import { assetUrl } from '../../utils/assetUrl'
import { imageFitsView, productAllowedInView, viewImagesOrFallback, VIEW_EDITORIAL, type GenderView } from '../../data/modelGender'

/* ───────────────────────── Gallery ───────────────────────── */

export interface GalleryImage {
  src: string
  alt: string
  /** 'product' = packshot from the product record, 'editorial' = campaign styling shot */
  kind: 'product' | 'editorial'
}

/** Real OVER IT brand campaign frames — used for the brand line so galleries stay on-brand. */
const BRAND_EDITORIAL = {
  /** Male-model campaign frames (also the default pool when no view is set). */
  apparel: VIEW_EDITORIAL.mens,
  /** Female-model campaign frames (all 'w' in modelGenderByImage) — used under ?view=womens. */
  apparelWomens: VIEW_EDITORIAL.womens,
  home: [
    assetUrl('/images/overit-brand/ceramic-objects-interior.jpg'),
    assetUrl('/images/overit-brand/burgundy-stack-lamp-interior.jpg'),
    assetUrl('/images/overit-brand/book-open-coffee-table.jpg'),
    assetUrl('/images/overit-brand/new-york-book-leather-sofa.jpg'),
  ],
}

function editorialPoolFor(product: Product, view?: GenderView): string[] {
  if (product.category === 'home' || product.category === 'books') return BRAND_EDITORIAL.home
  return view === 'womens' ? BRAND_EDITORIAL.apparelWomens : BRAND_EDITORIAL.apparel
}

function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

/** Product shots first, followed by one or two editorial frames (deterministic per product). */
export function galleryFor(product: Product, view?: GenderView): GalleryImage[] {
  // Gendered view (?view=mens|womens): drop model shots of the opposite gender. If nothing is
  // left (piece opened out of context), use a view-appropriate brand frame — never the
  // opposite-gender shots. No view → the full set, unchanged.
  const own = viewImagesOrFallback(product, view)
  const shots: GalleryImage[] = own.map((src, i) => ({
    src,
    alt: `${product.title} in ${product.color.name} — view ${i + 1}`,
    kind: src.includes('/editorial/') ? 'editorial' : 'product',
  }))
  // Pilot pieces carry their own packshot + model shots; no unrelated campaign frames.
  if (product.group) return shots
  const look = lookFor(product)
  const isDupe = (src: string) => product.images.includes(src) || own.includes(src)
  const candidates: string[] = []
  if (look) candidates.push(look.image)
  const h = hash(product.slug)
  const pool = editorialPoolFor(product, view)
  for (let i = 0; i < pool.length; i++) candidates.push(pool[(h + i) % pool.length])
  const editorial = [...new Set(candidates)]
    .filter((src) => !isDupe(src) && imageFitsView(src, view))
    .slice(0, 2)
    .map((src, i) => ({ src, alt: `${product.title} styled — OVER IT editorial ${i + 1}`, kind: 'editorial' as const }))
  return [...shots, ...editorial]
}

/* ───────────────────────── Variants ───────────────────────── */

/** Explicit colorway pairings the generic sibling lookup cannot infer (different product titles). */
const VARIANT_MAP: Record<string, Record<string, string>> = {}

export interface Variant {
  color: ProductColor
  /** Product record representing this colorway; undefined when the colorway is not stocked online. */
  product?: Product
}

export function variantsFor(product: Product): Variant[] {
  return product.colors.map((color) => {
    if (color.name === product.color.name) return { color, product }
    const mapped = VARIANT_MAP[product.slug]?.[color.name]
    return { color, product: (mapped && productBySlug(mapped)) || siblingForColor(product, color.name) }
  })
}

/* ───────────────────────── Size guide ───────────────────────── */

export type ChartKind = 'tops' | 'bottoms' | 'footwear' | 'womens-footwear' | 'kids'

export interface SizeChart {
  kind: ChartKind
  title: string
  /** column labels after the size column */
  columns: string[]
  /** which columns are measurements (cm) and convert to inches; others are left as-is */
  convertible: boolean[]
  rows: { size: string; values: (number | string)[] }[]
  howToMeasure: { label: string; text: string }[]
  /** index of the column used by the fit finder (body measurement), with ease in cm added to body */
  fitColumn?: { index: number; label: string; ease: number }
}

const TOPS: SizeChart = {
  kind: 'tops',
  title: 'Tops & Outerwear',
  columns: ['Chest', 'Length', 'Shoulder', 'Sleeve'],
  convertible: [true, true, true, true],
  rows: [
    { size: 'XS', values: [104, 68, 48, 60] },
    { size: 'S', values: [110, 70, 50, 61] },
    { size: 'M', values: [116, 72, 52, 62] },
    { size: 'L', values: [122, 74, 54, 63] },
    { size: 'XL', values: [128, 76, 56, 64] },
    { size: 'XXL', values: [134, 78, 58, 65] },
  ],
  howToMeasure: [
    { label: 'Chest', text: 'Measured flat across the garment 2cm below the armhole, doubled.' },
    { label: 'Length', text: 'From the highest point of the shoulder to the hem.' },
    { label: 'Shoulder', text: 'Straight across the back from seam to seam.' },
    { label: 'Sleeve', text: 'From the shoulder seam to the end of the cuff.' },
  ],
  fitColumn: { index: 0, label: 'Your chest', ease: 14 },
}

const BOTTOMS: SizeChart = {
  kind: 'bottoms',
  title: 'Pants & Denim',
  columns: ['Waist', 'Hip', 'Inseam', 'Leg Opening'],
  convertible: [true, true, true, true],
  rows: [
    { size: 'XS', values: [72, 96, 79, 19] },
    { size: 'S', values: [76, 100, 80, 19.5] },
    { size: 'M', values: [80, 104, 81, 20] },
    { size: 'L', values: [86, 110, 82, 21] },
    { size: 'XL', values: [92, 116, 83, 22] },
    { size: 'XXL', values: [98, 122, 84, 23] },
  ],
  howToMeasure: [
    { label: 'Waist', text: 'Measured along the top of the waistband, doubled.' },
    { label: 'Hip', text: 'Measured flat at the widest point below the fly, doubled.' },
    { label: 'Inseam', text: 'From the crotch seam to the hem along the inner leg.' },
    { label: 'Leg Opening', text: 'Measured flat across the hem.' },
  ],
  fitColumn: { index: 0, label: 'Your waist', ease: 2 },
}

const FOOTWEAR: SizeChart = {
  kind: 'footwear',
  title: 'Footwear',
  columns: ['UK', 'US', 'Foot Length'],
  convertible: [false, false, true],
  rows: [
    { size: '39', values: ['6', '6.5', 24.5] },
    { size: '40', values: ['6.5', '7', 25] },
    { size: '41', values: ['7.5', '8', 26] },
    { size: '42', values: ['8', '8.5', 26.5] },
    { size: '43', values: ['9', '9.5', 27.5] },
    { size: '44', values: ['9.5', '10', 28] },
    { size: '45', values: ['10.5', '11', 29] },
  ],
  howToMeasure: [
    { label: 'Foot Length', text: 'Stand on paper with your heel against a wall. Mark the tip of your longest toe and measure to the wall.' },
    { label: 'Fit', text: 'Our footwear runs true to size. Between sizes, we recommend sizing up.' },
  ],
  fitColumn: { index: 2, label: 'Your foot length', ease: 0 },
}

const WOMENS_FOOTWEAR: SizeChart = {
  ...FOOTWEAR,
  kind: 'womens-footwear',
  title: 'Womens Footwear',
  rows: [
    { size: '36', values: ['3', '5.5', 22.5] },
    { size: '37', values: ['4', '6.5', 23.5] },
    { size: '38', values: ['5', '7.5', 24] },
    { size: '39', values: ['6', '8.5', 25] },
    { size: '40', values: ['6.5', '9', 25.5] },
    { size: '41', values: ['7.5', '10', 26.5] },
  ],
}

const KIDS: SizeChart = {
  kind: 'kids',
  title: 'Kids',
  columns: ['Height', 'Chest', 'Length'],
  convertible: [true, true, true],
  rows: [
    { size: '4Y', values: [104, 66, 44] },
    { size: '6Y', values: [116, 72, 48] },
    { size: '8Y', values: [128, 76, 52] },
    { size: '10Y', values: [140, 82, 56] },
    { size: '12Y', values: [152, 88, 60] },
  ],
  howToMeasure: [
    { label: 'Height', text: 'Child standing straight without shoes, from the floor to the top of the head.' },
    { label: 'Chest', text: 'Garment measured flat 2cm below the armhole, doubled.' },
  ],
  fitColumn: { index: 0, label: 'Child height', ease: 0 },
}

export const SIZE_CHARTS: Record<ChartKind, SizeChart> = {
  tops: TOPS,
  bottoms: BOTTOMS,
  footwear: FOOTWEAR,
  'womens-footwear': WOMENS_FOOTWEAR,
  kids: KIDS,
}

/** Returns the relevant size chart, or null for one-size products. */
export function chartFor(product: Product): SizeChart | null {
  if (product.sizes.length === 1 && product.sizes[0] === 'OS') return null
  if (product.gender === 'kids') return KIDS
  if (product.category === 'sneakers') return product.gender === 'womens' ? WOMENS_FOOTWEAR : FOOTWEAR
  if (product.category === 'pants') return BOTTOMS
  return TOPS
}

export type Unit = 'cm' | 'in'

export function formatMeasure(value: number | string, convertible: boolean, unit: Unit): string {
  if (typeof value === 'string' || !convertible) return String(value)
  if (unit === 'cm') return String(value)
  return (Math.round((value / 2.54) * 4) / 4).toString() // nearest quarter inch
}

/** Smallest size whose garment measurement accommodates the body measurement (cm) plus ease. */
export function recommendSize(chart: SizeChart, bodyCm: number): string | null {
  const fit = chart.fitColumn
  if (!fit || !Number.isFinite(bodyCm) || bodyCm <= 0) return null
  const target = bodyCm + fit.ease
  const row = chart.rows.find((r) => {
    const v = r.values[fit.index]
    return typeof v === 'number' && v >= target
  })
  return row ? row.size : null
}

/* ───────────────────────── Complete the look ───────────────────────── */

export function lookFor(product: Product) {
  return lookbookLooks.find((l) => l.products.includes(product.slug))
}

const COMPLEMENTS: Record<Category, Category[]> = {
  tees: ['outerwear', 'pants', 'sneakers', 'accessories'],
  hoodies: ['pants', 'outerwear', 'sneakers', 'accessories'],
  outerwear: ['knitwear', 'pants', 'sneakers', 'accessories'],
  pants: ['tees', 'outerwear', 'sneakers', 'accessories'],
  sneakers: ['pants', 'hoodies', 'tees', 'accessories'],
  accessories: ['outerwear', 'hoodies', 'pants', 'tees'],
  shirts: ['pants', 'knitwear', 'sneakers', 'accessories'],
  knitwear: ['pants', 'outerwear', 'sneakers', 'accessories'],
  dresses: ['outerwear', 'accessories', 'sneakers', 'knitwear'],
  home: ['books', 'home', 'accessories', 'knitwear'],
  books: ['home', 'books', 'tees', 'accessories'],
}

/**
 * Returns the editorial image and 3 complementary pieces for the given product.
 * Uses a curated lookbook look when the product belongs to one, otherwise builds
 * a look from complementary categories within the same gender.
 */
export function completeTheLook(product: Product, count = 3, view?: GenderView): { image: string; title: string; items: Product[] } {
  const found = lookFor(product)
  // Under a gendered view, skip a curated look whose frame shows the opposite gender.
  const look = found && imageFitsView(found.image, view) ? found : undefined
  const picked: Product[] = []
  const take = (p: Product | undefined) => {
    if (p && p.id !== product.id && !picked.some((x) => x.id === p.id) && productAllowedInView(p, view)) picked.push(p)
  }
  look?.products.forEach((slug) => take(productBySlug(slug)))

  // Archive pieces only recommend each other; current pieces never recommend the archive.
  const sameShelf = (p: Product) => isArchive(p) === isArchive(product)
  const genderOk = (p: Product) =>
    product.gender === 'kids' ? p.gender === 'kids' : p.gender === product.gender || p.gender === 'unisex' || product.gender === 'unisex'
  const h = hash(product.slug)
  for (const cat of COMPLEMENTS[product.category]) {
    if (picked.length >= count) break
    const pool = products.filter((p) => isListingPrimary(p) && p.category === cat && sameShelf(p) && genderOk(p) && p.id !== product.id && !picked.includes(p))
    if (pool.length) take(pool[h % pool.length])
  }
  // Top-up if a gender filter left gaps
  for (const p of products) {
    if (picked.length >= count) break
    if (isListingPrimary(p) && p.category !== product.category && sameShelf(p) && genderOk(p)) take(p)
  }
  // Frame: curated look image when it fits the view, otherwise the view's editorial pool
  // (deterministic by hash). Under a view, never fall back to opposite-gender frames.
  const all = editorialPoolFor(product, view)
  const fitting = all.filter((src) => imageFitsView(src, view))
  const pool = view ? (fitting.length ? fitting : VIEW_EDITORIAL[view]) : all
  const image = look?.image ?? pool[(h >>> 2) % pool.length]
  return { image, title: look?.title ?? 'The Look', items: picked.slice(0, count) }
}

export function relatedFor(product: Product, count = 4, view?: GenderView): Product[] {
  // Current products never recommend archive pieces (no prominence); archive PDPs may.
  const pool = isArchive(product) ? products : products.filter((p) => !isArchive(p))
  return pool
    // One card per piece, and never the current piece's own colourways (those live in the swatches).
    .filter((p) => isListingPrimary(p) && !(product.group && p.group === product.group) && productAllowedInView(p, view))
    .filter((p) => p.id !== product.id && (p.category === product.category || p.tags.some((t) => product.tags.includes(t))))
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, count)
}
