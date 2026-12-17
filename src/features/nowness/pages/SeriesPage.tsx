import { Link, useParams } from 'react-router-dom'
import { img } from '../assets'
import { IconPlay } from '../components/Icons'
import { Banner, FilmGrid } from '../components/Section'
import { NW } from '../context'
import { filmsInSeries, focusOf, series, seriesBySlug } from '../data'
import { useDocTitle } from '../state'
import NotFound from './NotFound'

export default function SeriesPage() {
  const { slug = '' } = useParams()
  const s = seriesBySlug(slug)
  useDocTitle(s ? `${s.title} — Series` : 'Series not found')
  if (!s) return <NotFound />
  const eps = filmsInSeries(s.slug)
  const others = series.filter((o) => o.slug !== s.slug)

  return (
    <>
      <Banner title={s.title} subtitle={s.tagline} image={img(s.cover)} focus={focusOf(s.cover)} />
      <div className="nw-container nw-intro">
        <p>{s.description}</p>
        {eps[0] ? (
          <Link to={NW.film(eps[0].slug)} className="nw-watch nw-watch--dark">
            <IconPlay size={14} /> Watch latest episode
          </Link>
        ) : null}
      </div>
      <FilmGrid title={`Episodes (${eps.length})`} films={eps} cols={3} variant="medium" showDate />
      <section className="nw-section nw-container" aria-labelledby="nw-more-series">
        <h2 className="nw-title" id="nw-more-series">More Series</h2>
        <ul className="nw-pills">
          {others.map((o) => (
            <li key={o.slug}>
              <Link to={NW.series(o.slug)} className="nw-chip">{o.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
