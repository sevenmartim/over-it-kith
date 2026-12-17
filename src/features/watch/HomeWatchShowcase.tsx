import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AmbientVideo from '../../components/AmbientVideo'
import { overitClips, type OverItClipId } from '../../data/overitVideos'
import { assetUrl } from '../../utils/assetUrl'
import useReducedMotion from '../motion/useReducedMotion'
import './homeWatch.css'

/*
 * OVER IT Watch — homepage chapter. A dark cinema band between the opening Kith storefront rails.
 *
 * Deliberately a small, local curation (mirrors entries in features/nowness/data.ts) so the large
 * Watch catalog stays in its lazy /watch chunk instead of the homepage bundle. If a film's copy
 * changes there, update it here too.
 */

interface CuratedFilm {
  slug: string
  title: string
  series: string
  duration: string
  dek: string
  /** Still under /public/images. */
  image: string
  focus: string
  clip: OverItClipId
}

// Featured stage uses clip-01: its footage fills the 16:9 frame edge to edge (clip-02 is a vertical
// camcorder frame with baked-in pillarbox bars, so it lives in the smaller rail instead).
const featured: CuratedFilm = {
  slug: 'in-motion-the-street',
  title: 'In Motion: The Street',
  series: 'In Motion',
  duration: overitClips['clip-01'].duration,
  dek: 'A cream slogan hoodie walks the length of an industrial street — and says exactly what everyone is thinking.',
  image: assetUrl('/images/nowness/oi-over-it-hoodie-street.jpg'),
  focus: 'center 34%',
  clip: 'clip-01',
}

const rail: CuratedFilm[] = [
  {
    slug: 'over-it-picks-analogue',
    title: 'OVER IT Picks: Analogue',
    series: 'OVER IT Picks',
    duration: overitClips['clip-02'].duration,
    dek: 'Three friends, one vintage room and forty rolls of film — shot entirely on analogue.',
    image: assetUrl('/images/nowness/oi-analogue-campaign-group.jpg'),
    focus: 'center 32%',
    clip: 'clip-02',
  },
  {
    slug: 'define-beauty-against-concrete',
    title: 'Define Beauty: Against Concrete',
    series: 'Define Beauty',
    duration: overitClips['clip-05'].duration,
    dek: 'A white I’M OVER IT tee, a raw concrete wall and hard afternoon sun.',
    image: assetUrl('/images/nowness/oi-im-over-it-tee-concrete.jpg'),
    focus: 'center 42%',
    clip: 'clip-05',
  },
  {
    slug: 'in-motion-autumn-drive',
    title: 'In Motion: Autumn Drive',
    series: 'In Motion',
    duration: overitClips['clip-03'].duration,
    dek: 'A vintage leather jacket, an old coupé and the back roads of Sintra.',
    image: assetUrl('/images/nowness/oi-vintage-leather-jacket-car.jpg'),
    focus: 'center 36%',
    clip: 'clip-03',
  },
  {
    slug: 'photostream-behind-the-lens',
    title: 'Photostream: Behind the Lens',
    series: 'Photostream',
    duration: overitClips['clip-04'].duration,
    dek: 'The photographer behind OVER IT’s first monograph.',
    image: assetUrl('/images/nowness/oi-coffee-table-book-portrait.jpg'),
    focus: 'center 56%',
    clip: 'clip-04',
  },
]

const channels = [
  { label: 'Series', to: '/watch/series' },
  { label: 'Picks', to: '/watch/picks' },
  { label: 'Playlists', to: '/watch/playlists' },
  { label: 'Art & Design', to: '/watch/topics/art-and-design' },
  { label: 'Fashion', to: '/watch/topics/fashion-and-beauty' },
  { label: 'Music', to: '/watch/topics/music-and-dance' },
  { label: 'Culture', to: '/watch/topics/culture-and-lifestyles' },
]

const filmHref = (slug: string) => `/watch/film/${slug}`

const FOCUS = 'focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white'

/** Rail card: still poster; on hover/focus (pointer devices, motion allowed) a silent preview fades in. */
function FilmCard({ film }: { film: CuratedFilm }) {
  const reduced = useReducedMotion()
  const [preview, setPreview] = useState(false)
  const vid = useRef<HTMLVideoElement>(null)
  const clip = overitClips[film.clip]

  const start = () => {
    if (reduced) return
    setPreview(true)
    requestAnimationFrame(() => {
      const v = vid.current
      if (v) {
        v.muted = true
        void v.play().catch(() => {})
      }
    })
  }
  const stop = () => {
    vid.current?.pause()
    setPreview(false)
  }

  return (
    <li className="hw-card snap-start">
      <Link
        to={filmHref(film.slug)}
        aria-label={`Watch ${film.title}, ${film.series}, ${film.duration}`}
        onMouseEnter={start}
        onMouseLeave={stop}
        onFocus={start}
        onBlur={stop}
        className={`group block ${FOCUS}`}
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-[#1a1a1a]">
          <img
            src={assetUrl(film.image)}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ objectPosition: film.focus }}
            className="absolute inset-0 h-full w-full object-cover opacity-90 transition-[transform,opacity] duration-[900ms] ease-out group-hover:scale-[1.03] group-hover:opacity-100"
          />
          {preview ? (
            <video
              ref={vid}
              src={assetUrl(clip.src)}
              muted
              loop
              playsInline
              preload="none"
              disablePictureInPicture
              aria-hidden
              className="hw-fade-in absolute inset-0 h-full w-full object-cover"
            />
          ) : null}
          <span aria-hidden className="absolute bottom-2 right-2 bg-black/60 px-[6px] py-[2px] text-[10px] tracking-[0.08em] text-white tabular-nums">
            {film.duration}
          </span>
        </div>
        <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white/50">{film.series}</p>
        <h3 className="mt-1 font-serif text-[15px] leading-[20px] tracking-[0.02em] text-white/90 transition-colors group-hover:text-white">{film.title}</h3>
      </Link>
    </li>
  )
}

export default function HomeWatchShowcase() {
  return (
    <section aria-label="OVER IT Watch — now screening" className="hw-band relative bg-[#0E0E0E] text-white">
      <div className="mx-auto max-w-[1440px] px-[18px] py-[56px] lg:px-6 lg:py-[88px]">
        {/* Header row */}
        <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
          <p className="flex min-w-0 items-center gap-[8px] whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.16em] text-white/70 md:gap-[10px] md:text-[11px] md:tracking-[0.22em]">
            <span aria-hidden className="hw-live inline-block h-[6px] w-[6px] rounded-full bg-[#c4352b]" />
            OVER IT Watch · Now Screening
          </p>
          <Link
            to="/watch"
            aria-label="All films on OVER IT Watch"
            className={`shrink-0 text-[11px] font-medium uppercase tracking-[0.18em] text-white/80 underline-offset-[6px] transition-colors hover:text-white hover:underline ${FOCUS}`}
          >
            All Films <span aria-hidden>→</span>
          </Link>
        </div>

        {/* Featured screening */}
        <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-[minmax(0,860px)_minmax(0,1fr)] lg:items-end lg:gap-12">
          <Link
            to={filmHref(featured.slug)}
            aria-label={`Watch ${featured.title}, ${featured.duration}`}
            className={`group relative block aspect-[16/9] w-full overflow-hidden bg-[#1a1a1a] ${FOCUS}`}
          >
            <AmbientVideo clip={overitClips[featured.clip]} className="absolute inset-0 h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-[1.015]" />
            <span aria-hidden className="hw-vignette pointer-events-none absolute inset-0" />
          </Link>

          <div className="lg:max-w-[420px] lg:pb-2">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/50">
              {featured.series} <span aria-hidden className="mx-2 text-white/25">/</span> Featured Film
            </p>
            <h2 className="mt-3 font-serif text-[26px] font-normal leading-[32px] tracking-[0.02em] lg:text-[36px] lg:leading-[44px]">
              <Link to={filmHref(featured.slug)} className={`hover:opacity-80 transition-opacity ${FOCUS}`}>
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 max-w-[380px] text-[13px] leading-[20px] tracking-[0.02em] text-white/65">{featured.dek}</p>
            <div className="mt-6 flex items-center gap-5">
              <Link
                to={filmHref(featured.slug)}
                aria-label={`Watch film: ${featured.title}`}
                className={`inline-flex h-[38px] items-center gap-[10px] rounded-full border border-white/40 px-5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors hover:border-white hover:bg-white hover:text-[#0E0E0E] ${FOCUS}`}
              >
                <span aria-hidden className="text-[9px]">▶</span> Watch Film
              </Link>
              <span className="text-[11px] tracking-[0.12em] text-white/45 tabular-nums">{featured.duration}</span>
            </div>
          </div>
        </div>

        {/* Curated rail */}
        <div className="mt-12 lg:mt-16">
          <h2 className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-white/50">Also Screening</h2>
          <ul className="no-scrollbar -mx-[18px] flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[18px] scroll-px-[18px] md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0">
            {rail.map((f) => (
              <FilmCard key={f.slug} film={f} />
            ))}
          </ul>
        </div>

        {/* Series / topics */}
        <nav aria-label="Browse OVER IT Watch" className="mt-12 border-t border-white/10 pt-6 lg:mt-16">
          <ul className="flex flex-wrap gap-2">
            {channels.map((c) => (
              <li key={c.to}>
                <Link
                  to={c.to}
                  className={`inline-flex h-[30px] items-center rounded-full border border-white/20 px-4 text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-white/80 hover:text-white ${FOCUS}`}
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
