import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Product, ProductColor } from '../../data/products'
import { resolveColorProduct } from './resolveColor'
import { useStore } from '../../context/StoreContext'
import Price from '../../components/Price'
import { CheckIcon } from '../../components/Icons'
import ColorSwatches from './ColorSwatches'
import QuickAddBar from './QuickAddBar'
import { useQuickAdd } from './useQuickAdd'
import type { AddToCartHandler } from './types'
import { assetUrl } from '../../utils/assetUrl'
import { productImageFit } from '../../utils/productImage'
import { fitsView, imagesForView, type GenderView } from '../../data/modelGender'

export interface EnhancedProductCardProps {
  product: Product
  /**
   * Called when a size is chosen in Quick Add. Receives the *currently
   * displayed* product (a color sibling if a swatch was picked).
   * Defaults to StoreContext.addToCart (bag drawer is NOT opened).
   */
  onAddToCart?: AddToCartHandler
  /** Fired after a successful add — e.g. to open the cart drawer. */
  onAdded?: (product: Product, size: string) => void
  /** Fired when a swatch changes the displayed product. */
  onColorChange?: (product: Product, color: ProductColor) => void
  /** Custom colorway resolver (defaults to resolveColorProduct). Return undefined if a color has no product. */
  resolveColor?: (product: Product, color: ProductColor) => Product | undefined
  /** Override sold-out sizes (otherwise product.soldOut). */
  soldOutSizes?: string[]
  /** Eager-load the primary image (above-the-fold). */
  priority?: boolean
  /** Hide swatches / quick add if needed. */
  showSwatches?: boolean
  showQuickAdd?: boolean
  /** Duration of the "Added" feedback state in ms. Default 1800. */
  feedbackMs?: number
  /** Extra controls rendered over the image (e.g. a wishlist heart, top-right). */
  imageOverlay?: ReactNode
  /** Gendered listing (Mens / Womens): only show images suited to this view and link to the PDP with `?view=`. */
  view?: GenderView
  className?: string
}

/**
 * Kith product tile: square #FFFFFF packshot with zero chrome at rest, hover crossfade to the
 * lifestyle image, optional outlined tag above a Georgia title, "€65,00 EUR" price, round colour
 * swatches below the price, and a desktop-only hover Quick-Add size strip.
 */
export default function EnhancedProductCard({
  product,
  onAddToCart,
  onAdded,
  onColorChange,
  resolveColor = resolveColorProduct,
  soldOutSizes,
  priority,
  showSwatches = true,
  showQuickAdd = true,
  feedbackMs = 1800,
  imageOverlay,
  view,
  className = '',
}: EnhancedProductCardProps) {
  const { addToCart } = useStore()
  const [current, setCurrent] = useState<Product>(product)
  const [previewColor, setPreviewColor] = useState<string>(product.color.name)

  // Reset when the parent swaps the product
  const [seed, setSeed] = useState(product)
  if (seed !== product) {
    setSeed(product)
    setCurrent(product)
    setPreviewColor(product.color.name)
  }

  const handler = useCallback<AddToCartHandler>(
    async (p, size) => {
      if (onAddToCart) await onAddToCart(p, size)
      else addToCart(p, size)
      onAdded?.(p, size)
    },
    [onAddToCart, onAdded, addToCart],
  )
  const { status, activeSize, add, reset } = useQuickAdd(handler, feedbackMs)

  const soldOut = soldOutSizes ?? current.soldOut ?? []
  const allSoldOut = current.sizes.length > 0 && current.sizes.every((s) => soldOut.includes(s))
  const href = view ? `/products/${current.slug}?view=${view}` : `/products/${current.slug}`
  const [primary, secondary] = imagesForView(current, view)

  // Map each listed colorway to a real product; unresolved colors render as static chips.
  const colorMap = useMemo(() => {
    const m = new Map<string, Product>()
    for (const c of product.colors) {
      const p = resolveColor(product, c)
      if (p && (!view || fitsView(p, view))) m.set(c.name, p)
    }
    return m
  }, [product, resolveColor, view])

  const selectColor = (c: ProductColor) => {
    const next = colorMap.get(c.name)
    if (!next) return
    setPreviewColor(c.name)
    if (next.id !== current.id) {
      setCurrent(next)
      reset()
      onColorChange?.(next, c)
    }
  }

  const choose = (size: string) => {
    void add(current, size)
  }

  const tag = allSoldOut ? 'Sold Out' : current.tags.includes('new') ? 'New' : current.compareAt ? 'Sale' : null

  return (
    <article className={`group/card relative ${className}`} aria-label={current.title}>
      {/* Kith: square #FFFFFF (pure white) tile, no border/badge at rest; hover crossfades to the 2nd image */}
      <div className="relative aspect-square bg-white overflow-hidden">
        <Link to={href} aria-label={`${current.title} — ${current.color.name}`} className="block h-full w-full" draggable={false}>
          <img
            key={primary}
            src={assetUrl(primary)}
            alt={`${current.title} — ${current.color.name}`}
            loading={priority ? 'eager' : 'lazy'}
            draggable={false}
            className={`absolute inset-0 h-full w-full ${productImageFit(primary)} transition-opacity duration-500 ease-out animate-fade-in ${
              secondary ? 'md:group-hover/card:opacity-0' : ''
            } ${allSoldOut ? 'opacity-60' : ''}`}
          />
          {secondary ? (
            <img
              key={secondary}
              src={assetUrl(secondary)}
              alt=""
              aria-hidden="true"
              loading="lazy"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 ease-out hidden md:block md:group-hover/card:opacity-100"
            />
          ) : null}
        </Link>

        {imageOverlay}

        {/* Instant feedback chip after a quick add */}
        {status === 'added' ? (
          <span className="absolute top-3 left-3 text-[10px] font-medium uppercase tracking-[0.06em] bg-white text-[#333] px-2 py-0.5 inline-flex items-center gap-1 pointer-events-none animate-fade-in">
            <CheckIcon width={10} height={10} /> Added
          </span>
        ) : null}

        {showQuickAdd && !allSoldOut ? (
          /* Desktop only: clean white size strip slides up on hover / focus */
          <div
            className={`hidden md:block absolute inset-x-0 bottom-0 bg-white transition-transform duration-300 ease-out ${
              status === 'idle' ? 'translate-y-full group-hover/card:translate-y-0 group-focus-within/card:translate-y-0' : 'translate-y-0'
            }`}
          >
            <QuickAddBar
              sizes={current.sizes}
              soldOut={soldOut}
              onSelect={choose}
              status={status}
              activeSize={activeSize}
              productTitle={current.title}
            />
          </div>
        ) : null}
      </div>

      <div className="pt-3 text-[#333]">
        {tag ? (
          <span
            className={`inline-block mb-[6px] border border-[#333] px-2 py-[2px] text-[10px] leading-[12px] font-medium uppercase tracking-[0.05em] ${
              tag === 'Sale' ? 'text-[#B3261E] border-[#B3261E]' : ''
            }`}
          >
            {tag}
          </span>
        ) : null}
        <Link to={href} className="block hover:underline underline-offset-2 decoration-[#333]/40">
          <h3 className="font-serif font-normal text-[12px] widescreen:text-[14px] leading-[15px] tracking-[0.05em] line-clamp-2">{current.title}</h3>
        </Link>
        <Price
          eur={current.price}
          compareAt={current.compareAt}
          className="block mt-[6px] text-[10px] md:text-[12px] font-light leading-[15px] tracking-[0.05em]"
        />
        {showSwatches && product.colors.length > 1 ? (
          <div className="mt-[10px]">
            <ColorSwatches
              colors={product.colors}
              selectable={(c) => colorMap.has(c.name)}
              active={previewColor}
              onSelect={selectColor}
              productTitle={product.title}
            />
          </div>
        ) : null}
      </div>
    </article>
  )
}
