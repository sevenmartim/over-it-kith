import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AmbientVideo from '../../components/AmbientVideo'
import { PlusIcon } from '../../components/Icons'
import { overitClips, type OverItClip } from '../../data/overitVideos'
import { lookbook as defaultChapter, productsForLook, type Look, type LookbookChapter } from './data'
import ShopTheLookDrawer from './ShopTheLookDrawer'
import { assetUrl } from '../../utils/assetUrl'

export interface LookbookPageProps {
  /** Lookbook chapter to render. Defaults to Winter 2026 — Chapter Two. */
  chapter?: LookbookChapter
  /** Base path for the journal link at the end of the page. */
  journalPath?: string
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Group looks into an editorial rhythm: single split-spread, then a full-bleed pair, repeat. */
function groupLooks(looks: Look[]): Look[][] {
  const groups: Look[][] = []
  let i = 0
  let single = true
  while (i < looks.length) {
    const size = single || i === looks.length - 1 ? 1 : 2
    groups.push(looks.slice(i, i + size))
    i += size
    single = !single
  }
  return groups
}

function ShopButton({ look, onShop, tone = 'light' }: { look: Look; onShop: (l: Look) => void; tone?: 'light' | 'dark' }) {
  return (
    <button
      type="button"
      onClick={() => onShop(look)}
      className={`micro inline-flex items-center gap-2 h-10 px-4 border transition-colors ${
        tone === 'light' ? 'bg-white text-black border-white hover:bg-black hover:text-white hover:border-black' : 'bg-black text-white border-black hover:bg-white hover:text-black'
      }`}
      aria-label={`Shop look ${pad(look.number)}: ${look.title}`}
    >
      <PlusIcon width={14} height={14} /> Shop the Look
    </button>
  )
}

/** Image tile with a "Shop the Look" control overlaid at the bottom (always visible on touch, on hover at md+). */
function LookImage({ look, onShop, eager, className = '' }: { look: Look; onShop: (l: Look) => void; eager?: boolean; className?: string }) {
  return (
    <div className={`group relative bg-tile overflow-hidden ${className}`}>
      <img
        src={assetUrl(look.image)}
        alt={`Look ${pad(look.number)} — ${look.title}`}
        loading={eager ? 'eager' : 'lazy'}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
      />
      <span className="absolute top-4 left-4 micro text-white drop-shadow-sm">{pad(look.number)}</span>
      <div className="absolute bottom-4 left-4 md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:opacity-100 md:group-focus-within:translate-y-0 transition-all duration-300">
        <ShopButton look={look} onShop={onShop} />
      </div>
    </div>
  )
}

function PieceList({ look }: { look: Look }) {
  const items = productsForLook(look)
  return (
    <ul className="mt-6 border-t border-hair">
      {items.map((p) => (
        <li key={p.id} className="border-b border-hair">
          <Link to={`/products/${p.slug}`} className="flex items-center justify-between gap-4 py-3 text-[13px] group">
            <span className="group-hover:underline">{p.title}</span>
            <span className="text-muted shrink-0">{p.color.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

function SplitSpread({ look, flip, onShop, eager }: { look: Look; flip: boolean; onShop: (l: Look) => void; eager?: boolean }) {
  return (
    <section id={look.id} className="grid md:grid-cols-2 scroll-mt-[150px]">
      <LookImage look={look} onShop={onShop} eager={eager} className={`aspect-[3/4] ${flip ? 'md:order-2' : ''}`} />
      <div className={`flex items-center bg-white ${flip ? 'md:order-1' : ''}`}>
        <div className="w-full max-w-[440px] mx-auto px-5 py-10 md:px-10 md:py-16">
          <p className="micro text-muted">Look {pad(look.number)}</p>
          <h2 className="text-[26px] md:text-[36px] font-normal leading-[1.1] mt-3">{look.title}</h2>
          <p className="text-[14px] text-muted leading-relaxed mt-4">{look.caption}</p>
          <PieceList look={look} />
          <div className="mt-8">
            <ShopButton look={look} onShop={onShop} tone="dark" />
          </div>
        </div>
      </div>
    </section>
  )
}

function PairSpread({ looks, onShop }: { looks: Look[]; onShop: (l: Look) => void }) {
  return (
    <section className="grid md:grid-cols-2">
      {looks.map((look) => (
        <figure key={look.id} id={look.id} className="scroll-mt-[150px]">
          <LookImage look={look} onShop={onShop} className="aspect-[3/4]" />
          <figcaption className="flex items-start justify-between gap-4 px-5 md:px-6 py-4 border-b border-hair md:border-b-0">
            <div className="min-w-0">
              <p className="micro text-muted">Look {pad(look.number)}</p>
              <p className="text-[14px] font-medium mt-1">{look.title}</p>
            </div>
            <button type="button" onClick={() => onShop(look)} className="micro link-underline shrink-0 mt-0.5">
              Shop ({productsForLook(look).length})
            </button>
          </figcaption>
        </figure>
      ))}
    </section>
  )
}

function Interlude({ image, eyebrow, title }: { image: string; eyebrow: string; title: string }) {
  return (
    <section className="relative h-[60vh] min-h-[360px] md:h-[80vh] bg-tile overflow-hidden">
      <img src={assetUrl(image)} alt={title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/25" />
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">
        <p className="micro">{eyebrow}</p>
        <h2 className="text-[30px] md:text-[56px] font-normal leading-none mt-4">{title}</h2>
      </div>
    </section>
  )
}

/** Small silent motion frames placed after a look (by look id) — never full-bleed, sources are ~640px. */
const motionAfterLook: Record<string, { clip: OverItClip; caption: string }[]> = {
  'look-01': [
    { clip: overitClips['clip-01'], caption: 'Motion — Night Portraits' },
    { clip: overitClips['clip-02'], caption: 'Motion — On Set, After Dark' },
  ],
  'look-07': [{ clip: overitClips['clip-04'], caption: 'Motion — Behind the Scenes' }],
}

function MotionFrames({ frames }: { frames: { clip: OverItClip; caption: string }[] }) {
  return (
    <section aria-label="Motion" className="bg-white px-5 md:px-10 py-10 md:py-16">
      <div className={`mx-auto grid gap-3 md:gap-[18px] ${frames.length > 1 ? 'grid-cols-2 max-w-[1280px]' : 'max-w-[640px]'}`}>
        {frames.map(({ clip, caption }) => (
          <figure key={clip.id}>
            <div className="relative aspect-[16/9] bg-tile overflow-hidden">
              <AmbientVideo clip={clip} label={clip.description} className="absolute inset-0 h-full w-full" />
            </div>
            <figcaption className="micro text-muted mt-3">{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

/** Full-bleed editorial lookbook with a "Shop the Look" drawer for each look. */
export default function LookbookPage({ chapter = defaultChapter, journalPath = '/journal' }: LookbookPageProps) {
  const [active, setActive] = useState<Look | null>(null)
  const onShop = useCallback((l: Look) => setActive(l), [])
  const onClose = useCallback(() => setActive(null), [])
  const groups = groupLooks(chapter.looks)
  const { hash } = useLocation()

  // Deep links like /lookbook#look-04: scroll after the layout's scroll-to-top on route change.
  useEffect(() => {
    if (!hash) return
    const t = window.setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' }), 60)
    return () => window.clearTimeout(t)
  }, [hash])

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[calc(100svh-64px)] min-h-[520px] md:h-[calc(100vh-64px)] max-h-[960px] bg-tile overflow-hidden">
        <picture>
          <source media="(max-width: 767px)" srcSet={assetUrl(chapter.heroMobile)} />
          <img src={assetUrl(chapter.hero)} alt={`${chapter.title} — ${chapter.season}`} className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-5 md:px-10 pb-10 md:pb-16 text-white">
          <div className="max-w-[1440px] mx-auto">
            <p className="micro">Lookbook — {chapter.season}</p>
            <h1 className="text-[28px] md:text-[44px] font-normal leading-[1.2] mt-3">{chapter.title}</h1>
            <div className="mt-6 md:mt-8 flex flex-wrap gap-3">
              <a href={`#${chapter.looks[0]?.id ?? ''}`} className="btn-white">View the Looks</a>
              <Link to={`/collections/${chapter.slug}`} className="btn-ghost-white">Shop the Collection</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro + look index */}
      <section className="px-5 md:px-10 py-14 md:py-24 text-center">
        <p className="micro text-muted">{chapter.looks.length} Looks</p>
        <p className="mt-5 mx-auto max-w-[680px] text-[16px] md:text-[20px] leading-relaxed">{chapter.intro}</p>
      </section>
      <nav aria-label="Looks" className="sticky top-16 z-20 bg-white/95 backdrop-blur border-y border-hair">
        <ul className="flex md:justify-center overflow-x-auto no-scrollbar px-3 md:px-10">
          {chapter.looks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="micro block px-3 py-4 text-muted hover:text-black whitespace-nowrap">
                {pad(l.number)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Spreads */}
      <div>
        {groups.map((g, gi) => {
          const last = g[g.length - 1]
          const lastIndex = chapter.looks.indexOf(last)
          const interlude = chapter.interludes.find((x) => x.afterIndex === lastIndex)
          const singleIndex = groups.slice(0, gi).filter((x) => x.length === 1).length
          return (
            <div key={g.map((l) => l.id).join('-')}>
              {g.length === 1 ? (
                <SplitSpread look={g[0]} flip={singleIndex % 2 === 1} onShop={onShop} eager={gi === 0} />
              ) : (
                <PairSpread looks={g} onShop={onShop} />
              )}
              {motionAfterLook[last.id] ? <MotionFrames frames={motionAfterLook[last.id]} /> : null}
              {interlude ? <Interlude {...interlude} /> : null}
            </div>
          )
        })}
      </div>

      {/* Outro */}
      <section className="px-5 md:px-10 py-20 md:py-28 text-center border-t border-hair">
        <p className="micro text-muted">{chapter.season}</p>
        <h2 className="text-[28px] md:text-[40px] font-normal mt-3">Every piece, ready to wear.</h2>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to={`/collections/${chapter.slug}`} className="btn-black">Shop the Collection</Link>
          <Link to={journalPath} className="btn-outline">Read the Journal</Link>
        </div>
      </section>

      <ShopTheLookDrawer open={active !== null} onClose={onClose} look={active} />
    </div>
  )
}
