import { Link } from 'react-router-dom'
import type { HeroCtaItem, HeroCtaStyle, HeroTone } from './types'
import { isExternal } from './utils'

export interface HeroCtaProps {
  cta: HeroCtaItem
  /** Ink tone of the surrounding hero. `light` = white CTA on dark imagery. */
  tone?: HeroTone
  /** Fallback style when `cta.style` is not set. */
  defaultStyle?: HeroCtaStyle
  /** Compact (h-10) sizing for split panels / small heroes. */
  size?: 'md' | 'sm'
  className?: string
}

const BASE = 'micro inline-flex items-center justify-center border transition-colors duration-200 select-none pointer-events-auto whitespace-nowrap'
const SIZE = { md: 'h-12 px-8 min-w-[160px]', sm: 'h-10 px-6 min-w-[132px]' }

const STYLES: Record<HeroTone, Record<Exclude<HeroCtaStyle, 'underline'>, string>> = {
  light: {
    solid: 'bg-white text-black border-white hover:bg-transparent hover:text-white',
    outline: 'bg-transparent text-white border-white hover:bg-white hover:text-black',
  },
  dark: {
    solid: 'bg-black text-white border-black hover:bg-transparent hover:text-black',
    outline: 'bg-transparent text-black border-black hover:bg-black hover:text-white',
  },
}

/** A single Kith-style hero call-to-action (solid, outline or underlined text link). */
export default function HeroCta({ cta, tone = 'light', defaultStyle = 'solid', size = 'md', className = '' }: HeroCtaProps) {
  const style = cta.style ?? defaultStyle
  const cls =
    style === 'underline'
      ? `micro inline-flex items-center pointer-events-auto py-1 border-b ${
          tone === 'light' ? 'border-white text-white hover:border-white/50' : 'border-black text-black hover:border-black/40'
        } transition-colors ${className}`
      : `${BASE} ${SIZE[size]} ${STYLES[tone][style]} ${className}`

  if (isExternal(cta.to)) {
    return (
      <a href={cta.to} className={cls} aria-label={cta.ariaLabel} target="_blank" rel="noopener noreferrer">
        {cta.label}
      </a>
    )
  }
  return (
    <Link to={cta.to} className={cls} aria-label={cta.ariaLabel}>
      {cta.label}
    </Link>
  )
}

export interface HeroCtaGroupProps {
  ctas?: HeroCtaItem[]
  tone?: HeroTone
  size?: 'md' | 'sm'
  className?: string
}

/** Row of CTAs: first defaults to `solid`, the rest to `outline`. */
export function HeroCtaGroup({ ctas, tone = 'light', size = 'md', className = '' }: HeroCtaGroupProps) {
  if (!ctas?.length) return null
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {ctas.map((c, i) => (
        <HeroCta key={`${c.label}-${c.to}`} cta={c} tone={tone} size={size} defaultStyle={i === 0 ? 'solid' : 'outline'} />
      ))}
    </div>
  )
}
