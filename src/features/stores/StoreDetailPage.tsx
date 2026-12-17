import { Link, useParams } from 'react-router-dom'
import { getStore, stores } from './data'
import { OpenBadge, StoreDetail } from './StoreParts'
import { assetUrl } from '../../utils/assetUrl'

export interface StoreDetailPageProps {
  /** Store slug. If omitted, read from the `:slug` route param. */
  slug?: string
  storesHref?: string
  hospitalityHref?: string
}

/** /stores/:slug — standalone page for a single flagship. */
export default function StoreDetailPage({ slug: slugProp, storesHref = '/stores', hospitalityHref = '/hospitality' }: StoreDetailPageProps) {
  const params = useParams()
  const slug = slugProp ?? params.slug ?? ''
  const store = getStore(slug)

  if (!store) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-20">
        <p className="micro text-muted">Stores</p>
        <h1 className="text-[28px] md:text-[36px] font-normal mt-3">Store not found.</h1>
        <Link to={storesHref} className="btn-black mt-8">
          View All Stores
        </Link>
      </div>
    )
  }

  const others = stores.filter((s) => s.slug !== store.slug)

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-10 pb-20">
      <nav aria-label="Breadcrumb" className="text-[11px] text-muted pt-6 pb-6">
        <Link to="/" className="hover:text-black">Home</Link> <span className="mx-1.5">/</span>{' '}
        <Link to={storesHref} className="hover:text-black">Stores</Link> <span className="mx-1.5">/</span>{' '}
        <span className="text-black">{store.city}</span>
      </nav>

      <StoreDetail store={store} as="h1" hospitalityHref={hospitalityHref} />

      <section className="mt-20 border-t border-hair pt-10" aria-labelledby="other-stores">
        <h2 id="other-stores" className="micro font-semibold mb-6">Other Flagships</h2>
        <ul className="grid grid-cols-2 md:grid-cols-5 gap-x-3 gap-y-8">
          {others.map((s) => (
            <li key={s.slug}>
              <Link to={`${storesHref}/${s.slug}`} className="group block">
                <div className="aspect-[4/5] bg-tile overflow-hidden">
                  <img src={assetUrl(s.image)} alt={s.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                </div>
                <p className="mt-3 text-[15px] font-semibold">{s.city}</p>
                <p className="text-[12px] text-muted">{s.neighborhood}</p>
                <OpenBadge hours={s.hours} timezone={s.timezone} comingSoon={s.status === 'coming-soon'} className="mt-2 text-[10px]" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
