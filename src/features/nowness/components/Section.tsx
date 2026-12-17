import type { ReactNode } from 'react'
import type { Film } from '../data'
import FilmCard, { type FilmCardVariant } from './FilmCard'
import { img } from '../assets'

export function SectionTitle({ children, as: Tag = 'h2' }: { children: ReactNode; as?: 'h1' | 'h2' }) {
  return <Tag className="nw-title">{children}</Tag>
}

/** Black inset banner used on Series / Topics / Picks / Playlists index pages. */
export function Banner({ title, subtitle, image, focus }: { title: string; subtitle?: string; image?: string; focus?: string }) {
  return (
    <div className="nw-container">
      <header className={`nw-banner${image ? ' nw-banner--image' : ''}`}>
        {image ? <img className="nw-banner__img" src={img(image)} alt="" style={focus ? { objectPosition: focus } : undefined} /> : null}
        <div className="nw-banner__inner">
          <h1 className="nw-banner__title">{title}</h1>
          {subtitle ? <p className="nw-banner__sub">{subtitle}</p> : null}
        </div>
      </header>
    </div>
  )
}

interface GridProps {
  title?: ReactNode
  films: Film[]
  cols?: 2 | 3 | 4
  variant?: FilmCardVariant
  list?: string
  showDate?: boolean
  showSeries?: boolean
  id?: string
  children?: ReactNode
}

export function FilmGrid({ title, films, cols = 3, variant = 'medium', list, showDate, showSeries, id, children }: GridProps) {
  return (
    <section className="nw-section nw-container" id={id}>
      {title ? <h2 className="nw-title">{title}</h2> : null}
      <div className={`nw-grid nw-grid--${cols}`}>
        {films.map((f) => (
          <FilmCard key={f.slug} film={f} variant={variant} list={list} showDate={showDate} showSeries={showSeries} />
        ))}
      </div>
      {children}
    </section>
  )
}
