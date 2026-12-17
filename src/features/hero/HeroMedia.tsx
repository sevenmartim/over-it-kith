import type { CSSProperties } from 'react'
import { assetUrl } from '../../utils/assetUrl'

export interface HeroMediaProps {
  image: string
  mobileImage?: string
  alt: string
  priority?: boolean
  focalPoint?: string
  mobileFocalPoint?: string
  /** Subtle scale on parent `group` hover (used when the hero is clickable). */
  zoomOnHover?: boolean
}

/**
 * Art-directed full-bleed <picture>: portrait source below 768px, landscape above.
 * Focal points are passed as CSS variables so each breakpoint gets its own object-position
 * while only one file is ever downloaded.
 */
export default function HeroMedia({ image, mobileImage, alt, priority, focalPoint, mobileFocalPoint, zoomOnHover }: HeroMediaProps) {
  const style = {
    '--hero-fp': focalPoint ?? '50% 50%',
    '--hero-fp-m': mobileFocalPoint ?? focalPoint ?? '50% 50%',
  } as CSSProperties
  return (
    <picture>
      {mobileImage && <source media="(max-width: 767px)" srcSet={assetUrl(mobileImage)} />}
      <img
        src={assetUrl(image)}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        draggable={false}
        style={style}
        className={`absolute inset-0 h-full w-full object-cover [object-position:var(--hero-fp-m)] md:[object-position:var(--hero-fp)] ${
          zoomOnHover ? 'transition-transform duration-[1200ms] ease-out will-change-transform group-hover:scale-[1.03]' : ''
        }`}
      />
    </picture>
  )
}
