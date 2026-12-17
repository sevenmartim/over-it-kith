import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Product, ProductColor } from '../../data/products'
import { ChevronLeft, ChevronRight, HeroChevronLeft, HeroChevronRight } from '../../components/Icons'
import EnhancedProductCard from './EnhancedProductCard'
import type { AddToCartHandler } from './types'

export interface ProductRailProps {
  title: string
  products: Product[]
  /** Optional eyebrow above the title (e.g. "Winter 2026"). */
  eyebrow?: string
  /** "View All" link target. */
  viewAllHref?: string
  viewAllLabel?: string
  /** Forwarded to every EnhancedProductCard. Defaults to StoreContext.addToCart. */
  onAddToCart?: AddToCartHandler
  onAdded?: (product: Product, size: string) => void
  onColorChange?: (product: Product, color: ProductColor) => void
  /** Cards visible at ≥1024px. Default 4. */
  desktopColumns?: 3 | 4 | 5
  /** Eager-load the first N images. Default 0. */
  priorityCount?: number
  /** Show the hairline scroll-progress indicator. Default true. */
  showProgress?: boolean
  /** Custom card renderer (still gets the rail's layout/snap wrapper). */
  renderCard?: (product: Product, index: number) => ReactNode
  /** Wrap in the standard 1440 container with padding. Default true. */
  contained?: boolean
  /**
   * `kith` = homepage editorial rail: no heading / view-all chrome, 5-up at ≥1024 with 18px gaps,
   * 66px side padding holding thin grey chevrons, and a centred SHOP ALL button underneath.
   */
  variant?: 'default' | 'kith'
  /** SHOP ALL target for the `kith` variant. */
  shopAllHref?: string
  className?: string
}

const COLS: Record<3 | 4 | 5, string> = {
  3: 'lg:w-[calc((100%-2*1.25rem)/3)]',
  4: 'lg:w-[calc((100%-3*1.25rem)/4)]',
  5: 'lg:w-[calc((100%-4*1.25rem)/5)]',
}

/**
 * Horizontal product carousel: 4-up on desktop with paged arrow navigation,
 * ~2.2-up swipeable rail on mobile (scroll-snap), keyboard ← → support,
 * and a hairline progress indicator.
 */
export default function ProductRail({
  title,
  products,
  eyebrow,
  viewAllHref,
  viewAllLabel = 'View All',
  onAddToCart,
  onAdded,
  onColorChange,
  desktopColumns = 4,
  priorityCount = 0,
  showProgress = true,
  renderCard,
  contained = true,
  variant = 'default',
  shopAllHref,
  className = '',
}: ProductRailProps) {
  const track = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)
  const [progress, setProgress] = useState({ start: 0, size: 1 })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft < max - 4)
    const size = el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1
    setProgress({ start: max > 0 ? (el.scrollLeft / max) * (1 - size) : 0, size })
  }, [])

  useEffect(() => {
    update()
    const el = track.current
    if (!el) return
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null
    ro?.observe(el)
    window.addEventListener('resize', update)
    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [update, products.length])

  const page = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const first = el.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(el).columnGap || '0') || 0
    const step = first ? first.offsetWidth + gap : el.clientWidth
    const perPage = Math.max(1, Math.floor((el.clientWidth + gap) / step))
    el.scrollBy({ left: dir * step * perPage, behavior: 'smooth' })
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      page(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      page(-1)
    }
  }

  if (products.length === 0) return null

  if (variant === 'kith') {
    const kithArrow =
      'hidden lg:flex absolute z-10 top-[calc((100vw-132px-72px)/10)] -translate-y-1/2 h-10 w-10 items-center justify-center text-[#999] hover:text-[#333] disabled:opacity-0 transition-[color,opacity]'
    return (
      <section className={`pt-[30px] pb-[30px] ${className}`} aria-roledescription="carousel" aria-label={title}>
        <div className="relative">
          <button type="button" onClick={() => page(-1)} disabled={!canPrev} aria-label={`Previous ${title}`} className={`${kithArrow} left-[14px]`}>
            <HeroChevronLeft />
          </button>
          <button type="button" onClick={() => page(1)} disabled={!canNext} aria-label={`Next ${title}`} className={`${kithArrow} right-[14px]`}>
            <HeroChevronRight />
          </button>
          <div
            ref={track}
            onScroll={update}
            onKeyDown={onKeyDown}
            tabIndex={0}
            role="region"
            aria-label={`${title} products`}
            className="no-scrollbar flex gap-[18px] overflow-x-auto overscroll-x-contain snap-x snap-mandatory px-[18px] scroll-px-[18px] lg:mx-[66px] lg:px-0 lg:scroll-px-0 focus-visible:outline-offset-4"
          >
            {products.map((p, i) => (
              <div
                key={p.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${products.length}`}
                className="snap-start shrink-0 w-[75vw] sm:w-[40%] md:w-[calc((100%-2*18px)/3)] lg:w-[calc((100%-4*18px)/5)]"
              >
                {renderCard ? (
                  renderCard(p, i)
                ) : (
                  <EnhancedProductCard product={p} priority={i < priorityCount} onAddToCart={onAddToCart} onAdded={onAdded} onColorChange={onColorChange} />
                )}
              </div>
            ))}
          </div>
        </div>
        {shopAllHref ? (
          <div className="mt-[30px] lg:mt-[47px] flex justify-center">
            <Link to={shopAllHref} aria-label={`Shop all — ${title}`} className="btn-kith h-[41px] bg-white text-[#333] border-[#333] hover:bg-[#333] hover:text-white">
              Shop All
            </Link>
          </div>
        ) : null}
      </section>
    )
  }

  const arrowCls =
    'h-9 w-9 border border-hair bg-white flex items-center justify-center transition-colors hover:border-black disabled:opacity-30 disabled:hover:border-hair'

  return (
    <section className={`py-12 md:py-16 ${className}`} aria-roledescription="carousel" aria-label={title}>
      <div className={contained ? 'mx-auto max-w-[1440px] px-4 md:px-10' : ''}>
        <div className="flex items-end justify-between gap-4 mb-5 md:mb-7">
          <div className="min-w-0">
            {eyebrow ? <p className="micro !text-[10px] text-muted mb-1.5">{eyebrow}</p> : null}
            <h2 className="micro !text-[13px] !tracking-[0.14em] font-semibold truncate">{title}</h2>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            {viewAllHref ? (
              <Link to={viewAllHref} className="micro underline underline-offset-4 hover:opacity-60">
                {viewAllLabel}
              </Link>
            ) : null}
            {canPrev || canNext ? (
              <div className="hidden md:flex items-center gap-1">
                <button type="button" onClick={() => page(-1)} disabled={!canPrev} aria-label={`Previous ${title}`} className={arrowCls}>
                  <ChevronLeft />
                </button>
                <button type="button" onClick={() => page(1)} disabled={!canNext} aria-label={`Next ${title}`} className={arrowCls}>
                  <ChevronRight />
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <div
          ref={track}
          onScroll={update}
          onKeyDown={onKeyDown}
          tabIndex={0}
          role="region"
          aria-label={`${title} products`}
          className={`no-scrollbar flex gap-3 md:gap-5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory ${
            contained ? '-mx-4 px-4 scroll-px-4 md:mx-0 md:px-0 md:scroll-px-0' : ''
          } focus-visible:outline-offset-4`}
        >
          {products.map((p, i) => (
            <div
              key={p.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${products.length}`}
              className={`snap-start shrink-0 w-[44%] sm:w-[36%] md:w-[calc((100%-2*1.25rem)/3)] ${COLS[desktopColumns]}`}
            >
              {renderCard ? (
                renderCard(p, i)
              ) : (
                <EnhancedProductCard
                  product={p}
                  priority={i < priorityCount}
                  onAddToCart={onAddToCart}
                  onAdded={onAdded}
                  onColorChange={onColorChange}
                />
              )}
            </div>
          ))}
        </div>

        {showProgress && progress.size < 1 ? (
          <div className="relative mt-6 md:mt-8 h-px bg-hair" aria-hidden="true">
            <div
              className="absolute top-0 h-px bg-black transition-[left] duration-150"
              style={{ left: `${progress.start * 100}%`, width: `${progress.size * 100}%` }}
            />
          </div>
        ) : null}
      </div>
    </section>
  )
}
