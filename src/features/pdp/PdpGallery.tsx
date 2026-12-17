import { useEffect, useRef, useState } from 'react'
import type { GalleryImage } from './pdpData'
import ZoomLightbox from './ZoomLightbox'

export interface PdpGalleryProps {
  images: GalleryImage[]
  title: string
  /**
   * Changes whenever the variant changes (e.g. the product slug). The gallery resets
   * to the first frame and cross-fades in the new colorway's imagery.
   */
  variantKey: string
  /** Optional badge rendered over the first image (e.g. "New") */
  badge?: string
}

/**
 * Kith-style vertical PDP gallery.
 * - ≥768px: sticky thumbnail rail + full-bleed vertically stacked frames; rail highlights the frame in view.
 * - <768px: horizontal snap carousel with progress hairline and counter.
 * Any frame opens the high-res ZoomLightbox.
 */
export default function PdpGallery({ images, title, variantKey, badge }: PdpGalleryProps) {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [fadeKey, setFadeKey] = useState(variantKey)
  const frames = useRef<(HTMLButtonElement | null)[]>([])
  const mobileTrack = useRef<HTMLDivElement>(null)

  // Variant sync: reset to the first frame when the colorway changes (not on first mount)
  const root = useRef<HTMLDivElement>(null)
  const mounted = useRef(false)
  useEffect(() => {
    setActive(0)
    setFadeKey(variantKey)
    mobileTrack.current?.scrollTo({ left: 0 })
    if (mounted.current && root.current) {
      const top = root.current.getBoundingClientRect().top + window.scrollY - 120
      if (window.scrollY > top) window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }
    mounted.current = true
  }, [variantKey])

  // Desktop: track which frame is most in view
  useEffect(() => {
    const els = frames.current.slice(0, images.length).filter((el): el is HTMLButtonElement => !!el)
    if (!els.length || typeof IntersectionObserver === 'undefined') return
    const ratios = new Map<Element, number>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => ratios.set(e.target, e.intersectionRatio))
        let best = -1
        let bestRatio = 0
        els.forEach((el, i) => {
          const r = ratios.get(el) ?? 0
          if (r > bestRatio) {
            bestRatio = r
            best = i
          }
        })
        if (best >= 0) setActive(best)
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [images])

  const scrollToFrame = (i: number) => {
    const el = frames.current[i]
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 110
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <div ref={root} className="relative">
      {/* ——— Desktop / tablet: thumbnail rail + vertical stack ——— */}
      <div className="hidden md:grid grid-cols-[64px_1fr] lg:grid-cols-[72px_1fr] gap-4">
        <div className="relative">
          <ul className="sticky top-[120px] flex flex-col gap-2" aria-label="Product images">
            {images.map((img, i) => (
              <li key={img.src + i}>
                <button
                  onClick={() => scrollToFrame(i)}
                  aria-label={`Scroll to image ${i + 1}`}
                  aria-current={i === active}
                  className={`block w-full aspect-[4/5] bg-tile border transition-colors ${
                    i === active ? 'border-black' : 'border-transparent hover:border-neutral-400'
                  }`}
                >
                  <img src={img.src} alt="" className="h-full w-full object-cover" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div key={fadeKey} className="flex flex-col gap-2 animate-fade-in">
          {images.map((img, i) => (
            <button
              key={img.src + i}
              ref={(el) => {
                frames.current[i] = el
              }}
              onClick={() => setLightbox(i)}
              aria-label={`Open zoom view of image ${i + 1}`}
              className="group relative block w-full aspect-[4/5] bg-tile overflow-hidden cursor-zoom-in"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading={i < 2 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              {i === 0 && badge ? (
                <span className="absolute top-4 left-4 micro !text-[10px] bg-white px-2 py-1">{badge}</span>
              ) : null}
              {img.kind === 'editorial' ? (
                <span className="absolute bottom-4 left-4 micro !text-[9px] text-white/90 drop-shadow">Editorial</span>
              ) : null}
              <span className="absolute bottom-4 right-4 micro !text-[9px] bg-white/90 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Zoom
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ——— Mobile: swipe carousel ——— */}
      <div className="md:hidden relative">
        <div
          key={fadeKey}
          ref={mobileTrack}
          className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory animate-fade-in"
          onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        >
          {images.map((img, i) => (
            <button
              key={img.src + i}
              onClick={() => setLightbox(i)}
              aria-label={`Open zoom view of image ${i + 1}`}
              className="snap-center shrink-0 w-full aspect-[4/5] bg-tile"
            >
              <img src={img.src} alt={img.alt} className="h-full w-full object-cover" loading={i === 0 ? 'eager' : 'lazy'} />
            </button>
          ))}
        </div>
        {badge ? <span className="absolute top-3 left-3 micro !text-[9px] bg-white px-2 py-1 pointer-events-none">{badge}</span> : null}
        <span className="absolute top-3 right-3 micro !text-[9px] bg-white/90 px-2 py-1 pointer-events-none">
          {active + 1} / {images.length}
        </span>
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-black/10" aria-hidden="true">
          <div
            className="h-full bg-black transition-[width,margin] duration-300"
            style={{ width: `${100 / images.length}%`, marginLeft: `${(100 / images.length) * active}%` }}
          />
        </div>
      </div>

      <ZoomLightbox images={images} index={lightbox} onIndexChange={setLightbox} onClose={() => setLightbox(null)} title={title} />
    </div>
  )
}
