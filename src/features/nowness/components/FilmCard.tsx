import { Link } from 'react-router-dom'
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

export function Thumb({ film, eager, className = '' }: { film: Film; eager?: boolean; className?: string }) {
  return (
    <div className={`nw-thumb ${className}`}>
      <img src={img(film.image)} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: focusOf(film.image, film.focus) }} />
      <span className="nw-badge">{film.duration}</span>
    </div>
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
