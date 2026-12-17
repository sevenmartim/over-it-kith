import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Product, ProductColor } from '../../data/products'
import { resolveColorProduct } from './resolveColor'
import { useStore } from '../../context/StoreContext'
import Price from '../../components/Price'
import { CheckIcon, CloseIcon, PlusIcon } from '../../components/Icons'
import ColorSwatches from './ColorSwatches'
import QuickAddBar from './QuickAddBar'
import { useQuickAdd } from './useQuickAdd'
import type { AddToCartHandler } from './types'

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
  className?: string
}

/**
 * Kith-style product tile: #F5F5F5 4:5 image, hover swap to secondary image,
 * color swatches that swap to sibling products, and a Quick-Add size bar
 * (XS–XXL / footwear / OS) with sold-out states and instant "Added" feedback.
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
  className = '',
}: EnhancedProductCardProps) {
  const { addToCart } = useStore()
  const [current, setCurrent] = useState<Product>(product)
  const [previewColor, setPreviewColor] = useState<string>(product.color.name)
  const [sheetOpen, setSheetOpen] = useState(false)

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
  const href = `/products/${current.slug}`
  const [primary, secondary] = current.images

  // Map each listed colorway to a real product; unresolved colors render as static chips.
  const colorMap = useMemo(() => {
    const m = new Map<string, Product>()
    for (const c of product.colors) {
      const p = resolveColor(product, c)
      if (p) m.set(c.name, p)
    }
    return m
  }, [product, resolveColor])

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

  const badge = allSoldOut
    ? { text: 'Sold Out', cls: 'text-muted' }
    : current.tags.includes('new')
      ? { text: 'New', cls: '' }
      : current.compareAt
        ? { text: 'Sale', cls: 'text-[#B3261E]' }
        : null

  return (
    <article className={`group/card relative ${className}`} aria-label={current.title}>
      <div className="relative aspect-[4/5] bg-tile overflow-hidden">
        <Link to={href} aria-label={`${current.title} — ${current.color.name}`} className="block h-full w-full" draggable={false}>
          <img
            key={primary}
            src={primary}
            alt={`${current.title} — ${current.color.name}`}
            loading={priority ? 'eager' : 'lazy'}
            draggable={false}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out animate-fade-in ${
              secondary ? 'md:group-hover/card:opacity-0' : ''
            } ${allSoldOut ? 'opacity-60' : ''}`}
          />
          {secondary ? (
            <img
              key={secondary}
              src={secondary}
              alt=""
              aria-hidden="true"
              loading="lazy"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 ease-out hidden md:block md:group-hover/card:opacity-100"
            />
          ) : null}
        </Link>

        {badge && status !== 'added' ? (
          <span className={`absolute top-3 left-3 micro !text-[9px] bg-white px-2 py-1 pointer-events-none ${badge.cls}`}>{badge.text}</span>
        ) : null}

        {imageOverlay}

        {/* Instant feedback chip (visible on all breakpoints) */}
        {status === 'added' ? (
          <span className="absolute top-3 left-3 micro !text-[9px] bg-black text-white px-2 py-1 inline-flex items-center gap-1 pointer-events-none animate-fade-in">
            <CheckIcon width={10} height={10} /> Added
          </span>
        ) : null}

        {showQuickAdd && !allSoldOut ? (
          <>
            {/* Desktop: slide-up quick add on hover / focus */}
            <div
              className={`hidden md:block absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-sm border-t border-hair transition-transform duration-300 ease-out ${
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

            {/* Touch: + toggles a size sheet */}
            {sheetOpen ? (
              <div className="md:hidden absolute inset-x-0 bottom-0 z-10 bg-white animate-fade-in border-t border-hair">
                <QuickAddBar
                  variant="sheet"
                  sizes={current.sizes}
                  soldOut={soldOut}
                  onSelect={choose}
                  status={status}
                  activeSize={activeSize}
                  productTitle={current.title}
                  headerAction={
                    <button type="button" onClick={() => setSheetOpen(false)} aria-label="Close sizes" className="h-7 w-7 flex items-center justify-center">
                      <CloseIcon width={12} height={12} />
                    </button>
                  }
                />
              </div>
            ) : (
              <button
                type="button"
                className="md:hidden absolute bottom-2 right-2 z-10 h-8 w-8 bg-white flex items-center justify-center"
                aria-label={`Quick add ${current.title}`}
                aria-expanded={false}
                onClick={() => setSheetOpen(true)}
              >
                <PlusIcon />
              </button>
            )}
          </>
        ) : null}
      </div>

      <div className="pt-3 pb-1">
        {showSwatches ? (
          <div className="mb-2.5 h-[14px]">
            <ColorSwatches
              colors={product.colors}
              selectable={(c) => colorMap.has(c.name)}
              active={previewColor}
              onSelect={selectColor}
              productTitle={product.title}
            />
          </div>
        ) : null}
        <Link to={href} className="block">
          <h3 className="font-serif text-[13px] widescreen:text-[14px] leading-snug tracking-[0.02em]">{current.title}</h3>
          <p className="text-[11px] md:text-[12px] text-muted mt-0.5">{previewColor}</p>
          <Price eur={current.price} compareAt={current.compareAt} className="block text-[12px] md:text-[13px] mt-1" />
        </Link>
      </div>
    </article>
  )
}
