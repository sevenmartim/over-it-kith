import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import BoxLogo from '../../components/BoxLogo'
import { BagIcon, MenuIcon, SearchIcon, UserIcon } from '../../components/Icons'
import { brand } from '../../config/brand'
import { useScrolled } from '../../hooks/useScrolled'
import { defaultHeaderNav, defaultUtilityLinks } from './headerNav'
import MegaMenu from './MegaMenu'
import MobileNavDrawer from './MobileNavDrawer'
import type { HeaderCurrencyOption, HeaderNavItem, NavLink as NavLinkType } from './types'
import UtilityBar from './UtilityBar'

/** Total fixed header height (utility bar + nav bar) — use for page top padding. */
export const KITH_HEADER_HEIGHT = { mobile: 88, desktop: 96 } as const

export interface KithHeaderProps {
  /** Top-level nav + mega-menu content. Defaults to brand navigation + editorial tiles. */
  items?: HeaderNavItem[]
  /** Item count shown on the bag icon. */
  cartCount?: number
  onOpenSearch?: () => void
  onOpenAccount?: () => void
  onOpenCart?: () => void
  /**
   * Transparent-over-hero mode (white ink, no background) until the user scrolls,
   * hovers the header or opens a menu. Defaults to `true` on "/" only.
   */
  transparent?: boolean
  /** Scroll distance (px) after which the header turns solid. */
  scrollThreshold?: number
  /** Show the black utility bar (announcements, currency, links). */
  showUtilityBar?: boolean
  announcements?: string[]
  utilityLinks?: NavLinkType[]
  currencies?: HeaderCurrencyOption[]
  currency?: string
  onCurrencyChange?: (code: string) => void
  /** Controlled mobile drawer state (optional — uncontrolled by default). */
  mobileMenuOpen?: boolean
  onMobileMenuOpenChange?: (open: boolean) => void
  /** Let the drawer manage body scroll lock + Escape (disable if a parent already does). */
  manageDrawerScrollLock?: boolean
  /** Custom logo node (defaults to the OVER IT box logo). */
  logo?: ReactNode
  className?: string
}

const OPEN_DELAY = 90
const CLOSE_DELAY = 160

/**
 * Kith-style fixed storefront header: utility bar, left primary nav with
 * desktop mega-menus, centred box logo, search/account/bag on the right,
 * and a slide-out drawer on < lg.
 */
export default function KithHeader({
  items = defaultHeaderNav,
  cartCount = 0,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
  transparent,
  scrollThreshold = 40,
  showUtilityBar = true,
  announcements = brand.announcement,
  utilityLinks = defaultUtilityLinks,
  currencies,
  currency,
  onCurrencyChange,
  mobileMenuOpen,
  onMobileMenuOpenChange,
  manageDrawerScrollLock = true,
  logo,
  className = '',
}: KithHeaderProps) {
  const { pathname } = useLocation()
  const isTransparent = transparent ?? pathname === '/'
  const scrolled = useScrolled(scrollThreshold)

  const [hovered, setHovered] = useState(false)
  const [activeLabel, setActiveLabel] = useState<string | null>(null)
  const [internalDrawer, setInternalDrawer] = useState(false)
  const drawerOpen = mobileMenuOpen ?? internalDrawer
  const setDrawerOpen = useCallback(
    (o: boolean) => {
      if (mobileMenuOpen === undefined) setInternalDrawer(o)
      onMobileMenuOpenChange?.(o)
    },
    [mobileMenuOpen, onMobileMenuOpenChange],
  )
  const closeDrawer = useCallback(() => setDrawerOpen(false), [setDrawerOpen])

  // Hover-intent timers for the mega-menu
  const timer = useRef<number | undefined>(undefined)
  const clearTimer = () => window.clearTimeout(timer.current)
  const openMenu = (label: string, immediate = false) => {
    clearTimer()
    if (immediate || activeLabel) setActiveLabel(label)
    else timer.current = window.setTimeout(() => setActiveLabel(label), OPEN_DELAY)
  }
  const scheduleClose = () => {
    clearTimer()
    timer.current = window.setTimeout(() => setActiveLabel(null), CLOSE_DELAY)
  }
  const closeMenu = useCallback(() => {
    window.clearTimeout(timer.current)
    setActiveLabel(null)
  }, [])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  // Close everything on navigation
  useEffect(() => {
    closeMenu()
    setHovered(false)
    if (mobileMenuOpen === undefined) setInternalDrawer(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  // Escape closes the mega-menu
  useEffect(() => {
    if (!activeLabel) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeLabel, closeMenu])

  const active = items.find((i) => i.label === activeLabel) ?? null
  const solid = !isTransparent || scrolled || hovered || !!active || drawerOpen
  const bagLabel = `Bag, ${cartCount} item${cartCount === 1 ? '' : 's'}`
  const menuId = 'kith-header-megamenu'

  return (
    <header className={`fixed top-0 inset-x-0 z-50 ${className}`}>
      {showUtilityBar ? (
        <UtilityBar announcements={announcements} currencies={currencies} currency={currency} onCurrencyChange={onCurrencyChange} links={utilityLinks} />
      ) : null}

      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false)
          scheduleClose()
        }}
        className={`relative transition-[background-color,color,border-color] duration-300 ${
          solid ? 'bg-white text-black border-b border-hair' : 'bg-transparent text-white border-b border-transparent'
        }`}
      >
        {/* Legibility gradient over hero imagery */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/35 to-transparent -z-10 transition-opacity duration-300 ${solid ? 'opacity-0' : 'opacity-100'}`}
        />

        <div className="mx-auto max-w-[1440px] h-14 lg:h-16 px-4 lg:px-10 grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Left: hamburger (mobile) / primary nav (desktop) */}
          <div className="flex items-center min-w-0">
            <button className="lg:hidden p-2 -ml-2 hover:opacity-60" aria-label="Open menu" aria-expanded={drawerOpen} onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </button>
            <button className="lg:hidden p-2 hover:opacity-60" aria-label="Search" onClick={onOpenSearch}>
              <SearchIcon />
            </button>
            <nav aria-label="Primary" className="hidden lg:block h-16">
              <ul className="flex items-center gap-7 h-full">
                {items.map((item) => {
                  const isOpen = activeLabel === item.label
                  return (
                    <li key={item.label} className="h-full flex items-center" onMouseEnter={() => openMenu(item.label)}>
                      <NavLink
                        to={item.to}
                        onClick={closeMenu}
                        onFocus={() => openMenu(item.label, true)}
                        aria-expanded={isOpen}
                        aria-controls={menuId}
                        className={({ isActive }) =>
                          `micro h-full flex items-center border-b-2 pt-0.5 transition-colors ${isOpen || isActive ? 'border-current' : 'border-transparent hover:border-current'}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

          {/* Centre logo */}
          <Link to="/" aria-label={`${brand.name} home`} className="justify-self-center" onClick={closeMenu} onFocus={closeMenu}>
            {logo ?? <BoxLogo />}
          </Link>

          {/* Right utilities */}
          <div className="flex items-center justify-end gap-1 lg:gap-3" onFocus={closeMenu}>
            <button className="hidden lg:block p-2 hover:opacity-60" aria-label="Search" onClick={onOpenSearch}>
              <SearchIcon />
            </button>
            <button className="p-2 hover:opacity-60" aria-label="Account" onClick={onOpenAccount}>
              <UserIcon />
            </button>
            <button className="p-2 -mr-2 relative hover:opacity-60" aria-label={bagLabel} onClick={onOpenCart}>
              <BagIcon />
              <span
                aria-hidden
                className={`absolute top-0.5 right-0 min-w-[16px] h-4 px-1 text-[9px] leading-4 font-semibold text-center transition-[opacity,background-color,color] duration-300 ${
                  solid ? 'bg-black text-white' : 'bg-white text-black'
                } ${cartCount > 0 ? 'opacity-100' : 'opacity-0'}`}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        <div className="hidden lg:block">
          <MegaMenu id={menuId} item={active} onNavigate={closeMenu} onMouseEnter={clearTimer} />
        </div>
      </div>

      <MobileNavDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        items={items}
        onOpenSearch={onOpenSearch}
        onOpenAccount={onOpenAccount}
        onOpenCart={onOpenCart}
        cartCount={cartCount}
        currencies={currencies}
        currency={currency}
        onCurrencyChange={onCurrencyChange}
        utilityLinks={utilityLinks}
        manageScrollLock={manageDrawerScrollLock}
      />
    </header>
  )
}
