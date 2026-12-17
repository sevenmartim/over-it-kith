import { navigation, type NavLink } from '../../config/brand'
import { collectionBySlug, productsIn } from '../../data/collections'
import type { HeaderEditorialTile, HeaderNavItem } from './types'
import { assetUrl } from '../../utils/assetUrl'

/**
 * Extra editorial tiles per top-level menu (Kith-style multi-image panels).
 * Every path below is a real file in /public/images.
 */
const editorialByLabel: Record<string, HeaderEditorialTile[]> = {
  New: [
    { image: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'), title: 'OVER IT Winter 2026', cta: 'Shop Now', to: '/collections/new' },
    { image: assetUrl('/images/overit-brand/ceramic-objects-interior.jpg'), title: 'OVER IT Home', cta: 'Shop Objects & Books', to: '/collections/home-objects' },
  ],
  Mens: [
    { image: assetUrl('/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg'), title: 'The Core Collection', cta: 'Shop Now', to: '/collections/over-it-core' },
    { image: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'), title: 'Washed Leather', cta: 'Shop Outerwear', to: '/collections/outerwear' },
  ],
  Womens: [
    { image: assetUrl('/images/overit-brand/over-it-crewneck-ecru.jpg'), title: 'OVER IT Crewneck', cta: 'Shop Now', to: '/products/over-it-crewneck-ecru' },
    { image: assetUrl('/images/overit-brand/im-over-it-repeat-tee-white.jpg'), title: "I'm Over It Repeat Tee", cta: 'Shop Tees', to: '/collections/tees' },
  ],
  Lookbook: [
    { image: assetUrl('/images/overit-brand/eye-knit-sweater-ecru.jpg'), title: "I'm Over It Lookbook", cta: 'View', to: '/lookbook' },
    { image: assetUrl('/images/overit-brand/book-open-coffee-table.jpg'), title: 'The Journal', cta: 'Read', to: '/journal' },
    { image: assetUrl('/images/overit-brand/burgundy-stack-lamp-interior.jpg'), title: 'OVER IT Home', cta: 'Shop Now', to: '/collections/home-objects' },
  ],
}

/** False for /collections/<slug> links whose collection currently has no products (e.g. Kids, Footwear). */
const hasProducts = (to: string) => {
  const m = /^\/collections\/([^/?#]+)$/.exec(to)
  if (!m || !collectionBySlug(m[1])) return true
  return productsIn(m[1]).length > 0
}
const liveLinks = (links: NavLink[]) => links.filter((l) => hasProducts(l.to))

/** Default header navigation, derived read-only from src/config/brand.ts (empty collections hidden). */
export const defaultHeaderNav: HeaderNavItem[] = navigation
  .filter((item) => hasProducts(item.to))
  .map((item) => ({
  label: item.label,
  to: item.to,
  columns: item.columns.map((c) => ({ ...c, links: liveLinks(c.links) })).filter((c) => c.links.length > 0),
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
