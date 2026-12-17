import { Link } from 'react-router-dom'
import { img } from '../assets'
import Carousel from '../components/Carousel'
import { IconPlay } from '../components/Icons'
import { FilmGrid } from '../components/Section'
import { NW } from '../context'
import { filmBySlug, filmsByDate, focusOf, homeCuration, moreToLove, resolveFilms, seriesBySlug } from '../data'
import { useDocTitle } from '../state'

export default function Home() {
  useDocTitle('Global Culture Video Channel')
  const hero = filmBySlug(homeCuration.hero) ?? filmsByDate[0]
  const featured = seriesBySlug(homeCuration.featuredSeries.series)

  return (
    <>
      <section className="nw-container nw-hero-wrap" aria-label="Featured film">
        <div className="nw-hero">
          <div className="nw-hero__media">
            <img src={img(hero.image)} alt="" fetchPriority="high" style={{ objectPosition: focusOf(hero.image, hero.focus) }} />
          </div>
          <div className="nw-hero__text">
            <h1 className="nw-hero__title">{hero.title}</h1>
            <p className="nw-hero__dek">{hero.dek}</p>
            <Link to={NW.film(hero.slug)} className="nw-watch">
              <IconPlay size={16} /> Watch
            </Link>
          </div>
        </div>
      </section>

      <Carousel id="latest" title="Latest Films" films={filmsByDate.filter((f) => f.slug !== hero.slug).slice(0, 14)} />

      {homeCuration.topicRows.map((row) => (
        <FilmGrid key={row.title} title={row.title} films={resolveFilms(row.films)} cols={3} variant="medium" />
      ))}

      {featured ? (
        <FilmGrid
          title={
            <Link to={NW.series(featured.slug)} className="nw-title__link">
              Featured Series: {featured.title}
            </Link>
          }
          films={resolveFilms(homeCuration.featuredSeries.films)}
          cols={2}
          variant="large"
        />
      ) : null}

      <Carousel title="Nowness Picks" films={resolveFilms(homeCuration.picks)} />

      <section className="nw-section nw-container" aria-labelledby="nw-mtl">
        <h2 className="nw-title" id="nw-mtl">More to Love</h2>
        <div className="nw-grid nw-grid--3">
          {moreToLove.map((m) => (
            <article key={m.title} className="nw-mtl">
              <Link to={m.to} className="nw-mtl__link">
                <div className="nw-thumb">
                  <img src={img(m.image)} alt="" loading="lazy" style={{ objectPosition: focusOf(m.image) }} />
                </div>
                <p className="nw-card__kicker">{m.kicker}</p>
                <h3 className="nw-mtl__title">{m.title}</h3>
              </Link>
              <p className="nw-mtl__body">{m.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
