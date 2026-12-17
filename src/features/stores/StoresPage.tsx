import { useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { gallerySpaces, regions, stores as allStores, type Region, type StoreLocation } from './data'
import { openStatus } from './hours'
import StoreMap, { type MapView } from './StoreMap'
import { OpenBadge, StoreDetail } from './StoreParts'
import { useNow } from './useNow'
import { assetUrl } from '../../utils/assetUrl'

export interface StoresPageProps {
  /** Override the store list (defaults to all OVER IT flagships). */
  stores?: StoreLocation[]
  /** Hero image path. */
  heroImage?: string
  /** Where the OVER IT Gallery CTA links. Defaults to /hospitality (route kept for existing links). */
  hospitalityHref?: string
}

type RegionFilter = Region | 'all'

/**
 * /stores — interactive flagship directory: region filter, "open now" toggle,
 * dot-matrix map with pins, store list, and a full detail panel for the selected store.
 * Selection is mirrored to `?store=<slug>` so locations are linkable.
 */
export default function StoresPage({ stores = allStores, heroImage = assetUrl('/images/overit-brand/burgundy-stack-lamp-interior.jpg'), hospitalityHref = '/hospitality' }: StoresPageProps) {
  const [params, setParams] = useSearchParams()
  const [region, setRegion] = useState<RegionFilter>('all')
  const [openOnly, setOpenOnly] = useState(false)
  const now = useNow()
  const detailRef = useRef<HTMLDivElement>(null)

  const paramSlug = params.get('store')
  const selected = stores.find((s) => s.slug === paramSlug) ?? stores[0]
  const [view, setView] = useState<MapView>(() =>
    selected?.region === 'europe' && (paramSlug || (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches)) ? 'europe' : 'world',
  )

  const filtered = useMemo(
    () =>
      stores.filter(
        (s) => (region === 'all' || s.region === region) && (!openOnly || (s.status === 'open' && openStatus(s.hours, s.timezone, now).open)),
      ),
    [stores, region, openOnly, now],
  )

  const select = (slug: string, opts: { scroll?: 'always' | 'mobile' } = {}) => {
    const s = stores.find((x) => x.slug === slug)
    if (!s) return
    setParams((p) => {
      const next = new URLSearchParams(p)
      next.set('store', slug)
      return next
    }, { replace: true, preventScrollReset: true })
    if (s.region === 'europe') setView('europe')
    else setView('world')
    const shouldScroll = opts.scroll === 'always' || (opts.scroll === 'mobile' && window.matchMedia('(max-width: 1023px)').matches)
    if (shouldScroll) detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const changeRegion = (r: RegionFilter) => {
    setRegion(r)
    if (r === 'europe') setView('europe')
    else if (r !== 'all') setView('world')
  }

  const openCount = stores.filter((s) => s.status === 'open' && openStatus(s.hours, s.timezone, now).open).length
  const countries = new Set(stores.map((s) => s.country)).size

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[62vh] min-h-[420px] max-h-[720px] overflow-hidden bg-tile">
        <img src={assetUrl(heroImage)} alt="Burgundy stacked ceramic lamp in a warmly lit OVER IT interior" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 md:px-10 pb-10 md:pb-14 text-white">
          <p className="micro">Flagship Stores</p>
          <h1 className="mt-3 text-[34px] md:text-[56px] font-normal leading-[1.02]">Visit OVER IT</h1>
          <p className="mt-4 max-w-[520px] text-[14px] md:text-[15px] leading-relaxed text-white/90">
            {stores.length} flagships across {countries} countries — each with its own character, two with an art gallery. Built from old buildings, made for long visits.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 md:px-10">
        <nav aria-label="Breadcrumb" className="text-[11px] text-muted pt-6">
          <Link to="/" className="hover:text-black">
            Home
          </Link>{' '}
          <span className="mx-1.5">/</span> <span className="text-black">Stores</span>
        </nav>

        {/* Filters */}
        <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-hair pb-4">
          <div className="flex gap-5 md:gap-7 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0" role="tablist" aria-label="Filter by region">
            {regions.map((r) => {
              const n = r.id === 'all' ? stores.length : stores.filter((s) => s.region === r.id).length
              const active = region === r.id
              return (
                <button
                  key={r.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => changeRegion(r.id)}
                  className={`micro whitespace-nowrap pb-1 border-b transition-colors ${active ? 'border-black text-black' : 'border-transparent text-muted hover:text-black'}`}
                >
                  {r.label} <span className="text-muted">({n})</span>
                </button>
              )
            })}
          </div>
          <label className="micro flex items-center gap-3 cursor-pointer select-none self-start md:self-auto">
            <span
              role="switch"
              aria-checked={openOnly}
              tabIndex={0}
              onClick={() => setOpenOnly((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault()
                  setOpenOnly((v) => !v)
                }
              }}
              className={`relative inline-block h-4 w-8 border border-black transition-colors ${openOnly ? 'bg-black' : 'bg-white'}`}
            >
              <span className={`absolute top-[1px] h-3 w-3 transition-all ${openOnly ? 'left-[17px] bg-white' : 'left-[1px] bg-black'}`} />
            </span>
            Open Now <span className="text-muted">({openCount})</span>
          </label>
        </div>

        {/* Map + list */}
        <section className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-10" aria-label="Store locator">
          <div className="lg:col-span-7 lg:order-2">
            <div className="lg:sticky lg:top-[112px]">
              <StoreMap stores={filtered.length ? filtered : stores} activeSlug={selected?.slug} onSelect={(slug) => select(slug)} view={view} onViewChange={setView} />
              <p className="mt-2 text-[11px] text-muted">Select a pin or a store for hours and details.</p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:order-1">
            <p className="micro text-muted mb-3">
              {filtered.length} {filtered.length === 1 ? 'Location' : 'Locations'}
            </p>
            {filtered.length === 0 ? (
              <div className="bg-tile p-8 text-center">
                <p className="text-[14px]">No stores are open right now in this region.</p>
                <button onClick={() => setOpenOnly(false)} className="btn-outline mt-5 h-10">
                  Show All Stores
                </button>
              </div>
            ) : (
              <ul className="border-t border-hair">
                {filtered.map((s) => {
                  const active = s.slug === selected?.slug
                  return (
                    <li key={s.slug} className="border-b border-hair">
                      <button
                        type="button"
                        onClick={() => select(s.slug, { scroll: 'mobile' })}
                        aria-current={active ? 'true' : undefined}
                        className={`group w-full text-left flex gap-4 py-4 pl-3 pr-2 border-l-2 transition-colors ${active ? 'border-black bg-tile' : 'border-transparent hover:bg-tile/60'}`}
                      >
                        <div className="w-[88px] md:w-[104px] aspect-[4/5] shrink-0 bg-tile overflow-hidden">
                          <img src={assetUrl(s.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        </div>
                        <div className="min-w-0 flex-1 py-0.5">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="micro text-muted text-[10px]">
                                {s.country} · {s.label}
                              </p>
                              <p className="mt-1 text-[17px] font-semibold leading-tight">{s.city}</p>
                            </div>
                            <span className="micro text-[10px] mt-0.5 shrink-0 underline-offset-4 group-hover:underline">Details</span>
                          </div>
                          <p className="mt-1.5 text-[13px] text-neutral-700 leading-snug">
                            {s.address[0]}, {s.neighborhood}
                          </p>
                          <OpenBadge hours={s.hours} timezone={s.timezone} comingSoon={s.status === 'coming-soon'} className="mt-3 text-[10px]" />
                          {s.gallerySpace ? <p className="micro text-[10px] text-muted mt-1.5">+ OVER IT Gallery</p> : null}
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Selected store detail */}
        {selected ? (
          <section ref={detailRef} className="scroll-mt-[104px] mt-16 md:mt-24 pt-10 md:pt-14 border-t border-hair" aria-live="polite">
            <StoreDetail key={selected.slug} store={selected} hospitalityHref={hospitalityHref} />
          </section>
        ) : null}

        {/* All flagships quick-jump */}
        <section className="mt-20 md:mt-28" aria-labelledby="all-flagships">
          <div className="flex items-end justify-between mb-5 md:mb-7">
            <h2 id="all-flagships" className="text-[20px] md:text-[24px] font-normal">
              All Flagships
            </h2>
            <p className="micro text-muted hidden md:block">{stores.length} Cities</p>
          </div>
          <div className="flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-3 overflow-x-auto no-scrollbar snap-x -mx-4 px-4 md:mx-0 md:px-0">
            {stores.map((s) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => select(s.slug, { scroll: 'always' })}
                className="group text-left shrink-0 w-[62%] sm:w-[40%] md:w-auto snap-start"
              >
                <div className="relative aspect-[3/4] bg-tile overflow-hidden">
                  <img src={assetUrl(s.image)} alt={`${s.name}: ${s.alts.image}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <p className="absolute bottom-4 left-4 text-white text-[18px] font-semibold">{s.city}</p>
                </div>
                <p className="micro text-[10px] text-muted mt-2">{s.neighborhood}</p>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* OVER IT Gallery teaser */}
      <section className="mt-20 md:mt-28 bg-tile">
        <div className="mx-auto max-w-[1440px] grid md:grid-cols-2">
          <div className="aspect-[4/3] md:aspect-auto md:min-h-[520px] overflow-hidden">
            <img src={assetUrl('/images/nowness/oi-im-over-it-black-tee-gallery.jpg')} alt="The I'm Over It tee in black, photographed in the OVER IT Gallery" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center px-6 py-12 md:px-16 lg:px-24">
            <p className="micro text-muted">Art Gallery</p>
            <h2 className="mt-3 text-[28px] md:text-[40px] font-normal leading-[1.05]">OVER IT Gallery</h2>
            <p className="mt-4 text-[14px] md:text-[15px] leading-relaxed text-neutral-700 max-w-[440px]">
              Rotating exhibitions, sculptural objects, and photography monographs curated in-house. Visit our gallery spaces in {gallerySpaces.map((g) => g.city).join(' and ')}.
            </p>
            <div className="mt-8">
              <Link to={hospitalityHref} className="btn-black">
                Explore Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services strip */}
      <section className="mx-auto max-w-[1440px] px-4 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 text-center">
          {[
            { t: 'Reserve & Collect', d: 'Reserve online and collect in store within 2 hours. Free, always.' },
            { t: 'Personal Styling', d: 'Book a one-to-one appointment with our stylists in any flagship.' },
            { t: 'Repairs for Life', d: 'Bring any OVER IT piece back for complimentary repairs and alterations.' },
          ].map((x) => (
            <div key={x.t}>
              <h3 className="micro font-semibold">{x.t}</h3>
              <p className="mt-3 text-[13px] text-muted leading-relaxed max-w-[300px] mx-auto">{x.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
