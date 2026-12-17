// Shared types for the OVER IT editorial hero system (Session 04).

/** Visual treatment for a CTA. */
export type HeroCtaStyle = 'solid' | 'outline' | 'underline'

export interface HeroCtaItem {
  label: string
  /** Internal route ("/collections/new") or absolute URL ("https://…"). */
  to: string
  /** Defaults: first CTA = 'solid', subsequent = 'outline'. */
  style?: HeroCtaStyle
  /** Optional accessible label override. */
  ariaLabel?: string
}

/**
 * Where the text block sits over the image.
 * Kith-style defaults: big campaigns use `bottom-left`, launches use `centered`.
 */
export type HeroPosition =
  | 'centered'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | 'middle-left'
  | 'middle-right'
  | 'top-left'
  | 'top-center'

/** `light` = white ink over dark imagery; `dark` = black ink over bright imagery. */
export type HeroTone = 'light' | 'dark'

/** Gradient/overlay strength used to keep copy legible. `auto` picks one from position + tone. */
export type HeroScrim = 'auto' | 'none' | 'soft' | 'medium' | 'strong'

export type HeroHeight = 'screen' | 'tall' | 'medium' | 'short'

export type HeroTitleSize = 'xl' | 'lg' | 'md' | 'sm'

/** Common content contract accepted by EditorialHero and each SplitHero panel. */
export interface HeroContent {
  image: string
  /** Portrait art direction served below 768px. Falls back to `image`. */
  mobileImage?: string
  /** Alt text — defaults to `title`. Pass '' for purely decorative imagery. */
  alt?: string
  title: string
  eyebrow?: string
  description?: string
  ctas?: HeroCtaItem[]
  /** Makes the entire hero clickable (Kith pattern). CTAs remain independently clickable. */
  href?: string
  /** CSS object-position for desktop image, e.g. "50% 30%". */
  focalPoint?: string
  /** CSS object-position for mobile image. */
  mobileFocalPoint?: string
}
