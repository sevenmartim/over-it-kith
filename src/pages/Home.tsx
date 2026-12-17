import { Link } from 'react-router-dom'
import CampaignHero from '../components/CampaignHero'
import ProductCarousel from '../components/ProductCarousel'
import { campaigns } from '../config/brand'
import { productsIn } from '../data/collections'
import { products } from '../data/products'

const byNewest = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt))

const tiles = [
  { title: 'Mens', to: '/collections/mens', image: '/images/editorial/ed-02.jpg' },
  { title: 'Womens', to: '/collections/womens', image: '/images/editorial/ed-16.jpg' },
  { title: 'Kids', to: '/collections/kids', image: '/images/products/1503944583220-79d8926ad5e2.jpg' },
]

export default function Home() {
  const [winter, atelier, technical, womens] = campaigns
  return (
    <>
      <CampaignHero campaign={winter} priority />
      <ProductCarousel title="New Arrivals" viewAll="/collections/new" products={byNewest.slice(0, 8)} />
      <CampaignHero campaign={atelier} />
      <ProductCarousel title="Best Sellers" viewAll="/collections/best-sellers" products={productsIn('best-sellers').slice(0, 8)} />

      {/* Category triptych */}
      <section className="mx-auto max-w-[1440px] px-4 md:px-10 pb-12 md:pb-16" aria-label="Shop by department">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-5">
          {tiles.map((t) => (
            <Link key={t.title} to={t.to} className="group relative block aspect-[4/5] overflow-hidden bg-tile">
              <img src={t.image} alt={t.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-[22px] font-semibold">{t.title}</p>
                <p className="micro mt-2 underline underline-offset-4">Shop Now</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CampaignHero campaign={technical} />
      <ProductCarousel title="Technical Outerwear" viewAll="/collections/technical-outerwear" products={productsIn('technical-outerwear').slice(0, 8)} />
      <CampaignHero campaign={womens} />
      <ProductCarousel title="Womens" viewAll="/collections/womens" products={productsIn('womens-winter-2026').slice(0, 8)} />

      {/* Editorial statement */}
      <section className="border-t border-hair">
        <div className="mx-auto max-w-[900px] px-6 py-20 md:py-28 text-center">
          <p className="micro text-muted">The OVER IT Journal</p>
          <p className="mt-5 text-[22px] md:text-[32px] leading-[1.3] font-medium tracking-[-0.01em]">
            Made in small runs in Portugal. Designed to be worn hard, repaired, and passed on — long after the trend cycle has moved on.
          </p>
          <Link to="/pages/about" className="btn-outline mt-10">Our Story</Link>
        </div>
      </section>
    </>
  )
}
