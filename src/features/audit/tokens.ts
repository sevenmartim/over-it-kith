/**
 * Kith-aligned design tokens: Session 02 audit.
 *
 * Measured from the live kith.com theme.css (Tailwind v3.4.19 build, theme t/992)
 * on 2026-12-17. See docs/kith-audit.md for the evidence behind each value and
 * docs/kith-tokens.css for the CSS / Tailwind v4 @theme equivalent.
 *
 * `kithMeasured` holds the exact values on kith.com.
 * `tokens` holds the values we recommend for OVER IT (exact Kith values for
 * type, spacing, layout and motion; the project palette for colour).
 */

export const kithMeasured = {
  colors: {
    ink: '#333333', // body text, .btn border/text, .bg-black
    inkTrue: '#000000',
    inkOff: '#1F1F1F',
    white: '#FFFFFF',
    whiteOff: '#F2F2F2', // footer background
    gray: '#828282', // .text-gray (inactive drawer tabs)
    grayDark: '#757575',
    grayLight: '#D9D9D9', // hairlines, .btn--gray-light, placeholders
    red: '#FF002C',
  },
  fonts: {
    body: 'proxima-nova, sans-serif',
    heading: 'Georgia, serif',
    editorial: 'linotype-didot, serif',
  },
  body: { fontSize: '12px', fontWeight: 300, letterSpacing: '0.05em', lineHeight: '1.25em' },
} as const

export const tokens = {
  color: {
    ink: '#000000',
    inkOff: '#1F1F1F',
    muted: '#666666',
    hair: '#E5E5E5',
    tile: '#F5F5F5',
    white: '#FFFFFF',
    sale: '#FF002C',
    placeholder: '#D9D9D9',
    heroScrim: 'rgba(0, 0, 0, 0.25)',
  },

  font: {
    sans: '"Inter", "proxima-nova", "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif',
    serif: 'Georgia, "Times New Roman", Times, serif',
  },

  /** Kith `.text-*` scale, in px. */
  fontSize: {
    7: 7,
    10: 10,
    12: 12,
    14: 14,
    16: 16,
    18: 18,
    22: 22,
    24: 24,
    28: 28,
    36: 36,
    48: 48,
  },

  tracking: {
    none: '0',
    body: '0.05em',
    micro: '0.1em',
    drawer: '0.2em',
    nav: '0.25em',
  },

  leading: {
    none: '1',
    body: '1.25em',
    heading: '1.333em',
    copy: '2.25rem',
  },

  /** Ready-made type roles. Sizes in px, then [mobile, ≥768] where responsive. */
  type: {
    body: { family: 'sans', size: 12, weight: 400, tracking: '0.05em', leading: '1.25em' },
    micro: { family: 'sans', size: 12, weight: 500, tracking: '0.1em', leading: '1.25em', uppercase: true },
    nav: { family: 'sans', size: 12, weight: 500, tracking: '0.25em', leading: '1.25em', uppercase: true },
    drawerTab: { family: 'sans', size: 12, weight: 500, tracking: '0.2em', leading: '1.25em', uppercase: true },
    footerHeading: { family: 'sans', size: 10, weight: 700, tracking: '0.05em', leading: '1.25em', uppercase: true },
    footerLink: { family: 'sans', size: 10, weight: 500, tracking: '0.05em', leading: '1.25em', uppercase: true },
    h1: { family: 'serif', size: [22, 28], weight: 400, tracking: '0.05em', leading: '1.333em' },
    h2: { family: 'serif', size: [18, 24], weight: 400, tracking: '0.05em', leading: '1.333em' },
    h3: { family: 'serif', size: [16, 18], weight: 400, tracking: '0.05em', leading: '1.333em' },
    productTitle: { family: 'serif', size: [12, 14], weight: 400, tracking: '0.05em', leading: '1.25em' }, // 14 at ≥1440
    productPrice: { family: 'sans', size: [10, 12], weight: 400, tracking: '0.05em', leading: '1.25em' },
  },

  /** Kith named spacing scale, in px. */
  space: {
    xxxs: 3,
    xxs: 6,
    xs: 12,
    sm: 18,
    md: 24,
    lg: 30,
    xl: 36,
    xxl: 42,
  },

  /** min-width breakpoints, in px. */
  breakpoint: {
    tabletp: 768,
    tabletl: 1024,
    desktop: 1140,
    widescreen: 1440,
    extrawide: 1920,
  },

  layout: {
    /** Kith runs full-bleed; there is no max-width page container on the home page. */
    maxWidth: 'none',
    gutter: { mobile: 18, desktop: 24 }, // px-sm → tabletl:px-md
    gridGap: 18, // gap-sm
    header: {
      height: 56,
      padding: { mobile: 18, desktop: 24 },
      columns: '1fr auto 1fr',
      navGap: 42, // gap-xxl between nav items
      iconGap: 18,
      iconSize: 20,
      logoWidth: 54,
      overlayOnHome: true, // transparent + white text until scrolled, then white bg + ink
      sticky: true,
    },
    hero: {
      aspectMobile: '3 / 5',
      aspectDesktop: '2 / 1',
      contentPadding: { mobile: 18, desktop: 24 },
      desktopColumns: '1fr 140px 1fr', // copy | spacer | CTAs right-aligned
      scrimStop: '40%',
      paginationBullet: { size: 6, activeWidth: 50, radius: 6 },
    },
    productCarousel: {
      slidesPerView: { mobile: 1.5, tabletp: 2.3, tabletl: 5 },
      spaceBetween: 18,
      offsetBefore: { mobile: 18, tabletl: 0 },
      sidePadding: { tabletl: 24 + 42 }, // px-md + inner px-xxl for arrows
    },
    productGrid: { columns: { mobile: 2, tabletl: 3 }, gap: 18, padding: { mobile: 18, tabletl: 24 } },
    imageGrid: { columns: { mobile: 2, tabletp: 3, tabletl: 4 }, gap: 18 },
    productCard: { imageAspect: '1 / 1', infoGap: 6, imageToInfo: 12 },
  },

  button: {
    fontSize: 12,
    fontWeight: 500,
    tracking: '0.1em',
    paddingY: 12,
    paddingX: 24,
    minWidth: 120,
    borderWidth: 1,
    radius: 0,
    transition: 'all .2s ease-in-out',
  },

  radius: { none: 0, pill: 6, round: '50%' },

  motion: {
    fast: '0.2s ease-in-out',
    base: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    linkUnderline: 'background-size .3s',
  },

  zIndex: { header: 2, drawer: 4 },
} as const

export type Tokens = typeof tokens
export type KithMeasured = typeof kithMeasured
export type SpaceKey = keyof typeof tokens.space
export type BreakpointKey = keyof typeof tokens.breakpoint
export type TypeRole = keyof typeof tokens.type

/** `space('sm')` → `'18px'` */
export const space = (key: SpaceKey): string => `${tokens.space[key]}px`

/** `mq('tabletl')` → `'(min-width: 1024px)'` for matchMedia / inline styles */
export const mq = (key: BreakpointKey): string => `(min-width: ${tokens.breakpoint[key]}px)`

export default tokens
