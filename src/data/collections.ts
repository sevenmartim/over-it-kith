import { products, type Product } from './products'

export interface Collection {
  slug: string
  title: string
  description?: string
  heroImage?: string
  editorial?: boolean
  filter: (p: Product) => boolean
}

const has = (tag: string) => (p: Product) => p.tags.includes(tag)

export const collections: Collection[] = [
  { slug: 'all', title: 'Shop All', filter: () => true },
  { slug: 'new', title: 'New Arrivals', description: 'The latest releases from OVER IT, updated weekly.', filter: (p) => p.tags.includes('new') },
  { slug: 'best-sellers', title: 'Best Sellers', filter: has('best-seller') },
  { slug: 'mens', title: 'Mens', filter: (p) => p.gender === 'mens' || p.gender === 'unisex' },
  { slug: 'womens', title: 'Womens', filter: (p) => p.gender === 'womens' || p.gender === 'unisex' },
  { slug: 'kids', title: 'Kids', description: 'Mini essentials for the next generation.', filter: (p) => p.gender === 'kids' },
  {
    slug: 'lookbook',
    title: 'Winter 2026 Lookbook',
    description: 'Twelve looks shot across Lisbon and the Serra da Estrela. Styled with pieces from Winter 2026, Atelier Essentials and Technical Outerwear.',
    heroImage: '/images/hero/lookbook.jpg',
    editorial: true,
    filter: (p) => p.tags.includes('winter-2026') || p.tags.includes('womens-winter-2026'),
  },
  { slug: 'winter-2026', title: 'OVER IT Winter 2026', description: 'Heavy leathers, brushed fleece and cold-weather staples cut for the city after dark.', heroImage: '/images/hero/winter-2026.jpg', filter: has('winter-2026') },
  { slug: 'atelier-essentials', title: 'OVER IT Atelier Essentials', description: 'Undyed knits, garment-washed fleece and loopback cotton.', heroImage: '/images/hero/atelier-essentials.jpg', filter: (p) => p.tags.includes('atelier') || p.tags.includes('essentials') },
  { slug: 'technical-outerwear', title: 'OVER IT Technical Outerwear', description: 'Seam-sealed shells and weatherproof layers.', heroImage: '/images/hero/technical-outerwear.jpg', filter: (p) => p.tags.includes('technical') || p.category === 'outerwear' },
  { slug: 'womens-winter-2026', title: 'OVER IT Womens Winter 2026', description: 'Tailored wool coats and refined layers in powder, camel and ink.', heroImage: '/images/hero/womens-winter-2026.jpg', filter: has('womens-winter-2026') },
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
  { image: '/images/editorial/ed-11.jpg', title: 'Look 01', products: ['moto-leather-jacket-black', 'classic-logo-tee-black'] },
  { image: '/images/editorial/ed-12.jpg', title: 'Look 02', products: ['womens-overcoat-powder-blue', 'studded-shoulder-bag-silver'] },
  { image: '/images/editorial/ed-01.jpg', title: 'Look 03', products: ['sherpa-denim-jacket-indigo', 'tapered-chino-khaki'] },
  { image: '/images/editorial/ed-03.jpg', title: 'Look 04', products: ['womens-overcoat-blush', 'womens-chevron-knit-rust'] },
  { image: '/images/editorial/ed-13.jpg', title: 'Look 05', products: ['technical-shell-parka-olive', 'city-daypack-navy'] },
  { image: '/images/editorial/ed-10.jpg', title: 'Look 06', products: ['womens-wool-coat-burgundy', 'womens-belted-trench-camel'] },
  { image: '/images/editorial/ed-02.jpg', title: 'Look 07', products: ['field-leather-jacket-cognac', 'tapered-chino-khaki'] },
  { image: '/images/editorial/ed-05.jpg', title: 'Look 08', products: ['shawl-collar-cardigan-charcoal', 'washed-straight-jean-light'] },
  { image: '/images/editorial/ed-06.jpg', title: 'Look 09', products: ['denim-trucker-jacket-indigo', 'field-watch-black'] },
  { image: '/images/editorial/ed-16.jpg', title: 'Look 10', products: ['womens-hooded-sweatshirt-grey', 'womens-skinny-jean-light'] },
  { image: '/images/editorial/ed-15.jpg', title: 'Look 11', products: ['oxford-button-down-chambray', 'leather-derby-brown'] },
  { image: '/images/editorial/ed-14.jpg', title: 'Look 12', products: ['shawl-collar-cardigan-charcoal', 'womens-chevron-knit-rust'] },
]
