import type { NavLink } from '../../config/brand'

export type { NavLink }

/** A column of links inside a mega-menu panel. */
export interface HeaderMenuColumn {
  title: string
  links: NavLink[]
}

/** An editorial image tile shown on the right of a mega-menu panel. */
export interface HeaderEditorialTile {
  image: string
  title: string
  cta: string
  to: string
}

/** A top-level navigation entry (NEW / MENS / WOMENS / KIDS / LOOKBOOK). */
export interface HeaderNavItem {
  label: string
  to: string
  columns: HeaderMenuColumn[]
  /** 0–3 editorial tiles. Images must exist under /public. */
  editorial?: HeaderEditorialTile[]
}

export interface HeaderCurrencyOption {
  code: string
  symbol: string
}
