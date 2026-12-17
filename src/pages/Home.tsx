import { Link } from 'react-router-dom'
import { BagLineIcon } from '../components/Icons'
import ProductCard from '../components/ProductCard'
import { productsIn } from '../data/collections'
import { products } from '../data/products'
import { HomeSeo } from '../features/a11y'
import ProductRail from '../features/carousel/ProductRail'
import KithHeroCarousel, { type KithHeroSlide } from '../features/hero/KithHeroCarousel'
import { useHeroPreload } from '../features/perf'

/*
 * Kith homepage cadence — nothing else: [hero] → [carousel] → [hero] → [carousel] … → footer.
 * Every image below is a real file under /public/images.
 */

const byNewest = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
const renderCard = (p: (typeof products)[number], i: number) => <ProductCard product={p} priority={i < 5} />

const openingSlides: KithHeroSlide[] = [
  {
    image: '/images/hero/winter-2026.jpg',
    mobileImage: '/images/hero/winter-2026-mobile.jpg',
    title: 'OVER IT Winter 2026',
    description:
      'A study in weight and texture. Heavy leathers, brushed fleece and cold-weather staples cut for the city after dark, with outerwear, knitwear and accessories built to outlast the season.',
    href: '/collections/winter-2026',
    ctas: [
      { label: 'Shop Now', to: '/collections/winter-2026' },
      { label: 'A Closer Look', to: '/lookbook' },
    ],
  },
  {
    image: '/images/hero/lookbook.jpg',
    mobileImage: '/images/hero/lookbook-mobile.jpg',
    title: 'After Dark: The Winter 2026 Lookbook',
    description: 'Ten looks from the season, photographed across Lisbon after hours. Shop every piece from the lookbook.',
    href: '/lookbook',
    ctas: [
      { label: 'Shop Now', to: '/collections/winter-2026' },
      { label: 'A Closer Look', to: '/lookbook' },
    ],
  },
  {
    image: '/images/lookbook/spread-01.jpg',
    mobileImage: '/images/editorial/ed-01.jpg',
    title: 'Mens Winter 2026',
    description: 'Heavyweight fleece, leather and technical layers for the colder months.',
    href: '/collections/mens',
    ctas: [{ label: 'Shop Now', to: '/collections/mens' }],
  },
  {
    image: '/images/lookbook/spread-02.jpg',
    mobileImage: '/images/editorial/ed-04.jpg',
    title: 'New Arrivals',
    description: 'The latest releases from the OVER IT studio, updated weekly.',
    href: '/collections/new',
    ctas: [{ label: 'Shop Now', to: '/collections/new' }],
  },
]

const womensHero: KithHeroSlide = {
  image: '/images/hero/womens-winter-2026.jpg',
  mobileImage: '/images/hero/womens-winter-2026-mobile.jpg',
  title: 'OVER IT Womens Winter 2026',
  description:
    'Tailored wool coats, soft-shouldered outerwear and refined layers in a palette of powder, camel and ink, alongside knitwear and leather accessories.',
  href: '/collections/womens-winter-2026',
  ctas: [{ label: 'Shop Now', to: '/collections/womens-winter-2026' }],
}

const technicalHero: KithHeroSlide = {
  image: '/images/hero/technical-outerwear.jpg',
  mobileImage: '/images/hero/technical-outerwear-mobile.jpg',
  title: 'OVER IT Technical Outerwear',
  description: 'Seam-sealed shells, insulated parkas and weatherproof layers engineered for altitude and asphalt alike.',
  href: '/collections/technical-outerwear',
  ctas: [
    { label: 'Shop Now', to: '/collections/technical-outerwear' },
    { label: 'A Closer Look', to: '/lookbook' },
  ],
}

const atelierHero: KithHeroSlide = {
  image: '/images/hero/atelier-essentials.jpg',
  mobileImage: '/images/hero/atelier-essentials-mobile.jpg',
  title: 'OVER IT Atelier Essentials',
  description: 'Undyed knits, garment-washed fleece and loopback cotton. The quiet foundation of every wardrobe.',
  href: '/collections/atelier-essentials',
  ctas: [{ label: 'Shop Now', to: '/collections/atelier-essentials' }],
}

const looks = [
  { image: '/images/lookbook/look-01.jpg', label: 'Shop look 01' },
  { image: '/images/lookbook/look-02.jpg', label: 'Shop look 02' },
  { image: '/images/lookbook/look-03.jpg', label: 'Shop look 03' },
  { image: '/images/lookbook/look-04.jpg', label: 'Shop look 04' },
]

/** Kith "shop the look" row: four 3:4 portraits, 18px gaps, 24px gutters, round bag button, no text. */
function ShopTheLookRow() {
  return (
    <section aria-label="Shop the look" className="px-[18px] lg:px-6 pt-[30px] pb-[60px]">
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-[18px]">
        {looks.map((l) => (
          <li key={l.image}>
            <Link to="/lookbook" aria-label={l.label} className="group relative block aspect-[3/4] overflow-hidden bg-tile">
              <img src={l.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" />
              <span aria-hidden className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#333] shadow-[0_1px_3px_rgba(0,0,0,0.12)]">
                <BagLineIcon width={15} height={15} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Home() {
  useHeroPreload(openingSlides[0].image, openingSlides[0].mobileImage)

  return (
    <>
      <HomeSeo />

      <KithHeroCarousel slides={openingSlides} headingLevel="h1" priority label="Featured campaigns" />
      <ProductRail variant="kith" title="New Arrivals" products={byNewest.slice(0, 12)} shopAllHref="/collections/new" renderCard={renderCard} />

      <KithHeroCarousel slides={[womensHero]} />
      <ProductRail variant="kith" title="Womens Winter 2026" products={productsIn('womens-winter-2026').slice(0, 12)} shopAllHref="/collections/womens-winter-2026" renderCard={renderCard} />

      <KithHeroCarousel slides={[technicalHero]} />
      <ProductRail variant="kith" title="Technical Outerwear" products={productsIn('technical-outerwear').slice(0, 12)} shopAllHref="/collections/technical-outerwear" renderCard={renderCard} />

      <ShopTheLookRow />

      <KithHeroCarousel slides={[atelierHero]} />
      <ProductRail variant="kith" title="Atelier Essentials" products={productsIn('atelier-essentials').slice(0, 12)} shopAllHref="/collections/atelier-essentials" renderCard={renderCard} />
    </>
  )
}
