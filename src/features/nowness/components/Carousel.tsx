import { useCallback, useEffect, useRef, useState } from 'react'
import type { Film } from '../data'
import FilmCard from './FilmCard'
import { IconChevronLeft, IconChevronRight } from './Icons'

interface Props {
  title: string
  films: Film[]
  id?: string
  list?: string
}

/** "LATEST FILMS"-style horizontal rail: ~6 cards visible on desktop, square chevrons under the row. */
export default function Carousel({ title, films, id, list }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const measure = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 })
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure, films])

  const page = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' })
  }

  return (
    <section className="nw-section nw-container" id={id} aria-label={title}>
      <h2 className="nw-title">{title}</h2>
      <div className="nw-carousel">
        <div className="nw-carousel__track" ref={track} onScroll={measure}>
          {films.map((f) => (
            <div className="nw-carousel__item" key={f.slug}>
              <FilmCard film={f} list={list} />
            </div>
          ))}
        </div>
        <div className="nw-carousel__nav">
          <button type="button" className="nw-square" onClick={() => page(-1)} disabled={edges.start} aria-label={`Previous ${title}`}>
            <IconChevronLeft size={16} />
          </button>
          <button type="button" className="nw-square" onClick={() => page(1)} disabled={edges.end} aria-label={`Next ${title}`}>
            <IconChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
