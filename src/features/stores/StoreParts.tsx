import { Link } from 'react-router-dom'
import { gallerySpaces, type StoreLocation, type WeeklyHours } from './data'
import { compactHours, formatDay, openStatus, WEEKDAYS } from './hours'
import { useNow } from './useNow'
import { assetUrl } from '../../utils/assetUrl'

export function directionsUrl(store: StoreLocation) {
  const q = encodeURIComponent(`${store.name}, ${store.address.join(', ')}`)
  return `https://www.google.com/maps/search/?api=1&query=${q}`
}

/** "● Open · Closes 20:00" badge computed in the store's own timezone. */
export function OpenBadge({ hours, timezone, comingSoon, className = '' }: { hours: WeeklyHours; timezone: string; comingSoon?: boolean; className?: string }) {
  const now = useNow()
  if (comingSoon) return <span className={`micro text-muted ${className}`}>Coming Soon</span>
  const st = openStatus(hours, timezone, now)
  return (
    <span className={`micro inline-flex items-center gap-2 ${st.open ? 'text-black' : 'text-muted'} ${className}`}>
      <span className={`h-1.5 w-1.5 ${st.open ? 'bg-[#1F8A3B]' : 'bg-[#BDBDBD]'}`} aria-hidden />
      {st.label}
    </span>
  )
}

/** Full weekly table, Monday-first, today's row in bold. */
export function HoursTable({ hours, timezone, compact = false }: { hours: WeeklyHours; timezone: string; compact?: boolean }) {
  const now = useNow()
  const { today, localTime } = openStatus(hours, timezone, now)
  if (compact) {
    return (
      <dl className="text-[13px] space-y-1">
        {compactHours(hours).map((r) => (
          <div key={r.days} className="flex justify-between gap-6">
            <dt className="text-muted">{r.days}</dt>
            <dd className="tabular-nums">{r.hours}</dd>
          </div>
        ))}
      </dl>
    )
  }
  const order = [1, 2, 3, 4, 5, 6, 0] as const
  return (
    <div>
      <dl className="text-[13px] divide-y divide-hair border-y border-hair">
        {order.map((d) => (
          <div key={d} className={`flex justify-between gap-6 py-2.5 ${d === today ? 'font-semibold' : ''}`}>
            <dt className={d === today ? '' : 'text-muted'}>
              {WEEKDAYS[d]}
              {d === today ? <span className="micro ml-2 text-[10px]">Today</span> : null}
            </dt>
            <dd className="tabular-nums">{formatDay(hours[d])}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-[11px] text-muted">Local time {localTime}</p>
    </div>
  )
}

export interface StoreDetailProps {
  store: StoreLocation
  /** Heading level for the store name. Use 'h1' on a standalone page. */
  as?: 'h1' | 'h2'
  /** Link target for the "Visit the Gallery" CTA. Defaults to /hospitality (the OVER IT Gallery page). */
  hospitalityHref?: string
}

/** Full store detail block: photos, about, hours, contact, services, OVER IT Gallery. */
export function StoreDetail({ store, as: H = 'h2', hospitalityHref = '/hospitality' }: StoreDetailProps) {
  const space = store.gallerySpace ? gallerySpaces.find((g) => g.slug === store.gallerySpace) : undefined
  return (
    <article aria-labelledby={`store-${store.slug}`}>
      {/* Gallery: large lead image + stacked pair */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
        <div className="col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto bg-tile overflow-hidden">
          <img src={assetUrl(store.image)} alt={store.alts.image} className="h-full w-full object-cover" />
        </div>
        {[store.interior, store.gallery[0]].map((src, i) => (
          <div key={src + i} className="aspect-square md:aspect-[4/3] bg-tile overflow-hidden">
            <img src={assetUrl(src)} alt={i === 0 ? store.alts.interior : store.alts.gallery[0]} loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>

      <div className="mt-8 md:mt-12 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="micro text-muted">
            {store.label}
            {store.opened ? ` · Since ${store.opened}` : ''}
          </p>
          <H id={`store-${store.slug}`} className="mt-2 text-[26px] md:text-[34px] font-semibold tracking-[-0.01em] leading-tight">
            {store.name}
          </H>
          <p className="mt-1 text-[14px] text-muted">
            {store.neighborhood}, {store.city}
          </p>
          <p className="mt-6 text-[16px] md:text-[18px] leading-snug font-medium">{store.intro}</p>
          <div className="mt-4 space-y-3 max-w-[620px]">
            {store.description.map((p) => (
              <p key={p} className="text-[14px] leading-relaxed text-neutral-700">
                {p}
              </p>
            ))}
          </div>

          <h3 className="micro font-semibold mt-10 mb-3">In Store</h3>
          <ul className="flex flex-wrap gap-2">
            {store.services.map((s) => (
              <li key={s} className="micro text-[10px] border border-hair px-3 py-2">
                {s}
              </li>
            ))}
          </ul>

          {space ? (
            <Link to={hospitalityHref} className="group mt-10 flex items-stretch border border-hair hover:border-black transition-colors">
              <div className="w-28 md:w-40 shrink-0 bg-tile overflow-hidden">
                <img src={assetUrl(space.image)} alt={space.imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-4 md:p-6">
                <p className="micro text-muted">Art Gallery</p>
                <p className="mt-1 text-[15px] font-semibold">{space.name}</p>
                <p className="mt-1 text-[13px] text-neutral-700 leading-snug">{space.blurb}</p>
                <span className="micro mt-3 inline-block underline underline-offset-4">Visit the Gallery</span>
              </div>
            </Link>
          ) : null}
        </div>

        <aside className="md:col-span-5 md:pl-6 lg:pl-12 space-y-8">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="micro font-semibold">Store Hours</h3>
              <OpenBadge hours={store.hours} timezone={store.timezone} comingSoon={store.status === 'coming-soon'} />
            </div>
            <HoursTable hours={store.hours} timezone={store.timezone} />
            {store.holidayNote ? <p className="mt-3 text-[12px] text-neutral-700">{store.holidayNote}</p> : null}
          </div>
          <div>
            <h3 className="micro font-semibold mb-3">Address</h3>
            <address className="not-italic text-[14px] leading-relaxed">
              {store.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>
          <div>
            <h3 className="micro font-semibold mb-3">Contact</h3>
            <p className="text-[14px] leading-relaxed">
              <a href={`tel:${store.phone.replace(/\s/g, '')}`} className="link-underline">
                {store.phone}
              </a>
              <br />
              <a href={`mailto:${store.email}`} className="link-underline">
                {store.email}
              </a>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3">
            <a href={directionsUrl(store)} target="_blank" rel="noreferrer" className="btn-black flex-1">
              Get Directions
            </a>
            <a href={`mailto:${store.email}?subject=${encodeURIComponent(`Appointment request — ${store.name}`)}`} className="btn-outline flex-1">
              Book Appointment
            </a>
          </div>
        </aside>
      </div>
    </article>
  )
}
