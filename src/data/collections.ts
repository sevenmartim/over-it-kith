import { products, type Product } from './products'
import { assetUrl } from '../utils/assetUrl'

export interface Collection {
  slug: string
  title: string
  description?: string
  heroImage?: string
  /** object-position for the header image (brand photography is square). */
  heroPosition?: string
  editorial?: boolean
  filter: (p: Product) => boolean
}

const has = (tag: string) => (p: Product) => p.tags.includes(tag)
/** Home objects and books are genderless — keep them out of the Mens / Womens apparel edits. */
const isApparel = (p: Product) => p.category !== 'home' && p.category !== 'books'

export const collections: Collection[] = [
  { slug: 'all', title: 'Shop All', filter: () => true },
  { slug: 'new', title: 'New Arrivals', description: 'The latest releases from OVER IT, updated weekly.', filter: (p) => p.tags.includes('new') },
  { slug: 'best-sellers', title: 'Best Sellers', filter: has('best-seller') },
  {
    slug: 'mens',
    title: 'Mens',
    description: 'Heavyweight tees, washed fleece, leather and denim from the OVER IT studio.',
    heroImage: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
    heroPosition: '50% 30%',
    filter: (p) => isApparel(p) && (p.gender === 'mens' || p.gender === 'unisex'),
  },
  {
    slug: 'womens',
    title: 'Womens',
    description: 'Oversized fleece, graphic tees and soft layers — cut to be borrowed and kept.',
    heroImage: assetUrl('/images/overit-brand/over-it-crewneck-ecru.jpg'),
    heroPosition: '50% 45%',
    filter: (p) => isApparel(p) && (p.gender === 'womens' || p.gender === 'unisex'),
  },
  {
    slug: 'over-it-core',
    title: "I'm Over It — The Core Collection",
    description: 'The pieces that say it for you. Heavyweight tees, washed fleece and leather carrying the OVER IT eye.',
    heroImage: assetUrl('/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg'),
    heroPosition: '50% 40%',
    filter: has('over-it-core'),
  },
  {
    slug: 'home-objects',
    title: 'OVER IT Home: Objects & Books',
    description: 'Hand-thrown ceramic lamps, sculptural objects and cloth-bound photo books from OVER IT Publishing.',
    heroImage: assetUrl('/images/overit-brand/ceramic-objects-interior.jpg'),
    heroPosition: '50% 55%',
    filter: has('home'),
  },
  { slug: 'home', title: 'Home & Objects', filter: (p) => p.category === 'home' },
  { slug: 'books', title: 'Books', filter: (p) => p.category === 'books' },
  { slug: 'kids', title: 'Kids', description: 'Mini essentials for the next generation.', filter: (p) => p.gender === 'kids' },
  {
    slug: 'lookbook',
    title: 'Winter 2026 Lookbook',
    description: 'Fourteen looks shot in the OVER IT studio and around Lisbon. Heavyweight tees, washed fleece, knitwear, leather and denim from Winter 2026.',
    heroImage: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
    heroPosition: '50% 30%',
    editorial: true,
    filter: (p) => p.tags.includes('winter-2026') || p.tags.includes('womens-winter-2026'),
  },
  { slug: 'winter-2026', title: 'OVER IT Winter 2026', description: 'Heavy leathers, brushed fleece and cold-weather staples cut for the city after dark.', heroImage: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa.jpg'), heroPosition: '50% 35%', filter: has('winter-2026') },
  { slug: 'atelier-essentials', title: 'OVER IT Atelier Essentials', description: 'Undyed knits, garment-washed fleece and heavyweight cotton.', heroImage: assetUrl('/images/overit-brand/eye-knit-sweater-ecru.jpg'), heroPosition: '50% 40%', filter: (p) => !p.tags.includes('archive') && (p.tags.includes('atelier') || p.tags.includes('essentials')) },
  { slug: 'technical-outerwear', title: 'OVER IT Technical Outerwear', description: 'Washed leather and cold-weather layers built to be worn in.', heroImage: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'), heroPosition: '50% 35%', filter: (p) => p.tags.includes('technical') || p.category === 'outerwear' },
  { slug: 'womens-winter-2026', title: 'OVER IT Womens Winter 2026', description: 'Soft knits, washed fleece and oversized layers in ecru, black and burgundy.', heroImage: assetUrl('/images/overit-brand/eye-knit-cardigan-ecru.jpg'), heroPosition: '50% 40%', filter: has('womens-winter-2026') },
  { slug: 'hoodies', title: 'Hoodies & Sweatshirts', filter: (p) => p.category === 'hoodies' },
  { slug: 'tees', title: 'T-Shirts', filter: (p) => p.category === 'tees' },
  { slug: 'outerwear', title: 'Outerwear', filter: (p) => p.category === 'outerwear' },
  { slug: 'pants', title: 'Pants & Denim', filter: (p) => p.category === 'pants' },
  { slug: 'sneakers', title: 'Footwear', filter: (p) => p.category === 'sneakers' },
  { slug: 'accessories', title: 'Accessories', filter: (p) => p.category === 'accessories' },
  { slug: 'shirts', title: 'Shirts', filter: (p) => p.category === 'shirts' },
  { slug: 'knitwear', title: 'Knitwear', filter: (p) => p.category === 'knitwear' },
  { slug: 'dresses', title: 'Dresses', filter: (p) => p.category === 'dresses' },
  { slug: 'headwear', title: 'Headwear', filter: (p) => p.subcategory === 'headwear' },
  { slug: 'bags', title: 'Bags', filter: (p) => p.subcategory === 'bags' },
  { slug: 'sale', title: 'Sale', filter: (p) => p.compareAt !== undefined },
]

export const collectionBySlug = (slug: string) => collections.find((c) => c.slug === slug)

export const productsIn = (slug: string): Product[] => {
  const c = collectionBySlug(slug)
  return c ? products.filter(c.filter) : []
}

export const lookbookLooks = [
  { image: assetUrl('/images/overit-brand/striped-chunky-zip-cardigan-black-editorial-1.jpg'), title: 'Stripes', products: ['over-it-striped-chunky-zip-cardigan-black', 'eye-patch-selvedge-jean-indigo', 'over-it-canvas-field-backpack-olive'] },
  { image: assetUrl('/images/overit-brand/striped-chunky-zip-cardigan-black-editorial-2.jpg'), title: 'Control Room', products: ['over-it-striped-chunky-zip-cardigan-black', 'im-over-it-heavyweight-tee-cream', 'wide-leg-vintage-denim-light'] },
  { image: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'), title: 'The Crew', products: ['over-it-x-plutonio-tee-black', 'built-from-nothing-tee-cream', 'wide-leg-vintage-denim-light'] },
  { image: assetUrl('/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg'), title: 'Studio Hours', products: ['im-over-it-hoodie-burgundy', 'eye-patch-selvedge-jean-indigo', 'eye-logo-washed-cap-burgundy'] },
  { image: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'), title: 'Golden Hour', products: ['washed-leather-jacket-brown', 'nothing-was-given-tee-black', 'eye-patch-selvedge-jean-indigo'] },
  { image: assetUrl('/images/overit-brand/eye-knit-sweater-ecru.jpg'), title: 'Slow Sunday', products: ['eye-intarsia-knit-sweater-ecru', 'ceramic-eye-table-lamp', 'tokyo-after-hours-book'] },
  { image: assetUrl('/images/overit-brand/eye-knit-cardigan-black.jpg'), title: 'Night Knit', products: ['over-it-eye-knit-cardigan-black', 'eye-patch-selvedge-jean-indigo', 'over-it-canvas-field-backpack-olive'] },
  { image: assetUrl('/images/overit-brand/striped-oxford-shirt-blue.jpg'), title: 'Office Hours', products: ['over-it-striped-oxford-shirt-blue', 'wide-leg-vintage-denim-light', 'eye-logo-washed-cap-burgundy'] },
  { image: assetUrl('/images/overit-brand/eye-knit-cardigan-ecru.jpg'), title: 'Ecru Morning', products: ['over-it-eye-knit-cardigan-ecru', 'im-over-it-heavyweight-tee-cream', 'mendo-dornellas-darkroom-book'] },
  { image: assetUrl('/images/overit-brand/canvas-field-backpack-olive.jpg'), title: 'Field Day', products: ['over-it-canvas-field-backpack-olive', 'after-hours-tee-green', 'wide-leg-vintage-denim-light'] },
  { image: assetUrl('/images/overit-brand/rugby-stripe-polo-chocolate.jpg'), title: 'Match Day', products: ['rugby-stripe-polo-chocolate', 'eye-patch-selvedge-jean-indigo'] },
  { image: assetUrl('/images/overit-brand/im-over-it-hoodie-ecru-street.jpg'), title: 'Street Level', products: ['im-over-it-hoodie-ecru', 'wide-leg-vintage-denim-light', 'eye-logo-washed-cap-burgundy'] },
  { image: assetUrl('/images/overit-brand/over-it-crewneck-ecru.jpg'), title: 'Soft Layers', products: ['over-it-crewneck-ecru', 'wide-leg-vintage-denim-light'] },
  { image: assetUrl('/images/overit-brand/im-over-it-repeat-tee-concrete.jpg'), title: 'Concrete', products: ['im-over-it-repeat-tee-white', 'eye-patch-selvedge-jean-indigo'] },
]
