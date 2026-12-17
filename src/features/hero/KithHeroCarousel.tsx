import { useCallback, useEffect, useRef, useState, type ElementType, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { HeroChevronLeft, HeroChevronRight } from '../../components/Icons'
import HeroMedia from './HeroMedia'
import type { HeroCtaItem } from './types'
import { isExternal } from './utils'

export interface KithHeroSlide {
  image: string
  mobileImage?: string
  alt?: string
  title: string
  description?: string
  ctas?: HeroCtaItem[]
  /** Whole-slide link (CTAs stay independently clickable). */
  href?: string
  focalPoint?: string
  mobileFocalPoint?: string
  /** Optional discreet top-left link (e.g. "Watch the Film →"); internal routes only. */
  badge?: { label: string; to: string; ariaLabel?: string }
}

export interface KithHeroCarouselProps {
  slides: KithHeroSlide[]
  /** Heading element for the first slide's title (others use h2). */
  headingLevel?: 'h1' | 'h2'
  /** Eager-load the first slide. */
  priority?: boolean
  /** Accessible name for the carousel region. */
  label?: string
  className?: string
}

/** Kith outline CTA: transparent, 1px white, 12px/500 uppercase, .1em, 12px 24px, 41px tall, min-w 120. */
function OutlineCta({ cta }: { cta: HeroCtaItem }) {
  const cls =
    'pointer-events-auto inline-flex items-center justify-center h-[41px] min-w-[120px] px-6 border border-white bg-transparent text-white text-[12px] font-medium uppercase tracking-[0.1em] leading-[15px] whitespace-nowrap transition-colors duration-200 ease-in-out hover:bg-white hover:text-[#333]'
  return isExternal(cta.to) ? (
    <a href={cta.to} className={cls} target="_blank" rel="noopener noreferrer" aria-label={cta.ariaLabel}>
      {cta.label}
    </a>
  ) : (
    <Link to={cta.to} className={cls} aria-label={cta.ariaLabel}>
      {cta.label}
    </Link>
  )
}

/**
 * Kith homepage campaign hero: full-bleed 2:1 (desktop) / 390×650 (mobile) slides with a barely-there
 * scrim, Georgia title + 12px copy bottom-left, outline CTAs bottom-right, tiny white edge chevrons and
 * a bar-and-dots pagination. With a single slide it renders as a static hero (no controls).
 */
export default function KithHeroCarousel({ slides, headingLevel = 'h2', priority = false, label, className = '' }: KithHeroCarouselProps) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const multi = slides.length > 1

  const onScroll = useCallback(() => {
    const el = track.current
    if (!el || el.clientWidth === 0) return
    setIndex(Math.round(el.scrollLeft / el.clientWidth))
  }, [])

  const goTo = useCallback(
    (i: number) => {
      const el = track.current
      if (!el) return
      const n = (i + slides.length) % slides.length
      el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' })
    },
    [slides.length],
  )

  // Keep the active slide aligned when the viewport resizes.
  useEffect(() => {
    const onResize = () => {
      const el = track.current
      if (el) el.scrollLeft = index * el.clientWidth
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [index])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!multi) return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(index + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(index - 1)
    }
  }

  if (slides.length === 0) return null

  return (
    <section
      aria-roledescription={multi ? 'carousel' : undefined}
      aria-label={label ?? slides[0].title}
      onKeyDown={onKeyDown}
      className={`relative w-full overflow-hidden bg-neutral-900 text-white aspect-[3/5] max-h-[100svh] md:aspect-[2/1] md:max-h-none ${className}`}
    >
      <div ref={track} onScroll={onScroll} className="no-scrollbar absolute inset-0 flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain">
        {slides.map((s, i) => {
          const Heading = (i === 0 ? headingLevel : 'h2') as ElementType
          return (
            <div
              key={`${s.title}-${i}`}
              role={multi ? 'group' : undefined}
              aria-roledescription={multi ? 'slide' : undefined}
              aria-label={multi ? `${i + 1} of ${slides.length}` : undefined}
              aria-hidden={multi && i !== index ? true : undefined}
              className="group relative h-full w-full shrink-0 snap-start snap-always"
            >
              <HeroMedia
                image={s.image}
                mobileImage={s.mobileImage}
                alt={s.alt ?? s.title}
                priority={priority && i === 0}
                focalPoint={s.focalPoint}
                mobileFocalPoint={s.mobileFocalPoint}
              />
              {/* Kith scrim: 25% black top & bottom, gone by 40% */}
              <div aria-hidden className="hero-scrim pointer-events-none absolute inset-0" />
              {s.href ? <Link to={s.href} tabIndex={-1} aria-hidden className="absolute inset-0 z-[1]" /> : null}
              {s.badge ? (
                <Link
                  to={s.badge.to}
                  aria-label={s.badge.ariaLabel}
                  className="absolute left-[18px] top-[18px] z-[2] inline-flex h-[28px] items-center gap-2 rounded-full border border-white/60 bg-black/25 px-[14px] text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-[2px] transition-colors duration-200 hover:bg-white hover:text-[#333] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white md:left-6 md:top-6"
                >
                  <span aria-hidden className="text-[8px]">▶</span>
                  {s.badge.label}
                </Link>
              ) : null}

              <div
                className={`pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex flex-col items-center px-[18px] text-center md:flex-row md:items-end md:justify-between md:gap-10 md:p-6 md:text-left ${
                  multi ? 'pb-[54px]' : 'pb-[30px]'
                }`}
              >
                <div className="max-w-[608px]">
                  <Heading className="font-serif font-normal text-[22px] leading-[29px] md:text-[28px] md:leading-[37px] tracking-[0.05em] text-white">
                    {s.title}
                  </Heading>
                  {s.description ? (
                    <p className="mt-[6px] mx-auto md:mx-0 max-w-[426px] text-[12px] leading-[15px] tracking-[0.05em] text-white">{s.description}</p>
                  ) : null}
                </div>
                {s.ctas?.length ? (
                  <div className="mt-[18px] flex justify-center gap-[18px] md:mt-0 md:shrink-0 md:justify-end">
                    {s.ctas.map((c) => (
                      <OutlineCta key={`${c.label}-${c.to}`} cta={c} />
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          )
        })}
      </div>

      {multi ? (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous slide"
            className="absolute left-[10px] md:left-[14px] top-1/2 z-[3] -translate-y-1/2 p-2 text-white hover:opacity-70"
          >
            <HeroChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next slide"
            className="absolute right-[10px] md:right-[14px] top-1/2 z-[3] -translate-y-1/2 p-2 text-white hover:opacity-70"
          >
            <HeroChevronRight />
          </button>
          <div className="absolute inset-x-0 bottom-[20px] md:bottom-[32px] z-[3] flex items-center justify-center gap-2 pointer-events-none">
            {slides.map((s, i) => (
              <button
                key={`dot-${i}`}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}: ${s.title}`}
                aria-current={i === index ? 'true' : undefined}
                className={`pointer-events-auto rounded-full bg-white transition-[width,opacity] duration-300 ${
                  i === index ? 'h-[3px] w-[35px]' : 'h-1 w-1 opacity-80 hover:opacity-100'
                }`}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  )
}
