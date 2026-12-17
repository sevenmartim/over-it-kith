import { useCallback, useDeferredValue, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { brand } from '../../config/brand'
import { categoryLabels, type Product } from '../../data/products'
import { CloseIcon, SearchIcon } from '../../components/Icons'
import Price from '../../components/Price'
import { featuredEditorial, highlight, search, suggestTerms, trendingProducts, type EditorialHit, type SearchLimits } from './searchIndex'
import { useRecentSearches } from './useRecentSearches'
import { assetUrl } from '../../utils/assetUrl'
import { productImageFit } from '../../utils/productImage'

export interface AdvancedSearchOverlayProps {
  /** Whether the overlay is visible. */
  open: boolean
  /** Called on Esc, backdrop click, close button, or after navigating to a result. */
  onClose: () => void
  /** Pre-fill the input when the overlay opens. */
  initialQuery?: string
  /** Override the popular terms list (defaults to brand.popularSearches). */
  popularTerms?: string[]
  /**
   * Optional full search results page. When set, Enter (with no highlighted row) and the
   * "View all" link navigate to `${searchPagePath}?q=<query>`. When omitted, Enter opens the top product.
   */
  searchPagePath?: string
  /** Max rows per group. */
  limits?: SearchLimits
}

type NavItem = { key: string; type: 'term'; term: string } | { key: string; type: 'link'; href: string }

const sectionLabel = 'micro text-muted mb-4'

function Hl({ text, query }: { text: string; query: string }) {
  return (
    <>
      {highlight(text, query).map((seg, i) =>
        seg.match ? (
          <span key={i} className="font-semibold text-black">
            {seg.text}
          </span>
        ) : (
          <span key={i}>{seg.text}</span>
        ),
      )}
    </>
  )
}

export default function AdvancedSearchOverlay({
  open,
  onClose,
  initialQuery = '',
  popularTerms = brand.popularSearches,
  searchPagePath,
  limits,
}: AdvancedSearchOverlayProps) {
  const [q, setQ] = useState(initialQuery)
  const [active, setActive] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const optionRefs = useRef<(HTMLElement | null)[]>([])
  const navigate = useNavigate()
  const listboxId = useId()
  const { recent, add: addRecent, remove: removeRecent, clear: clearRecent } = useRecentSearches()

  const deferredQ = useDeferredValue(q)
  const hasQuery = deferredQ.trim().length > 0
  const productLimit = limits?.products ?? 8
  const results = useMemo(() => search(deferredQ, { ...limits, products: productLimit }), [deferredQ, limits, productLimit])
  const suggestions = useMemo(() => suggestTerms(deferredQ, 4), [deferredQ])
  const trending = useMemo(() => trendingProducts(4), [])
  const featured = useMemo(() => featuredEditorial(2), [])

  // reset on open, lock scroll, restore focus on close
  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    setQ(initialQuery)
    setActive(-1)
    const t = window.setTimeout(() => inputRef.current?.focus(), 30)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(t)
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus?.()
    }
  }, [open, initialQuery])

  // Esc anywhere in the document closes
  useEffect(() => {
    if (!open) return
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => setActive(-1), [deferredQ])

  /* Flattened navigable list, in visual order */
  const items: NavItem[] = useMemo(() => {
    if (!hasQuery) {
      return [
        ...recent.map((t) => ({ key: `r:${t}`, type: 'term' as const, term: t })),
        ...popularTerms.map((t) => ({ key: `p:${t}`, type: 'term' as const, term: t })),
        ...trending.map((p) => ({ key: `t:${p.id}`, type: 'link' as const, href: `/products/${p.slug}` })),
        ...featured.map((e) => ({ key: `f:${e.id}`, type: 'link' as const, href: e.href })),
      ]
    }
    return [
      ...suggestions.map((t) => ({ key: `s:${t}`, type: 'term' as const, term: t })),
      ...results.collections.map((c) => ({ key: `c:${c.slug}`, type: 'link' as const, href: c.href })),
      ...(searchPagePath && results.productTotal > 0
        ? [{ key: 'all', type: 'link' as const, href: `${searchPagePath}?q=${encodeURIComponent(deferredQ.trim())}` }]
        : []),
      ...results.products.map((p) => ({ key: `pr:${p.id}`, type: 'link' as const, href: `/products/${p.slug}` })),
      ...results.editorial.map((e) => ({ key: `e:${e.id}`, type: 'link' as const, href: e.href })),
    ]
  }, [hasQuery, recent, popularTerms, trending, featured, suggestions, results, searchPagePath, deferredQ])

  const indexOf = (key: string) => items.findIndex((i) => i.key === key)

  useEffect(() => {
    if (active >= 0) optionRefs.current[active]?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const go = useCallback(
    (href: string) => {
      if (q.trim()) addRecent(q)
      onClose()
      navigate(href)
    },
    [q, addRecent, onClose, navigate],
  )

  const applyTerm = (term: string) => {
    setQ(term)
    addRecent(term)
    inputRef.current?.focus()
  }

  const activate = (item: NavItem) => (item.type === 'term' ? applyTerm(item.term) : go(item.href))

  const submit = () => {
    const term = q.trim()
    if (!term) return
    if (searchPagePath) return go(`${searchPagePath}?q=${encodeURIComponent(term)}`)
    const fresh = search(term, { products: 1 })
    if (fresh.products[0]) go(`/products/${fresh.products[0].slug}`)
    else if (fresh.collections[0]) go(fresh.collections[0].href)
    else addRecent(term)
  }

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (items.length) setActive((a) => (a + 1) % items.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (items.length) setActive((a) => (a <= 0 ? items.length - 1 : a - 1))
    } else if (e.key === 'Home' && active >= 0) {
      e.preventDefault()
      setActive(0)
    } else if (e.key === 'End' && active >= 0) {
      e.preventDefault()
      setActive(items.length - 1)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (active >= 0 && items[active]) activate(items[active])
      else submit()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      if (q) setQ('')
      else onClose()
    }
  }

  if (!open) return null

  /** Shared props for every navigable row */
  const opt = (key: string) => {
    const i = indexOf(key)
    return {
      id: `${listboxId}-opt-${i}`,
      role: 'option' as const,
      'aria-selected': active === i,
      'data-active': active === i ? '' : undefined,
      ref: (el: HTMLElement | null) => {
        optionRefs.current[i] = el
      },
      onMouseMove: () => active !== i && setActive(i),
    }
  }
  const activeRing = 'data-[active]:bg-tile'

  const empty = hasQuery && !results.products.length && !results.collections.length && !results.editorial.length

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={onClose} />
      <div className="relative bg-white animate-slide-down max-h-[100svh] overflow-y-auto overscroll-contain">
        {/* Search bar */}
        <div className="sticky top-0 z-10 bg-white border-b border-hair">
          <form
            role="search"
            className="mx-auto max-w-[1440px] px-4 md:px-10 h-16 md:h-20 flex items-center gap-3 md:gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              submit()
            }}
          >
            <SearchIcon className="shrink-0" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onInputKey}
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
              placeholder={`Search ${brand.name}`}
              role="combobox"
              aria-label="Search products, collections and editorial"
              aria-expanded={items.length > 0}
              aria-controls={listboxId}
              aria-autocomplete="list"
              aria-activedescendant={active >= 0 ? `${listboxId}-opt-${active}` : undefined}
              className="flex-1 min-w-0 h-full text-[16px] md:text-[20px] outline-none placeholder:text-neutral-400 bg-transparent [&::-webkit-search-cancel-button]:hidden"
            />
            {q ? (
              <button
                type="button"
                onClick={() => {
                  setQ('')
                  inputRef.current?.focus()
                }}
                className="micro text-muted hover:text-black"
              >
                Clear
              </button>
            ) : null}
            <button type="button" onClick={onClose} aria-label="Close search" className="p-2 -mr-2 hover:opacity-60">
              <CloseIcon />
            </button>
          </form>
        </div>

        <div id={listboxId} role="listbox" aria-label="Search suggestions and results" className="mx-auto max-w-[1440px] px-4 md:px-10 py-6 md:py-10">
          {!hasQuery ? (
            /* ---------------------------- Idle state ---------------------------- */
            <div className="grid gap-10 md:grid-cols-[260px_1fr]">
              <div className="space-y-8">
                {recent.length ? (
                  <section>
                    <div className="flex items-baseline justify-between mb-4">
                      <p className="micro text-muted">Recent Searches</p>
                      <button type="button" onClick={clearRecent} className="micro text-muted hover:text-black underline underline-offset-4">
                        Clear
                      </button>
                    </div>
                    <ul className="-mx-2">
                      {recent.map((t) => (
                        <li key={t} className={`group flex items-center justify-between px-2 ${activeRing}`} {...opt(`r:${t}`)}>
                          <button type="button" tabIndex={-1} onClick={() => applyTerm(t)} className="flex-1 text-left py-1.5 text-[14px] flex items-center gap-3">
                            <ClockIcon />
                            {t}
                          </button>
                          <button
                            type="button"
                            onClick={() => removeRecent(t)}
                            aria-label={`Remove ${t} from recent searches`}
                            className="p-1 text-muted opacity-60 hover:opacity-100 hover:text-black"
                          >
                            <CloseIcon width={12} height={12} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null}
                <section>
                  <p className={sectionLabel}>Popular Searches</p>
                  <ul className="flex flex-wrap gap-2 md:block md:space-y-0 md:-mx-2">
                    {popularTerms.map((t) => (
                      <li key={t} {...opt(`p:${t}`)} className={`md:px-2 ${activeRing}`}>
                        <button
                          type="button"
                          tabIndex={-1}
                          onClick={() => applyTerm(t)}
                          className="text-[13px] md:text-[14px] border border-hair md:border-0 px-3 h-8 md:h-auto md:px-0 md:py-1.5 flex items-center gap-3 hover:border-black"
                        >
                          <TrendIcon className="hidden md:block" />
                          {t}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="space-y-10">
                <section>
                  <p className={sectionLabel}>Trending Now</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 md:gap-x-4 gap-y-6">
                    {trending.map((p) => (
                      <ProductTile key={p.id} product={p} query="" onClick={() => go(`/products/${p.slug}`)} optProps={opt(`t:${p.id}`)} />
                    ))}
                  </div>
                </section>
                <section>
                  <p className={sectionLabel}>From the Journal</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {featured.map((e) => (
                      <EditorialTile key={e.id} hit={e} query="" large onClick={() => go(e.href)} optProps={opt(`f:${e.id}`)} />
                    ))}
                  </div>
                </section>
              </div>
            </div>
          ) : empty ? (
            /* ---------------------------- No results ---------------------------- */
            <div className="py-10 md:py-16 text-center">
              <p className="micro">No results for “{deferredQ.trim()}”</p>
              <p className="text-[13px] text-muted mt-2">Check the spelling or try one of these:</p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {popularTerms.slice(0, 5).map((t) => (
                  <button key={t} type="button" onClick={() => applyTerm(t)} className="micro border border-hair px-4 h-9 hover:border-black">
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* ---------------------------- Results ---------------------------- */
            <div className="grid gap-8 md:gap-10 md:grid-cols-[260px_1fr]">
              <aside className="space-y-8">
                {suggestions.length ? (
                  <section>
                    <p className={sectionLabel}>Suggestions</p>
                    <ul className="-mx-2">
                      {suggestions.map((t) => (
                        <li key={t} {...opt(`s:${t}`)} className={`px-2 ${activeRing}`}>
                          <button type="button" tabIndex={-1} onClick={() => applyTerm(t)} className="w-full text-left py-1.5 text-[14px] text-muted flex items-center gap-3">
                            <SearchIcon width={14} height={14} />
                            <span>
                              <Hl text={t} query={deferredQ} />
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null}
                <section>
                  <p className={sectionLabel}>Collections</p>
                  {results.collections.length ? (
                    <ul className="-mx-2">
                      {results.collections.map((c) => (
                        <li key={c.slug} {...opt(`c:${c.slug}`)} className={activeRing}>
                          <Link to={c.href} tabIndex={-1} onClick={(e) => (e.preventDefault(), go(c.href))} className="flex items-center gap-3 px-2 py-2">
                            {c.image ? (
                              <span className="h-12 w-10 shrink-0 bg-white overflow-hidden">
                                <img src={assetUrl(c.image)} alt="" className="h-full w-full object-cover" loading="lazy" />
                              </span>
                            ) : null}
                            <span className="flex-1 min-w-0">
                              <span className="block text-[13px] truncate">
                                <Hl text={c.title} query={deferredQ} />
                              </span>
                              <span className="block text-[11px] text-muted">{c.count} products</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[13px] text-muted">No matching collections</p>
                  )}
                </section>
              </aside>

              <div className="space-y-10 min-w-0">
                <section>
                  <div className="flex items-baseline justify-between mb-4">
                    <p className="micro text-muted">
                      Products {results.productTotal ? `(${results.productTotal})` : ''}
                    </p>
                    {searchPagePath && results.productTotal > 0 ? (
                      <Link
                        to={`${searchPagePath}?q=${encodeURIComponent(deferredQ.trim())}`}
                        tabIndex={-1}
                        onClick={(e) => (e.preventDefault(), go(`${searchPagePath}?q=${encodeURIComponent(deferredQ.trim())}`))}
                        {...opt('all')}
                        className="micro underline underline-offset-4 hover:opacity-60 data-[active]:opacity-60"
                      >
                        View all {results.productTotal}
                      </Link>
                    ) : null}
                  </div>
                  {results.products.length ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 md:gap-x-4 gap-y-6">
                      {results.products.map((p) => (
                        <ProductTile key={p.id} product={p} query={deferredQ} onClick={() => go(`/products/${p.slug}`)} optProps={opt(`pr:${p.id}`)} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-[13px] text-muted">No matching products</p>
                  )}
                </section>

                {results.editorial.length ? (
                  <section>
                    <p className={sectionLabel}>Editorial</p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {results.editorial.map((e) => (
                        <EditorialTile key={e.id} hit={e} query={deferredQ} onClick={() => go(e.href)} optProps={opt(`e:${e.id}`)} />
                      ))}
                    </div>
                  </section>
                ) : null}
              </div>
            </div>
          )}

          <p className="hidden md:flex mt-10 pt-4 border-t border-hair gap-6 text-[11px] text-muted" aria-hidden="true">
            <span><Kbd>↑</Kbd> <Kbd>↓</Kbd> Navigate</span>
            <span><Kbd>Enter</Kbd> Select</span>
            <span><Kbd>Esc</Kbd> {q ? 'Clear' : 'Close'}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Tiles                                                              */
/* ------------------------------------------------------------------ */

type OptProps = Record<string, unknown> & { ref: (el: HTMLElement | null) => void }

function ProductTile({
  product: p,
  query,
  onClick,
  optProps,
}: {
  product: Product
  query: string
  onClick: () => void
  optProps: OptProps
}) {
  const href = `/products/${p.slug}`
  return (
    <Link
      to={href}
      tabIndex={-1}
      onClick={(e) => {
        e.preventDefault()
        onClick()
      }}
      {...optProps}
      className="group block outline-offset-4 data-[active]:outline data-[active]:outline-1 data-[active]:outline-black"
    >
      <div className="aspect-[4/5] bg-white overflow-hidden">
        <img
          src={assetUrl(p.images[0])}
          alt={p.title}
          loading="lazy"
          className={`h-full w-full ${productImageFit(p.images[0])} transition-transform duration-500 group-hover:scale-105 group-data-[active]:scale-105`}
        />
      </div>
      <p className="micro text-muted mt-2 !text-[10px]">{categoryLabels[p.category]}</p>
      <p className="text-[12px] font-medium mt-0.5 leading-snug">
        <Hl text={p.title} query={query} />
      </p>
      <p className="text-[11px] text-muted">{p.color.name}</p>
      <Price eur={p.price} compareAt={p.compareAt} className="text-[12px]" />
    </Link>
  )
}

function EditorialTile({
  hit,
  query,
  onClick,
  optProps,
  large,
}: {
  hit: EditorialHit
  query: string
  onClick: () => void
  optProps: OptProps
  large?: boolean
}) {
  return (
    <Link
      to={hit.href}
      tabIndex={-1}
      onClick={(e) => {
        e.preventDefault()
        onClick()
      }}
      {...optProps}
      className="group block outline-offset-4 data-[active]:outline data-[active]:outline-1 data-[active]:outline-black"
    >
      {hit.image ? (
        <div className={`${large ? 'aspect-[16/9]' : 'aspect-[3/2]'} bg-tile overflow-hidden`}>
          <img src={assetUrl(hit.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 group-data-[active]:scale-105" />
        </div>
      ) : (
        <div className={`${large ? 'aspect-[16/9]' : 'aspect-[3/2]'} bg-tile flex items-center justify-center`}>
          <span className="micro text-muted">{brand.name} — {hit.kind}</span>
        </div>
      )}
      <p className="micro text-muted mt-3">{hit.kind}</p>
      <p className="text-[13px] font-medium mt-1">
        <Hl text={hit.title} query={query} />
      </p>
      {hit.excerpt ? <p className="text-[12px] text-muted mt-1 line-clamp-2">{hit.excerpt}</p> : null}
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/* Small bits                                                         */
/* ------------------------------------------------------------------ */

function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="inline-flex min-w-5 h-5 items-center justify-center border border-hair px-1 font-sans text-[10px] text-black">{children}</kbd>
}

const iconBase = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'square' as const, 'aria-hidden': true }

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" {...iconBase} className="text-muted shrink-0">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

function TrendIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" {...iconBase} className={`text-muted shrink-0 ${className}`}>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </svg>
  )
}
