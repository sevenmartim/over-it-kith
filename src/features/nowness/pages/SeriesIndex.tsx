import { Link } from 'react-router-dom'
import { img } from '../assets'
import { Banner, FilmGrid } from '../components/Section'
import { NW } from '../context'
import { filmsByDate, filmsInSeries, focusOf, series } from '../data'
import { useDocTitle } from '../state'

export default function SeriesIndex() {
  useDocTitle('Series')
  return (
    <>
      <Banner title="Series" subtitle="Original series from NOWNESS × OVER IT — studios, cities, bodies in motion and the materials we wear." />
      <FilmGrid title="Latest Episodes" films={filmsByDate.slice(0, 4)} cols={2} variant="large" showSeries />
      <section className="nw-section nw-container" aria-labelledby="nw-all-series">
        <h2 className="nw-title" id="nw-all-series">All Series</h2>
        <div className="nw-grid nw-grid--3">
          {series.map((s) => {
            const count = filmsInSeries(s.slug).length
            return (
              <article key={s.slug} className="nw-card nw-card--medium">
                <Link to={NW.series(s.slug)} className="nw-card__link">
                  <div className="nw-thumb">
                    <img src={img(s.cover)} alt="" loading="lazy" style={{ objectPosition: focusOf(s.cover) }} />
                    <span className="nw-badge">{count} {count === 1 ? 'film' : 'films'}</span>
                  </div>
                  <div className="nw-card__body">
                    <h3 className="nw-card__title">{s.title}</h3>
                    <p className="nw-card__dek">{s.tagline}</p>
                  </div>
                </Link>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
