import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import Drawer from '../../components/Drawer'
import { ChevronDown, FilterIcon } from '../../components/Icons'
import { useStore } from '../../context/StoreContext'
import { collectionBySlug } from '../../data/collections'
import { products as allProducts, type Product } from '../../data/products'
import LegacyCollectionPage from '../../pages/Collection'
import NotFound from '../../pages/NotFound'
import { CollectionSeo, Seo, useAnnounce } from '../a11y'
import EditorialHero from '../hero/EditorialHero'
import ActiveFilterChips from './ActiveFilterChips'
import FilterPanel from './FilterPanel'
import GridToggle from './GridToggle'
import { useCollectionQuery } from './useCollectionQuery'
import { activeFilterCount, applyFilters, computeFacets, SORT_OPTIONS, sortProducts, type GridColumns, type SortId } from './filtering'

export interface AdvancedCollectionPageProps {
  /** Collection slug. Defaults to the `:slug` route param, then `'all'`. */
  slug?: string
  /** Override the product source (e.g. search results). Defaults to `collection.filter` over `data/products`. */
  products?: Product[]
  /** Override title / description / hero (otherwise read from `data/collections`). */
  title?: string
  description?: string
  heroImage?: string
  /** Products revealed per "Load More" click. Default 12. */
  pageSize?: number
  /** Initial desktop grid density. Default 4. */
  defaultColumns?: GridColumns
  /** Mirror filters + sort into the URL query string. Default true. */
  syncUrl?: boolean
  /** Editorial collections (lookbook) delegate to the legacy editorial layout. Default true. */
  delegateEditorial?: boolean
}

const GRID: Record<GridColumns, string> = {
  2: 'grid-cols-2',
  3: 'grid-cols-2 md:grid-cols-3',
  4: 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4',
}

const mobileHero = (src: string) => (src.startsWith('/images/hero/') && src.endsWith('.jpg') ? src.replace(/\.jpg$/, '-mobile.jpg') : undefined)

function useBodyLockAndEscape(active: boolean, onEscape: () => void) {
  useEffect(() => {
    if (!active) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onEscape()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [active, onEscape])
}

export default function AdvancedCollectionPage({
  slug: slugProp,
  products: productsProp,
  title,
  description,
  heroImage,
  pageSize = 12,
  defaultColumns = 4,
  syncUrl = true,
  delegateEditorial = true,
}: AdvancedCollectionPageProps) {
  const params = useParams()
  const slug = slugProp ?? params.slug ?? 'all'
  const collection = collectionBySlug(slug)
  const { formatPrice } = useStore()

  const { filters, sort, toggle, clear, setSort } = useCollectionQuery(syncUrl, slug)
  const [cols, setCols] = useState<GridColumns>(defaultColumns)
  const [sidebar, setSidebar] = useState(true)
  const [drawer, setDrawer] = useState(false)
  const [shown, setShown] = useState(pageSize)
  const closeDrawer = useMemo(() => () => setDrawer(false), [])
  useBodyLockAndEscape(drawer, closeDrawer)

  const base = useMemo(
    () => productsProp ?? (collection ? allProducts.filter(collection.filter) : []),
    [productsProp, collection],
  )
  const facets = useMemo(() => computeFacets(base, filters, formatPrice), [base, filters, formatPrice])
  const results = useMemo(() => sortProducts(applyFilters(base, filters), sort), [base, filters, sort])

  // Reset pagination whenever the result set changes shape.
  const resultKey = `${slug}|${JSON.stringify(filters)}|${sort}`
  useEffect(() => setShown(pageSize), [resultKey, pageSize])

  // Announce the result count after filtering / sorting (not on first render).
  const announce = useAnnounce()
  const firstKey = useRef(resultKey)
  useEffect(() => {
    if (firstKey.current === resultKey) return
    announce(`${results.length} ${results.length === 1 ? 'product' : 'products'}`)
  }, [resultKey, results.length, announce])

  if (!collection && !productsProp) return <NotFound />
  if (collection?.editorial && delegateEditorial && !productsProp) return <LegacyCollectionPage />

  const heading = title ?? collection?.title ?? 'Shop'
  const blurb = description ?? collection?.description
  const hero = heroImage ?? collection?.heroImage
  const heroMobile = hero ? mobileHero(hero) : undefined
  const active = activeFilterCount(filters)
  const visible = results.slice(0, shown)
  const remaining = results.length - visible.length

  const sortSelect = (
    <label className="relative flex items-center">
      <span className="micro text-muted mr-2 hidden sm:inline">Sort By</span>
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value as SortId)}
        className="appearance-none micro bg-transparent pr-5 outline-none cursor-pointer text-right"
        style={{ textAlignLast: 'right' }}
        aria-label="Sort products"
      >
        {SORT_OPTIONS.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-0 pointer-events-none" width={14} height={14} />
    </label>
  )

  return (
    <div>
      {collection && !productsProp ? <CollectionSeo collection={collection} products={results} /> : <Seo title={heading} description={blurb} />}
      {hero ? (
        <EditorialHero
          image={hero}
          mobileImage={heroMobile}
          title={heading}
          description={blurb}
          height="short"
          headingLevel="h1"
          titleSize="md"
          priority
        />
      ) : null}

      <div className="mx-auto max-w-[1440px] px-4 md:px-10">
        <nav aria-label="Breadcrumb" className="pt-6 text-[11px] text-muted">
          <Link to="/" className="hover:text-black">Home</Link>
          <span className="mx-1.5">/</span>
          <Link to="/collections/all" className="hover:text-black">Shop</Link>
          <span className="mx-1.5">/</span>
          <span className="text-black">{heading}</span>
        </nav>

        {!hero ? (
          <header className="pt-6 pb-2 text-center md:text-left">
            <h1 className="h1-kith">{heading}</h1>
            {blurb ? <p className="mt-2 text-[13px] text-muted max-w-[560px] mx-auto md:mx-0">{blurb}</p> : null}
          </header>
        ) : null}

        {/* Toolbar */}
        <div className="sticky top-[88px] md:top-[96px] z-30 bg-white -mx-4 px-4 md:-mx-10 md:px-10 mt-4 border-y border-hair h-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <button type="button" className="lg:hidden micro flex items-center gap-2" onClick={() => setDrawer(true)} aria-label="Open filters" aria-expanded={drawer}>
              <FilterIcon /> Filter{active ? ` (${active})` : ''}
            </button>
            <button type="button" className="hidden lg:flex micro items-center gap-2 hover:text-muted" onClick={() => setSidebar((s) => !s)} aria-expanded={sidebar} aria-controls="collection-filters">
              <FilterIcon /> {sidebar ? 'Hide Filters' : `Show Filters${active ? ` (${active})` : ''}`}
            </button>
            <p className="micro text-muted hidden md:block" aria-live="polite">
              {results.length} {results.length === 1 ? 'Product' : 'Products'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            {sortSelect}
            <GridToggle value={cols} onChange={setCols} className="hidden md:flex border-l border-hair pl-4" />
          </div>
        </div>

        <div className="flex gap-10 pt-6 pb-20">
          {sidebar ? (
            <aside id="collection-filters" className="hidden lg:block w-[230px] shrink-0" aria-label="Filters">
              <div className="sticky top-[160px] max-h-[calc(100vh-180px)] overflow-y-auto no-scrollbar pr-1">
                <FilterPanel facets={facets} filters={filters} onToggle={toggle} />
              </div>
            </aside>
          ) : null}

          <div className="flex-1 min-w-0">
            <p className="micro text-muted md:hidden mb-4">{results.length} {results.length === 1 ? 'Product' : 'Products'}</p>
            <ActiveFilterChips filters={filters} facets={facets} onRemove={toggle} onClearAll={clear} className="mb-6" />

            {results.length ? (
              <>
                <div className={`grid gap-x-3 md:gap-x-5 gap-y-8 md:gap-y-10 ${GRID[cols]}`}>
                  {visible.map((p, i) => (
                    <ProductCard key={p.id} product={p} priority={i < 4} />
                  ))}
                </div>

                <div className="mt-14 md:mt-16 flex flex-col items-center">
                  <p className="micro text-muted">
                    Showing {visible.length} of {results.length}
                  </p>
                  <div className="mt-3 h-px w-[200px] bg-hair" aria-hidden="true">
                    <div className="h-px bg-black transition-[width] duration-500" style={{ width: `${(visible.length / results.length) * 100}%` }} />
                  </div>
                  {remaining > 0 ? (
                    <button type="button" className="btn-outline mt-6 min-w-[200px]" onClick={() => setShown((n) => n + pageSize)}>
                      Load More
                    </button>
                  ) : null}
                </div>
              </>
            ) : (
              <div className="py-24 text-center border border-hair bg-tile">
                <p className="micro">No products match these filters</p>
                <p className="text-[13px] text-muted mt-2">Try removing a filter or browse the full collection.</p>
                <button type="button" onClick={clear} className="btn-black mt-6">
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile / tablet filter drawer */}
      <Drawer
        open={drawer}
        onClose={closeDrawer}
        side="left"
        label="Filters"
        title={`Filter${active ? ` (${active})` : ''}`}
        widthClass="w-[88vw] max-w-[400px]"
        footer={
          <div className="p-4 grid grid-cols-2 gap-3">
            <button type="button" className="btn-outline !px-2 disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-black" onClick={clear} disabled={!active}>
              Clear All
            </button>
            <button type="button" className="btn-black !px-2" onClick={closeDrawer}>
              View {results.length}
            </button>
          </div>
        }
      >
        <div className="px-5">
          <div className="py-4 border-b border-hair md:hidden">
            <p className="micro mb-3">Sort By</p>
            <div className="grid grid-cols-2 gap-1.5">
              {SORT_OPTIONS.map((s) => (
                <button
                  type="button"
                  key={s.id}
                  aria-pressed={sort === s.id}
                  onClick={() => setSort(s.id)}
                  className={`h-9 micro !text-[10px] border ${sort === s.id ? 'bg-black text-white border-black' : 'border-hair hover:border-black'}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <FilterPanel facets={facets} filters={filters} onToggle={toggle} openGroups={2} />
        </div>
      </Drawer>
    </div>
  )
}
