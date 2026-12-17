import type { ElementType } from 'react'
import { Link } from 'react-router-dom'
import HeroMedia from './HeroMedia'
import { HeroCtaGroup } from './HeroCta'
import type { HeroContent, HeroPosition, HeroScrim, HeroTone } from './types'
import { isExternal, positionClasses, scrimClasses } from './utils'

export interface SplitHeroPanel extends HeroContent {
  /** Text position inside the panel. Default `bottom-left`. */
  variant?: Extract<HeroPosition, 'centered' | 'bottom-left' | 'bottom-center' | 'top-left' | 'top-center'>
  tone?: HeroTone
  scrim?: HeroScrim
}

export interface SplitHeroProps {
  panels: [SplitHeroPanel, SplitHeroPanel]
  /**
   * Panel shape. `portrait` (4:5), `square` (1:1), `tall` (fixed viewport height on desktop).
   * On mobile panels always stack and use 4:5.
   */
  aspect?: 'portrait' | 'square' | 'tall'
  /** Thin white gutter between panels (Kith uses both flush and gapped layouts). */
  gutter?: boolean
  /** On mobile render the panels side-by-side (compact 2-up) instead of stacking. */
  mobileSideBySide?: boolean
  /** Optional section heading rendered above the panels. */
  heading?: string
  headingLevel?: 'h2' | 'h3'
  priority?: boolean
  className?: string
  id?: string
}

const ASPECT = {
  portrait: 'md:aspect-[4/5]',
  square: 'md:aspect-square',
  tall: 'md:aspect-auto md:h-[88vh] md:min-h-[620px] md:max-h-[1000px]',
}

function Panel({
  panel,
  aspect,
  priority,
  headingLevel,
  compactMobile,
}: {
  panel: SplitHeroPanel
  aspect: NonNullable<SplitHeroProps['aspect']>
  priority: boolean
  headingLevel: 'h3' | 'h4'
  compactMobile: boolean
}) {
  const { image, mobileImage, alt, title, eyebrow, description, ctas, href, focalPoint, mobileFocalPoint } = panel
  const variant = panel.variant ?? 'bottom-left'
  const tone = panel.tone ?? 'light'
  const pos = positionClasses(variant)
  const scrims = scrimClasses(variant, tone, panel.scrim ?? 'auto')
  const Heading = headingLevel as ElementType
  const ink = tone === 'light' ? 'text-white' : 'text-black'

  return (
    <div className={`group relative overflow-hidden ${tone === 'light' ? 'bg-neutral-900' : 'bg-tile'} ${ink} aspect-[4/5] ${ASPECT[aspect]}`}>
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
        <div className={`flex w-full ${compactMobile ? 'p-3' : 'p-5'} md:p-8 lg:p-10 ${pos.horizontal}`}>
          <div className={`flex max-w-[520px] flex-col ${pos.text}`}>
            {eyebrow && <p className={`micro opacity-90 ${compactMobile ? '!text-[9px]' : '!text-[10px]'} md:!text-[11px]`}>{eyebrow}</p>}
            <Heading
              className={`${eyebrow ? 'mt-2 md:mt-3' : ''} font-semibold tracking-[-0.01em] text-balance ${
                compactMobile ? 'text-[16px] leading-[1.15]' : 'text-[24px] leading-[1.08]'
              } md:text-[30px] lg:text-[36px] md:leading-[1.05]`}
            >
              {title}
            </Heading>
            {description && (
              <p
                className={`mt-3 max-w-[420px] text-[13px] leading-relaxed md:text-[14px] ${
                  tone === 'light' ? 'text-white/85' : 'text-[#333]'
                } ${compactMobile ? 'hidden md:block' : ''}`}
              >
                {description}
              </p>
            )}
            <HeroCtaGroup
              ctas={compactMobile ? ctas?.map((c) => ({ ...c, style: c.style ?? 'underline' })) : ctas}
              tone={tone}
              size="sm"
              className={`${compactMobile ? 'mt-3' : 'mt-5'} md:mt-6 ${pos.ctaRow}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

/** 50/50 two-panel editorial banner. Stacks on mobile (or 2-up compact with `mobileSideBySide`). */
export default function SplitHero({
  panels,
  aspect = 'portrait',
  gutter = false,
  mobileSideBySide = false,
  heading,
  headingLevel = 'h2',
  priority = false,
  className = '',
  id,
}: SplitHeroProps) {
  const SectionHeading = headingLevel as ElementType
  const panelHeading = heading ? (headingLevel === 'h2' ? 'h3' : 'h4') : 'h3'
  return (
    <section id={id} aria-label={heading ?? panels.map((p) => p.title).join(' / ')} className={`w-full ${className}`}>
      {heading && (
        <div className="mx-auto max-w-[1440px] px-5 pb-5 pt-10 md:px-10 md:pb-6 md:pt-14">
          <SectionHeading className="micro">{heading}</SectionHeading>
        </div>
      )}
      <div className={`grid ${mobileSideBySide ? 'grid-cols-2' : 'grid-cols-1'} md:grid-cols-2 ${gutter ? 'gap-[2px] md:gap-1 bg-white' : ''}`}>
        {panels.map((p, i) => (
          <Panel
            key={`${p.title}-${i}`}
            panel={p}
            aspect={aspect}
            priority={priority}
            headingLevel={panelHeading}
            compactMobile={mobileSideBySide}
          />
        ))}
      </div>
    </section>
  )
}
