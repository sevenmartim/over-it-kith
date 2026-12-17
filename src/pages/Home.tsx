import { Link } from 'react-router-dom'
import { BagLineIcon } from '../components/Icons'
import ProductCard from '../components/ProductCard'
import { productsIn } from '../data/collections'
import { overitBrandProducts } from '../data/overitBrand'
import type { Product } from '../data/products'
import { HomeSeo } from '../features/a11y'
import ProductRail from '../features/carousel/ProductRail'
import KithHeroCarousel, { type KithHeroSlide } from '../features/hero/KithHeroCarousel'
import { useHeroPreload } from '../features/perf'

/*
 * Kith homepage cadence — nothing else: [hero] → [carousel] → [hero] → [carousel] … → footer.
 * Every image below is a real file under /public/images.
 */

const byNewest = (list: Product[]) => [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
const renderCard = (p: Product, i: number) => <ProductCard product={p} priority={i < 5} />

/** Real OVER IT apparel (brand photography) — leads the homepage. */
const brandApparel = byNewest(overitBrandProducts.filter((p) => p.category !== 'home' && p.category !== 'books'))

/*
 * Brand photography is 1024×1024. Focal points keep faces / back prints in frame for the 2:1 desktop
 * crop (shows the middle 50% of the height) and the 3:5 mobile crop (shows 60% of the width).
 */
const openingSlides: KithHeroSlide[] = [
  {
    image: '/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg',
    title: 'OVER IT Winter 2026',
    description:
      'Shot after hours in a Lisbon rehearsal room. Heavyweight tees, washed denim and the OVER IT × Plutónio capsule, worn by the crew that made it.',
    href: '/collections/new',
    focalPoint: '50% 32%',
    mobileFocalPoint: '50% 50%',
    ctas: [
      { label: 'Shop Now', to: '/collections/new' },
      { label: 'A Closer Look', to: '/lookbook' },
    ],
  },
  {
    image: '/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg',
    title: "I'm Over It — The Core Collection",
    description: 'The pieces that say it for you. Washed fleece and heavyweight jersey, puff-printed and finished with the OVER IT eye.',
    href: '/collections/over-it-core',
    focalPoint: '50% 52%',
    mobileFocalPoint: '38% 50%',
    ctas: [{ label: 'Shop Now', to: '/collections/over-it-core' }],
  },
  {
    image: '/images/overit-brand/built-from-nothing-tee-back.jpg',
    title: 'Built From Nothing',
    description: 'OVER IT × Plutónio. Graphic tees from the studio sessions — no shortcuts, nothing given.',
    href: '/products/built-from-nothing-tee-cream',
    focalPoint: '50% 40%',
    mobileFocalPoint: '55% 50%',
    ctas: [{ label: 'Shop Now', to: '/collections/tees' }],
  },
  {
    image: '/images/overit-brand/washed-leather-jacket-back.jpg',
    title: 'Washed Leather',
    description: 'Vegetable-tanned lambskin, washed and distressed by hand, with the message debossed across the back.',
    href: '/products/washed-leather-jacket-brown',
    focalPoint: '50% 38%',
    mobileFocalPoint: '62% 50%',
    ctas: [{ label: 'Shop Now', to: '/products/washed-leather-jacket-brown' }],
  },
]

const homeHero: KithHeroSlide = {
  image: '/images/overit-brand/ceramic-objects-interior.jpg',
  title: 'OVER IT Home: Objects & Books',
  description:
    'Hand-thrown ceramic lamps, sculptural vessels and cloth-bound photo books from OVER IT Publishing. Made in small batches in Portugal.',
  href: '/collections/home-objects',
  focalPoint: '50% 58%',
  mobileFocalPoint: '45% 50%',
  ctas: [{ label: 'Shop Now', to: '/collections/home-objects' }],
}

const knitHero: KithHeroSlide = {
  image: '/images/overit-brand/eye-knit-sweater-ecru.jpg',
  title: 'The Eye, In Wool',
  description: 'A chunky ecru intarsia knit, washed burgundy fleece and rugby stripes for the colder months.',
  href: '/collections/over-it-core',
  focalPoint: '50% 30%',
  mobileFocalPoint: '50% 50%',
  ctas: [
    { label: 'Shop Now', to: '/collections/over-it-core' },
    { label: 'A Closer Look', to: '/lookbook' },
  ],
}

const technicalHero: KithHeroSlide = {
  image: '/images/hero/technical-outerwear.jpg',
  mobileImage: '/images/hero/technical-outerwear-mobile.jpg',
  title: 'OVER IT Technical Outerwear',
  description: 'Seam-sealed shells, insulated parkas and weatherproof layers engineered for altitude and asphalt alike.',
  href: '/collections/technical-outerwear',
  ctas: [{ label: 'Shop Now', to: '/collections/technical-outerwear' }],
}

/** Core carousel leads with fleece, knit, leather and denim (the tees already lead New Arrivals). */
const core = productsIn('over-it-core')
const coreEdit = [...core.filter((p) => p.category !== 'tees'), ...core.filter((p) => p.category === 'tees')].slice(0, 12)

const looks = [
  { image: '/images/overit-brand/eye-box-tee-cream.jpg', to: '/products/eye-box-logo-tee-cream', label: 'Shop the look: Eye Box Logo Tee', position: '50% 50%' },
  { image: '/images/overit-brand/im-over-it-tee-black-back.jpg', to: '/products/im-over-it-heavyweight-tee-black', label: "Shop the look: I'm Over It Heavyweight Tee", position: '45% 50%' },
  { image: '/images/overit-brand/over-it-tee-green.jpg', to: '/products/over-it-wavy-tee-green', label: 'Shop the look: OVER IT Wavy Tee', position: '62% 50%' },
  { image: '/images/overit-brand/im-over-it-repeat-tee-white.jpg', to: '/products/im-over-it-repeat-tee-white', label: "Shop the look: I'm Over It Repeat Tee", position: '50% 50%' },
]

/** Kith "shop the look" row: four 3:4 portraits, 18px gaps, 24px gutters, round bag button, no text. */
function ShopTheLookRow() {
  return (
    <section aria-label="Shop the look" className="px-[18px] lg:px-6 pt-[30px] pb-[60px]">
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-[18px]">
        {looks.map((l) => (
          <li key={l.image}>
            <Link to={l.to} aria-label={l.label} className="group relative block aspect-[3/4] overflow-hidden bg-tile">
              <img src={l.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: l.position }} className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" />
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
      <ProductRail variant="kith" title="New Arrivals" products={brandApparel.slice(0, 12)} shopAllHref="/collections/new" renderCard={renderCard} />

      <KithHeroCarousel slides={[homeHero]} />
      <ProductRail variant="kith" title="Home, Objects & Books" products={byNewest(productsIn('home-objects')).slice(0, 12)} shopAllHref="/collections/home-objects" renderCard={renderCard} />

      <KithHeroCarousel slides={[knitHero]} />
      <ProductRail variant="kith" title="The Core Collection" products={coreEdit} shopAllHref="/collections/over-it-core" renderCard={renderCard} />

      <ShopTheLookRow />

      <KithHeroCarousel slides={[technicalHero]} />
      <ProductRail variant="kith" title="Technical Outerwear" products={productsIn('technical-outerwear').filter((p) => !p.tags.includes('over-it-core')).slice(0, 12)} shopAllHref="/collections/technical-outerwear" renderCard={renderCard} />
    </>
  )
}
