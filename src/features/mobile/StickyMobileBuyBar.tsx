import { useCallback, useEffect, useState, type RefObject } from 'react'
import Price from '../../components/Price'
import { useStore } from '../../context/StoreContext'
import type { Product } from '../../data/products'
import MobileSizeSheet from './MobileSizeSheet'
import { MQ, useMediaQuery } from './hooks/useMediaQuery'
import { useElementOutOfView } from './hooks/useElementOutOfView'
import { assetUrl } from '../../utils/assetUrl'
import { primaryImageForView, type GenderView } from '../../data/modelGender'
import './mobile.css'

export interface StickyMobileBuyBarProps {
  product: Product
  /** Controlled size. Omit for uncontrolled mode (bar manages its own selection). */
  size?: string | null
  onSizeChange?: (size: string) => void
  /** Custom add handler. Default: addToCart(product, size) then open the cart drawer. */
  onAdd?: (product: Product, size: string) => void
  /** Main add-to-cart button; bar appears once it scrolls above the viewport. */
  watchRef?: RefObject<Element | null>
  /** Selector alternative to watchRef (e.g. '[data-pdp-atc]'). */
  watchSelector?: string
  /** Used when no watch target exists: show after this many px of scroll. Default 480. */
  showAfter?: number
  /** Media query gating the bar. Default: below desktop (<1024px) — covers 390 & 768. */
  query?: string
  /** Force visibility (ignores scroll tracking, still respects `query`). */
  alwaysVisible?: boolean
  /** Fixed-header height used as top offset for visibility tracking. Default 96. */
  headerOffset?: number
  /** When uncontrolled, picking a size in the sheet immediately adds to cart. Default true. */
  addOnSizeSelect?: boolean
  className?: string
  /** PDP gender view (?view=mens|womens): thumbnails use the first view-appropriate image. */
  view?: GenderView
}

/**
 * Kith-style sticky PDP purchase bar for phones & tablets. Slides up from the bottom
 * once the in-page Add to Cart scrolls away; opens a bottom-sheet size picker when
 * no size is chosen. Respects iOS safe area and hides under any store overlay.
 */
export default function StickyMobileBuyBar({
  product,
  size: controlledSize,
  onSizeChange,
  onAdd,
  watchRef,
  watchSelector,
  showAfter = 480,
  query = MQ.belowDesktop,
  alwaysVisible = false,
  headerOffset = 96,
  addOnSizeSelect = true,
  className = '',
  view,
}: StickyMobileBuyBarProps) {
  const { addToCart, openOverlay, overlay } = useStore()
  const matches = useMediaQuery(query)
  const scrolledPast = useElementOutOfView({
    ref: watchRef,
    selector: watchSelector,
    fallbackScrollY: showAfter,
    topOffset: headerOffset,
    deps: [product.id],
  })

  const controlled = controlledSize !== undefined
  const [innerSize, setInnerSize] = useState<string | null>(null)
  const size = controlled ? controlledSize : innerSize
  const [sheetOpen, setSheetOpen] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    setInnerSize(product.sizes.length === 1 ? product.sizes[0] : null)
    setSheetOpen(false)
    setJustAdded(false)
  }, [product])

  const allSoldOut = product.sizes.every((s) => product.soldOut?.includes(s))
  const visible = matches && (alwaysVisible || scrolledPast) && !overlay

  // Lets mobile.css pad the page bottom so the footer is never covered.
  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('oi-buybar-on', visible)
    return () => html.classList.remove('oi-buybar-on')
  }, [visible])

  useEffect(() => {
    if (!justAdded) return
    const t = window.setTimeout(() => setJustAdded(false), 2200)
    return () => window.clearTimeout(t)
  }, [justAdded])

  const add = useCallback(
    (s: string) => {
      if (onAdd) onAdd(product, s)
      else {
        addToCart(product, s)
        openOverlay('cart')
      }
      setJustAdded(true)
    },
    [onAdd, addToCart, openOverlay, product],
  )

  const selectSize = (s: string) => {
    if (!controlled) setInnerSize(s)
    onSizeChange?.(s)
    setSheetOpen(false)
    if (addOnSizeSelect) add(s)
  }

  const onPrimary = () => {
    if (allSoldOut) return
    if (!size) setSheetOpen(true)
    else add(size)
  }

  if (!matches) return null

  const label = allSoldOut ? 'Sold Out' : !size ? 'Select Size' : justAdded ? 'Added' : 'Add to Cart'

  return (
    <>
      <div
        className={`oi-buybar fixed inset-x-0 bottom-0 z-[60] bg-white border-t border-hair ${visible ? 'is-visible' : ''} ${className}`}
        aria-hidden={!visible}
        inert={!visible}
        role="region"
        aria-label="Quick purchase"
      >
        <div className="mx-auto max-w-[1024px] flex items-center gap-3 px-4 md:px-10 py-2.5">
          <div className="h-[55px] w-11 shrink-0 bg-white overflow-hidden">
            <img src={assetUrl(primaryImageForView(product, view))} alt="" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-medium leading-tight truncate">{product.title}</p>
            <p className="text-[11px] text-muted mt-0.5 truncate">
              <Price eur={product.price} compareAt={product.compareAt} />
              {size ? <span> · Size {size}</span> : null}
            </p>
          </div>
          {size && !allSoldOut ? (
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="oi-tap micro !text-[10px] text-muted underline underline-offset-4 h-11 px-1 shrink-0"
              aria-label={`Change size, currently ${size}`}
            >
              Size
            </button>
          ) : null}
          <button
            type="button"
            onClick={onPrimary}
            disabled={allSoldOut}
            className="btn-black !h-12 !px-5 shrink-0 min-w-[136px]"
            aria-haspopup={!size ? 'dialog' : undefined}
          >
            {label}
          </button>
        </div>
      </div>
      <MobileSizeSheet
        open={sheetOpen}
        product={product}
        selected={size}
        onSelect={selectSize}
        onClose={() => setSheetOpen(false)}
        title={addOnSizeSelect ? 'Select Size — Add to Cart' : 'Select a Size'}
        view={view}
      />
    </>
  )
}
