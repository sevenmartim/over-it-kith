import { Suspense, lazy, useEffect, useRef } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation, useNavigationType, useParams } from 'react-router-dom'
import { useStore } from './context/StoreContext'
import { A11yGlobalStyles, Main, NoIndexSeo, RouteAnnouncer, Seo, SkipLink } from './features/a11y'
import { articleBySlug } from './features/lookbook/data'
import { getStore } from './features/stores/data'
import { accountActions } from './features/account/account'
import type { PlacedOrder } from './features/checkout/CheckoutFlow'
import EnhancedCartDrawer from './features/checkout/EnhancedCartDrawer'
import KithFooter from './features/footer/KithFooter'
import ConnectedKithHeader from './features/header/ConnectedKithHeader'
import MobileUX from './features/mobile/MobileUX'
import { PageTransition, StoreToastBridge } from './features/motion'
import {
  LazyAccount,
  LazyCatalog,
  LazyCollection,
  LazyHome,
  LazyHospitality,
  LazyInfoPage,
  LazyJournal,
  LazyJournalArticle,
  LazyLookbook,
  LazyNotFound,
  LazyProduct,
  LazyReleases,
  LazyStoreDetail,
  LazyStores,
  RouteFallback,
  lazyWithPreload,
  preloadRoutesWhenIdle,
} from './features/perf'
import type { CatalogSectionId } from './features/catalog/catalog'
import { assetUrl } from './utils/assetUrl'

// Overlays that are closed on first paint load on demand.
const LazySearchOverlay = lazyWithPreload(() => import('./features/search/AdvancedSearchOverlay'))
const LazyCheckoutFlow = lazyWithPreload(() => import('./features/checkout/CheckoutFlow'))
// OVER IT Watch — editorial video platform, rendered inside the store Layout at /watch/*, loaded on demand.
const LazyNownessApp = lazy(() => import('./features/nowness'))
// Investor relations (/investors) — institutional page, loaded on demand.
const LazyInvestors = lazy(() => import('./features/investors/InvestorsPage'))

/** Collection pages whose editorial hero sits flush under the header. */
/** Signed-in customers see simulated orders in /account?view=orders (no-op when signed out). */
function recordOrder(o: PlacedOrder) {
  accountActions.recordOrder({
    id: o.orderNumber,
    lines: o.lines.map((l) => ({ productId: l.productId, size: l.size, qty: l.qty, price: l.product.price })),
    shipping: o.totals.shipping ?? undefined,
    shippingMethod: o.shipping.label,
    shipTo: [o.address.address, o.address.city, o.address.country].filter(Boolean).join(', '),
    payment: o.payment.method === 'paypal' ? 'PayPal' : `${o.payment.brand ?? 'Card'} •••• ${o.payment.last4 ?? ''}`.trim(),
  })
}

const FULL_BLEED = /^\/(lookbook|stores|hospitality|investors\/?|collections\/(winter-2026|atelier-essentials|technical-outerwear|womens-winter-2026))$/

/**
 * A stable key per "page". PDP colourway swaps `replace` one /products/* URL with another; those
 * keep the same key so the page isn't re-mounted, scrolled to top or re-announced.
 */
function usePageKey(pathname: string): string {
  const navType = useNavigationType()
  const ref = useRef(pathname)
  const prev = useRef(pathname)
  if (prev.current !== pathname) {
    const variantSwap = navType === 'REPLACE' && prev.current.startsWith('/products/') && pathname.startsWith('/products/')
    if (!variantSwap) ref.current = pathname
    prev.current = pathname
  }
  return ref.current
}

function Layout() {
  const { pathname } = useLocation()
  const { overlay, openOverlay, closeOverlay, currency, setCurrency } = useStore()
  const openRef = useRef(openOverlay)
  openRef.current = openOverlay
  const pageKey = usePageKey(pathname)
  const isHome = pathname === '/'
  const fullBleed = isHome || FULL_BLEED.test(pathname)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    closeOverlay()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageKey])

  useEffect(() => preloadRoutesWhenIdle(['/collections/all', '/products/_']), [])

  // Global "/" shortcut opens search (ignored while typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      e.preventDefault()
      void LazySearchOverlay.preload()
      openRef.current('search')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const fallback = pathname.startsWith('/products/') ? 'product' : pathname.startsWith('/pages/') ? 'page' : 'grid'

  return (
    <>
      <A11yGlobalStyles />
      <MobileUX />
      <SkipLink />
      <ConnectedKithHeader />
      <Main className={isHome ? '' : fullBleed ? 'pt-16' : 'pt-16 min-h-[60vh]'}>
        <PageTransition variant="fade" transitionKey={pageKey}>
          <Suspense fallback={<RouteFallback variant={fallback} />}>
            <Outlet />
          </Suspense>
        </PageTransition>
      </Main>
      <KithFooter currency={currency} onCurrencyChange={setCurrency} />
      <EnhancedCartDrawer />
      {overlay === 'search' ? (
        <Suspense fallback={null}>
          <LazySearchOverlay open onClose={closeOverlay} />
        </Suspense>
      ) : null}
      {overlay === 'checkout' ? (
        <Suspense fallback={null}>
          <LazyCheckoutFlow open onComplete={recordOrder} />
        </Suspense>
      ) : null}
      <StoreToastBridge />
      <RouteAnnouncer routeKey={pageKey} />
    </>
  )
}

function JournalArticleRoute() {
  const { slug = '' } = useParams()
  const a = articleBySlug(slug)
  return (
    <>
      {a ? <Seo title={a.title} description={a.dek} image={a.cover} type="article" /> : <NoIndexSeo title="Story not found" />}
      <LazyJournalArticle />
    </>
  )
}

function StoreDetailRoute() {
  const { slug = '' } = useParams()
  const st = getStore(slug)
  return (
    <>
      {st ? <Seo title={st.name} description={`${st.name} — ${st.address.join(', ')}. Opening hours, services and directions.`} image={st.image} /> : null}
      <LazyStoreDetail />
    </>
  )
}

function InfoRoute() {
  const { currency } = useStore()
  return <LazyInfoPage currency={currency} />
}

function CatalogRoute() {
  const { section } = useParams()
  return (
    <>
      <Seo title="The Catalog" description="The complete OVER IT catalog: tees, hoodies, knitwear, shirting, leather, denim, accessories, objects and books." />
      <LazyCatalog key={section ?? 'all'} initialSection={(section as CatalogSectionId | undefined) ?? 'all'} />
    </>
  )
}

/**
 * Legacy /nowness/* and /films/* URLs → /watch equivalent (subpath, query and hash preserved).
 * The old player path …/watch/:slug became /watch/film/:slug; bare …/:slug film links resolve via /watch/:slug.
 */
function RedirectLegacyWatch() {
  const { pathname, search, hash } = useLocation()
  let rest = pathname
    .replace(/^\/(nowness|films)\/?/, '')
    .replace(/\/+$/, '')
    // Picks films were renamed from nowness-picks* to over-it-picks*; keep old bookmarks working.
    .replace(/nowness-picks/g, 'over-it-picks')
  if (rest === 'watch' || rest.startsWith('watch/')) rest = rest.replace(/^watch/, 'film')
  return <Navigate to={`/watch${rest ? `/${rest}` : ''}${search}${hash}`} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="nowness/*" element={<RedirectLegacyWatch />} />
      <Route path="films/*" element={<RedirectLegacyWatch />} />
      <Route element={<Layout />}>
        <Route path="watch/*" element={<LazyNownessApp />} />
        <Route index element={<LazyHome />} />
        <Route path="collections/lookbook" element={<Navigate to="/lookbook" replace />} />
        <Route path="collections/:slug" element={<LazyCollection />} />
        <Route path="collections" element={<LazyCollection slug="all" />} />
        <Route path="catalog" element={<CatalogRoute />} />
        <Route path="catalog/:section" element={<CatalogRoute />} />
        <Route path="products/:slug" element={<LazyProduct />} />
        <Route path="lookbook" element={<><Seo title="Winter 2026 Lookbook" description="I'm Over It — sixteen looks from OVER IT Winter 2026, shot in-house. Shop every piece from the lookbook." image={assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg')} /><LazyLookbook /></>} />
        <Route path="journal" element={<><Seo title="Journal" description="Stories, interviews and campaign notes from the OVER IT studio." image={assetUrl('/images/overit-brand/book-open-coffee-table.jpg')} /><LazyJournal /></>} />
        <Route path="journal/:slug" element={<JournalArticleRoute />} />
        <Route path="account" element={<><NoIndexSeo title="Account" /><LazyAccount /></>} />
        <Route path="stores" element={<><Seo title="Stores" description="OVER IT flagship stores in Lisbon, Porto, Paris, London, New York and Tokyo — hours, services and directions." image={assetUrl('/images/overit-brand/burgundy-stack-lamp-interior.jpg')} /><LazyStores /></>} />
        <Route path="stores/:slug" element={<StoreDetailRoute />} />
        <Route path="hospitality" element={<><Seo title="OVER IT Gallery" description="Rotating exhibitions, sculptural objects, and photography monographs curated in-house. Visit our gallery spaces in Lisbon and Porto." image={assetUrl('/images/nowness/oi-im-over-it-black-tee-gallery.jpg')} /><LazyHospitality /></>} />
        <Route path="investors" element={<><Seo title="Investors" description="OVER IT investor relations: key figures, strategy, business model, financial highlights, roadmap and the Seed round." image={assetUrl('/images/investors/investors-hero-cover.jpg')} /><LazyInvestors /></>} />
        <Route path="releases" element={<><Seo title="Release Calendar" description="Upcoming OVER IT drops with countdowns and Notify Me alerts, plus the archive of past releases." /><LazyReleases /></>} />
        <Route path="pages/stores" element={<Navigate to="/stores" replace />} />
        <Route path="pages/:slug" element={<InfoRoute />} />
        <Route path="*" element={<LazyNotFound />} />
      </Route>
    </Routes>
  )
}
