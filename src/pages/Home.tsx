import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { campaigns } from '../config/brand'
import { productsIn } from '../data/collections'
import { products } from '../data/products'
import { HomeSeo } from '../features/a11y'
import ProductRail from '../features/carousel/ProductRail'
import EditorialHero from '../features/hero/EditorialHero'
import SplitHero from '../features/hero/SplitHero'
import { campaignToHero, splitPresets } from '../features/hero/heroPresets'
import { formatJournalDate, journalArticles } from '../features/lookbook/data'
import { Reveal, RevealGroup } from '../features/motion'
import { useHeroPreload } from '../features/perf'
import ReleaseCountdown from '../features/releases/ReleaseCountdown'
import { upcomingReleases } from '../features/releases/releaseData'

const byNewest = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
const renderCard = (p: (typeof products)[number], i: number) => <ProductCard product={p} priority={i < 4} />

export default function Home() {
  const [winter, atelier, technical, womens] = campaigns
  useHeroPreload(winter.image, winter.mobileImage)
  const nextDrop = upcomingReleases()[0]

  return (
    <>
      <HomeSeo />
      <EditorialHero {...campaignToHero(winter)} priority headingLevel="h1" titleSize="xl" caption="Winter 2026 — Chapter II" />

      <Reveal>
        <ProductRail title="New Arrivals" eyebrow="Just Landed" products={byNewest.slice(0, 12)} viewAllHref="/collections/new" renderCard={renderCard} />
      </Reveal>

      <SplitHero panels={splitPresets.mensWomens} gutter />

      <Reveal>
        <ProductRail title="Best Sellers" products={productsIn('best-sellers').slice(0, 12)} viewAllHref="/collections/best-sellers" renderCard={renderCard} />
      </Reveal>

      <EditorialHero {...campaignToHero(atelier)} variant="centered" uppercaseTitle height="tall" />

      {nextDrop ? (
        <section aria-labelledby="next-drop-title" className="border-y border-hair">
          <div className="grid md:grid-cols-2">
            <Link to="/releases" className="relative block aspect-[4/5] md:aspect-auto md:min-h-[560px] bg-tile overflow-hidden group">
              <img src={nextDrop.heroImage && nextDrop.heroImage !== winter.image ? nextDrop.heroImage : nextDrop.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
            </Link>
            <div className="flex flex-col justify-center px-[18px] lg:px-16 py-14 md:py-20">
              <p className="micro text-muted">Next Drop · {nextDrop.eyebrow}</p>
              <h2 id="next-drop-title" className="h2-kith mt-4">{nextDrop.title}</h2>
              <p className="mt-4 text-[13px] leading-relaxed text-muted max-w-[460px]">{nextDrop.description}</p>
              <ReleaseCountdown target={nextDrop.date} variant="block" className="mt-8" />
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/releases" className="btn-black">Release Calendar</Link>
                <Link to="/lookbook" className="btn-outline">Explore Lookbook</Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <EditorialHero {...campaignToHero(technical)} variant="bottom-center" mobileVariant="bottom-center" height="tall" scrim="strong" className="mt-12 md:mt-16" />
      <Reveal>
        <ProductRail title="Technical Outerwear" products={productsIn('technical-outerwear').slice(0, 12)} viewAllHref="/collections/technical-outerwear" renderCard={renderCard} />
      </Reveal>

      <EditorialHero {...campaignToHero(womens)} variant="middle-left" height="tall" />
      <Reveal>
        <ProductRail title="Womens Winter 2026" products={productsIn('womens-winter-2026').slice(0, 12)} viewAllHref="/collections/womens-winter-2026" renderCard={renderCard} />
      </Reveal>

      <SplitHero panels={splitPresets.lookbookNew} gutter mobileSideBySide />

      {/* From the Journal */}
      <section aria-labelledby="journal-title" className="mx-auto max-w-[1440px] px-[18px] lg:px-6 py-14 md:py-20">
        <div className="flex items-end justify-between mb-7">
          <h2 id="journal-title" className="h2-kith">From the Journal</h2>
          <Link to="/journal" className="micro link-underline">View All</Link>
        </div>
        <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
          {journalArticles.slice(0, 3).map((a) => (
            <Link key={a.slug} to={`/journal/${a.slug}`} className="group block">
              <div className="aspect-[4/5] bg-tile overflow-hidden">
                <img src={a.cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
              </div>
              <p className="micro text-muted mt-4">{a.category} · {formatJournalDate(a.date)}</p>
              <h3 className="font-serif text-[16px] md:text-[18px] leading-snug mt-2 tracking-[0.02em]">{a.title}</h3>
            </Link>
          ))}
        </RevealGroup>
      </section>

      {/* Editorial statement */}
      <section className="border-t border-hair">
        <Reveal className="mx-auto max-w-[900px] px-6 py-20 md:py-28 text-center">
          <p className="micro text-muted">The OVER IT Studio</p>
          <p className="mt-5 font-serif text-[22px] md:text-[30px] leading-[1.35] tracking-[0.02em]">
            Made in small runs in Portugal. Designed to be worn hard, repaired, and passed on — long after the trend cycle has moved on.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/pages/about" className="btn-outline">Our Story</Link>
            <Link to="/stores" className="btn-outline">Visit a Store</Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
