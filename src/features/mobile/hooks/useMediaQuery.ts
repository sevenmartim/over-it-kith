import { useSyncExternalStore } from 'react'

/** Shared breakpoints, mirroring Tailwind v4 defaults (sm 640, md 768, lg 1024). */
export const MQ = {
  /** Phones (<768px) — e.g. 390px iPhone */
  mobile: '(max-width: 767px)',
  /** Tablets (768–1023px) — e.g. 768px iPad portrait */
  tablet: '(min-width: 768px) and (max-width: 1023px)',
  /** Anything below the desktop layout (<1024px) */
  belowDesktop: '(max-width: 1023px)',
  desktop: '(min-width: 1024px)',
  coarsePointer: '(pointer: coarse)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
} as const

/**
 * Subscribe to a CSS media query. SSR-safe (returns `serverDefault` without window)
 * and tear-free via useSyncExternalStore.
 */
export function useMediaQuery(query: string, serverDefault = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {}
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : serverDefault),
    () => serverDefault,
  )
}

export const useIsMobile = () => useMediaQuery(MQ.mobile)
export const useIsTablet = () => useMediaQuery(MQ.tablet)
export const useIsBelowDesktop = () => useMediaQuery(MQ.belowDesktop)
export const useIsTouch = () => useMediaQuery(MQ.coarsePointer)
export const usePrefersReducedMotion = () => useMediaQuery(MQ.reducedMotion)
