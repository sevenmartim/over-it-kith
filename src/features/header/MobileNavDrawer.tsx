import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import BoxLogo from '../../components/BoxLogo'
import { BagIcon, ChevronLeft, ChevronRight, CloseIcon, SearchIcon, UserIcon } from '../../components/Icons'
import type { HeaderCurrencyOption, HeaderNavItem, NavLink } from './types'
import { assetUrl } from '../../utils/assetUrl'

export interface MobileNavDrawerProps {
  open: boolean
  onClose: () => void
  items: HeaderNavItem[]
  onOpenSearch?: () => void
  onOpenAccount?: () => void
  onOpenCart?: () => void
  cartCount?: number
  currencies?: HeaderCurrencyOption[]
  currency?: string
  onCurrencyChange?: (code: string) => void
  utilityLinks?: NavLink[]
  /** Replaces the default box logo in the drawer header. */
  logo?: ReactNode
  /** Handles body scroll lock + Escape itself. Disable if a parent (e.g. StoreContext) already does it. */
  manageScrollLock?: boolean
}

/**
 * Left slide-out navigation drawer for mobile/tablet (< lg).
 * Two-level: top-level list → sliding sub-panel with columns + editorial tiles.
 * Stays mounted so open/close animate smoothly in both directions.
 */
export default function MobileNavDrawer({
  open,
  onClose,
  items,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
  cartCount = 0,
  currencies,
  currency,
  onCurrencyChange,
  utilityLinks = [],
  logo,
  manageScrollLock = true,
}: MobileNavDrawerProps) {
  const [activeLabel, setActiveLabel] = useState<string | null>(null)
  const [shownLabel, setShownLabel] = useState<string | null>(null)
  if (activeLabel && activeLabel !== shownLabel) setShownLabel(activeLabel)
  const sub = items.find((i) => i.label === shownLabel) ?? null
  const closeRef = useRef<HTMLButtonElement>(null)

  // Reset to root level a moment after closing (after the slide-out finishes).
  useEffect(() => {
    if (open) {
      closeRef.current?.focus({ preventScroll: true })
      return
    }
    const t = window.setTimeout(() => setActiveLabel(null), 350)
    return () => window.clearTimeout(t)
  }, [open])

  useEffect(() => {
    if (!open || !manageScrollLock) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, manageScrollLock, onClose])

  const go = (fn?: () => void) => () => {
    onClose()
    fn?.()
  }

  const featured = items.flatMap((i) => i.editorial?.slice(0, 1) ?? []).slice(0, 4)

  return (
    <div className={`fixed inset-0 z-[70] lg:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      {/* Scrim */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`absolute inset-y-0 left-0 w-[88vw] max-w-[420px] bg-white text-black flex flex-col shadow-xl transition-transform duration-[400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between h-14 px-4 border-b border-hair shrink-0">
          <button ref={closeRef} onClick={onClose} aria-label="Close menu" className="p-2 -ml-2 hover:opacity-60">
            <CloseIcon />
          </button>
          <Link to="/" onClick={onClose} aria-label="Home">
            {logo ?? <BoxLogo height={28} />}
          </Link>
          <div className="flex items-center">
            <button onClick={go(onOpenSearch)} aria-label="Search" className="p-2 hover:opacity-60">
              <SearchIcon />
            </button>
            <button onClick={go(onOpenCart)} aria-label={`Bag, ${cartCount} item${cartCount === 1 ? '' : 's'}`} className="p-2 -mr-2 relative hover:opacity-60">
              <BagIcon />
              {cartCount > 0 ? (
                <span className="absolute top-0.5 right-0 min-w-[16px] h-4 px-1 text-[9px] leading-4 font-semibold text-center bg-black text-white">{cartCount}</span>
              ) : null}
            </button>
          </div>
        </div>

        {/* Sliding levels */}
        <div className="relative flex-1 overflow-hidden">
          {/* Root level */}
          <div
            inert={!!activeLabel}
            className={`absolute inset-0 overflow-y-auto overscroll-contain transition-transform duration-[400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
              activeLabel ? '-translate-x-1/3' : 'translate-x-0'
            }`}
          >
            <nav aria-label="Mobile">
              <ul>
                {items.map((item) => {
                  const hasSub = item.columns.length > 0
                  return (
                    <li key={item.label} className="border-b border-hair">
                      {hasSub ? (
                        <button
                          onClick={() => setActiveLabel(item.label)}
                          className="w-full flex items-center justify-between px-5 h-14 micro !text-[13px]"
                          aria-haspopup="true"
                        >
                          {item.label}
                          <ChevronRight />
                        </button>
                      ) : (
                        <Link to={item.to} onClick={onClose} className="flex items-center px-5 h-14 micro !text-[13px]">
                          {item.label}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>

            {featured.length ? (
              <div className="py-6">
                <p className="micro text-muted px-5 mb-3">Featured</p>
                <div className="flex gap-3 overflow-x-auto no-scrollbar px-5 scroll-px-5 snap-x snap-mandatory">
                  {featured.map((t) => (
                    <Link key={t.image} to={t.to} onClick={onClose} className="snap-start shrink-0 w-[42%] min-w-[140px]">
                      <div className="aspect-[4/5] bg-tile overflow-hidden">
                        <img src={assetUrl(t.image)} alt={t.title} loading="lazy" className="h-full w-full object-cover" />
                      </div>
                      <p className="micro mt-2 !text-[10px]">{t.title}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="px-5 py-6 border-t border-hair space-y-5">
              <button className="micro flex items-center gap-3 hover:opacity-60" onClick={go(onOpenAccount)}>
                <UserIcon width={18} height={18} /> Account
              </button>
              {utilityLinks.length ? (
                <ul className="flex flex-wrap gap-x-6 gap-y-3">
                  {utilityLinks.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} onClick={onClose} className="micro text-muted hover:text-black">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
              {currencies && currencies.length > 1 && onCurrencyChange ? (
                <div className="flex items-center gap-2 pt-1">
                  <span className="micro text-muted mr-1">Currency</span>
                  {currencies.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => onCurrencyChange(c.code)}
                      aria-pressed={currency === c.code}
                      className={`micro px-2 py-1 border transition-colors ${currency === c.code ? 'border-black' : 'border-hair text-muted hover:border-black'}`}
                    >
                      {c.code} {c.symbol}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Sub level */}
          <div
            inert={!activeLabel}
            className={`absolute inset-0 bg-white overflow-y-auto overscroll-contain transition-transform duration-[400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
              activeLabel ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            {sub ? (
              <div>
                <button onClick={() => setActiveLabel(null)} className="w-full flex items-center gap-2 px-4 h-12 border-b border-hair micro text-muted hover:text-black">
                  <ChevronLeft width={16} height={16} /> Back
                </button>
                <div className="px-5 pt-6 pb-2 flex items-baseline justify-between">
                  <p className="text-[20px] font-semibold tracking-[-0.01em] uppercase">{sub.label}</p>
                  <Link to={sub.to} onClick={onClose} className="micro underline underline-offset-4">
                    Shop All
                  </Link>
                </div>
                <div className="px-5 py-4 space-y-7">
                  {sub.columns.map((col) => (
                    <div key={col.title}>
                      <p className="micro text-muted mb-3">{col.title}</p>
                      <ul className="space-y-3">
                        {col.links.map((l) => (
                          <li key={l.label + l.to}>
                            <Link to={l.to} onClick={onClose} className="text-[15px]">
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {sub.editorial?.length ? (
                  <div className="grid grid-cols-2 gap-3 px-5 pt-4 pb-8">
                    {sub.editorial.slice(0, 2).map((t) => (
                      <Link key={t.image} to={t.to} onClick={onClose} className="block">
                        <div className="aspect-[4/5] bg-tile overflow-hidden">
                          <img src={assetUrl(t.image)} alt={t.title} loading="lazy" className="h-full w-full object-cover" />
                        </div>
                        <p className="micro mt-2 !text-[10px]">{t.title}</p>
                        <p className="micro mt-0.5 !text-[10px] text-muted underline underline-offset-4">{t.cta}</p>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
