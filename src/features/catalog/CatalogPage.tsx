import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import { ChevronDown } from '../../components/Icons'
import type { Product } from '../../data/products'
import { organicOrder } from '../../data/merchandising'
import { CATALOG_SECTIONS, catalog, type CatalogSectionId } from './catalog'

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'newest'
const SORTS: { id: Sort; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price, Low–High' },
  { id: 'price-desc', label: 'Price, High–Low' },
]

export interface CatalogPageProps {
  /** Page heading. Default "The Catalog". */
  title?: string
  /** Optional intro copy under the heading. */
  description?: string
  /** Section tab selected on first render. Default: all. */
  initialSection?: CatalogSectionId | 'all'
  /** Override the product list (e.g. `allProducts`). Default: the session-06 `catalog`. */
  products?: Product[]
  /** Hide the breadcrumb (e.g. when embedded in another page). */
  hideBreadcrumb?: boolean
}

/**
 * Kith-style catalog listing: heading, section tabs (Outerwear, Knitwear, Shirting…), a sticky
 * count/sort toolbar and a 2-col (mobile) / 4-col (desktop) ProductCard grid.
 */
export default function CatalogPage({
  title = 'The Catalog',
  description = 'Outerwear, knitwear, shirting, denim, footwear and accessories — the complete OVER IT offering.',
  initialSection = 'all',
  products = catalog,
  hideBreadcrumb = false,
}: CatalogPageProps) {
  const [section, setSection] = useState<CatalogSectionId | 'all'>(initialSection)
  const [sort, setSort] = useState<Sort>('featured')

  const counts = useMemo(() => {
    const m = new Map<CatalogSectionId, number>()
    for (const s of CATALOG_SECTIONS) m.set(s.id, products.filter((p) => p.category === s.category).length)
    return m
  }, [products])

  const visible = useMemo(() => {
    const cat = CATALOG_SECTIONS.find((s) => s.id === section)?.category
    const list = cat ? products.filter((p) => p.category === cat) : [...products]
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    else if (sort === 'newest') list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    else return organicOrder(list)
    return list
  }, [products, section, sort])

  const tabs: { id: CatalogSectionId | 'all'; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: products.length },
    ...CATALOG_SECTIONS.filter((s) => (counts.get(s.id) ?? 0) > 0).map((s) => ({ id: s.id, label: s.label, count: counts.get(s.id) ?? 0 })),
  ]

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1440px] px-4 md:px-10">
        {!hideBreadcrumb ? (
          <nav aria-label="Breadcrumb" className="pt-6 text-[11px] text-muted">
            <Link to="/" className="hover:text-black">Home</Link> <span className="mx-1.5">/</span> <span className="text-black">{title}</span>
          </nav>
        ) : null}

        <div className="pt-6 pb-2">
          <h1 className="text-[26px] md:text-[34px] font-normal">{title}</h1>
          {description ? <p className="mt-2 text-[13px] text-muted max-w-[560px]">{description}</p> : null}
        </div>

        {/* Section tabs — horizontally scrollable on mobile */}
        <div role="tablist" aria-label="Catalog sections" className="mt-4 -mx-4 px-4 md:mx-0 md:px-0 flex gap-6 md:gap-8 overflow-x-auto no-scrollbar border-b border-hair">
          {tabs.map((t) => {
            const active = t.id === section
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                onClick={() => setSection(t.id)}
                className={`micro whitespace-nowrap h-11 -mb-px border-b transition-colors ${active ? 'border-black text-black' : 'border-transparent text-muted hover:text-black'}`}
              >
                {t.label} <span className="text-muted">({t.count})</span>
              </button>
            )
          })}
        </div>

        {/* Toolbar */}
        <div className="sticky top-16 z-30 bg-white -mx-4 px-4 md:-mx-10 md:px-10 border-b border-hair h-12 flex items-center justify-between">
          <p className="micro text-muted">
            {visible.length} {visible.length === 1 ? 'Product' : 'Products'}
          </p>
          <label className="relative flex items-center">
            <span className="micro text-muted mr-2 hidden sm:inline">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="appearance-none micro bg-transparent pr-5 outline-none cursor-pointer"
              aria-label="Sort products"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-0 pointer-events-none" />
          </label>
        </div>

        <div className="pt-6 pb-20">
          {visible.length ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-3 md:gap-x-5 gap-y-8 md:gap-y-10">
              {visible.map((p, i) => (
                <ProductCard key={p.id} product={p} priority={i < 4} />
              ))}
            </div>
          ) : (
            <p className="micro py-24 text-center">No products in this section</p>
          )}
        </div>
      </div>
    </div>
  )
}
