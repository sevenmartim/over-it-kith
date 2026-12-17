import { useCallback, useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { FONT_HREF } from './assets'
import SearchOverlay from './components/SearchOverlay'
import SubNav from './components/SubNav'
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

/** Injects the Jost (futura-pt stand-in) stylesheet once. Only .nowness-root uses it. */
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

/**
 * The store <Layout/> already scrolls to top whenever the page changes, so here we only handle
 * #hash targets (offset under the fixed header + sub-nav via CSS scroll-margin) and in-page
 * query changes (e.g. ?tag= on Topics, ?list= on a film) that keep the same pathname.
 */
function useScrollManagement() {
  const { search, hash, pathname } = useLocation()
  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.slice(1))
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
    return () => window.clearTimeout(t)
  }, [pathname, hash])
  useEffect(() => {
    if (!hash && search) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])
}

/** OVER IT Watch — the editorial video platform, rendered inside the store <Layout/> at /watch/*. */
export default function NownessApp() {
  const location = useLocation()
  const [searchOpen, setSearchOpen] = useState(false)

  useNownessFont()
  useScrollManagement()

  // Close the film search on navigation.
  useEffect(() => setSearchOpen(false), [location.pathname, location.search, location.hash])

  const closeSearch = useCallback(() => setSearchOpen(false), [])
  const shell = useMemo<NownessShell>(() => ({ openSearch: () => setSearchOpen(true) }), [])

  return (
    <NownessContext.Provider value={shell}>
      <div className="nowness-root">
        <SubNav />
        <div className="nw-main">
          <Routes>
            <Route index element={<Home />} />
            <Route path="film" element={<Navigate to={NW.film(filmsByDate[0].slug)} replace />} />
            <Route path="film/:slug" element={<FilmPage />} />
            <Route path="series" element={<SeriesIndex />} />
            <Route path="series/:slug" element={<SeriesPage />} />
            <Route path="topics" element={<TopicsIndex />} />
            <Route path="topics/:topic" element={<TopicPage />} />
            <Route path="playlists" element={<PlaylistsPage />} />
            <Route path="playlists/:slug" element={<PlaylistPage />} />
            <Route path="picks" element={<PicksPage />} />
            <Route path=":slug" element={<FilmRedirect />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <SearchOverlay open={searchOpen} onClose={closeSearch} />
      </div>
    </NownessContext.Provider>
  )
}

/** Short /watch/:slug URLs → /watch/film/:slug (query/hash kept); anything else is a 404. */
function FilmRedirect() {
  const { slug = '' } = useParams()
  const { search, hash } = useLocation()
  return filmBySlug(slug) ? <Navigate to={`${NW.film(slug)}${search}${hash}`} replace /> : <NotFound />
}
