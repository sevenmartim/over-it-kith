import { categoryLabels, collapseGroups, type Category, type Product, type ProductColor } from '../../data/products'
import { organicOrder } from '../../data/merchandising'

/* ------------------------------------------------------------------ */
/* Types & constants                                                   */
/* ------------------------------------------------------------------ */

export type SortId = 'featured' | 'price-asc' | 'price-desc' | 'newest'
export type GridColumns = 2 | 3 | 4
export type Availability = 'in-stock' | 'sold-out'

export const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price, Low – High' },
  { id: 'price-desc', label: 'Price, High – Low' },
  { id: 'newest', label: 'Newest' },
]

export interface PriceBand {
  id: string
  min: number
  /** exclusive upper bound (EUR) */
  max: number
}

export const PRICE_BANDS: PriceBand[] = [
  { id: 'u100', min: 0, max: 100 },
  { id: '100-250', min: 100, max: 250 },
  { id: '250-500', min: 250, max: 500 },
  { id: 'o500', min: 500, max: Infinity },
]

export const AVAILABILITY_OPTIONS: { id: Availability; label: string }[] = [
  { id: 'in-stock', label: 'In Stock' },
  { id: 'sold-out', label: 'Sold Out' },
]

export interface CollectionFilters {
  categories: Category[]
  sizes: string[]
  colors: string[]
  prices: string[]
  availability: Availability[]
}

export type FacetKey = keyof CollectionFilters

export const EMPTY_FILTERS: CollectionFilters = { categories: [], sizes: [], colors: [], prices: [], availability: [] }

/* ------------------------------------------------------------------ */
/* Predicates                                                          */
/* ------------------------------------------------------------------ */

export const isInStock = (p: Product) => p.sizes.some((s) => !p.soldOut?.includes(s))

function matches(p: Product, f: CollectionFilters, skip?: FacetKey): boolean {
  if (skip !== 'categories' && f.categories.length && !f.categories.includes(p.category)) return false
  if (skip !== 'colors' && f.colors.length && !f.colors.includes(p.color.name)) return false
  if (skip !== 'prices' && f.prices.length && !PRICE_BANDS.some((b) => f.prices.includes(b.id) && p.price >= b.min && p.price < b.max)) return false
  if (skip !== 'availability' && f.availability.length) {
    const stock: Availability = isInStock(p) ? 'in-stock' : 'sold-out'
    if (!f.availability.includes(stock)) return false
  }
  if (skip !== 'sizes' && f.sizes.length) {
    // When shopping "In Stock" only, a size only counts if it is actually purchasable.
    const strict = f.availability.length === 1 && f.availability[0] === 'in-stock'
    const ok = p.sizes.some((s) => f.sizes.includes(s) && (!strict || !p.soldOut?.includes(s)))
    if (!ok) return false
  }
  return true
}

/** Filter, then collapse grouped colourways to one card per piece (see data/products#collapseGroups). */
export function applyFilters(list: Product[], f: CollectionFilters): Product[] {
  return collapseGroups(list.filter((p) => matches(p, f)))
}

export function sortProducts(list: Product[], sort: SortId): Product[] {
  switch (sort) {
    case 'price-asc':
      return [...list].sort((a, b) => a.price - b.price)
    case 'price-desc':
      return [...list].sort((a, b) => b.price - a.price)
    case 'newest':
      return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    default:
      // 'featured': organic pilot/brand mix, archive last (see data/merchandising).
      return organicOrder(list)
  }
}

export const activeFilterCount = (f: CollectionFilters) =>
  f.categories.length + f.sizes.length + f.colors.length + f.prices.length + f.availability.length

/* ------------------------------------------------------------------ */
/* Facets (option lists + counts relative to the other active facets)  */
/* ------------------------------------------------------------------ */

export interface FacetOption<V extends string = string> {
  value: V
  label: string
  count: number
  swatch?: string
}

export interface Facets {
  categories: FacetOption<Category>[]
  sizes: FacetOption[]
  colors: FacetOption[]
  prices: FacetOption[]
  availability: FacetOption<Availability>[]
}

const SIZE_ORDER = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'OS']
export function compareSizes(a: string, b: string): number {
  const ia = SIZE_ORDER.indexOf(a)
  const ib = SIZE_ORDER.indexOf(b)
  if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib)
  const kidA = a.endsWith('Y')
  const kidB = b.endsWith('Y')
  if (kidA !== kidB) return kidA ? -1 : 1
  return parseFloat(a) - parseFloat(b)
}

export function computeFacets(base: Product[], f: CollectionFilters, formatPrice: (eur: number) => string): Facets {
  const pool = (skip: FacetKey) => base.filter((p) => matches(p, f, skip))

  const catPool = pool('categories')
  const categories = Array.from(new Set(base.map((p) => p.category))).map((c) => ({
    value: c,
    label: categoryLabels[c],
    count: collapseGroups(catPool.filter((p) => p.category === c)).length,
  }))

  const sizePool = pool('sizes')
  const sizes = Array.from(new Set(base.flatMap((p) => p.sizes)))
    .sort(compareSizes)
    .map((s) => ({ value: s, label: s, count: collapseGroups(sizePool.filter((p) => p.sizes.includes(s))).length }))

  const colorPool = pool('colors')
  const colorMap = new Map<string, ProductColor>()
  base.forEach((p) => colorMap.set(p.color.name, p.color))
  const colors = Array.from(colorMap.values()).map((c) => ({
    value: c.name,
    label: c.name,
    swatch: c.hex,
    count: collapseGroups(colorPool.filter((p) => p.color.name === c.name)).length,
  }))

  const pricePool = pool('prices')
  const inBand = (b: PriceBand) => (p: Product) => p.price >= b.min && p.price < b.max
  const prices = PRICE_BANDS.filter((b) => base.some(inBand(b))).map((b) => ({
    value: b.id,
    label: priceBandLabel(b, formatPrice),
    count: collapseGroups(pricePool.filter(inBand(b))).length,
  }))

  const availPool = pool('availability')
  const availability = AVAILABILITY_OPTIONS.map((a) => ({
    value: a.id,
    label: a.label,
    count: collapseGroups(availPool.filter((p) => (isInStock(p) ? 'in-stock' : 'sold-out') === a.id)).length,
  }))

  return { categories, sizes, colors, prices, availability }
}

export function priceBandLabel(b: PriceBand, formatPrice: (eur: number) => string): string {
  if (b.max === Infinity) return `${formatPrice(b.min)}+`
  if (b.min === 0) return `Under ${formatPrice(b.max)}`
  return `${formatPrice(b.min)} – ${formatPrice(b.max)}`
}

/* ------------------------------------------------------------------ */
/* URL search-param (de)serialisation                                   */
/* ------------------------------------------------------------------ */

const PARAM: Record<FacetKey, string> = {
  categories: 'category',
  sizes: 'size',
  colors: 'color',
  prices: 'price',
  availability: 'availability',
}

const list = (sp: URLSearchParams, key: string) =>
  (sp.get(key) ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

export function filtersFromParams(sp: URLSearchParams): CollectionFilters {
  const cats = Object.keys(categoryLabels) as Category[]
  return {
    categories: list(sp, PARAM.categories).filter((c): c is Category => cats.includes(c as Category)),
    sizes: list(sp, PARAM.sizes),
    colors: list(sp, PARAM.colors),
    prices: list(sp, PARAM.prices).filter((p) => PRICE_BANDS.some((b) => b.id === p)),
    availability: list(sp, PARAM.availability).filter((a): a is Availability => a === 'in-stock' || a === 'sold-out'),
  }
}

export function sortFromParams(sp: URLSearchParams): SortId {
  const s = sp.get('sort')
  return SORT_OPTIONS.some((o) => o.id === s) ? (s as SortId) : 'featured'
}

export function writeParams(sp: URLSearchParams, f: CollectionFilters, sort: SortId): URLSearchParams {
  const next = new URLSearchParams(sp)
  ;(Object.keys(PARAM) as FacetKey[]).forEach((k) => {
    const v = f[k] as string[]
    if (v.length) next.set(PARAM[k], v.join(','))
    else next.delete(PARAM[k])
  })
  if (sort === 'featured') next.delete('sort')
  else next.set('sort', sort)
  return next
}
