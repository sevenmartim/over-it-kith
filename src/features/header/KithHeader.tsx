import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import BoxLogo from '../../components/BoxLogo'
import { AccountLineIcon, BagLineIcon, HamburgerLineIcon, SearchLineIcon, StorePinIcon } from '../../components/Icons'
import { brand } from '../../config/brand'
import { useScrolled } from '../../hooks/useScrolled'
import { defaultHeaderNav, defaultUtilityLinks } from './headerNav'
import MegaMenu from './MegaMenu'
import MobileNavDrawer from './MobileNavDrawer'
import type { HeaderCurrencyOption, HeaderNavItem, NavLink as NavLinkType } from './types'
import UtilityBar from './UtilityBar'

/** Fixed header height (single 64px row, Kith) — use for page top padding. */
export const KITH_HEADER_HEIGHT = { mobile: 64, desktop: 64 } as const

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
  /** Legacy black utility bar (announcements, currency, links). Off by default — Kith has a single row. */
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
 * Kith-style fixed single-row header (64px), grid 1fr auto 1fr so the eye logo stays truly
 * centred. Desktop: the primary nav is split symmetrically — first half in the left column,
 * second half in the right column followed by the store/account/search/bag icons. Every item
 * (either side) drives the same full-width mega-menu. Below lg: hamburger + slide-out drawer.
 */
export default function KithHeader({
  items = defaultHeaderNav,
  cartCount = 0,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
  transparent,
  scrollThreshold = 40,
  showUtilityBar = false,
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

  // Desktop: split the primary nav symmetrically around the centred logo (7 items → 4 left, 3 right).
  const splitAt = Math.ceil(items.length / 2)
  const leftItems = items.slice(0, splitAt)
  const rightItems = items.slice(splitAt)

  const renderNavList = (list: HeaderNavItem[]) => (
    <ul className="flex items-center gap-[14px] xl:gap-[26px] min-[1440px]:gap-[32px] min-[1600px]:gap-[42px] h-full">
      {list.map((item) => {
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
                `group/nav nav-label max-xl:text-[11px] max-xl:tracking-[0.06em] xl:max-[1439px]:tracking-[0.14em] min-[1440px]:max-[1599px]:tracking-[0.18em] leading-[15px] h-full flex items-center whitespace-nowrap transition-opacity ${isOpen || isActive ? 'opacity-100' : 'hover:opacity-60'}`
              }
            >
              {({ isActive }) => (
                <span className={`relative after:absolute after:left-0 after:right-0 after:-bottom-[5px] after:h-px after:bg-current after:transition-opacity ${isActive ? 'after:opacity-100' : 'after:opacity-0'}`}>
                  {item.label}
                </span>
              )}
            </NavLink>
          </li>
        )
      })}
    </ul>
  )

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
        className={`relative transition-[background-color,color] duration-300 ${solid ? 'bg-white text-[#333]' : 'bg-transparent text-white'}`}
      >
        {/* Kith: single 64px row, padding 18px 24px, grid 1fr auto 1fr */}
        <div className="h-16 px-[18px] lg:px-6 grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Left: hamburger (mobile) / primary nav (desktop) */}
          <div className="flex items-center min-w-0 h-full">
            <button className="lg:hidden -ml-1 p-1 flex items-center justify-start hover:opacity-60" aria-label="Open menu" aria-expanded={drawerOpen} onClick={() => setDrawerOpen(true)}>
              <HamburgerLineIcon />
            </button>
            <nav aria-label="Primary" className="hidden lg:block h-full min-w-0 whitespace-nowrap">
              {renderNavList(leftItems)}
            </nav>
          </div>

          {/* Centre logo — real OVER IT eye: white over the transparent hero, black once the header turns solid */}
          <Link to="/" aria-label={`${brand.name} home`} className="justify-self-center flex" onClick={closeMenu} onFocus={closeMenu}>
            {logo ?? <BoxLogo tone={solid ? 'dark' : 'light'} height={30} />}
          </Link>

          {/* Right: secondary nav (desktop) mirroring the left column, then the utility icons (gap 24px) */}
          <div className="flex items-center justify-end min-w-0 h-full">
            {rightItems.length ? (
              <nav aria-label="Secondary" className="hidden lg:block h-full min-w-0 whitespace-nowrap mr-8 xl:mr-12 min-[1440px]:mr-14">
                {renderNavList(rightItems)}
              </nav>
            ) : null}
            <div className="flex items-center justify-end gap-1 lg:gap-6" onFocus={closeMenu}>
              <Link to="/stores" className="hidden lg:flex hover:opacity-60" aria-label="Stores">
                <StorePinIcon />
              </Link>
              <button className="flex items-center justify-center hover:opacity-60" aria-label="Account" onClick={onOpenAccount}>
                <AccountLineIcon className="h-6 w-6 lg:h-5 lg:w-5" />
              </button>
              <button className="hidden lg:flex hover:opacity-60" aria-label="Search" onClick={onOpenSearch}>
                <SearchLineIcon />
              </button>
              <button className="relative flex items-center justify-center hover:opacity-60" aria-label={bagLabel} onClick={onOpenCart}>
                <span className="relative flex">
                  <BagLineIcon className="h-6 w-6 lg:h-5 lg:w-5" />
                  <span aria-hidden className="absolute inset-x-0 bottom-[3px] text-center text-[8px] leading-[10px] font-medium tracking-normal">
                    {cartCount}
                  </span>
                </span>
              </button>
            </div>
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
