import { overitArchiveProducts } from './overitArchive'
import { overitBrandProducts } from './overitBrand'
import { overitPilotProducts, pilotPrimarySlugByGroup } from './overitPilot'

export type Gender = 'mens' | 'womens' | 'unisex' | 'kids'
export type Category =
  | 'tees'
  | 'hoodies'
  | 'outerwear'
  | 'pants'
  | 'sneakers'
  | 'accessories'
  | 'shirts'
  | 'knitwear'
  | 'dresses'
  | 'home'
  | 'books'

export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  slug: string
  title: string
  price: number // EUR
  compareAt?: number
  category: Category
  subcategory?: 'headwear' | 'bags' | 'eyewear' | 'leather-goods' | 'watches'
  gender: Gender
  color: ProductColor
  colors: ProductColor[]
  sizes: string[]
  soldOut?: string[]
  images: string[]
  tags: string[]
  createdAt: string
  description: string
  details: string[]
  fabric: string
  /** Colourway group shared by every variant of one piece (pilot catalogue, e.g. 'pilot-43'). */
  group?: string
}


/**
 * Single product source for the whole storefront: the real OVER IT brand line
 * (src/data/overitBrand.ts, photographed in-house) followed by the OVER IT ARCHIVE — the
 * original 2016 Essentials hoodies & crewnecks (src/data/overitArchive.ts, tag 'archive').
 * The archive is appended at the VERY END on purpose (no prominence): the default "featured"
 * collection order is array order, so archive pieces always come after every current product.
 * The legacy stock-photo filler catalog has been retired and is no longer merged in.
 */
export const products: Product[] = [...overitBrandProducts, ...overitPilotProducts, ...overitArchiveProducts]

/**
 * Listing views (collection grids, search) show ONE card per grouped piece — its original
 * (first) colourway, with colour dots for the rest. Every variant keeps its own PDP route.
 */
export const isListingPrimary = (p: Product) => !p.group || pilotPrimarySlugByGroup[p.group] === undefined || pilotPrimarySlugByGroup[p.group] === p.slug

/**
 * Collapse grouped colourways in an already-filtered list to one card per piece: the original
 * colourway when it is in the list, otherwise the first matching variant (so a colour filter
 * such as "Bordeaux" still surfaces that colourway's card). Ungrouped products pass through.
 */
export function collapseGroups(list: Product[]): Product[] {
  const present = new Set<string>()
  for (const p of list) if (p.group) present.add(p.slug)
  const seen = new Set<string>()
  return list.filter((p) => {
    if (!p.group) return true
    if (seen.has(p.group)) return false
    const primary = pilotPrimarySlugByGroup[p.group]
    if (primary && p.slug !== primary && present.has(primary)) return false
    seen.add(p.group)
    return true
  })
}

/** OVER IT ARCHIVE pieces (2016 Essentials) — kept out of recommendations and curated edits. */
export const isArchive = (p: Product) => p.tags.includes('archive')

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug)

/**
 * Find a sibling product in a different color (for color swatches). Grouped pieces (pilot) match
 * strictly by group + colour name, so mens/womens twins with similar titles never cross-link;
 * ungrouped products fall back to matching by title.
 */
export function siblingForColor(product: Product, colorName: string): Product | undefined {
  if (product.group) return products.find((p) => p.group === product.group && p.color.name === colorName && p.slug !== product.slug)
  const base = product.title.replace(/^Womens /, '')
  return products.find(
    (p) => !p.group && p.color.name === colorName && p.slug !== product.slug && p.title.replace(/^Womens /, '') === base,
  )
}

export const categoryLabels: Record<Category, string> = {
  tees: 'T-Shirts',
  hoodies: 'Hoodies & Sweatshirts',
  outerwear: 'Outerwear',
  pants: 'Pants & Denim',
  sneakers: 'Footwear',
  accessories: 'Accessories',
  shirts: 'Shirts',
  knitwear: 'Knitwear',
  dresses: 'Dresses',
  home: 'Home & Objects',
  books: 'Books',
}
