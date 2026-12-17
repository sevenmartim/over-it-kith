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
  return (
    <nav className="nw-watchnav" aria-label="Watch">
      <div className="nw-watchnav__inner">
        <ul className="nw-watchnav__tabs">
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
