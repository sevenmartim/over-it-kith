import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { ChevronLeft, ChevronRight, CloseIcon, MinusIcon, PlusIcon } from '../../components/Icons'
import type { GalleryImage } from './pdpData'
import { useModalBehavior } from './useModalBehavior'
import { assetUrl } from '../../utils/assetUrl'

export interface ZoomLightboxProps {
  images: GalleryImage[]
  /** Index of the open image, or null when closed */
  index: number | null
  onIndexChange: (index: number) => void
  onClose: () => void
  /** Product title used for the dialog label */
  title: string
  /** Zoom factor when zoomed in (default 2.5) */
  zoomScale?: number
}

/**
 * Full-screen, high-res image viewer. Click / tap toggles zoom at the pointer position;
 * while zoomed, moving the pointer (desktop) or dragging (touch) pans the image.
 * Arrow keys navigate, +/- zoom, Escape closes. Thumbnail strip at the bottom.
 */
export default function ZoomLightbox({ images, index, onIndexChange, onClose, title, zoomScale = 2.5 }: ZoomLightboxProps) {
  const open = index !== null
  const ref = useModalBehavior<HTMLDivElement>(open, onClose)
  const [zoomed, setZoomed] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })
  const [loaded, setLoaded] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null)

  const count = images.length
  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return
      onIndexChange((index + dir + count) % count)
    },
    [index, count, onIndexChange],
  )

  useEffect(() => {
    setZoomed(false)
    setOrigin({ x: 50, y: 50 })
    setLoaded(false)
  }, [index])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === '+' || e.key === '=') setZoomed(true)
      else if (e.key === '-') setZoomed(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, go])

  // Preload neighbours for instant navigation
  useEffect(() => {
    if (index === null) return
    ;[index + 1, index - 1].forEach((i) => {
      const img = new Image()
      img.src = assetUrl(images[(i + count) % count].src)
    })
  }, [index, images, count])

  if (index === null) return null
  const current = images[index]

  const pointToOrigin = (clientX: number, clientY: number) => {
    const r = stage.current?.getBoundingClientRect()
    if (!r) return origin
    return {
      x: Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)),
      y: Math.min(100, Math.max(0, ((clientY - r.top) / r.height) * 100)),
    }
  }

  const onStageClick = (e: MouseEvent) => {
    if (drag.current?.moved) return
    if (!zoomed) setOrigin(pointToOrigin(e.clientX, e.clientY))
    setZoomed((z) => !z)
  }

  const onPointerDown = (e: PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, ox: origin.x, oy: origin.y, moved: false }
  }
  const onPointerMove = (e: PointerEvent) => {
    if (!zoomed) return
    if (e.pointerType === 'mouse') {
      setOrigin(pointToOrigin(e.clientX, e.clientY))
      return
    }
    // touch / pen: drag to pan (inverse direction, like moving the photo)
    const d = drag.current
    const r = stage.current?.getBoundingClientRect()
    if (!d || !r) return
    const dx = ((e.clientX - d.x) / r.width) * 100
    const dy = ((e.clientY - d.y) / r.height) * 100
    if (Math.abs(dx) + Math.abs(dy) > 2) d.moved = true
    setOrigin({ x: Math.min(100, Math.max(0, d.ox - dx)), y: Math.min(100, Math.max(0, d.oy - dy)) })
  }
  const onPointerUp = (e: PointerEvent) => {
    const d = drag.current
    // swipe to navigate when not zoomed (touch)
    if (d && !zoomed && e.pointerType !== 'mouse') {
      const dx = e.clientX - d.x
      if (Math.abs(dx) > 50) {
        d.moved = true
        go(dx < 0 ? 1 : -1)
      }
    }
    window.setTimeout(() => (drag.current = null), 0)
  }

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — image ${index + 1} of ${count}`}
      tabIndex={-1}
      className="fixed inset-0 z-[100] bg-white flex flex-col animate-fade-in outline-none"
    >
      <div className="h-14 md:h-16 shrink-0 flex items-center justify-between px-4 md:px-8 border-b border-hair">
        <p className="micro text-muted" aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </p>
        <p className="hidden md:block micro truncate px-6">{title}</p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
            aria-pressed={zoomed}
            className="h-10 w-10 flex items-center justify-center hover:bg-tile"
          >
            {zoomed ? <MinusIcon /> : <PlusIcon />}
          </button>
          <button onClick={onClose} aria-label="Close image viewer" className="h-10 w-10 flex items-center justify-center hover:bg-tile">
            <CloseIcon />
          </button>
        </div>
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center bg-white">
        <div
          ref={stage}
          onClick={onStageClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (drag.current = null)}
          className={`relative h-full w-full overflow-hidden touch-none select-none ${zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
        >
          {!loaded ? <div className="absolute inset-0 flex items-center justify-center micro text-muted">Loading</div> : null}
          <img
            key={current.src}
            src={assetUrl(current.src)}
            alt={current.alt}
            draggable={false}
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 h-full w-full object-contain transition-[transform,opacity] ease-out ${loaded ? 'opacity-100' : 'opacity-0'} ${zoomed ? 'duration-150' : 'duration-300'}`}
            style={{ transform: `scale(${zoomed ? zoomScale : 1})`, transformOrigin: `${origin.x}% ${origin.y}%` }}
          />
        </div>

        {count > 1 ? (
          <>
            <button
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 h-11 w-11 bg-white/90 flex items-center justify-center hover:bg-white"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 h-11 w-11 bg-white/90 flex items-center justify-center hover:bg-white"
            >
              <ChevronRight />
            </button>
          </>
        ) : null}

        <p className="pointer-events-none absolute bottom-3 inset-x-0 text-center micro !text-[10px] text-muted">
          {zoomed ? 'Move to pan · click to zoom out' : 'Click or tap to zoom'}
        </p>
      </div>

      <div className="shrink-0 border-t border-hair">
        <div className="no-scrollbar flex justify-start md:justify-center gap-2 overflow-x-auto px-4 py-3">
          {images.map((img, i) => (
            <button
              key={img.src + i}
              onClick={() => onIndexChange(i)}
              aria-label={`View image ${i + 1}`}
              aria-current={i === index}
              className={`shrink-0 h-16 w-[52px] md:h-20 md:w-16 bg-white border transition-colors ${i === index ? 'border-black' : 'border-transparent hover:border-neutral-400'}`}
            >
              <img src={assetUrl(img.src)} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
