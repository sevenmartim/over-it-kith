import { useState } from 'react'
import { Link } from 'react-router-dom'
import AmbientVideo from '../../components/AmbientVideo'
import Price from '../../components/Price'
import { overitClips } from '../../data/overitVideos'
import { galleryFeatures, galleryWall, gallerySpaces as allSpaces, getStore, programme, type GallerySpace } from './data'
import { HoursTable, OpenBadge } from './StoreParts'
import { assetUrl } from '../../utils/assetUrl'

export interface HospitalityPageProps {
  spaces?: GallerySpace[]
  heroImage?: string
  /** Base path of the store directory; gallery cards link to `${storesHref}?store=<slug>`. */
  storesHref?: string
}

/**
 * /hospitality — the OVER IT Gallery: hero, gallery spaces with live hours, the programme
 * (exhibitions / objects / monographs / talks), what's on view, features and a photo wall.
 * The route keeps its legacy path so existing links keep working.
 */
export default function HospitalityPage({ spaces = allSpaces, heroImage = assetUrl('/images/nowness/oi-im-over-it-black-tee-gallery.jpg'), storesHref = '/stores' }: HospitalityPageProps) {
  const [tab, setTab] = useState(0)
  const section = programme[tab] ?? programme[0]

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[78vh] min-h-[480px] max-h-[860px] overflow-hidden bg-tile">
        <img src={assetUrl(heroImage)} alt="The I'm Over It tee in black, photographed in the OVER IT Gallery" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 md:px-10 pb-10 md:pb-16 text-white">
          <p className="micro">OVER IT Art Gallery</p>
          <h1 className="mt-3 text-[40px] md:text-[72px] font-normal leading-[0.98]">OVER IT Gallery</h1>
          <p className="mt-4 max-w-[480px] text-[14px] md:text-[15px] leading-relaxed text-white/90">
            Rotating exhibitions, sculptural objects, and photography monographs curated in-house. Visit our gallery spaces in {spaces.map((g) => g.city).join(' and ')}.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#galleries" className="btn-white">Find a Gallery</a>
            <a href="#programme" className="btn-ghost-white">View Programme</a>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="mx-auto max-w-[900px] px-6 py-16 md:py-24 text-center">
        <p className="micro text-muted">Look Closer</p>
        <p className="mt-5 text-[20px] md:text-[30px] leading-[1.3] font-medium tracking-[-0.01em]">
          Every OVER IT store was built around a wall worth looking at. The OVER IT Gallery is where we show the work that shapes ours — free to visit, no purchase necessary.
        </p>
        <figure className="mt-12 md:mt-16 mx-auto max-w-[560px]">
          <div className="relative aspect-[16/9] bg-tile overflow-hidden">
            <AmbientVideo clip={overitClips['clip-04']} label={overitClips['clip-04'].description} className="absolute inset-0 h-full w-full" />
          </div>
          <figcaption className="micro text-muted mt-3">Behind the Scenes</figcaption>
        </figure>
      </section>

      {/* Locations */}
      <section id="galleries" className="scroll-mt-[104px] mx-auto max-w-[1440px] px-4 md:px-10" aria-labelledby="galleries-title">
        <div className="flex items-end justify-between border-b border-hair pb-4 mb-6 md:mb-8">
          <h2 id="galleries-title" className="text-[20px] md:text-[24px] font-normal">Locations</h2>
          <Link to={storesHref} className="micro link-underline">All Stores</Link>
        </div>
        <ul className="grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {spaces.map((c) => {
            const store = getStore(c.storeSlug)
            const tz = store?.timezone ?? 'UTC'
            return (
              <li key={c.slug} className="flex flex-col">
                <Link to={`${storesHref}?store=${c.storeSlug}`} className="group block aspect-[4/3] bg-tile overflow-hidden">
                  <img src={assetUrl(c.image)} alt={c.imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                </Link>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="micro text-muted text-[10px]">{store ? `${store.neighborhood} · ${c.area} m²` : `${c.area} m²`}</p>
                    <h3 className="mt-1 text-[18px] font-normal">{c.city}</h3>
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

      {/* Programme */}
      <section id="programme" className="scroll-mt-[104px] mt-20 md:mt-28 bg-tile" aria-labelledby="programme-title">
        <div className="mx-auto max-w-[1440px] px-4 md:px-10 py-14 md:py-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="micro text-muted">Lisbon &amp; Porto</p>
            <h2 id="programme-title" className="mt-3 text-[28px] md:text-[40px] font-normal leading-[1.05]">The Programme</h2>
            <p className="mt-4 text-[14px] text-neutral-700 leading-relaxed max-w-[360px]">
              Exhibitions are free to visit. Objects and monographs on view are made or published by OVER IT and can be taken home.
            </p>
            <div className="mt-8 hidden lg:block aspect-[4/5] bg-white overflow-hidden">
              <img src={assetUrl('/images/nowness/oi-ceramics-sideboard.jpg')} alt="Hand-thrown OVER IT ceramics on a sideboard" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="flex gap-6 overflow-x-auto no-scrollbar border-b border-hair -mx-4 px-4 md:mx-0 md:px-0" role="tablist" aria-label="Programme sections">
              {programme.map((m, i) => (
                <button
                  key={m.title}
                  role="tab"
                  aria-selected={i === tab}
                  aria-controls="programme-panel"
                  onClick={() => setTab(i)}
                  className={`micro whitespace-nowrap pb-3 -mb-px border-b transition-colors ${i === tab ? 'border-black text-black' : 'border-transparent text-muted hover:text-black'}`}
                >
                  {m.title}
                </button>
              ))}
            </div>
            <ul id="programme-panel" role="tabpanel" className="divide-y divide-hair">
              {section.items.map((it) => (
                <li key={it.name} className="flex items-baseline justify-between gap-6 py-5">
                  <div>
                    <p className="text-[15px] md:text-[17px] font-medium">
                      {it.to ? <Link to={it.to} className="link-underline">{it.name}</Link> : it.name}
                      {it.tag ? <span className="micro text-[9px] ml-3 border border-black px-1.5 py-0.5 align-middle">{it.tag}</span> : null}
                    </p>
                    {it.description ? <p className="mt-1 text-[13px] text-muted">{it.description}</p> : null}
                  </div>
                  {it.price !== undefined ? <Price eur={it.price} className="text-[14px] tabular-nums shrink-0" /> : <span className="micro text-[10px] text-muted shrink-0">Free Entry</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Signatures */}
      <section className="mx-auto max-w-[1440px] px-4 md:px-10 py-16 md:py-24" aria-labelledby="sig-title">
        <h2 id="sig-title" className="text-[20px] md:text-[24px] font-normal">On View Now</h2>
        <p className="mt-2 text-[13px] text-muted">One exhibition at each gallery space, changing every eight weeks.</p>
        <ul className="mt-8 grid sm:grid-cols-2 border-t border-l border-hair">
          {spaces.map((c) => (
            <li key={c.slug} className="border-r border-b border-hair p-5 md:p-6 flex flex-col">
              <p className="micro text-muted text-[10px]">{c.city}</p>
              <p className="mt-3 text-[16px] font-semibold leading-snug">{c.exhibition.title}</p>
              <p className="mt-2 text-[13px] text-neutral-700 leading-snug flex-1">{c.exhibition.description}</p>
              <p className="mt-4 text-[13px]">{c.exhibition.dates}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-[1440px] px-4 md:px-10 space-y-14 md:space-y-20" aria-label="Collection and events">
        {galleryFeatures.map((f, i) => (
          <div key={f.title} className="grid gap-6 md:gap-12 md:grid-cols-2 md:items-center">
            <div className={`aspect-[4/3] bg-tile overflow-hidden ${i % 2 ? 'md:order-2' : ''}`}>
              <img src={assetUrl(f.image)} alt={f.imageAlt} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="md:px-8 lg:px-16">
              <p className="micro text-muted">{f.eyebrow}</p>
              <h3 className="mt-3 text-[24px] md:text-[34px] font-normal leading-[1.1]">{f.title}</h3>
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
          <h2 id="gallery-title" className="text-[20px] md:text-[24px] font-normal">@overit.gallery</h2>
          <p className="micro text-muted">Tag Us</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
          {galleryWall.map((g) => (
            <div key={g.src} className="aspect-square bg-tile overflow-hidden">
              <img src={assetUrl(g.src)} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* Evenings banner */}
      <section className="relative overflow-hidden bg-black text-white">
        <img src={assetUrl('/images/nowness/oi-eye-tee-gallery-sofa.jpg')} alt="The OVER IT eye tee on a sofa in the gallery" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-32 text-center">
          <p className="micro">Thursday – Saturday</p>
          <h2 className="mt-4 text-[30px] md:text-[52px] font-normal leading-[1.02]">Late Viewings in Lisbon</h2>
          <p className="mt-4 mx-auto max-w-[460px] text-[14px] text-white/90">Exhibitions stay open until 22:00, with artist talks and monograph signings in the gallery rooms.</p>
          <Link to={`${storesHref}?store=lisbon`} className="btn-ghost-white mt-8">
            Plan a Visit
          </Link>
        </div>
      </section>
    </div>
  )
}
