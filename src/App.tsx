import { useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import AccountModal from './components/AccountModal'
import CartDrawer from './components/CartDrawer'
import Checkout from './components/Checkout'
import Footer from './components/Footer'
import Header from './components/Header'
import SearchOverlay from './components/SearchOverlay'
import { useStore } from './context/StoreContext'
import CollectionPage from './pages/Collection'
import Home from './pages/Home'
import InfoPageView from './pages/InfoPage'
import NotFound from './pages/NotFound'
import ProductPage from './pages/Product'

function Layout() {
  const { pathname } = useLocation()
  const { closeOverlay } = useStore()
  const isHome = pathname === '/'
  const fullBleed = isHome || pathname === '/collections/lookbook' || /^\/collections\/(winter-2026|atelier-essentials|technical-outerwear|womens-winter-2026)$/.test(pathname)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    closeOverlay()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 micro">Skip to content</a>
      <Header />
      <main id="main" className={isHome ? '' : fullBleed ? 'pt-[88px] md:pt-[96px]' : 'pt-[88px] md:pt-[96px] min-h-[60vh]'}>
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <AccountModal />
      <Checkout />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="collections/:slug" element={<CollectionPage />} />
        <Route path="collections" element={<CollectionPage />} />
        <Route path="products/:slug" element={<ProductPage />} />
        <Route path="pages/:slug" element={<InfoPageView />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
