import { overitBrandProducts } from './overitBrand'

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
}


/**
 * Single product source for the whole storefront: ONLY the real OVER IT brand line
 * (src/data/overitBrand.ts, photographed in-house). The legacy stock-photo filler catalog
 * (Session 01 seeds + src/features/catalog) has been retired and is no longer merged in.
 */
export const products: Product[] = overitBrandProducts

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug)

/** Find a sibling product with the same title but a different color (for color swatches). */
export function siblingForColor(product: Product, colorName: string): Product | undefined {
  const base = product.title.replace(/^Womens /, '')
  return products.find(
    (p) => p.color.name === colorName && p.slug !== product.slug && p.title.replace(/^Womens /, '') === base,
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
