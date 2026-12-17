/**
 * OVER IT catalog — sections and helpers over the single product source.
 *
 * The Session 06 stock-photo catalog (Unsplash imagery under /public/images/catalog) has been
 * retired: the catalog is now exactly the real OVER IT brand line from src/data/products.ts,
 * photographed in-house (/public/images/overit-brand).
 */
import { isListingPrimary, productBySlug, products, type Category, type Product } from '../../data/products'

/** Listing catalog: one entry per piece (grouped pilot colourways collapsed to the original). */
export const catalog: Product[] = products.filter(isListingPrimary)

// ——— Sections / helpers ——————————————————————————————————————————
export type CatalogSectionId = 'outerwear' | 'knitwear' | 'shirting' | 'hoodies' | 'pants' | 'footwear' | 'accessories'

export interface CatalogSection {
  id: CatalogSectionId
  label: string
  category: Category
}

export const CATALOG_SECTIONS: CatalogSection[] = [
  { id: 'outerwear', label: 'Outerwear', category: 'outerwear' },
  { id: 'knitwear', label: 'Knitwear', category: 'knitwear' },
  { id: 'shirting', label: 'Shirting', category: 'shirts' },
  { id: 'hoodies', label: 'Hoodies & Sweatshirts', category: 'hoodies' },
  { id: 'pants', label: 'Pants & Denim', category: 'pants' },
  { id: 'footwear', label: 'Footwear', category: 'sneakers' },
  { id: 'accessories', label: 'Accessories', category: 'accessories' },
]

export const catalogBySlug = (slug: string): Product | undefined => productBySlug(slug)

export const catalogByCategory = (category: Category): Product[] => catalog.filter((p) => p.category === category)

export const catalogBySection = (id: CatalogSectionId): Product[] => {
  const section = CATALOG_SECTIONS.find((s) => s.id === id)
  return section ? catalogByCategory(section.category) : []
}

/** Every image path referenced by the catalog (deduped). */
export const catalogImages: string[] = Array.from(new Set(products.flatMap((p) => p.images)))

export { products as allProducts, productBySlug as findAnyProductBySlug } from '../../data/products'

export default catalog
