import { useState } from 'react'
import { Link } from 'react-router-dom'
import Price from '../../components/Price'
import { cafes as allCafes, getStore, hospitalityFeatures, hospitalityGallery, menu, type Cafe } from './data'
import { HoursTable, OpenBadge } from './StoreParts'

export interface HospitalityPageProps {
  cafes?: Cafe[]
  heroImage?: string
  /** Base path of the store directory; café cards link to `${storesHref}?store=<slug>`. */
  storesHref?: string
}

/**
 * /hospitality — Café OVER IT: hero, café locations with live hours, menu,
 * signatures by city, roastery/events features and a photo grid.
 */
export default function HospitalityPage({ cafes = allCafes, heroImage = '/images/stores/cafe-hero.jpg', storesHref = '/stores' }: HospitalityPageProps) {
  const [tab, setTab] = useState(0)
  const section = menu[tab] ?? menu[0]

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[78vh] min-h-[480px] max-h-[860px] overflow-hidden bg-tile">
        <img src={heroImage} alt="Café OVER IT with plants and daylight" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 md:px-10 pb-10 md:pb-16 text-white">
          <p className="micro">OVER IT Hospitality</p>
          <h1 className="mt-3 text-[40px] md:text-[72px] font-semibold leading-[0.98] tracking-[-0.025em]">Café OVER IT</h1>
          <p className="mt-4 max-w-[480px] text-[14px] md:text-[15px] leading-relaxed text-white/90">
            Coffee, pastries and soft serve inside our flagships in {cafes.map((c) => c.city).slice(0, -1).join(', ')} and {cafes[cafes.length - 1]?.city}.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#cafes" className="btn-white">Find a Café</a>
            <a href="#menu" className="btn-ghost-white">View Menu</a>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="mx-auto max-w-[900px] px-6 py-16 md:py-24 text-center">
        <p className="micro text-muted">Slow Down</p>
        <p className="mt-5 text-[20px] md:text-[30px] leading-[1.3] font-medium tracking-[-0.01em]">
          Every OVER IT store was built around a table. Café OVER IT is where our customers, neighbours and team actually meet — no purchase necessary.
        </p>
      </section>

      {/* Locations */}
      <section id="cafes" className="scroll-mt-[104px] mx-auto max-w-[1440px] px-4 md:px-10" aria-labelledby="cafes-title">
        <div className="flex items-end justify-between border-b border-hair pb-4 mb-6 md:mb-8">
          <h2 id="cafes-title" className="text-[20px] md:text-[24px] font-semibold">Locations</h2>
          <Link to={storesHref} className="micro link-underline">All Stores</Link>
        </div>
        <ul className="grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {cafes.map((c) => {
            const store = getStore(c.storeSlug)
            const tz = store?.timezone ?? 'UTC'
            return (
              <li key={c.slug} className="flex flex-col">
                <Link to={`${storesHref}?store=${c.storeSlug}`} className="group block aspect-[4/3] bg-tile overflow-hidden">
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                </Link>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="micro text-muted text-[10px]">{store ? `${store.neighborhood} · ${c.seats} Seats` : `${c.seats} Seats`}</p>
                    <h3 className="mt-1 text-[18px] font-semibold">{c.city}</h3>
                  </div>
                  <OpenBadge hours={c.hours} timezone={tz} className="text-[10px] mt-1 text-right" />
                </div>
                <p className="mt-2 text-[13px] text-neutral-700 leading-snug">{c.blurb}</p>
                <div className="mt-4 border-t border-hair pt-3">
                  <HoursTable hours={c.hours} timezone={tz} compact />
                </div>
                {store ? <p className="mt-3 text-[12px] text-muted">{store.address.slice(0, 2).join(', ')}</p> : null}
              </li>
            )
          })}
        </ul>
      </section>

      {/* Menu */}
      <section id="menu" className="scroll-mt-[104px] mt-20 md:mt-28 bg-tile" aria-labelledby="menu-title">
        <div className="mx-auto max-w-[1440px] px-4 md:px-10 py-14 md:py-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="micro text-muted">All Locations</p>
            <h2 id="menu-title" className="mt-3 text-[28px] md:text-[40px] font-semibold leading-[1.05] tracking-[-0.01em]">The Menu</h2>
            <p className="mt-4 text-[14px] text-neutral-700 leading-relaxed max-w-[360px]">
              A short menu, done properly. Oat, soy and whole milk at no extra charge. Prices may vary slightly by city.
            </p>
            <div className="mt-8 hidden lg:block aspect-[4/5] bg-white overflow-hidden">
              <img src="/images/stores/cafe-latte.jpg" alt="Latte with leaf pattern" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="flex gap-6 overflow-x-auto no-scrollbar border-b border-hair -mx-4 px-4 md:mx-0 md:px-0" role="tablist" aria-label="Menu sections">
              {menu.map((m, i) => (
                <button
                  key={m.title}
                  role="tab"
                  aria-selected={i === tab}
                  aria-controls="menu-panel"
                  onClick={() => setTab(i)}
                  className={`micro whitespace-nowrap pb-3 -mb-px border-b transition-colors ${i === tab ? 'border-black text-black' : 'border-transparent text-muted hover:text-black'}`}
                >
                  {m.title}
                </button>
              ))}
            </div>
            <ul id="menu-panel" role="tabpanel" className="divide-y divide-hair">
              {section.items.map((it) => (
                <li key={it.name} className="flex items-baseline justify-between gap-6 py-5">
                  <div>
                    <p className="text-[15px] md:text-[17px] font-medium">
                      {it.name}
                      {it.tag ? <span className="micro text-[9px] ml-3 border border-black px-1.5 py-0.5 align-middle">{it.tag}</span> : null}
                    </p>
                    {it.description ? <p className="mt-1 text-[13px] text-muted">{it.description}</p> : null}
                  </div>
                  <Price eur={it.price} className="text-[14px] tabular-nums shrink-0" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Signatures */}
      <section className="mx-auto max-w-[1440px] px-4 md:px-10 py-16 md:py-24" aria-labelledby="sig-title">
        <h2 id="sig-title" className="text-[20px] md:text-[24px] font-semibold">Only Here</h2>
        <p className="mt-2 text-[13px] text-muted">One signature item at each café, available nowhere else.</p>
        <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-hair">
          {cafes.map((c) => (
            <li key={c.slug} className="border-r border-b border-hair p-5 md:p-6 flex flex-col">
              <p className="micro text-muted text-[10px]">{c.city}</p>
              <p className="mt-3 text-[16px] font-semibold leading-snug">{c.signature.name}</p>
              <p className="mt-2 text-[13px] text-neutral-700 leading-snug flex-1">{c.signature.description}</p>
              <Price eur={c.signature.price} className="mt-4 text-[13px]" />
            </li>
          ))}
        </ul>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-[1440px] px-4 md:px-10 space-y-14 md:space-y-20" aria-label="Roastery and events">
        {hospitalityFeatures.map((f, i) => (
          <div key={f.title} className="grid gap-6 md:gap-12 md:grid-cols-2 md:items-center">
            <div className={`aspect-[4/3] bg-tile overflow-hidden ${i % 2 ? 'md:order-2' : ''}`}>
              <img src={f.image} alt={f.title} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="md:px-8 lg:px-16">
              <p className="micro text-muted">{f.eyebrow}</p>
              <h3 className="mt-3 text-[24px] md:text-[34px] font-semibold leading-[1.1] tracking-[-0.01em]">{f.title}</h3>
              <p className="mt-4 text-[14px] md:text-[15px] text-neutral-700 leading-relaxed max-w-[460px]">{f.body}</p>
              {f.cta ? (
                <Link to={f.cta.to} className="btn-outline mt-8">
                  {f.cta.label}
                </Link>
              ) : null}
            </div>
          </div>
        ))}
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-[1440px] px-4 md:px-10 py-16 md:py-24" aria-labelledby="gallery-title">
        <div className="flex items-end justify-between mb-6">
          <h2 id="gallery-title" className="text-[20px] md:text-[24px] font-semibold">@overit.cafe</h2>
          <p className="micro text-muted">Tag Us</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
          {hospitalityGallery.map((g) => (
            <div key={g.src} className="aspect-square bg-tile overflow-hidden">
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* Evenings banner */}
      <section className="relative overflow-hidden bg-black text-white">
        <img src="/images/stores/bar.jpg" alt="Café OVER IT bar in the evening" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-32 text-center">
          <p className="micro">Thursday – Saturday</p>
          <h2 className="mt-4 text-[30px] md:text-[52px] font-semibold leading-[1.02] tracking-[-0.02em]">Open Late in Lisbon &amp; Paris</h2>
          <p className="mt-4 mx-auto max-w-[460px] text-[14px] text-white/90">Natural wine, vermouth and small plates in the courtyard — until 21:00 in Lisbon, 22:00 in Paris.</p>
          <Link to={`${storesHref}?store=lisbon`} className="btn-ghost-white mt-8">
            Plan a Visit
          </Link>
        </div>
      </section>
    </div>
  )
}
