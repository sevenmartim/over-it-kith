import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import ProductCard from './ProductCard'
import { ChevronLeft, ChevronRight } from './Icons'

interface Props {
  title: string
  viewAll?: string
  products: Product[]
}

export default function ProductCarousel({ title, viewAll, products }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' })
  }

  return (
    <section className="py-12 md:py-16" aria-label={title}>
      <div className="mx-auto max-w-[1440px] px-4 md:px-10">
        <div className="flex items-end justify-between mb-5 md:mb-7">
          <h2 className="micro !text-[13px] !tracking-[0.14em] font-semibold">{title}</h2>
          <div className="flex items-center gap-4">
            {viewAll ? (
              <Link to={viewAll} className="micro underline underline-offset-4 hover:opacity-60">
                View All
              </Link>
            ) : null}
            <div className="hidden md:flex items-center gap-1">
              <button onClick={() => scroll(-1)} disabled={!canPrev} aria-label={`Previous ${title}`} className="h-9 w-9 border border-hair flex items-center justify-center hover:border-black disabled:opacity-30 disabled:hover:border-hair">
                <ChevronLeft />
              </button>
              <button onClick={() => scroll(1)} disabled={!canNext} aria-label={`Next ${title}`} className="h-9 w-9 border border-hair flex items-center justify-center hover:border-black disabled:opacity-30 disabled:hover:border-hair">
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
        <div
          ref={track}
          onScroll={update}
          className="no-scrollbar flex gap-3 md:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth -mx-4 px-4 md:mx-0 md:px-0 scroll-px-4 md:scroll-px-0"
        >
          {products.map((p) => (
            <div key={p.id} className="snap-start shrink-0 w-[58%] sm:w-[40%] md:w-[calc((100%-3*1.25rem)/4)]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
