import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { NW, useNowness } from '../context'
import { topics } from '../data'
import { IconArrowLeft, IconInstagram, IconTikTok, IconYouTube } from './Icons'
import { EyeMark } from './EyeMark'

export default function MenuDrawer({ open }: { open: boolean }) {
  const { closeMenu } = useNowness()
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu()
    window.addEventListener('keydown', onKey)
    panel.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true })
    return () => window.removeEventListener('keydown', onKey)
  }, [open, closeMenu])

  return (
    <>
      <div className={`nw-drawer-scrim${open ? ' is-open' : ''}`} onClick={closeMenu} aria-hidden="true" />
      <div id="nw-drawer" ref={panel} className={`nw-drawer${open ? ' is-open' : ''}`} inert={!open} aria-label="Menu" role="dialog" aria-modal="false">
        <nav className="nw-drawer__inner" onClick={(e) => (e.target as HTMLElement).closest('a') && closeMenu()}>
          <ul className="nw-drawer__main">
            <li><Link to={NW.seriesIndex}>Series</Link></li>
            <li><Link to={NW.topicsIndex}>Topics</Link></li>
            <li><Link to={NW.playlists}>Playlists</Link></li>
            <li><Link to={NW.picks}>OVER IT Picks</Link></li>
          </ul>
          <ul className="nw-drawer__cats">
            {topics.map((t) => (
              <li key={t.slug}>
                <Link to={NW.topic(t.slug)}>{t.title}</Link>
              </li>
            ))}
          </ul>
          <ul className="nw-drawer__about">
            <li><Link to="/pages/about">About us</Link></li>
            <li><Link to="/pages/contact">Connect with OVER IT</Link></li>
            <li><Link to={`${NW.playlists}#contributors`}>Contributors</Link></li>
          </ul>
          <div className="nw-drawer__sites">
            <span>Sites</span>
            <Link to="/stores/lisbon">Lisboa</Link>
            <span aria-hidden="true">·</span>
            <Link to="/stores/london">London</Link>
            <span aria-hidden="true">·</span>
            <Link to="/stores/tokyo">Tokyo</Link>
          </div>
          <Link to="/" className="nw-drawer__store">
            <IconArrowLeft size={14} />
            <EyeMark className="nw-store-eye" decorative />
            Back to OVER IT Store
          </Link>
          <div className="nw-drawer__social">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><IconInstagram size={26} /></a>
            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok"><IconTikTok size={26} /></a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><IconYouTube size={28} /></a>
          </div>
        </nav>
      </div>
    </>
  )
}
