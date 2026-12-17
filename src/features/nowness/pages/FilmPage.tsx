import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import Price from '../../../components/Price'
import { productBySlug, type Product } from '../../../data/products'
import { img } from '../assets'
import Carousel from '../components/Carousel'
import CinemaPlayer from '../components/CinemaPlayer'
import FilmCard from '../components/FilmCard'
import { IconCheck, IconHeart, IconInfo, IconList, IconPlus } from '../components/Icons'
import { NW } from '../context'
import {
  contributorByName,
  filmBySlug,
  filmsByDate,
  filmsInSeries,
  focusOf,
  formatLongDate,
  playlistBySlug,
  resolveFilms,
  seriesBySlug,
  topicBySlug,
  type Film,
} from '../data'
import { useDocTitle, useMyPlaylist, useQueue, useRatings } from '../state'
import NotFound from './NotFound'

function ActionBar({ film, creditsOpen, onCredits }: { film: Film; creditsOpen: boolean; onCredits: () => void }) {
  const queue = useQueue()
  const saved = useMyPlaylist()
  const { ratings, rate } = useRatings()
  const rating = ratings[film.slug] ?? 0
  const [hoverRating, setHoverRating] = useState(0)
  const inQueue = queue.has(film.slug)
  const inPlaylist = saved.has(film.slug)

  return (
    <div className="nw-actions" role="toolbar" aria-label="Film actions">
      <button type="button" className={`nw-actions__btn${inQueue ? ' is-on' : ''}`} onClick={() => queue.toggle(film.slug)} aria-pressed={inQueue}>
        {inQueue ? <IconCheck size={20} /> : <IconPlus size={20} />} {inQueue ? 'In your queue' : 'Add to queue'}
      </button>
      <button type="button" className={`nw-actions__btn${inPlaylist ? ' is-on' : ''}`} onClick={() => saved.toggle(film.slug)} aria-pressed={inPlaylist}>
        {inPlaylist ? <IconCheck size={20} /> : <IconList size={20} />} {inPlaylist ? 'Saved to playlist' : 'Add to playlist'}
      </button>
      <button type="button" className={`nw-actions__btn${creditsOpen ? ' is-on' : ''}`} onClick={onCredits} aria-expanded={creditsOpen} aria-controls="nw-credits">
        <IconInfo size={22} /> Credits
      </button>
      <div className="nw-hearts" role="radiogroup" aria-label="Rate this film" onMouseLeave={() => setHoverRating(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            aria-label={`${n} heart${n > 1 ? 's' : ''}`}
            className={`nw-hearts__btn${(hoverRating || rating) >= n ? ' is-on' : ''}`}
            onMouseEnter={() => setHoverRating(n)}
            onClick={() => rate(film.slug, n)}
          >
            <IconHeart size={18} filled={(hoverRating || rating) >= n} />
          </button>
        ))}
      </div>
    </div>
  )
}

function ShopTheStory({ slugs, images = {} }: { slugs: string[]; images?: Record<string, string> }) {
  const items = slugs.map(productBySlug).filter((p): p is Product => !!p)
  if (!items.length) return null
  return (
    <section className="nw-section nw-container nw-shop" aria-labelledby="nw-shop-title">
      <h2 className="nw-title" id="nw-shop-title">Shop the Story</h2>
      <p className="nw-shop__sub">Pieces worn and featured in this film, available now from the OVER IT store.</p>
      <div className="nw-shop__grid">
        {items.map((p) => (
          <Link key={p.slug} to={`/products/${p.slug}`} className="nw-product">
            <div className="nw-product__img">
              {images[p.slug] ? (
                <img src={img(images[p.slug])} alt={`${p.title} as worn in the film`} loading="lazy" style={{ objectPosition: focusOf(images[p.slug]) }} />
              ) : (
                <img src={img(p.images[0])} alt="" loading="lazy" />
              )}
            </div>
            <p className="nw-product__title">{p.title}</p>
            <p className="nw-product__meta">
              {p.color.name} · <Price eur={p.price} compareAt={p.compareAt} />
            </p>
            <span className="nw-product__cta">Shop now</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default function FilmPage() {
  const { slug = '' } = useParams()
  const [params] = useSearchParams()
  const film = filmBySlug(slug)
  const listSlug = params.get('list') ?? undefined
  const playlist = listSlug ? playlistBySlug(listSlug) : undefined
  const [creditsOpen, setCreditsOpen] = useState(false)
  const [railCount, setRailCount] = useState(3)

  useDocTitle(film?.title ?? 'Film not found', { film: !!film })

  const { prev, next } = useMemo(() => {
    if (!film) return {}
    const order = playlist && playlist.films.includes(film.slug) ? resolveFilms(playlist.films) : filmsByDate
    const i = order.findIndex((f) => f.slug === film.slug)
    return { prev: order[i - 1], next: order[i + 1] }
  }, [film, playlist])

  if (!film) return <NotFound />

  const s = seriesBySlug(film.series)
  const topic = topicBySlug(film.topic)
  const director = contributorByName(film.director)
  const rail = filmsInSeries(film.series).filter((f) => f.slug !== film.slug)
  const railFilms = rail.length ? rail : filmsByDate.filter((f) => f.slug !== film.slug)
  const list = playlist && playlist.films.includes(film.slug) ? playlist.slug : undefined

  return (
    <>
      <section className="nw-film-top" aria-label="Video player">
        <CinemaPlayer key={film.slug} film={film} prev={prev} next={next} list={list} />
        <ActionBar film={film} creditsOpen={creditsOpen} onCredits={() => setCreditsOpen((o) => !o)} />
        <div id="nw-credits" className={`nw-credits${creditsOpen ? ' is-open' : ''}`} hidden={!creditsOpen}>
          <dl className="nw-credits__list">
            {film.credits.map((c) => (
              <div key={c.role + c.name}>
                <dt>{c.role}</dt>
                <dd>{c.name}</dd>
              </div>
            ))}
          </dl>
        </div>
        {playlist && list ? (
          <p className="nw-film-top__list">
            Playing from <Link to={NW.playlist(playlist.slug)}>{playlist.title}</Link> ·{' '}
            {playlist.films.indexOf(film.slug) + 1} / {playlist.films.length}
          </p>
        ) : null}
      </section>

      <section className="nw-section nw-container" aria-labelledby="nw-rail">
        <h2 className="nw-title" id="nw-rail">
          {s ? <Link to={NW.series(s.slug)} className="nw-title__link">{s.title}</Link> : 'More films'}
        </h2>
        <div className="nw-grid nw-grid--3">
          {railFilms.slice(0, railCount).map((f) => (
            <FilmCard key={f.slug} film={f} variant="medium" />
          ))}
        </div>
        {railCount < railFilms.length ? (
          <div className="nw-center">
            <button type="button" className="nw-btn-outline nw-btn-outline--sm" onClick={() => setRailCount((n) => n + 3)}>
              Load more
            </button>
          </div>
        ) : null}
      </section>

      <article className="nw-article">
        <h1 className="nw-article__title">{film.title}</h1>
        <p className="nw-article__standfirst">{film.dek}</p>
        <div className="nw-article__body">
          {film.essay.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <p className="nw-article__byline">
          Directed by <strong>{film.director}</strong>
          {director ? ` — ${director.bio}` : ''}
        </p>
        <p className="nw-article__date">{formatLongDate(film.date)}</p>
        {topic ? (
          <p className="nw-article__cat">
            <Link to={NW.topic(topic.slug)}>{topic.label}</Link>
          </p>
        ) : null}
        {s ? (
          <p className="nw-article__series">
            <Link to={NW.series(s.slug)}>{s.title}</Link>
          </p>
        ) : null}
        <ul className="nw-article__tags">
          {[...new Set([film.location, ...film.tags])].map((t) => (
            <li key={t}>
              <Link to={NW.tag(t)}>{t}</Link>
            </li>
          ))}
        </ul>
        <p className="nw-article__related">
          See all related films:{' '}
          {film.tags.map((t, i) => (
            <span key={t}>
              <Link to={NW.tag(t)}>{t}</Link>
              {i < film.tags.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>
      </article>

      {film.shopProducts?.length ? <ShopTheStory slugs={film.shopProducts} images={film.shopImages} /> : null}

      <Carousel title="Latest Films" films={filmsByDate.filter((f) => f.slug !== film.slug).slice(0, 14)} />
    </>
  )
}
