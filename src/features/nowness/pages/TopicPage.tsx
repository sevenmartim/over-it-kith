import { Link, useParams } from 'react-router-dom'
import { img } from '../assets'
import { Banner, FilmGrid } from '../components/Section'
import { NW } from '../context'
import { filmsInTopic, focusOf, series, topicBySlug, topics } from '../data'
import { useDocTitle } from '../state'
import NotFound from './NotFound'

export default function TopicPage() {
  const { topic: slug = '' } = useParams()
  const t = topicBySlug(slug)
  useDocTitle(t ? t.title : 'Topic not found')
  if (!t) return <NotFound />
  const list = filmsInTopic(t.slug)
  const inSeries = series.filter((s) => list.some((f) => f.series === s.slug))

  return (
    <>
      <Banner title={t.title} subtitle={t.description} image={img(t.cover)} focus={focusOf(t.cover)} />
      <nav className="nw-container nw-subnav" aria-label="Topics">
        {topics.map((o) => (
          <Link key={o.slug} to={NW.topic(o.slug)} className={o.slug === t.slug ? 'is-active' : ''} aria-current={o.slug === t.slug ? 'page' : undefined}>
            {o.title}
          </Link>
        ))}
      </nav>
      {list[0] ? <FilmGrid title="Latest" films={list.slice(0, 2)} cols={2} variant="large" showDate /> : null}
      {list.length > 2 ? <FilmGrid title={`All ${t.title} films`} films={list.slice(2)} cols={3} variant="medium" showDate /> : null}
      {inSeries.length ? (
        <section className="nw-section nw-container">
          <h2 className="nw-title">Series in {t.title}</h2>
          <ul className="nw-pills">
            {inSeries.map((s) => (
              <li key={s.slug}><Link to={NW.series(s.slug)} className="nw-chip">{s.title}</Link></li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}
