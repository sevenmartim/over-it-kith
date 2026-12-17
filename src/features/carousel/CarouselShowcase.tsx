import { products } from '../../data/products'
import { useStore } from '../../context/StoreContext'
import ProductRail from './ProductRail'

/**
 * Demo / QA page exercising ProductRail + EnhancedProductCard.
 * Not routed — Session 20 may mount it (e.g. at /dev/carousel) or delete it.
 */
export default function CarouselShowcase() {
  const { openOverlay } = useStore()
  const newArrivals = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 12)
  const bestSellers = products.filter((p) => p.tags.includes('best-seller'))
  const withSwatches = products.filter((p) => p.colors.length > 1)
  const footwear = products.filter((p) => p.category === 'sneakers')

  return (
    <div className="pb-10">
      <ProductRail title="New Arrivals" eyebrow="Winter 2026" products={newArrivals} viewAllHref="/collections/new" priorityCount={4} />
      <ProductRail title="Best Sellers" products={bestSellers} viewAllHref="/collections/best-sellers" onAdded={() => openOverlay('cart')} />
      <ProductRail title="Available in More Colors" products={withSwatches} />
      {footwear.length ? <ProductRail title="Footwear" products={footwear} viewAllHref="/collections/sneakers" /> : null}
    </div>
  )
}
