import { navigation } from '../../config/brand'
import type { HeaderEditorialTile, HeaderNavItem } from './types'

/**
 * Extra editorial tiles per top-level menu (Kith-style multi-image panels).
 * Every path below is a real file in /public/images.
 */
const editorialByLabel: Record<string, HeaderEditorialTile[]> = {
  New: [
    { image: '/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg', title: 'OVER IT Winter 2026', cta: 'Shop Now', to: '/collections/new' },
    { image: '/images/overit-brand/ceramic-objects-interior.jpg', title: 'OVER IT Home', cta: 'Shop Objects & Books', to: '/collections/home-objects' },
  ],
  Mens: [
    { image: '/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg', title: 'The Core Collection', cta: 'Shop Now', to: '/collections/over-it-core' },
    { image: '/images/overit-brand/washed-leather-jacket-back.jpg', title: 'Washed Leather', cta: 'Shop Outerwear', to: '/collections/outerwear' },
  ],
  Womens: [
    { image: '/images/overit-brand/over-it-crewneck-ecru.jpg', title: 'OVER IT Crewneck', cta: 'Shop Now', to: '/products/over-it-crewneck-ecru' },
    { image: '/images/overit-brand/im-over-it-repeat-tee-white.jpg', title: "I'm Over It Repeat Tee", cta: 'Shop Tees', to: '/collections/tees' },
  ],
  Kids: [
    { image: '/images/products/1622290291468-a28f7a7dc6a8.jpg', title: 'Kids Box Logo', cta: 'Shop Kids', to: '/collections/kids' },
    { image: '/images/products/1519238263530-99bdd11df2ea.jpg', title: 'Mini Knitwear', cta: 'Shop Now', to: '/collections/kids' },
  ],
  Lookbook: [
    { image: '/images/overit-brand/eye-knit-sweater-ecru.jpg', title: "I'm Over It Lookbook", cta: 'View', to: '/lookbook' },
    { image: '/images/overit-brand/book-open-coffee-table.jpg', title: 'The Journal', cta: 'Read', to: '/journal' },
    { image: '/images/overit-brand/burgundy-stack-lamp-interior.jpg', title: 'OVER IT Home', cta: 'Shop Now', to: '/collections/home-objects' },
  ],
}

/** Default header navigation, derived read-only from src/config/brand.ts. */
export const defaultHeaderNav: HeaderNavItem[] = navigation.map((item) => ({
  label: item.label,
  to: item.to,
  columns: item.columns,
  editorial:
    editorialByLabel[item.label] ??
    (item.promo ? [{ image: item.promo.image, title: item.promo.title, cta: item.promo.cta, to: item.promo.to }] : []),
}))

/** Secondary links shown in the utility bar (desktop) and drawer footer (mobile). */
export const defaultUtilityLinks = [
  { label: 'Stores', to: '/stores' },
  { label: 'Releases', to: '/releases' },
  { label: 'Account', to: '/account' },
  { label: 'Help', to: '/pages/faq' },
]
