import { brand } from '../config/brand'

const BASE = import.meta.env.BASE_URL
const SRC = {
  light: `${BASE}images/logo/over-it-eye-white.png`,
  dark: `${BASE}images/logo/over-it-eye-black.png`,
} as const

/** Source artwork is 790×501. */
const RATIO = 790 / 501

interface Props {
  /**
   * `dark` (default) = black eye for white / solid surfaces. `light` = white eye for photography
   * and dark surfaces. Both files are always rendered and cross-faded, so swapping tone
   * (e.g. transparent → solid header) never flashes or waits on a network request.
   */
  tone?: 'dark' | 'light'
  /** Rendered height in px (width follows the 790:501 artwork). Default 30 → ~47px wide. */
  height?: number
  className?: string
}

/** The real OVER IT eye mark. */
export default function BoxLogo({ tone = 'dark', height = 30, className = '' }: Props) {
  const width = Math.round(height * RATIO)
  const mark = (which: 'light' | 'dark') => (
    <img
      src={SRC[which]}
      alt={tone === which ? brand.logoText : ''}
      aria-hidden={tone === which ? undefined : true}
      width={width}
      height={height}
      decoding="sync"
      loading="eager"
      draggable={false}
      className={`absolute inset-0 block h-full w-full select-none object-contain transition-opacity duration-300 ${tone === which ? 'opacity-100' : 'opacity-0'}`}
    />
  )
  return (
    <span className={`relative inline-block shrink-0 align-middle leading-none ${className}`} style={{ width, height }}>
      {/* Fixed order (stable DOM nodes, no src swaps); the visible tone carries the accessible name. */}
      {mark('light')}
      {mark('dark')}
    </span>
  )
}
