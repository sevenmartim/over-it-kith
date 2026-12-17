import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import { brand } from '../../config/brand'
import { useStore } from '../../context/StoreContext'
import { productBySlug, type Product } from '../../data/products'
import { ProductSeo, useAnnounce } from '../a11y'
import StickyMobileBuyBar from '../mobile/StickyMobileBuyBar'
import NotFound from '../../pages/NotFound'
import BuyBox from './BuyBox'
import CompleteTheLook from './CompleteTheLook'
import PdpGallery from './PdpGallery'
import SizeGuideModal from './SizeGuideModal'
import { chartFor, galleryFor, relatedFor, variantsFor } from './pdpData'
import { assetUrl } from '../../utils/assetUrl'
import { primaryImageForView, isGenderView, type GenderView } from '../../data/modelGender'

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
  view,
}: {
  product: Product
  size: string | null
  visible: boolean
  onAdd: () => void
  onChooseSize: () => void
  /** PDP gender view (?view=mens|womens): thumbnail uses the first view-appropriate image. */
  view?: GenderView
}) {
  const { formatPrice } = useStore()
  return (
    <div
      aria-hidden={!visible}
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-hair px-4 py-3 flex items-center gap-3 transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <img src={assetUrl(primaryImageForView(product, view))} alt="" className="h-12 w-10 object-cover bg-white shrink-0" />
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
  const [searchParams] = useSearchParams()
  const viewParam = searchParams.get('view')
  // Arrived from the Mens / Womens grid: keep the gallery and recommendations on-gender.
  const view = isGenderView(viewParam) ? viewParam : undefined
  const { addToCart, openOverlay, currency } = useStore()
  const announce = useAnnounce()

  const [size, setSize] = useState<string | null>(null)
  const [added, setAdded] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const addRef = useRef<HTMLButtonElement>(null)
  const buyBoxRef = useRef<HTMLDivElement>(null)

  const gallery = useMemo(() => (product ? galleryFor(product, view) : []), [product, view])
  const variants = useMemo(() => (product ? variantsFor(product) : []), [product])
  const chart = useMemo(() => (product ? chartFor(product) : null), [product])
  const related = useMemo(() => (product ? relatedFor(product, 4, view) : []), [product, view])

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

  if (!product) return <NotFound />

  const addSize = (s: string) => {
    addToCart(product, s)
    setSize(s)
    setAdded(true)
    announce(`Added to bag: ${product.title}, size ${s}`)
    openOverlay('cart')
  }
  const add = () => {
    if (size) addSize(size)
  }

  const changeVariant = (p: Product) => {
    navigate(view ? `/products/${p.slug}?view=${view}` : `/products/${p.slug}`, { replace: true, preventScrollReset: true })
  }

  const preloadVariant = (p: Product | null) => {
    if (!p) return
    p.images.forEach((src) => {
      const img = new Image()
      img.src = assetUrl(src)
    })
  }

  const selectFromGuide = (s: string) => {
    setSize(s)
    setAdded(false)
  }

  return (
    <div>
      <ProductSeo product={product} currency={currency} price={Math.round(product.price * brand.currency.rates[currency] * 100) / 100} />
      <div className="md:grid md:grid-cols-[minmax(0,1fr)_360px] lg:grid-cols-[minmax(0,1fr)_420px] md:gap-8 lg:gap-12 md:px-6 md:pt-6 text-[#333]">
        <PdpGallery images={gallery} title={product.title} variantKey={product.slug} />

        <div ref={buyBoxRef} className="px-[18px] md:px-0 scroll-mt-[80px]">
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
        <CompleteTheLook product={product} view={view} />
      </div>

      {!hideRelated && related.length ? (
        <section className="px-[18px] md:px-6 py-12 md:py-16 border-t border-hair text-[#333]" aria-label="You may also like">
          <h2 className="font-serif font-normal text-[18px] md:text-[22px] leading-[1.333] tracking-[0.05em] mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 md:gap-x-[18px] gap-y-8">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} view={view} />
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

      <StickyMobileBuyBar
        product={product}
        size={size}
        onSizeChange={(s) => {
          setSize(s)
          setAdded(false)
        }}
        onAdd={(_, s) => addSize(s)}
        watchRef={addRef}
        view={view}
      />
    </div>
  )
}
