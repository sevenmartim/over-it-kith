import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(cb: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {}
  const mql = window.matchMedia(QUERY)
  mql.addEventListener('change', cb)
  // Also react to the manual opt-in class toggled on <html>.
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => {
    mql.removeEventListener('change', cb)
    mo.disconnect()
  }
}

/** Synchronous, non-hook check (safe on the server: returns false). */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  if (document.documentElement.classList.contains('oi-reduce-motion')) return true
  return !!window.matchMedia?.(QUERY).matches
}

/**
 * True when the user prefers reduced motion — either via the OS setting or the
 * `oi-reduce-motion` class on <html> (see `setReducedMotionOverride`).
 */
export default function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, prefersReducedMotion, () => false)
}

/** Force reduced motion on/off regardless of OS setting (e.g. an accessibility toggle). */
export function setReducedMotionOverride(on: boolean) {
  document.documentElement.classList.toggle('oi-reduce-motion', on)
}
