import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { prefersReducedMotion } from '../../motion/useReducedMotion'
import { img } from '../assets'
import { NW } from '../context'
import { focusOf, formatCardDate, seriesBySlug, type Film } from '../data'

export type FilmCardVariant = 'small' | 'medium' | 'large'

interface Props {
  film: Film
  variant?: FilmCardVariant
  /** Playlist context passed through to the film page (?list=). */
  list?: string
  showDate?: boolean
  showSeries?: boolean
  eager?: boolean
}

const canHoverPreview = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches &&
  !prefersReducedMotion()

/**
 * Film still with duration badge. Films with a real `videoSrc` fade in a silent, muted preview
 * while the surrounding link is hovered with a mouse; touch devices keep the still.
 */
export function Thumb({ film, eager, className = '', as: Tag = 'div' }: { film: Film; eager?: boolean; className?: string; as?: 'div' | 'span' }) {
  const ref = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [mounted, setMounted] = useState(false)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!film.videoSrc || !el) return
    const host = (el.closest('a') as HTMLElement | null) ?? el
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !canHoverPreview()) return
      setMounted(true)
      setActive(true)
    }
    const leave = () => setActive(false)
    host.addEventListener('pointerenter', enter)
    host.addEventListener('pointerleave', leave)
    return () => {
      host.removeEventListener('pointerenter', enter)
      host.removeEventListener('pointerleave', leave)
    }
  }, [film.videoSrc])

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (active) {
      v.muted = true
      void v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [active, mounted])

  return (
    <Tag ref={ref as never} className={`nw-thumb ${className}`}>
      <img src={img(film.image)} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: focusOf(film.image, film.focus) }} />
      {film.videoSrc && mounted ? (
        <video
          ref={video}
          src={film.videoSrc}
          className={`nw-thumb__preview${active ? ' is-on' : ''}`}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : null}
      <span className="nw-badge">{film.duration}</span>
    </Tag>
  )
}

export default function FilmCard({ film, variant = 'small', list, showDate = variant === 'small', showSeries, eager }: Props) {
  return (
    <article className={`nw-card nw-card--${variant}`}>
      <Link to={NW.film(film.slug, list)} className="nw-card__link" aria-label={`${film.title}, ${film.duration}`}>
        <Thumb film={film} eager={eager} />
        <div className="nw-card__body">
          {showSeries ? <p className="nw-card__kicker">{seriesBySlug(film.series)?.title}</p> : null}
          {showDate ? <p className="nw-card__date">{formatCardDate(film.date)}</p> : null}
          <h3 className="nw-card__title">{film.title}</h3>
          {variant !== 'small' ? <p className="nw-card__dek">{film.dek}</p> : null}
        </div>
      </Link>
    </article>
  )
}
