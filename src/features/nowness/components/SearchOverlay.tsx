import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { img } from '../assets'
import { NW } from '../context'
import { contributors, filmsByDate, focusOf, series, seriesBySlug, topicBySlug, topics } from '../data'
import { IconClose, IconSearch } from './Icons'

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

const SUGGESTIONS = ['Lisbon', 'Dance', 'Craft', 'Coffee', 'Night', 'Denim', 'Tokyo']

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const input = useRef<HTMLInputElement>(null)

  useLayoutEffect(() => {
    if (!open) return
    setQ('')
    input.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = prev
    }
  }, [open, onClose])

  const results = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean)
    if (!terms.length) return null
    const match = (hay: string) => {
      const h = norm(hay)
      return terms.every((t) => h.includes(t))
    }
    return {
      films: filmsByDate.filter((f) =>
        match([f.title, f.dek, f.director, f.location, f.tags.join(' '), seriesBySlug(f.series)?.title, topicBySlug(f.topic)?.title].join(' ')),
      ),
      series: series.filter((s) => match(`${s.title} ${s.tagline} ${s.description}`)),
      topics: topics.filter((t) => match(`${t.title} ${t.description}`)),
      directors: contributors.filter((c) => match(`${c.name} ${c.city} ${c.bio}`)),
    }
  }, [q])

  if (!open) return null
  const empty = results && !results.films.length && !results.series.length && !results.topics.length && !results.directors.length

  return (
    <div className="nw-search" role="dialog" aria-modal="true" aria-label="Search OVER IT Films">
      <div className="nw-search__bar nw-container">
        <IconSearch size={26} />
        <input
          ref={input}
          className="nw-search__input"
          type="search"
          placeholder="Search films, series, topics, directors"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search"
        />
        <button type="button" className="nw-icon-btn nw-search__close" onClick={onClose} aria-label="Close search (Esc)">
          <IconClose size={22} />
        </button>
      </div>

      <div className="nw-search__body nw-container" onClick={(e) => (e.target as HTMLElement).closest('a') && onClose()}>
        {!results ? (
          <div className="nw-search__suggest">
            <p className="nw-search__label">Popular searches</p>
            <div className="nw-chips">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" className="nw-chip" onClick={() => setQ(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : empty ? (
          <p className="nw-search__empty" role="status">No results for “{q}”. Try a city, a series or a director.</p>
        ) : (
          <>
            <p className="nw-sr" role="status">{results.films.length} films found</p>
            {results.films.length ? (
              <section>
                <p className="nw-search__label">Films ({results.films.length})</p>
                <ul className="nw-search__films">
                  {results.films.slice(0, 12).map((f) => (
                    <li key={f.slug}>
                      <Link to={NW.film(f.slug)} className="nw-search__film">
                        <span className="nw-thumb">
                          <img src={img(f.image)} alt="" loading="lazy" style={{ objectPosition: focusOf(f.image, f.focus) }} />
                          <span className="nw-badge">{f.duration}</span>
                        </span>
                        <span>
                          <span className="nw-search__film-title">{f.title}</span>
                          <span className="nw-search__film-meta">
                            {f.director} · {topicBySlug(f.topic)?.title}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <div className="nw-search__cols">
              {results.series.length ? (
                <section>
                  <p className="nw-search__label">Series</p>
                  <ul className="nw-search__list">
                    {results.series.map((s) => (
                      <li key={s.slug}><Link to={NW.series(s.slug)}>{s.title}</Link></li>
                    ))}
                  </ul>
                </section>
              ) : null}
              {results.topics.length ? (
                <section>
                  <p className="nw-search__label">Topics</p>
                  <ul className="nw-search__list">
                    {results.topics.map((t) => (
                      <li key={t.slug}><Link to={NW.topic(t.slug)}>{t.title}</Link></li>
                    ))}
                  </ul>
                </section>
              ) : null}
              {results.directors.length ? (
                <section>
                  <p className="nw-search__label">Directors</p>
                  <ul className="nw-search__list">
                    {results.directors.map((c) => (
                      <li key={c.slug}>
                        <Link to={`${NW.playlists}#${c.slug}`}>{c.name}</Link> <span className="nw-muted">— {c.city}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
