import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { brand, navigation, type NavItem } from '../config/brand'
import { useStore } from '../context/StoreContext'
import { useScrolled } from '../hooks/useScrolled'
import BoxLogo from './BoxLogo'
import Drawer from './Drawer'
import { BagIcon, ChevronDown, MenuIcon, SearchIcon, UserIcon } from './Icons'

function AnnouncementBar() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = window.setInterval(() => setI((n) => (n + 1) % brand.announcement.length), 4500)
    return () => window.clearInterval(t)
  }, [])
  return (
    <div className="h-8 bg-black text-white flex items-center justify-center overflow-hidden">
      <p key={i} className="micro !text-[10px] animate-fade-in px-4 truncate" aria-live="polite">
        {brand.announcement[i]}
      </p>
    </div>
  )
}

function MegaMenu({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  return (
    <div className="absolute left-0 right-0 top-full bg-white text-black border-t border-b border-hair animate-slide-down shadow-[0_12px_24px_-16px_rgba(0,0,0,0.25)]">
      <div className="mx-auto max-w-[1440px] px-10 py-10 flex gap-16">
        <div className="flex gap-16 flex-1">
          {item.columns.map((col) => (
            <div key={col.title} className="min-w-[160px]">
              <p className="micro text-muted mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} onClick={onNavigate} className="text-[13px] link-underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {item.promo ? (
          <Link to={item.promo.to} onClick={onNavigate} className="group block w-[280px] shrink-0">
            <div className="aspect-[4/3] overflow-hidden bg-tile">
              <img src={item.promo.image} alt={item.promo.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <p className="micro mt-3">{item.promo.title}</p>
            <p className="micro text-muted mt-1 underline underline-offset-4">{item.promo.cta}</p>
          </Link>
        ) : null}
      </div>
    </div>
  )
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const { openOverlay, currency, setCurrency } = useStore()
  return (
    <Drawer open={open} onClose={onClose} side="left" label="Menu" title={<BoxLogo className="!text-[13px]" />} widthClass="w-[88vw] max-w-[400px]">
      <nav aria-label="Mobile">
        <ul>
          {navigation.map((item) => {
            const isOpen = expanded === item.label
            return (
              <li key={item.label} className="border-b border-hair">
                <button
                  className="w-full flex items-center justify-between px-5 h-14 micro !text-[12px]"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen ? (
                  <div className="px-5 pb-5 space-y-5 animate-fade-in">
                    <Link to={item.to} onClick={onClose} className="block text-[13px] font-medium underline underline-offset-4">
                      Shop all {item.label}
                    </Link>
                    {item.columns.map((col) => (
                      <div key={col.title}>
                        <p className="micro text-muted mb-2">{col.title}</p>
                        <ul className="space-y-2">
                          {col.links.map((l) => (
                            <li key={l.label}>
                              <Link to={l.to} onClick={onClose} className="text-[14px]">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
        <div className="px-5 py-6 space-y-4">
          <button className="micro flex items-center gap-3" onClick={() => openOverlay('account')}>
            <UserIcon width={18} height={18} /> Account
          </button>
          <button className="micro flex items-center gap-3" onClick={() => openOverlay('search')}>
            <SearchIcon width={18} height={18} /> Search
          </button>
          <div className="flex items-center gap-3 pt-2">
            <span className="micro text-muted">Currency</span>
            {(['EUR', 'USD'] as const).map((c) => (
              <button key={c} onClick={() => setCurrency(c)} aria-pressed={currency === c} className={`micro px-2 py-1 border ${currency === c ? 'border-black' : 'border-hair text-muted'}`}>
                {c} {brand.currency.symbols[c]}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </Drawer>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const scrolled = useScrolled(40)
  const { count, openOverlay, overlay, closeOverlay } = useStore()
  const [hovered, setHovered] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  useEffect(() => {
    setActiveMenu(null)
    setHovered(false)
  }, [pathname])

  const solid = !isHome || scrolled || hovered || activeMenu !== null || overlay === 'menu'
  const active = navigation.find((n) => n.label === activeMenu)

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <AnnouncementBar />
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false)
          setActiveMenu(null)
        }}
        className={`relative transition-colors duration-300 ${solid ? 'bg-white text-black border-b border-hair' : 'bg-transparent text-white border-b border-transparent'}`}
      >
        {!solid ? <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/35 to-transparent -z-10" /> : null}
        <div className="mx-auto max-w-[1440px] h-14 md:h-16 px-4 md:px-10 grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Left */}
          <div className="flex items-center">
            <button className="lg:hidden p-2 -ml-2" aria-label="Open menu" onClick={() => openOverlay('menu')}>
              <MenuIcon />
            </button>
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 h-16">
              {navigation.map((item) => (
                <div key={item.label} className="h-full flex items-center" onMouseEnter={() => setActiveMenu(item.label)}>
                  <NavLink
                    to={item.to}
                    onFocus={() => setActiveMenu(item.label)}
                    className={({ isActive }) => `micro h-full flex items-center border-b-2 ${isActive || activeMenu === item.label ? 'border-current' : 'border-transparent'} transition-colors`}
                    aria-haspopup="true"
                    aria-expanded={activeMenu === item.label}
                  >
                    {item.label}
                  </NavLink>
                </div>
              ))}
            </nav>
          </div>

          {/* Center logo */}
          <Link to="/" aria-label={`${brand.name} home`} className="justify-self-center">
            <BoxLogo />
          </Link>

          {/* Right utilities */}
          <div className="flex items-center justify-end gap-1 md:gap-3">
            <button className="p-2 hover:opacity-60" aria-label="Search" onClick={() => openOverlay('search')}>
              <SearchIcon />
            </button>
            <button className="p-2 hover:opacity-60 hidden sm:block" aria-label="Account" onClick={() => openOverlay('account')}>
              <UserIcon />
            </button>
            <button className="p-2 -mr-2 relative hover:opacity-60" aria-label={`Bag, ${count} item${count === 1 ? '' : 's'}`} onClick={() => openOverlay('cart')}>
              <BagIcon />
              <span
                className={`absolute top-0.5 right-0 min-w-[16px] h-4 px-1 text-[9px] leading-4 font-semibold text-center ${solid ? 'bg-black text-white' : 'bg-white text-black'} ${count ? '' : 'opacity-0'}`}
              >
                {count}
              </span>
            </button>
          </div>
        </div>
        {active && active.columns.length ? <MegaMenu item={active} onNavigate={() => setActiveMenu(null)} /> : null}
      </div>
      <MobileMenu open={overlay === 'menu'} onClose={closeOverlay} />
    </header>
  )
}

