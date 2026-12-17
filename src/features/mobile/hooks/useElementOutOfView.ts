import { useEffect, useState, type RefObject } from 'react'

interface Options {
  /** Element to observe (takes precedence over `selector`). */
  ref?: RefObject<Element | null>
  /** CSS selector resolved after mount (and re-resolved on `deps` change). */
  selector?: string
  /** Fallback when no element is found: out of view once scrollY exceeds this. */
  fallbackScrollY?: number
  /** Px offset from the top treated as hidden (e.g. fixed header height). */
  topOffset?: number
  deps?: unknown[]
}

/**
 * True once the target's bottom edge has scrolled *above* the viewport (minus topOffset) (not merely below the fold),
 * which is the classic trigger for a sticky "buy bar".
 */
export function useElementOutOfView({ ref, selector, fallbackScrollY = 480, topOffset = 0, deps = [] }: Options): boolean {
  const [out, setOut] = useState(false)
  useEffect(() => {
    const el = ref?.current ?? (selector ? document.querySelector(selector) : null)
    // Scroll/resize + rect check (rAF-throttled). Unlike IntersectionObserver this also
    // catches jumps that skip over the element entirely (anchor links, fast flings).
    let frame = 0
    const measure = () => {
      frame = 0
      setOut(el ? el.getBoundingClientRect().bottom < topOffset : window.scrollY > fallbackScrollY)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, selector, fallbackScrollY, topOffset, ...deps])
  return out
}
