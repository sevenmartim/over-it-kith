import type { ElementType, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import HeroMedia from './HeroMedia'
import { HeroCtaGroup } from './HeroCta'
import type { HeroContent, HeroHeight, HeroPosition, HeroScrim, HeroTitleSize, HeroTone } from './types'
import { isExternal, positionClasses, scrimClasses } from './utils'

export interface EditorialHeroProps extends HeroContent {
  /** Desktop (≥768px) text position. Default `bottom-left`. */
  variant?: HeroPosition
  /** Mobile (<768px) text position. Defaults to `bottom-left` (or `centered` when variant is centered). */
  mobileVariant?: HeroPosition
  tone?: HeroTone
  scrim?: HeroScrim
  height?: HeroHeight
  titleSize?: HeroTitleSize
  /** Render the title uppercase with tight tracking (Kith launch style). */
  uppercaseTitle?: boolean
  /** Heading element — use `h1` for the first hero on a page. Default `h2`. */
  headingLevel?: 'h1' | 'h2' | 'h3'
  /** Eager-load + high fetch priority for above-the-fold heroes. */
  priority?: boolean
  /** Optional small caption pinned to the opposite bottom corner (e.g. "Photographed in Lisbon"). */
  caption?: string
  /** Extra content rendered under the CTAs (countdown, badges …). */
  children?: ReactNode
  className?: string
  id?: string
}

const HEIGHT: Record<HeroHeight, string> = {
  screen: 'h-[100svh] min-h-[560px] max-h-[1100px]',
  tall: 'h-[82svh] min-h-[520px] md:h-[88vh] max-h-[1000px]',
  medium: 'h-[70svh] min-h-[460px] md:h-[640px]',
  short: 'h-[420px] md:h-[480px]',
}

const TITLE: Record<HeroTitleSize, string> = {
  xl: 'text-[38px] leading-[1] md:text-[80px] lg:text-[96px] md:leading-[0.95]',
  lg: 'text-[32px] leading-[1.04] md:text-[56px] md:leading-[1.02]',
  md: 'text-[26px] leading-[1.08] md:text-[40px] md:leading-[1.05]',
  sm: 'text-[22px] leading-[1.1] md:text-[28px]',
}

/**
 * Full-bleed editorial campaign hero (Kith layout).
 * Variants control text placement; tone + scrim keep the copy legible over any imagery.
 */
export default function EditorialHero({
  image,
  mobileImage,
  alt,
  title,
  eyebrow,
  description,
  ctas,
  href,
  focalPoint,
  mobileFocalPoint,
  variant = 'bottom-left',
  mobileVariant,
  tone = 'light',
  scrim = 'auto',
  height = 'screen',
  titleSize = 'lg',
  uppercaseTitle = false,
  headingLevel = 'h2',
  priority = false,
  caption,
  children,
  className = '',
  id,
}: EditorialHeroProps) {
  const mVariant = mobileVariant ?? (variant === 'centered' ? 'centered' : variant.startsWith('top') ? variant : 'bottom-left')
  const pos = positionClasses(variant, mVariant)
  const scrims = scrimClasses(variant, tone, scrim, mVariant)
  const Heading = headingLevel as ElementType
  const ink = tone === 'light' ? 'text-white' : 'text-black'
  const sub = tone === 'light' ? 'text-white/85' : 'text-[#333]'
  const isCentered = variant === 'centered' || variant.endsWith('center')
  const bg = tone === 'light' ? 'bg-neutral-900' : 'bg-tile'

  return (
    <section
      id={id}
      aria-label={title}
      className={`group relative w-full overflow-hidden ${bg} ${ink} ${HEIGHT[height]} ${className}`}
    >
      <HeroMedia
        image={image}
        mobileImage={mobileImage}
        alt={alt ?? title}
        priority={priority}
        focalPoint={focalPoint}
        mobileFocalPoint={mobileFocalPoint}
        zoomOnHover={!!href}
      />

      {scrims.mobile && <div aria-hidden className={`pointer-events-none absolute inset-0 md:hidden ${scrims.mobile}`} />}
      {scrims.desktop && <div aria-hidden className={`pointer-events-none absolute inset-0 hidden md:block ${scrims.desktop}`} />}

      {href &&
        (isExternal(href) ? (
          <a href={href} className="absolute inset-0 z-[1]" aria-label={title} tabIndex={-1} target="_blank" rel="noopener noreferrer" />
        ) : (
          <Link to={href} className="absolute inset-0 z-[1]" aria-label={title} tabIndex={-1} />
        ))}

      <div className={`pointer-events-none absolute inset-0 z-[2] flex flex-col ${pos.vertical}`}>
        <div className={`mx-auto flex w-full max-w-[1440px] px-5 py-10 md:px-10 md:py-16 lg:py-20 ${pos.horizontal}`}>
          <div className={`flex flex-col ${pos.text} ${isCentered ? 'max-w-[760px]' : 'max-w-[680px]'} animate-fade-in`}>
            {eyebrow && <p className="micro !text-[10px] md:!text-[11px] opacity-90">{eyebrow}</p>}
            <Heading
              className={`${eyebrow ? 'mt-3 md:mt-4' : ''} font-semibold tracking-[-0.015em] ${TITLE[titleSize]} ${
                uppercaseTitle ? 'uppercase !tracking-[-0.01em]' : ''
              } text-balance`}
            >
              {title}
            </Heading>
            {description && (
              <p className={`mt-4 max-w-[520px] text-[13px] leading-relaxed md:text-[15px] ${sub} text-pretty`}>{description}</p>
            )}
            <HeroCtaGroup ctas={ctas} tone={tone} className={`mt-7 md:mt-8 ${pos.ctaRow}`} />
            {children && <div className="mt-6 pointer-events-auto">{children}</div>}
          </div>
        </div>
      </div>

      {caption && (
        <p
          className={`micro pointer-events-none absolute bottom-5 z-[2] hidden !text-[10px] opacity-70 md:block ${
            variant.endsWith('right') ? 'left-10' : 'right-10'
          }`}
        >
          {caption}
        </p>
      )}
    </section>
  )
}
