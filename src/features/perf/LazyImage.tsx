import { useEffect, useRef, useState, type CSSProperties, type ImgHTMLAttributes } from 'react'
import { assetUrl } from '../../utils/assetUrl'

export interface LazyImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'loading' | 'onLoad' | 'onError'> {
  /** Image URL (must be a real file under /public, e.g. /images/overit-brand/…jpg). */
  src: string
  /** Alt text. Pass "" for decorative images. */
  alt: string
  /** CSS aspect ratio of the frame, e.g. "4/5" (product tile), "16/9", "3/4". Omit to let the parent size the frame. */
  aspect?: string
  /** Above-the-fold image: loads eagerly with fetchpriority="high" and skips the observer. */
  priority?: boolean
  /** IntersectionObserver rootMargin — how early to start loading before entering the viewport. */
  rootMargin?: string
  /** object-fit for the image. Default "cover". */
  fit?: 'cover' | 'contain'
  /** Classes for the outer frame (the #F5F5F5 tile). */
  frameClassName?: string
  /** Classes for the <img> itself. */
  className?: string
  /** Optional fallback image used if `src` fails to load. If it also fails, the empty tile is kept (never a broken icon). */
  fallbackSrc?: string
  /** Fade-in duration in ms. 0 disables the transition. Default 400. */
  fadeMs?: number
  onLoad?: () => void
  onError?: () => void
}

const supportsIO = typeof window !== 'undefined' && 'IntersectionObserver' in window

/**
 * Lazy, layout-stable image for the OVER IT storefront.
 *
 * - Renders a #F5F5F5 tile (Kith-style) that reserves space via `aspect`, so there is no CLS.
 * - Only assigns `src` once the frame is within `rootMargin` of the viewport (plus native loading="lazy" as a backstop).
 * - Fades the image in after decode; on error swaps to `fallbackSrc` or keeps the clean empty tile.
 */
export default function LazyImage({
  src,
  alt,
  aspect,
  priority = false,
  rootMargin = '300px 0px',
  fit = 'cover',
  frameClassName = '',
  className = '',
  fallbackSrc,
  fadeMs = 400,
  onLoad,
  onError,
  style,
  ...imgProps
}: LazyImageProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(priority || !supportsIO)
  const [loaded, setLoaded] = useState(false)
  const [currentSrc, setCurrentSrc] = useState(src)
  const [failed, setFailed] = useState(false)

  // Reset when the source changes (e.g. colour swatch switch).
  useEffect(() => {
    setCurrentSrc(src)
    setLoaded(false)
    setFailed(false)
  }, [src])

  useEffect(() => {
    if (inView) return
    const el = frameRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [inView, rootMargin])

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc)
      return
    }
    setFailed(true)
    onError?.()
  }

  const frameStyle: CSSProperties | undefined = aspect ? { aspectRatio: aspect } : undefined
  const imgStyle: CSSProperties = {
    ...style,
    opacity: loaded ? 1 : 0,
    transition: fadeMs ? `opacity ${fadeMs}ms ease-out` : undefined,
  }

  return (
    <div
      ref={frameRef}
      className={`relative overflow-hidden bg-tile ${aspect ? 'w-full' : 'h-full w-full'} ${frameClassName}`}
      style={frameStyle}
      data-loaded={loaded || undefined}
    >
      {inView && !failed ? (
        <img
          {...imgProps}
          src={assetUrl(currentSrc)}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => {
            setLoaded(true)
            onLoad?.()
          }}
          onError={handleError}
          className={`absolute inset-0 h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
          style={imgStyle}
        />
      ) : null}
      {failed && alt ? <span className="sr-only">{alt}</span> : null}
    </div>
  )
}
