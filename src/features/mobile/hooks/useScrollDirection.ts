import { useEffect, useState } from 'react'

export type ScrollDirection = 'up' | 'down'

/** Reports the last significant scroll direction (ignores jitter below `threshold` px). */
export function useScrollDirection(threshold = 8): ScrollDirection {
  const [dir, setDir] = useState<ScrollDirection>('up')
  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        if (Math.abs(y - last) >= threshold) {
          setDir(y > last && y > 0 ? 'down' : 'up')
          last = y
        }
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return dir
}
