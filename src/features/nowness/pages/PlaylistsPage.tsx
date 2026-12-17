import { Link } from 'react-router-dom'
import { img } from '../assets'
import { Banner, FilmGrid } from '../components/Section'
import { NW } from '../context'
import { contributors, filmsByDirector, focusOf, playlists, resolveFilms, totalDuration } from '../data'
import { useDocTitle, useMyPlaylist, useQueue } from '../state'

export default function PlaylistsPage() {
  useDocTitle('Playlists')
  const queue = useQueue()
  const saved = useMyPlaylist()
  const queueFilms = resolveFilms(queue.list)
  const savedFilms = resolveFilms(saved.list)

  return (
    <>
      <Banner title="Playlists" subtitle="Curated runs of films from our editors, directors and the OVER IT studio." />

      <section className="nw-section nw-container" aria-labelledby="nw-playlists">
        <h2 className="nw-title" id="nw-playlists">Curated Playlists</h2>
        <div className="nw-grid nw-grid--3">
          {playlists.map((p) => {
            const list = resolveFilms(p.films)
            const cover = p.cover ?? list[0]?.image ?? ''
            return (
              <article key={p.slug} className="nw-card nw-card--medium nw-playlist-card">
                <Link to={NW.playlist(p.slug)} className="nw-card__link">
                  <div className="nw-thumb nw-thumb--stack">
                    <img src={img(cover)} alt="" loading="lazy" style={{ objectPosition: focusOf(cover) }} />
                    <span className="nw-badge">{list.length} films · {totalDuration(list)}</span>
                  </div>
                  <div className="nw-card__body">
                    <p className="nw-card__kicker">Curated by {p.curator}</p>
                    <h3 className="nw-card__title">{p.title}</h3>
                    <p className="nw-card__dek">{p.description}</p>
                  </div>
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      <section className="nw-section nw-container" id="my-nowness" aria-labelledby="nw-my">
        <h2 className="nw-title" id="nw-my">My NOWNESS</h2>
        {!queueFilms.length && !savedFilms.length ? (
          <p className="nw-muted nw-my-empty">
            Your queue and saved playlist are empty. Use <strong>+ Add to queue</strong> or <strong>Add to playlist</strong> under any film to
            save it here — stored on this device only.
          </p>
        ) : null}
      </section>
      {queueFilms.length ? (
        <FilmGrid title={`Your Queue (${queueFilms.length})`} films={queueFilms} cols={4} variant="small" showDate={false}>
          <div className="nw-center">
            <Link to={NW.film(queueFilms[0].slug)} className="nw-btn-outline nw-btn-outline--sm">Play queue</Link>{' '}
            <button type="button" className="nw-btn-outline nw-btn-outline--sm" onClick={queue.clear}>Clear queue</button>
          </div>
        </FilmGrid>
      ) : null}
      {savedFilms.length ? (
        <FilmGrid title={`Your Playlist (${savedFilms.length})`} films={savedFilms} cols={4} variant="small" showDate={false}>
          <div className="nw-center">
            <button type="button" className="nw-btn-outline nw-btn-outline--sm" onClick={saved.clear}>Clear playlist</button>
          </div>
        </FilmGrid>
      ) : null}

      <section className="nw-section nw-container" id="contributors" aria-labelledby="nw-contrib">
        <h2 className="nw-title" id="nw-contrib">Contributors</h2>
        <ul className="nw-contributors">
          {contributors.map((c) => {
            const theirs = filmsByDirector(c.name)
            return (
              <li key={c.slug} id={c.slug} className="nw-contributor">
                <p className="nw-contributor__name">{c.name}</p>
                <p className="nw-contributor__city">{c.city}</p>
                <p className="nw-contributor__bio">{c.bio}</p>
                {theirs.length ? (
                  <ul className="nw-contributor__films">
                    {theirs.map((f) => (
                      <li key={f.slug}><Link to={NW.film(f.slug)}>{f.title}</Link></li>
                    ))}
                  </ul>
                ) : null}
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
