import { navigation } from '../../config/brand'
import type { HeaderEditorialTile, HeaderNavItem } from './types'

/**
 * Extra editorial tiles per top-level menu (Kith-style multi-image panels).
 * Every path below is a real file in /public/images.
 */
const editorialByLabel: Record<string, HeaderEditorialTile[]> = {
  New: [
    { image: '/images/editorial/ed-11.jpg', title: 'Winter 2026', cta: 'Shop Now', to: '/collections/winter-2026' },
    { image: '/images/editorial/ed-05.jpg', title: 'Atelier Essentials', cta: 'Shop Now', to: '/collections/atelier-essentials' },
  ],
  Mens: [
    { image: '/images/editorial/ed-13.jpg', title: 'Technical Outerwear', cta: 'Shop Now', to: '/collections/technical-outerwear' },
    { image: '/images/editorial/ed-02.jpg', title: 'Leather Season', cta: 'Shop Outerwear', to: '/collections/outerwear' },
  ],
  Womens: [
    { image: '/images/editorial/ed-03.jpg', title: 'Womens Winter 2026', cta: 'Discover', to: '/collections/womens-winter-2026' },
    { image: '/images/editorial/ed-10.jpg', title: 'The Wool Coat', cta: 'Shop Coats', to: '/collections/outerwear' },
  ],
  Kids: [
    { image: '/images/products/1622290291468-a28f7a7dc6a8.jpg', title: 'Kids Box Logo', cta: 'Shop Kids', to: '/collections/kids' },
    { image: '/images/products/1519238263530-99bdd11df2ea.jpg', title: 'Mini Knitwear', cta: 'Shop Now', to: '/collections/kids' },
  ],
  Lookbook: [
    { image: '/images/editorial/ed-01.jpg', title: 'The Lookbook', cta: 'View', to: '/collections/lookbook' },
    { image: '/images/editorial/ed-12.jpg', title: 'Look 02', cta: 'View', to: '/collections/lookbook' },
    { image: '/images/editorial/ed-16.jpg', title: 'Look 10', cta: 'View', to: '/collections/lookbook' },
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
  { label: 'Stores', to: '/pages/about' },
  { label: 'Help', to: '/pages/faq' },
  { label: 'Shipping', to: '/pages/shipping' },
]
