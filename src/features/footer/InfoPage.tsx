import { useEffect } from 'react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { infoPages as legacyPages } from '../../data/pages'
import NotFound from '../../pages/NotFound'
import FaqAccordion from './FaqAccordion'
import { INFO_NAV, infoContent, resolveInfoSlug, type InfoBlock, type InfoContent } from './content'
import { formatMoney, useCurrency, type FooterCurrency } from './currency'
import { assetUrl } from '../../utils/assetUrl'

export interface InfoPageProps {
  /** Page slug. Omit to read `:slug` from the route (e.g. `/pages/:slug`). */
  slug?: string
  /** Controlled currency for price tables. Omit to use the shared useCurrency() hook. */
  currency?: FooterCurrency
  /** Base path used for sidebar links (default `/pages`). */
  pagesBase?: string
  /** Set document.title (default true). */
  setTitle?: boolean
}

function Block({ block, currency }: { block: InfoBlock; currency: FooterCurrency }) {
  switch (block.type) {
    case 'p':
      return <p className="text-[14px] leading-[1.75] text-neutral-700">{block.text}</p>
    case 'list':
      return (
        <ul className="space-y-2.5">
          {block.items.map((it) => (
            <li key={it} className="flex gap-3 text-[14px] leading-[1.7] text-neutral-700">
              <span className="mt-[11px] w-1.5 h-px bg-black shrink-0" aria-hidden />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      )
    case 'rates':
      return (
        <div className="border border-hair">
          <div className="hidden sm:grid grid-cols-[1.4fr_1fr_auto] gap-4 px-5 py-3 bg-tile micro text-muted">
            <span>Method</span><span>Delivery</span><span className="text-right min-w-[90px]">Price</span>
          </div>
          <ul>
            {block.rows.map((r) => (
              <li key={r.label} className="grid grid-cols-[1fr_auto] sm:grid-cols-[1.4fr_1fr_auto] gap-x-4 gap-y-1 px-5 py-4 border-t border-hair first:border-t-0 sm:first:border-t text-[13px]">
                <span className="font-medium">{r.label}</span>
                <span className="text-muted col-start-1 row-start-2 sm:row-start-1 sm:col-start-2">{r.eta}</span>
                <span className="text-right min-w-[90px] row-span-2 sm:row-span-1">
                  {r.eur === null ? 'Free' : formatMoney(r.eur, currency)}
                  {r.freeOverEur ? (
                    <span className="block text-[11px] text-muted">Free over {formatMoney(r.freeOverEur, currency)}</span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )
    case 'image':
      return (
        <figure>
          <div className="bg-tile aspect-[4/5] sm:aspect-[16/10] overflow-hidden">
            <img src={assetUrl(block.src)} alt={block.alt} loading="lazy" className="w-full h-full object-cover" />
          </div>
          {block.caption ? <figcaption className="micro text-muted mt-3">{block.caption}</figcaption> : null}
        </figure>
      )
    case 'faq':
      return <FaqAccordion groups={block.groups} defaultOpen={['0-0']} />
  }
}

function fromLegacy(slug: string): InfoContent | null {
  const p = legacyPages[slug]
  if (!p) return null
  return {
    slug: slug as InfoContent['slug'],
    eyebrow: 'Information',
    title: p.title,
    sections: p.sections.map((s, i) => ({
      id: `s${i}`,
      heading: s.heading,
      blocks: s.body.map((text) => ({ type: 'p' as const, text })),
    })),
  }
}

/** Institutional page renderer: faq, shipping-returns, privacy, terms, about (+ aliases & legacy src/data/pages.ts slugs). */
export default function InfoPage({ slug: slugProp, currency: currencyProp, pagesBase = '/pages', setTitle = true }: InfoPageProps) {
  const params = useParams()
  const rawSlug = slugProp ?? params.slug ?? ''
  const resolved = resolveInfoSlug(rawSlug)
  const page = resolved ? infoContent[resolved] : fromLegacy(rawSlug)
  const { currency: hookCurrency } = useCurrency()
  const currency = currencyProp ?? hookCurrency

  useEffect(() => {
    if (setTitle && page) document.title = `${page.title} | OVER IT`
  }, [setTitle, page])

  if (!page) return <NotFound />

  const activeSlug = resolved ?? rawSlug

  return (
    <article className="bg-white">
      {page.hero ? (
        <div className="relative bg-tile">
          <picture>
            {page.hero.mobileSrc ? <source media="(max-width: 767px)" srcSet={assetUrl(page.hero.mobileSrc)} /> : null}
            <img src={assetUrl(page.hero.src)} alt={page.hero.alt} className="w-full h-[56vh] md:h-[62vh] object-cover" />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 md:px-10 pb-10 md:pb-14 text-white">
            <p className="micro mb-3">{page.eyebrow}</p>
            <p className="text-[28px] md:text-[48px] font-semibold tracking-[-0.01em] leading-[1.05]" aria-hidden>{page.title}</p>
          </div>
        </div>
      ) : null}

      <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-10 md:py-16">
        <nav aria-label="Breadcrumb" className="text-[11px] text-muted mb-8 md:mb-12">
          <Link to="/" className="hover:text-black">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-black">{page.title}</span>
        </nav>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20">
          <aside className="min-w-0">
            <p className="micro font-semibold mb-4 hidden lg:block">Customer Service</p>
            <ul className="flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto no-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0 lg:border-t lg:border-hair">
              {INFO_NAV.map((n) => (
                <li key={n.slug} className="shrink-0 lg:border-b lg:border-hair">
                  <NavLink
                    to={`${pagesBase}/${n.slug}`}
                    aria-current={n.slug === activeSlug ? 'page' : undefined}
                    className={`block micro whitespace-nowrap px-4 h-10 leading-10 border lg:border-0 lg:px-0 lg:h-auto lg:leading-normal lg:py-3.5 transition-colors ${
                      n.slug === activeSlug ? 'bg-black text-white border-black lg:bg-transparent lg:text-black lg:font-semibold' : 'border-hair text-muted hover:text-black'
                    }`}
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </aside>

          <div className="max-w-[760px] min-w-0">
            <p className="micro text-muted mb-3">{page.eyebrow}</p>
            <h1 className="text-[28px] md:text-[40px] font-normal leading-[1.1]">{page.title}</h1>
            {page.intro ? <p className="text-[15px] leading-relaxed text-neutral-700 mt-5">{page.intro}</p> : null}
            {page.updated ? <p className="micro text-muted mt-4">Last updated {page.updated}</p> : null}

            <div className="mt-10 md:mt-14 space-y-12">
              {page.sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  {s.heading ? <h2 className="micro font-semibold mb-4 pb-3 border-b border-hair">{s.heading}</h2> : null}
                  <div className="space-y-4">
                    {s.blocks.map((b, i) => <Block key={i} block={b} currency={currency} />)}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-16 bg-tile px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <p className="micro font-semibold">Need more help?</p>
                <p className="text-[13px] text-muted mt-2">Customer Care · Monday – Friday, 09:00 – 18:00 WET</p>
              </div>
              <a href="mailto:care@overit.example" className="btn-black self-start md:self-auto">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
