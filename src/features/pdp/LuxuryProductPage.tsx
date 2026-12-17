import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import { useStore } from '../../context/StoreContext'
import { productBySlug, type Product } from '../../data/products'
import NotFound from '../../pages/NotFound'
import BuyBox from './BuyBox'
import CompleteTheLook from './CompleteTheLook'
import PdpGallery from './PdpGallery'
import SizeGuideModal from './SizeGuideModal'
import { chartFor, galleryFor, relatedFor, variantsFor } from './pdpData'

export interface LuxuryProductPageProps {
  /** Optional slug override; defaults to the `:slug` route param */
  slug?: string
  /** Hide the "You May Also Like" grid (default false) */
  hideRelated?: boolean
}

const FIT_NOTES: Partial<Record<Product['category'], string>> = {
  tees: 'Relaxed boxy fit — take your usual size.',
  hoodies: 'Oversized fit — size down for a closer cut.',
  outerwear: 'Cut to layer — take your usual size.',
  sneakers: 'True to size. Between sizes? Size up.',
  pants: 'Mid rise, straight leg — true to size.',
}

/** Mobile-only sticky Add to Cart bar shown once the main button scrolls out of view. */
export function MobileStickyAddBar({
  product,
  size,
  visible,
  onAdd,
  onChooseSize,
}: {
  product: Product
  size: string | null
  visible: boolean
  onAdd: () => void
  onChooseSize: () => void
}) {
  const { formatPrice } = useStore()
  return (
    <div
      aria-hidden={!visible}
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-hair px-4 py-3 flex items-center gap-3 transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <img src={product.images[0]} alt="" className="h-12 w-10 object-cover bg-tile shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-medium truncate">{product.title}</p>
        <p className="text-[12px] text-muted">
          {formatPrice(product.price)}
          {size ? ` · ${size}` : ''}
        </p>
      </div>
      <button tabIndex={visible ? 0 : -1} onClick={size ? onAdd : onChooseSize} className="btn-black !h-11 !px-5 shrink-0">
        {size ? 'Add to Cart' : 'Select Size'}
      </button>
    </div>
  )
}

/**
 * Luxury Product Detail Page — reads `:slug` from the route.
 * Vertical gallery + zoom lightbox, sticky buy box, size guide modal (cm/in),
 * variant-synced gallery, Complete the Look and related products.
 */
export default function LuxuryProductPage({ slug: slugProp, hideRelated = false }: LuxuryProductPageProps) {
  const params = useParams()
  const slug = slugProp ?? params.slug ?? ''
  const product = productBySlug(slug)
  const navigate = useNavigate()
  const { addToCart, openOverlay } = useStore()

  const [size, setSize] = useState<string | null>(null)
  const [added, setAdded] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [stickyVisible, setStickyVisible] = useState(false)
  const addRef = useRef<HTMLButtonElement>(null)
  const buyBoxRef = useRef<HTMLDivElement>(null)

  const gallery = useMemo(() => (product ? galleryFor(product) : []), [product])
  const variants = useMemo(() => (product ? variantsFor(product) : []), [product])
  const chart = useMemo(() => (product ? chartFor(product) : null), [product])
  const related = useMemo(() => (product ? relatedFor(product) : []), [product])

  // Reset selection on product change; keep the chosen size when switching colorway if it exists
  const prevSize = useRef<string | null>(null)
  useEffect(() => {
    if (!product) return
    const keep = prevSize.current && product.sizes.includes(prevSize.current) && !product.soldOut?.includes(prevSize.current)
    setSize(product.sizes.length === 1 ? product.sizes[0] : keep ? prevSize.current : null)
    setAdded(false)
  }, [product])
  useEffect(() => {
    prevSize.current = size
  }, [size])

  // Mobile sticky bar visibility
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const el = addRef.current
      setStickyVisible(!!el && el.getBoundingClientRect().bottom < 0)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [product])

  if (!product) return <NotFound />

  const add = () => {
    if (!size) return
    addToCart(product, size)
    setAdded(true)
    openOverlay('cart')
  }

  const changeVariant = (p: Product) => {
    navigate(`/products/${p.slug}`, { replace: true, preventScrollReset: true })
  }

  const preloadVariant = (p: Product | null) => {
    if (!p) return
    p.images.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }

  const chooseSize = () => {
    buyBoxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const selectFromGuide = (s: string) => {
    setSize(s)
    setAdded(false)
  }

  const badge = product.compareAt ? 'Sale' : product.tags.includes('new') ? 'New' : undefined

  return (
    <div>
      <div className="md:grid md:grid-cols-[minmax(0,1fr)_400px] lg:grid-cols-[minmax(0,1fr)_460px] md:gap-8 lg:gap-14 mx-auto max-w-[1440px] md:px-10 md:pt-6">
        <PdpGallery images={gallery} title={product.title} variantKey={product.slug} badge={badge} />

        <div ref={buyBoxRef} className="px-4 md:px-0 scroll-mt-[80px]">
          <BuyBox
            ref={addRef}
            product={product}
            variants={variants}
            onVariantChange={changeVariant}
            onVariantPreview={preloadVariant}
            size={size}
            onSizeChange={(s) => {
              setSize(s)
              setAdded(false)
            }}
            onOpenSizeGuide={chart ? () => setGuideOpen(true) : undefined}
            onAddToCart={add}
            added={added}
            fitNote={FIT_NOTES[product.category]}
          />
        </div>
      </div>

      <div className="mt-10 md:mt-16">
        <CompleteTheLook product={product} />
      </div>

      {!hideRelated && related.length ? (
        <section className="mx-auto max-w-[1440px] px-4 md:px-10 py-14 md:py-20 border-t border-hair" aria-label="You may also like">
          <h2 className="micro !text-[13px] font-semibold mb-7">You May Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 md:gap-x-5 gap-y-8">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}

      {chart ? (
        <SizeGuideModal
          open={guideOpen}
          onClose={() => setGuideOpen(false)}
          chart={chart}
          availableSizes={product.sizes.filter((s) => !product.soldOut?.includes(s))}
          selectedSize={size}
          onSelectSize={selectFromGuide}
          productTitle={product.title}
        />
      ) : null}

      <MobileStickyAddBar product={product} size={size} visible={stickyVisible} onAdd={add} onChooseSize={chooseSize} />
    </div>
  )
}
