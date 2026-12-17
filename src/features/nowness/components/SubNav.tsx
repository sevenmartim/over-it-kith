import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { NW, useNowness } from '../context'
import { IconSearch } from './Icons'

/**
 * Editorial sub-navigation strip rendered directly under the main OVER IT header on every /watch/* page.
 * Global navigation, cart, account and the store search stay in the store header; this strip only
 * switches between the Watch sections and opens the in-feature film search.
 */
const TABS: { label: string; to: string; match: (p: string) => boolean }[] = [
  { label: 'Watch', to: NW.home, match: (p) => p === NW.home || p === `${NW.home}/` || p.startsWith(`${NW.home}/film`) },
  { label: 'Series', to: NW.seriesIndex, match: (p) => p.startsWith(NW.seriesIndex) },
  { label: 'Topics', to: NW.topicsIndex, match: (p) => p.startsWith(NW.topicsIndex) },
  { label: 'Playlists', to: NW.playlists, match: (p) => p.startsWith(NW.playlists) },
  { label: 'Picks', to: NW.picks, match: (p) => p.startsWith(NW.picks) },
]

export default function SubNav() {
  const { pathname } = useLocation()
  const { openSearch } = useNowness()
  const tabsRef = useRef<HTMLUListElement>(null)
  const [hasMore, setHasMore] = useState(false)

  // Only relevant on very narrow screens (<360px) where the tabs can't all fit: show a right-edge
  // fade while tabs are hidden, and keep the active tab scrolled into view within the strip.
  useEffect(() => {
    const el = tabsRef.current
    if (!el) return
    const update = () => setHasMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    const el = tabsRef.current
    const active = el?.querySelector<HTMLElement>('.nw-watchnav__tab.is-active')
    if (!el || !active) return
    // Equivalent of scrollIntoView({ inline: 'nearest' }) scoped to the strip, so the page itself never scrolls.
    const c = el.getBoundingClientRect()
    const a = active.getBoundingClientRect()
    if (a.right > c.right) el.scrollLeft += a.right - c.right
    else if (a.left < c.left) el.scrollLeft -= c.left - a.left
  }, [pathname])

  return (
    <nav className="nw-watchnav" aria-label="Watch">
      <div className="nw-watchnav__inner">
        <ul ref={tabsRef} className={`nw-watchnav__tabs${hasMore ? ' has-more' : ''}`}>
          {TABS.map((t) => {
            const active = t.match(pathname)
            return (
              <li key={t.label}>
                <NavLink to={t.to} end className={`nw-watchnav__tab${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined}>
                  {t.label}
                </NavLink>
              </li>
            )
          })}
        </ul>
        <button type="button" className="nw-watchnav__search" onClick={openSearch} aria-label="Search films">
          <IconSearch size={16} />
          <span className="nw-watchnav__search-label">Search films</span>
        </button>
      </div>
    </nav>
  )
}
