import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Drawer from '../components/Drawer'
import { ChevronDown, CloseIcon, FilterIcon, GridFourIcon, GridTwoIcon } from '../components/Icons'
import { useStore } from '../context/StoreContext'
import { collectionBySlug, lookbookLooks } from '../data/collections'
import { categoryLabels, isListingPrimary, productBySlug, products, type Category, type Product } from '../data/products'
import NotFound from './NotFound'
import { organicOrder } from '../data/merchandising'
import { assetUrl } from '../utils/assetUrl'

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'newest'
const SORTS: { id: Sort; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price, Low–High' },
  { id: 'price-desc', label: 'Price, High–Low' },
  { id: 'newest', label: 'Newest' },
]
const PRICE_BANDS = [
  { id: 'u100', label: 'Under 100', min: 0, max: 100 },
  { id: '100-250', label: '100 – 250', min: 100, max: 250 },
  { id: '250-500', label: '250 – 500', min: 250, max: 500 },
  { id: 'o500', label: '500+', min: 500, max: Infinity },
]

interface Filters {
  categories: Category[]
  sizes: string[]
  colors: string[]
  prices: string[]
}
const EMPTY: Filters = { categories: [], sizes: [], colors: [], prices: [] }

function toggle<T>(arr: T[], v: T): T[] {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]
}

function FilterGroup({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-hair">
      <button className="w-full flex items-center justify-between py-4 micro" onClick={() => setOpen(!open)} aria-expanded={open}>
        {title}
        <ChevronDown className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? <div className="pb-5">{children}</div> : null}
    </div>
  )
}

function FilterPanel({ base, filters, setFilters }: { base: Product[]; filters: Filters; setFilters: (f: Filters) => void }) {
  const { formatPrice } = useStore()
  const cats = Array.from(new Set(base.map((p) => p.category)))
  const sizes = Array.from(new Set(base.flatMap((p) => p.sizes)))
  const colors = Array.from(new Map(base.map((p) => [p.color.name, p.color])).values())
  const check = 'h-4 w-4 border border-neutral-400 flex items-center justify-center shrink-0'
  return (
    <div>
      <FilterGroup title="Category">
        <ul className="space-y-2.5">
          {cats.map((c) => {
            const on = filters.categories.includes(c)
            return (
              <li key={c}>
                <button className="flex items-center gap-3 text-[13px]" aria-pressed={on} onClick={() => setFilters({ ...filters, categories: toggle(filters.categories, c) })}>
                  <span className={`${check} ${on ? 'bg-black border-black' : ''}`} />
                  {categoryLabels[c]}
                  <span className="text-muted text-[11px]">({base.filter((p) => p.category === c).length})</span>
                </button>
              </li>
            )
          })}
        </ul>
      </FilterGroup>
      <FilterGroup title="Size">
        <div className="grid grid-cols-4 gap-1.5">
          {sizes.map((s) => {
            const on = filters.sizes.includes(s)
            return (
              <button key={s} aria-pressed={on} onClick={() => setFilters({ ...filters, sizes: toggle(filters.sizes, s) })} className={`h-9 micro !text-[10px] border ${on ? 'bg-black text-white border-black' : 'border-hair hover:border-black'}`}>
                {s}
              </button>
            )
          })}
        </div>
      </FilterGroup>
      <FilterGroup title="Color">
        <div className="grid grid-cols-2 gap-y-2.5 gap-x-2">
          {colors.map((c) => {
            const on = filters.colors.includes(c.name)
            return (
              <button key={c.name} aria-pressed={on} onClick={() => setFilters({ ...filters, colors: toggle(filters.colors, c.name) })} className="flex items-center gap-2.5 text-[12px] text-left">
                <span className={`h-4 w-4 shrink-0 border ${on ? 'ring-1 ring-black ring-offset-2 border-black' : 'border-neutral-300'}`} style={{ background: c.hex }} />
                {c.name}
              </button>
            )
          })}
        </div>
      </FilterGroup>
      <FilterGroup title="Price">
        <ul className="space-y-2.5">
          {PRICE_BANDS.map((b) => {
            const on = filters.prices.includes(b.id)
            const label = b.max === Infinity ? `${formatPrice(b.min)}+` : b.min === 0 ? `Under ${formatPrice(b.max)}` : `${formatPrice(b.min)} – ${formatPrice(b.max)}`
            return (
              <li key={b.id}>
                <button className="flex items-center gap-3 text-[13px]" aria-pressed={on} onClick={() => setFilters({ ...filters, prices: toggle(filters.prices, b.id) })}>
                  <span className={`${check} ${on ? 'bg-black border-black' : ''}`} />
                  {label}
                </button>
              </li>
            )
          })}
        </ul>
      </FilterGroup>
    </div>
  )
}

function Lookbook() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-10 py-12 md:py-20">
      <div className="space-y-16 md:space-y-28">
        {lookbookLooks.map((look, i) => {
          const items = look.products.map(productBySlug).filter((p): p is Product => !!p)
          const flip = i % 2 === 1
          return (
            <article key={look.title} className={`grid md:grid-cols-12 gap-6 md:gap-10 items-end`}>
              <div className={`md:col-span-7 ${flip ? 'md:order-2 md:col-start-6' : ''}`}>
                <div className="aspect-[4/5] bg-tile overflow-hidden">
                  <img src={assetUrl(look.image)} alt={look.title} loading={i < 2 ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
                </div>
              </div>
              <div className={`md:col-span-4 ${flip ? 'md:order-1 md:col-start-1' : 'md:col-start-9'}`}>
                <p className="micro text-muted">{String(i + 1).padStart(2, '0')} / {String(lookbookLooks.length).padStart(2, '0')}</p>
                <h2 className="text-[24px] md:text-[32px] font-normal mt-2">{look.title}</h2>
                <ul className="mt-6 space-y-4">
                  {items.map((p) => (
                    <li key={p.id}>
                      <Link to={`/products/${p.slug}`} className="flex items-center gap-4 group">
                        <span className="w-16 aspect-[4/5] bg-white overflow-hidden shrink-0">
                          <img src={assetUrl(p.images[0])} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
                        </span>
                        <span className="text-[13px]">
                          <span className="block font-medium group-hover:underline">{p.title}</span>
                          <span className="block text-muted">{p.color.name}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
      <div className="text-center mt-24">
        <Link to="/collections/winter-2026" className="btn-black">Shop Winter 2026</Link>
      </div>
    </div>
  )
}

export default function CollectionPage() {
  const { slug = '' } = useParams()
  const collection = collectionBySlug(slug)
  const [filters, setFilters] = useState<Filters>(EMPTY)
  const [sort, setSort] = useState<Sort>('featured')
  const [cols, setCols] = useState<2 | 4>(4)
  const [mobileFilters, setMobileFilters] = useState(false)

  useEffect(() => {
    setFilters(EMPTY)
    setSort('featured')
  }, [slug])

  useEffect(() => {
    if (!mobileFilters) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileFilters(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileFilters])

  const base = useMemo(() => (collection ? products.filter((p) => collection.filter(p) && isListingPrimary(p)) : []), [collection])

  const visible = useMemo(() => {
    let list = base.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false
      if (filters.sizes.length && !p.sizes.some((s) => filters.sizes.includes(s))) return false
      if (filters.colors.length && !filters.colors.includes(p.color.name)) return false
      if (filters.prices.length && !PRICE_BANDS.some((b) => filters.prices.includes(b.id) && p.price >= b.min && p.price < b.max)) return false
      return true
    })
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'newest') list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    if (sort === 'featured') list = organicOrder(list)
    return list
  }, [base, filters, sort])

  if (!collection) return <NotFound />

  const activeCount = filters.categories.length + filters.sizes.length + filters.colors.length + filters.prices.length

  if (collection.editorial) {
    return (
      <>
        <section className="relative h-[70vh] min-h-[420px] bg-neutral-900 text-white overflow-hidden">
          <img src={collection.heroImage ? assetUrl(collection.heroImage) : undefined} alt={collection.title} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />
          <div className="absolute bottom-0 inset-x-0 mx-auto max-w-[1440px] px-5 md:px-10 pb-12">
            <p className="micro">Lookbook</p>
            <h1 className="text-[34px] md:text-[60px] font-normal leading-none mt-3">{collection.title}</h1>
            <p className="mt-4 max-w-[560px] text-[14px] text-white/85 leading-relaxed">{collection.description}</p>
          </div>
        </section>
        <Lookbook />
      </>
    )
  }

  return (
    <div>
      {collection.heroImage ? (
        <section className="relative h-[42vh] min-h-[300px] bg-neutral-900 text-white overflow-hidden">
          <img src={assetUrl(collection.heroImage)} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: collection.heroPosition }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-black/5" />
          <div className="absolute bottom-0 inset-x-0 mx-auto max-w-[1440px] px-5 md:px-10 pb-10">
            <h1 className="text-[28px] md:text-[44px] font-normal leading-tight">{collection.title}</h1>
            {collection.description ? <p className="mt-2 max-w-[560px] text-[13px] md:text-[14px] text-white/85">{collection.description}</p> : null}
          </div>
        </section>
      ) : null}

      <div className="mx-auto max-w-[1440px] px-4 md:px-10">
        <nav aria-label="Breadcrumb" className="pt-6 text-[11px] text-muted">
          <Link to="/" className="hover:text-black">Home</Link> <span className="mx-1.5">/</span> <span className="text-black">{collection.title}</span>
        </nav>
        {!collection.heroImage ? (
          <div className="pt-6 pb-2">
            <h1 className="text-[26px] md:text-[34px] font-normal">{collection.title}</h1>
            {collection.description ? <p className="mt-2 text-[13px] text-muted max-w-[560px]">{collection.description}</p> : null}
          </div>
        ) : null}

        {/* Toolbar */}
        <div className="sticky top-16 z-30 bg-white -mx-4 px-4 md:-mx-10 md:px-10 mt-4 border-y border-hair h-12 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden micro flex items-center gap-2" onClick={() => setMobileFilters(true)} aria-label="Open filters">
              <FilterIcon /> Filter{activeCount ? ` (${activeCount})` : ''}
            </button>
            <p className="micro text-muted hidden lg:block">{visible.length} {visible.length === 1 ? 'Product' : 'Products'}</p>
          </div>
          <p className="micro text-muted lg:hidden">{visible.length} Items</p>
          <div className="flex items-center gap-4">
            <label className="relative flex items-center">
              <span className="micro text-muted mr-2 hidden sm:inline">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="appearance-none micro bg-transparent pr-5 outline-none cursor-pointer" aria-label="Sort products">
                {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <ChevronDown className="absolute right-0 pointer-events-none" />
            </label>
            <div className="hidden lg:flex items-center gap-1 border-l border-hair pl-4">
              <button onClick={() => setCols(2)} aria-label="Two column grid" aria-pressed={cols === 2} className={`p-1 ${cols === 2 ? '' : 'opacity-30 hover:opacity-70'}`}><GridTwoIcon /></button>
              <button onClick={() => setCols(4)} aria-label="Four column grid" aria-pressed={cols === 4} className={`p-1 ${cols === 4 ? '' : 'opacity-30 hover:opacity-70'}`}><GridFourIcon /></button>
            </div>
          </div>
        </div>

        <div className="flex gap-10 pt-6 pb-20">
          <aside className="hidden lg:block w-[220px] shrink-0" aria-label="Filters">
            <div className="sticky top-[160px] max-h-[calc(100vh-180px)] overflow-y-auto no-scrollbar">
              <FilterPanel base={base} filters={filters} setFilters={setFilters} />
              {activeCount ? <button onClick={() => setFilters(EMPTY)} className="micro underline underline-offset-4 mt-5">Clear All</button> : null}
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {activeCount ? (
              <div className="flex flex-wrap gap-2 mb-5">
                {[...filters.categories.map((c) => ({ k: 'categories' as const, v: c, label: categoryLabels[c] })),
                  ...filters.sizes.map((s) => ({ k: 'sizes' as const, v: s, label: `Size ${s}` })),
                  ...filters.colors.map((c) => ({ k: 'colors' as const, v: c, label: c })),
                  ...filters.prices.map((p) => ({ k: 'prices' as const, v: p, label: PRICE_BANDS.find((b) => b.id === p)?.label ?? p }))].map((chip) => (
                  <button key={`${chip.k}-${chip.v}`} onClick={() => setFilters({ ...filters, [chip.k]: (filters[chip.k] as string[]).filter((x) => x !== chip.v) })} className="micro !text-[10px] flex items-center gap-2 border border-hair px-3 h-8 hover:border-black">
                    {chip.label} <CloseIcon width={10} height={10} />
                  </button>
                ))}
              </div>
            ) : null}
            {visible.length ? (
              <div className={`grid gap-x-3 md:gap-x-5 gap-y-8 md:gap-y-10 grid-cols-2 ${cols === 4 ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-2'}`}>
                {visible.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 4} view={collection.genderView} />)}
              </div>
            ) : (
              <div className="py-24 text-center">
                <p className="micro">No products match these filters</p>
                <button onClick={() => setFilters(EMPTY)} className="btn-outline mt-6">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer (own lock/esc since not a global overlay) */}
      <Drawer
        open={mobileFilters}
        onClose={() => setMobileFilters(false)}
        side="left"
        label="Filters"
        title={`Filter${activeCount ? ` (${activeCount})` : ''}`}
        widthClass="w-[88vw] max-w-[400px]"
        footer={
          <div className="p-4 grid grid-cols-2 gap-3">
            <button className="btn-outline !px-2" onClick={() => setFilters(EMPTY)}>Clear</button>
            <button className="btn-black !px-2" onClick={() => setMobileFilters(false)}>View {visible.length}</button>
          </div>
        }
      >
        <div className="px-5">
          <FilterPanel base={base} filters={filters} setFilters={setFilters} />
        </div>
      </Drawer>
    </div>
  )
}
