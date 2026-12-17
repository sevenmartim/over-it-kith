import { Link } from 'react-router-dom'
import { BagLineIcon } from '../components/Icons'
import AmbientVideo from '../components/AmbientVideo'
import ProductCard from '../components/ProductCard'
import { productsIn } from '../data/collections'
import { overitClips } from '../data/overitVideos'
import { organicOrder } from '../data/merchandising'
import { isListingPrimary, products, type Product } from '../data/products'
import { HomeSeo } from '../features/a11y'
import ProductRail from '../features/carousel/ProductRail'
import KithHeroCarousel, { type KithHeroSlide } from '../features/hero/KithHeroCarousel'
import { useHeroPreload } from '../features/perf'
import HomeWatchShowcase from '../features/watch/HomeWatchShowcase'
import { assetUrl } from '../utils/assetUrl'

/*
 * Kith homepage cadence — nothing else: [hero] → [carousel] → [hero] → [carousel] … → footer.
 * Every image below is a real file under /public/images.
 */

const byNewest = (list: Product[]) => [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
const renderCard = (p: Product, i: number) => <ProductCard product={p} priority={i < 5} />

/**
 * New Arrivals: every new apparel + accessories piece (pilot Winter 2026 + signature brand), one card
 * per piece, in the organic merchandising order — pilot pieces lead in number, mixed with brand.
 * Home, books and the archive never appear on homepage rails.
 */
const isShopRail = (p: Product) => p.category !== 'home' && p.category !== 'books' && !p.tags.includes('archive') && isListingPrimary(p)
const newArrivals = organicOrder(products.filter((p) => isShopRail(p) && p.tags.includes('new'))).slice(0, 16)

/** Winter 2026: 16 more pilot pieces that are not already in the New Arrivals rail. */
const inNewArrivals = new Set(newArrivals.map((p) => p.id))
const winterCollection = organicOrder(products.filter((p) => isShopRail(p) && p.tags.includes('pilot') && !inNewArrivals.has(p.id))).slice(0, 16)

/*
 * Brand photography is 1024×1024. Focal points keep faces / back prints in frame for the 2:1 desktop
 * crop (shows the middle 50% of the height) and the 3:5 mobile crop (shows 60% of the width).
 */
const openingSlides: KithHeroSlide[] = [
  {
    image: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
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
    image: assetUrl('/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg'),
    title: "I'm Over It — The Core Collection",
    description: 'The pieces that say it for you. Washed fleece and heavyweight jersey, puff-printed and finished with the OVER IT eye.',
    href: '/collections/over-it-core',
    focalPoint: '50% 52%',
    mobileFocalPoint: '38% 50%',
    ctas: [{ label: 'Shop Now', to: '/collections/over-it-core' }],
  },
  {
    image: assetUrl('/images/overit-brand/built-from-nothing-tee-back.jpg'),
    title: 'Built From Nothing',
    description: 'OVER IT × Plutónio. Graphic tees from the studio sessions — no shortcuts, nothing given.',
    href: '/products/built-from-nothing-tee-cream',
    focalPoint: '50% 40%',
    mobileFocalPoint: '55% 50%',
    ctas: [{ label: 'Shop Now', to: '/collections/tees' }],
  },
  {
    image: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'),
    title: 'Washed Leather',
    description: 'Vegetable-tanned lambskin, washed and distressed by hand, with the message debossed across the back.',
    href: '/products/washed-leather-jacket-brown',
    focalPoint: '50% 38%',
    mobileFocalPoint: '62% 50%',
    ctas: [{ label: 'Shop Now', to: '/products/washed-leather-jacket-brown' }],
  },
]

const homeHero: KithHeroSlide = {
  image: assetUrl('/images/overit-brand/ceramic-objects-interior.jpg'),
  title: 'OVER IT Home: Objects & Books',
  description:
    'Hand-thrown ceramic lamps, sculptural vessels and cloth-bound photo books from OVER IT Publishing. Made in small batches in Portugal.',
  href: '/collections/home-objects',
  focalPoint: '50% 58%',
  mobileFocalPoint: '45% 50%',
  ctas: [{ label: 'Shop Now', to: '/collections/home-objects' }],
}

const knitHero: KithHeroSlide = {
  image: assetUrl('/images/overit-brand/eye-knit-sweater-ecru.jpg'),
  title: 'The Eye, In Wool',
  description: 'A chunky ecru intarsia knit, washed burgundy fleece and rugby stripes for the colder months.',
  href: '/collections/over-it-core',
  focalPoint: '50% 30%',
  mobileFocalPoint: '50% 50%',
  ctas: [
    { label: 'Shop Now', to: '/collections/over-it-core' },
    { label: 'A Closer Look', to: '/lookbook' },
  ],
  badge: { label: 'Watch the Film →', to: '/watch/film/define-beauty-the-eye', ariaLabel: 'Watch the film: Define Beauty — The Eye' },
}

const technicalHero: KithHeroSlide = {
  image: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'),
  mobileImage: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'),
  title: 'OVER IT Technical Outerwear',
  description: 'Washed leather and cold-weather layers, built to be worn in and handed down.',
  href: '/collections/technical-outerwear',
  ctas: [{ label: 'Shop Now', to: '/collections/technical-outerwear' }],
}

/** Core carousel leads with fleece, knit, leather and denim (the tees already lead New Arrivals). */
const core = productsIn('over-it-core')
const coreEdit = [...core.filter((p) => p.category !== 'tees'), ...core.filter((p) => p.category === 'tees')].slice(0, 12)

const looks = [
  { image: assetUrl('/images/overit-brand/eye-box-tee-cream.jpg'), to: '/products/eye-box-logo-tee-cream', label: 'Shop the look: Eye Box Logo Tee', position: '50% 50%' },
  { image: assetUrl('/images/overit-brand/im-over-it-tee-black-back.jpg'), to: '/products/im-over-it-heavyweight-tee-black', label: "Shop the look: I'm Over It Heavyweight Tee", position: '45% 50%' },
  { image: assetUrl('/images/overit-brand/over-it-tee-green.jpg'), to: '/products/over-it-wavy-tee-green', label: 'Shop the look: OVER IT Wavy Tee', position: '62% 50%' },
  { image: assetUrl('/images/overit-brand/im-over-it-repeat-tee-white.jpg'), to: '/products/im-over-it-repeat-tee-white', label: "Shop the look: I'm Over It Repeat Tee", position: '50% 50%' },
]

/** Kith "shop the look" row: four 3:4 portraits, 18px gaps, 24px gutters, round bag button, no text. */
function ShopTheLookRow() {
  return (
    <section aria-label="Shop the look" className="px-[18px] lg:px-6 pt-[30px] pb-[60px]">
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-[18px]">
        {looks.map((l) => (
          <li key={l.image}>
            <Link to={l.to} aria-label={l.label} className="group relative block aspect-[3/4] overflow-hidden bg-tile">
              <img src={assetUrl(l.image)} alt="" loading="lazy" decoding="async" style={{ objectPosition: l.position }} className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" />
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

/** A quiet motion moment in the lower half: two small, silent landscape frames with a micro caption. */
const motionPair = [overitClips['clip-03'], overitClips['clip-01']]

function MotionPair() {
  return (
    <section aria-label="OVER IT in motion" className="px-[18px] lg:px-6 pb-[60px]">
      <ul className="mx-auto grid max-w-[1120px] grid-cols-2 gap-[18px]">
        {motionPair.map((c) => (
          <li key={c.id} className="relative aspect-[16/9] overflow-hidden bg-tile">
            <AmbientVideo clip={c} label={c.description} className="absolute inset-0 h-full w-full" />
          </li>
        ))}
      </ul>
      <p className="micro text-muted mx-auto mt-3 max-w-[1120px]">OVER IT Essentials — In Motion</p>
    </section>
  )
}

export default function Home() {
  useHeroPreload(openingSlides[0].image, openingSlides[0].mobileImage)

  return (
    <>
      <HomeSeo />

      <KithHeroCarousel slides={openingSlides} headingLevel="h1" priority label="Featured campaigns" />
      <ProductRail variant="kith" title="New Arrivals" products={newArrivals} shopAllHref="/collections/new" renderCard={renderCard} />
      <ProductRail variant="kith" title="Winter 2026: The New Collection" products={winterCollection} shopAllHref="/collections/new" renderCard={renderCard} />

      <HomeWatchShowcase />

      <KithHeroCarousel slides={[homeHero]} />
      <ProductRail variant="kith" title="Home, Objects & Books" products={byNewest(productsIn('home-objects')).slice(0, 12)} shopAllHref="/collections/home-objects" renderCard={renderCard} />

      <KithHeroCarousel slides={[knitHero]} />
      <ProductRail variant="kith" title="The Core Collection" products={coreEdit} shopAllHref="/collections/over-it-core" renderCard={renderCard} />

      <ShopTheLookRow />
      <MotionPair />

      <KithHeroCarousel slides={[technicalHero]} />
      <ProductRail variant="kith" title="Technical Outerwear" products={productsIn('technical-outerwear').filter((p) => !p.tags.includes('over-it-core')).slice(0, 12)} shopAllHref="/collections/technical-outerwear" renderCard={renderCard} />
    </>
  )
}
