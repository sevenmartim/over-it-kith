import { Link, useSearchParams } from 'react-router-dom'
import { img } from '../assets'
import { Banner, FilmGrid } from '../components/Section'
import { NW } from '../context'
import { films, filmsInTopic, filmsWithTag, focusOf, topics } from '../data'
import { useDocTitle } from '../state'

export default function TopicsIndex() {
  const [params] = useSearchParams()
  const tag = params.get('tag')
  useDocTitle(tag ? `Films tagged ${tag}` : 'Topics')

  if (tag) {
    const tagged = films.filter((f) => f.location === tag).concat(filmsWithTag(tag).filter((f) => f.location !== tag))
    return (
      <>
        <Banner title={tag} subtitle={`${tagged.length} related ${tagged.length === 1 ? 'film' : 'films'}`} />
        {tagged.length ? (
          <FilmGrid films={tagged} cols={3} variant="medium" showDate />
        ) : (
          <p className="nw-container nw-intro">No films with this tag yet.</p>
        )}
        <div className="nw-center">
          <Link to={NW.topicsIndex} className="nw-btn-outline nw-btn-outline--sm">All topics</Link>
        </div>
      </>
    )
  }

  return (
    <>
      <Banner title="Topics" subtitle="Explore the channel by subject." />
      <section className="nw-section nw-container" aria-label="All topics">
        <div className="nw-topic-tiles">
          {topics.map((t) => {
            const n = filmsInTopic(t.slug).length
            return (
              <Link key={t.slug} to={NW.topic(t.slug)} className="nw-topic-tile">
                <img src={img(t.cover)} alt="" loading="lazy" style={{ objectPosition: focusOf(t.cover) }} />
                <span className="nw-topic-tile__text">
                  <span className="nw-topic-tile__title">{t.title}</span>
                  <span className="nw-topic-tile__count">{n} films</span>
                </span>
              </Link>
            )
          })}
        </div>
      </section>
      {topics.map((t) => (
        <FilmGrid
          key={t.slug}
          title={<Link to={NW.topic(t.slug)} className="nw-title__link">{t.title}</Link>}
          films={filmsInTopic(t.slug).slice(0, 3)}
          cols={3}
          variant="medium"
        />
      ))}
    </>
  )
}
