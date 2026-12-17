import { Link } from 'react-router-dom'
import { NW, useNowness } from '../context'
import { EyeMark } from './EyeMark'
import { IconInstagram, IconTikTok, IconYouTube } from './Icons'

export default function Footer() {
  const { openSearch } = useNowness()
  return (
    <footer className="nw-footer">
      <Link to="/" className="nw-footer__eye" aria-label="OVER IT Store">
        <EyeMark decorative />
      </Link>
      <div className="nw-footer__social">
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><IconInstagram size={30} /></a>
        <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok"><IconTikTok size={30} /></a>
        <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><IconYouTube size={32} /></a>
      </div>
      <nav className="nw-footer__links" aria-label="Footer">
        <Link to="/pages/about">About Us</Link>
        <Link to="/pages/contact">Contact</Link>
        <button type="button" onClick={openSearch}>Search</button>
        <Link to={`${NW.home}#latest`}>RSS</Link>
        <Link to="/">OVER IT Store</Link>
      </nav>
      <div className="nw-footer__legal">
        <span>© 2026 NOWNESS × OVER IT</span>
        <span>© 2026 OVER IT Studio, Lda. All Rights Reserved.</span>
        <span>Lisboa · Reg. PT 514 220 819</span>
      </div>
    </footer>
  )
}
