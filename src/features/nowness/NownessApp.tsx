import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { FONT_HREF } from './assets'
import Footer from './components/Footer'
import Masthead from './components/Masthead'
import MenuDrawer from './components/MenuDrawer'
import Newsletter from './components/Newsletter'
import SearchOverlay from './components/SearchOverlay'
import { NownessContext, NW, type NownessShell } from './context'
import { filmBySlug, filmsByDate } from './data'
import FilmPage from './pages/FilmPage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PicksPage from './pages/PicksPage'
import PlaylistPage from './pages/PlaylistPage'
import PlaylistsPage from './pages/PlaylistsPage'
import SeriesIndex from './pages/SeriesIndex'
import SeriesPage from './pages/SeriesPage'
import TopicPage from './pages/TopicPage'
import TopicsIndex from './pages/TopicsIndex'
import './nowness.css'

/** Injects the Jost (futura-pt stand-in) stylesheet once. */
function useNownessFont() {
  useEffect(() => {
    if (document.querySelector('link[data-nowness-font]')) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONT_HREF
    link.dataset.nownessFont = ''
    document.head.appendChild(link)
  }, [])
}

/** Scroll to top on every route change, or to #hash targets (offset by the sticky masthead via CSS scroll-margin). */
function useScrollManagement() {
  const { pathname, search, hash } = useLocation()
  useLayoutEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
      return () => window.clearTimeout(t)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, search, hash])
}

export default function NownessApp() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useNownessFont()
  useScrollManagement()

  // Close overlays on navigation.
  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.search, location.hash])

  // "/" opens search (ignored while typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      e.preventDefault()
      setMenuOpen(false)
      setSearchOpen(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closeSearch = useCallback(() => setSearchOpen(false), [])
  const shell = useMemo<NownessShell>(
    () => ({
      openSearch: () => {
        setMenuOpen(false)
        setSearchOpen(true)
      },
      openMenu: () => setMenuOpen(true),
      closeMenu: () => setMenuOpen(false),
    }),
    [],
  )

  return (
    <NownessContext.Provider value={shell}>
      <div className="nowness-root">
        <a href="#nw-main" className="nw-skip">Skip to content</a>
        <Masthead menuOpen={menuOpen} />
        <MenuDrawer open={menuOpen} />
        <main id="nw-main" className="nw-main" tabIndex={-1}>
          <Routes>
            <Route index element={<Home />} />
            <Route path="watch" element={<Navigate to={NW.film(filmsByDate[0].slug)} replace />} />
            <Route path="watch/:slug" element={<FilmPage />} />
            <Route path=":slug" element={<FilmRedirect />} />
            <Route path="series" element={<SeriesIndex />} />
            <Route path="series/:slug" element={<SeriesPage />} />
            <Route path="topics" element={<TopicsIndex />} />
            <Route path="topics/:topic" element={<TopicPage />} />
            <Route path="playlists" element={<PlaylistsPage />} />
            <Route path="playlists/:slug" element={<PlaylistPage />} />
            <Route path="picks" element={<PicksPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Newsletter />
        <Footer />
        <SearchOverlay open={searchOpen} onClose={closeSearch} />
      </div>
    </NownessContext.Provider>
  )
}

/** Short /films/:slug URLs (nowness.com-style) → /films/watch/:slug; anything else is a 404. */
function FilmRedirect() {
  const { slug = '' } = useParams()
  return filmBySlug(slug) ? <Navigate to={NW.film(slug)} replace /> : <NotFound />
}
