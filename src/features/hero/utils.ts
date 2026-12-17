import type { HeroPosition, HeroScrim, HeroTone } from './types'

export const isExternal = (to: string) => /^(https?:)?\/\//.test(to) || to.startsWith('mailto:')

type Axis = 'start' | 'center' | 'end'

const POS: Record<HeroPosition, { v: Axis; h: Axis }> = {
  centered: { v: 'center', h: 'center' },
  'bottom-left': { v: 'end', h: 'start' },
  'bottom-center': { v: 'end', h: 'center' },
  'bottom-right': { v: 'end', h: 'end' },
  'middle-left': { v: 'center', h: 'start' },
  'middle-right': { v: 'center', h: 'end' },
  'top-left': { v: 'start', h: 'start' },
  'top-center': { v: 'start', h: 'center' },
}

// Static class maps so Tailwind can see every class at build time.
const V_BASE: Record<Axis, string> = { start: 'justify-start', center: 'justify-center', end: 'justify-end' }
const V_MD: Record<Axis, string> = { start: 'md:justify-start', center: 'md:justify-center', end: 'md:justify-end' }
const H_BASE: Record<Axis, string> = { start: 'justify-start', center: 'justify-center', end: 'justify-end' }
const H_MD: Record<Axis, string> = { start: 'md:justify-start', center: 'md:justify-center', end: 'md:justify-end' }
const T_BASE: Record<Axis, string> = { start: 'text-left items-start', center: 'text-center items-center', end: 'text-right items-end' }
const T_MD: Record<Axis, string> = {
  start: 'md:text-left md:items-start',
  center: 'md:text-center md:items-center',
  end: 'md:text-right md:items-end',
}

/** Returns classes for: outer column (vertical), row (horizontal), and text block (alignment). */
export function positionClasses(position: HeroPosition, mobilePosition: HeroPosition = position) {
  const d = POS[position]
  const m = POS[mobilePosition]
  return {
    vertical: `${V_BASE[m.v]} ${V_MD[d.v]}`,
    horizontal: `${H_BASE[m.h]} ${H_MD[d.h]}`,
    text: `${T_BASE[m.h]} ${T_MD[d.h]}`,
    ctaRow: `${H_BASE[m.h]} ${H_MD[d.h]}`,
  }
}

const SCRIM_BOTTOM = {
  soft: 'bg-gradient-to-t from-black/45 via-black/5 to-transparent',
  medium: 'bg-gradient-to-t from-black/65 via-black/15 to-transparent',
  strong: 'bg-gradient-to-t from-black/80 via-black/30 to-black/5',
}
const SCRIM_TOP = {
  soft: 'bg-gradient-to-b from-black/45 via-black/5 to-transparent',
  medium: 'bg-gradient-to-b from-black/65 via-black/15 to-transparent',
  strong: 'bg-gradient-to-b from-black/80 via-black/30 to-black/5',
}
const SCRIM_LEFT = {
  soft: 'bg-gradient-to-r from-black/45 via-black/10 to-transparent',
  medium: 'bg-gradient-to-r from-black/60 via-black/20 to-transparent',
  strong: 'bg-gradient-to-r from-black/75 via-black/35 to-black/5',
}
const SCRIM_RIGHT = {
  soft: 'bg-gradient-to-l from-black/45 via-black/10 to-transparent',
  medium: 'bg-gradient-to-l from-black/60 via-black/20 to-transparent',
  strong: 'bg-gradient-to-l from-black/75 via-black/35 to-black/5',
}
const SCRIM_FLAT = { soft: 'bg-black/15', medium: 'bg-black/30', strong: 'bg-black/45' }
const SCRIM_LIGHT = {
  soft: 'bg-gradient-to-t from-white/50 via-white/0 to-transparent',
  medium: 'bg-gradient-to-t from-white/70 via-white/10 to-transparent',
  strong: 'bg-white/55',
}

/**
 * Scrim layers. Mobile (< md) uses a bottom gradient for bottom positions or flat for centered,
 * desktop follows the desktop position. Returns '' for scrim="none".
 */
export function scrimClasses(
  position: HeroPosition,
  tone: HeroTone,
  scrim: HeroScrim,
  mobilePosition: HeroPosition = position,
): { mobile: string; desktop: string } {
  if (scrim === 'none') return { mobile: '', desktop: '' }
  const s = scrim === 'auto' ? (position === 'centered' ? 'soft' : 'medium') : scrim
  if (tone === 'dark') return { mobile: SCRIM_LIGHT[s], desktop: SCRIM_LIGHT[s] }
  const pick = (p: HeroPosition) => {
    if (p.startsWith('bottom')) return SCRIM_BOTTOM[s]
    if (p.startsWith('top')) return SCRIM_TOP[s]
    if (p === 'middle-left') return SCRIM_LEFT[s]
    if (p === 'middle-right') return SCRIM_RIGHT[s]
    return SCRIM_FLAT[s]
  }
  // On narrow screens side gradients don't cover the copy, so fall back to bottom/flat.
  const mobile = mobilePosition.startsWith('top') ? SCRIM_TOP[s] : mobilePosition === 'centered' ? SCRIM_FLAT[s] : SCRIM_BOTTOM[s]
  return { mobile, desktop: pick(position) }
}
