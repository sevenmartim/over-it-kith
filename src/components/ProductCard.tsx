import { useCallback } from 'react'
import type { Product } from '../data/products'
import type { GenderView } from '../data/modelGender'
import { useStore } from '../context/StoreContext'
import { useAnnounce } from '../features/a11y'
import WishlistButton from '../features/account/WishlistButton'
import EnhancedProductCard from '../features/carousel/EnhancedProductCard'

interface Props {
  product: Product
  sizes?: 'sm' | 'lg'
  priority?: boolean
  className?: string
  /** Gendered listing view (Mens / Womens) — see EnhancedProductCard#view. */
  view?: GenderView
}

/**
 * Storefront product tile (Session 20): the Session 05 EnhancedProductCard (hover image swap,
 * colour swatches, quick add with sold-out states) plus the Session 12 wishlist heart
 * (hover-only, top-right, no box — the tile is chrome-free at rest).
 * Quick add opens the bag drawer, Kith-style. Every grid that renders <ProductCard> picks this up.
 */
export default function ProductCard({ product, priority, className, view }: Props) {
  const { openOverlay } = useStore()
  const announce = useAnnounce()
  const onAdded = useCallback(
    (p: Product, size: string) => {
      announce(`Added to bag: ${p.title}, size ${size}`)
      openOverlay('cart')
    },
    [announce, openOverlay],
  )
  return (
    <EnhancedProductCard
      product={product}
      priority={priority}
      onAdded={onAdded}
      className={className}
      view={view}
      imageOverlay={<WishlistButton productId={product.id} variant="overlay" className="absolute top-2 right-2 z-10 opacity-0 md:group-hover/card:opacity-100 focus-visible:opacity-100" />}
    />
  )
}
