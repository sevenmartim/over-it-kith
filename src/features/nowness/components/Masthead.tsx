import { Link, NavLink } from 'react-router-dom'
import { NW, useNowness } from '../context'
import { filmsByDate } from '../data'
import { useQueue } from '../state'
import { EyeMark } from './EyeMark'
import { IconAccount, IconArrowLeft, IconClose, IconMenu, IconPlay, IconSearch } from './Icons'

export function Wordmark() {
  return (
    <Link to={NW.home} className="nw-wordmark" aria-label="NOWNESS × OVER IT — home">
      <EyeMark className="nw-wordmark__eye" />
      <span className="nw-wordmark__text">
        <span className="nw-wordmark__main">NOWNESS</span>
        <span className="nw-wordmark__x" aria-hidden="true">
          × OVER IT
        </span>
      </span>
    </Link>
  )
}

const navClass = ({ isActive }: { isActive: boolean }) => `nw-mast__link${isActive ? ' is-active' : ''}`

export default function Masthead({ menuOpen }: { menuOpen: boolean }) {
  const { openSearch, openMenu, closeMenu } = useNowness()
  const { list: queue } = useQueue()
  const watchTarget = NW.film(queue[0] ?? filmsByDate[0].slug)

  return (
    <header className="nw-mast" role="banner">
      <div className="nw-mast__inner">
        <div className="nw-mast__left">
          <button
            type="button"
            className={`nw-icon-btn nw-mast__burger${menuOpen ? ' is-open' : ''}`}
            onClick={menuOpen ? closeMenu : openMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="nw-drawer"
          >
            {menuOpen ? <IconClose size={22} /> : <IconMenu size={26} />}
          </button>
          <Wordmark />
        </div>

        <nav className="nw-mast__right" aria-label="NOWNESS">
          <Link to="/" className="nw-mast__store">
            <IconArrowLeft size={12} />
            <EyeMark className="nw-store-eye" decorative />
            OVER IT Store
          </Link>
          <div className="nw-mast__links">
            <Link to={`${NW.home}#latest`} className="nw-mast__link">
              Watch
            </Link>
            <NavLink to={NW.seriesIndex} className={navClass}>
              Series
            </NavLink>
            <NavLink to={NW.topicsIndex} className={navClass}>
              Topics
            </NavLink>
            <NavLink to={NW.playlists} className={navClass}>
              Playlists
            </NavLink>
            <NavLink to={NW.picks} className={navClass}>
              Picks
            </NavLink>
          </div>
          <div className="nw-mast__icons">
            <button type="button" className="nw-icon-btn" onClick={openSearch} aria-label="Search (press /)">
              <IconSearch size={26} />
            </button>
            <Link to={watchTarget} className="nw-icon-btn" aria-label={queue.length ? `Play your queue (${queue.length})` : 'Watch the latest film'}>
              <IconPlay size={26} />
              {queue.length ? <span className="nw-mast__count">{queue.length}</span> : null}
            </Link>
            <Link to={`${NW.playlists}#my-nowness`} className="nw-icon-btn" aria-label="My NOWNESS — queue and saved films">
              <IconAccount size={28} />
            </Link>
            <button
              type="button"
              className="nw-icon-btn nw-mast__burger-m"
              onClick={menuOpen ? closeMenu : openMenu}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="nw-drawer"
            >
              {menuOpen ? <IconClose size={24} /> : <IconMenu size={28} />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
