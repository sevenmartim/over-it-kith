import { Link, useParams } from 'react-router-dom'
import { img } from '../assets'
import { IconPlay } from '../components/Icons'
import { Banner } from '../components/Section'
import { NW } from '../context'
import { focusOf, formatCardDate, playlistBySlug, playlists, resolveFilms, seriesBySlug, totalDuration } from '../data'
import { useDocTitle } from '../state'
import NotFound from './NotFound'

export default function PlaylistPage() {
  const { slug = '' } = useParams()
  const p = playlistBySlug(slug)
  useDocTitle(p ? `${p.title} — Playlist` : 'Playlist not found')
  if (!p) return <NotFound />
  const list = resolveFilms(p.films)

  const cover = p.cover ?? list[0]?.image

  return (
    <>
      <Banner title={p.title} subtitle={`Curated by ${p.curator} · ${list.length} films · ${totalDuration(list)}`} image={cover ? img(cover) : undefined} focus={focusOf(cover)} />
      <div className="nw-container nw-intro">
        <p>{p.description}</p>
        {list[0] ? (
          <Link to={NW.film(list[0].slug, p.slug)} className="nw-watch nw-watch--dark">
            <IconPlay size={14} /> Play all
          </Link>
        ) : null}
      </div>
      <section className="nw-section nw-container">
        <ol className="nw-tracklist">
          {list.map((f, i) => (
            <li key={f.slug}>
              <Link to={NW.film(f.slug, p.slug)} className="nw-track">
                <span className="nw-track__n">{String(i + 1).padStart(2, '0')}</span>
                <span className="nw-thumb">
                  <img src={img(f.image)} alt="" loading="lazy" style={{ objectPosition: focusOf(f.image, f.focus) }} />
                  <span className="nw-badge">{f.duration}</span>
                </span>
                <span className="nw-track__text">
                  <span className="nw-card__kicker">{seriesBySlug(f.series)?.title}</span>
                  <span className="nw-track__title">{f.title}</span>
                  <span className="nw-track__dek">{f.dek}</span>
                  <span className="nw-card__date">{formatCardDate(f.date)} · {f.director}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section className="nw-section nw-container">
        <h2 className="nw-title">More Playlists</h2>
        <ul className="nw-pills">
          {playlists.filter((o) => o.slug !== p.slug).map((o) => (
            <li key={o.slug}><Link to={NW.playlist(o.slug)} className="nw-chip">{o.title}</Link></li>
          ))}
        </ul>
      </section>
    </>
  )
}
