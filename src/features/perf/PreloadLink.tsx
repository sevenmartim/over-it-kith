import { forwardRef, useEffect, useRef, type FocusEvent, type MouseEvent, type TouchEvent } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { preloadRoute } from './lazyRoute'
import { assetUrl } from '../../utils/assetUrl'

export interface PreloadLinkProps extends LinkProps {
  /**
   * When to fetch the target route chunk.
   * - "intent" (default): on hover / focus / touchstart
   * - "viewport": when the link scrolls into view
   * - "none": behave like a plain <Link>
   */
  preload?: 'intent' | 'viewport' | 'none'
  /** Optional image URLs to warm up together with the route chunk (e.g. the PDP hero). */
  preloadImages?: string[]
}

const warmImages = (urls?: string[]) => {
  urls?.forEach((u) => {
    const img = new Image()
    img.decoding = 'async'
    img.src = assetUrl(u)
  })
}

/** Drop-in replacement for react-router's <Link> that prefetches the destination route chunk. */
const PreloadLink = forwardRef<HTMLAnchorElement, PreloadLinkProps>(function PreloadLink(
  { preload = 'intent', preloadImages, to, onMouseEnter, onFocus, onTouchStart, ...rest },
  forwardedRef,
) {
  const localRef = useRef<HTMLAnchorElement | null>(null)
  const done = useRef(false)
  const href = typeof to === 'string' ? to : `${to.pathname ?? ''}${to.search ?? ''}`

  const trigger = () => {
    if (done.current || preload === 'none') return
    done.current = true
    preloadRoute(href)
    warmImages(preloadImages)
  }

  useEffect(() => {
    if (preload !== 'viewport' || !localRef.current || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        trigger()
        io.disconnect()
      }
    })
    io.observe(localRef.current)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preload, href])

  return (
    <Link
      {...rest}
      to={to}
      ref={(node) => {
        localRef.current = node
        if (typeof forwardedRef === 'function') forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      }}
      onMouseEnter={(e: MouseEvent<HTMLAnchorElement>) => {
        if (preload === 'intent') trigger()
        onMouseEnter?.(e)
      }}
      onFocus={(e: FocusEvent<HTMLAnchorElement>) => {
        if (preload === 'intent') trigger()
        onFocus?.(e)
      }}
      onTouchStart={(e: TouchEvent<HTMLAnchorElement>) => {
        if (preload === 'intent') trigger()
        onTouchStart?.(e)
      }}
    />
  )
})

export default PreloadLink
