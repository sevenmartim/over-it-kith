import { useState } from 'react'
import { Link } from 'react-router-dom'
import AmbientVideo from '../../components/AmbientVideo'
import { overitClips, type OverItClip } from '../../data/overitVideos'
import { formatJournalDate, journalArticles, journalCategories, type JournalArticle, type JournalCategory } from './data'
import { assetUrl } from '../../utils/assetUrl'

export interface JournalPageProps {
  /** Articles to list (newest first). Defaults to the built-in journal. */
  articles?: JournalArticle[]
  /** Base path for article links, e.g. '/journal' → '/journal/:slug'. */
  basePath?: string
}

/** Quiet motion covers for a few stories (reduced motion shows the clip's poster as a still). */
const motionCovers: Record<string, OverItClip> = {
  'the-uniform-five-essentials': overitClips['clip-05'],
}

function ArticleCard({ a, basePath }: { a: JournalArticle; basePath: string }) {
  return (
    <article>
      <Link to={`${basePath}/${a.slug}`} className="group block">
        <div className="aspect-[3/2] bg-tile overflow-hidden">
          {motionCovers[a.slug] ? (
            <AmbientVideo clip={motionCovers[a.slug]} label={a.title} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
          ) : (
            <img src={assetUrl(a.cover)} alt={a.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          )}
        </div>
        <div className="flex items-center gap-3 mt-4 micro text-muted">
          <span>{a.category}</span>
          <span aria-hidden>·</span>
          <time dateTime={a.date}>{formatJournalDate(a.date)}</time>
        </div>
        <h3 className="text-[18px] md:text-[20px] font-normal leading-snug mt-2 group-hover:underline underline-offset-4 decoration-1">{a.title}</h3>
        <p className="text-[13px] text-muted leading-relaxed mt-2">{a.dek}</p>
      </Link>
    </article>
  )
}

/** Journal index: featured story, category filter and article grid. */
export default function JournalPage({ articles = journalArticles, basePath = '/journal' }: JournalPageProps) {
  const [filter, setFilter] = useState<JournalCategory | 'All'>('All')
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date))
  const [featured, ...rest] = sorted
  const list = filter === 'All' ? rest : sorted.filter((a) => a.category === filter)
  const cats = journalCategories.filter((c) => articles.some((a) => a.category === c))

  return (
    <div className="bg-white">
      <header className="px-5 md:px-10 pt-10 md:pt-16 pb-8 md:pb-12 text-center">
        <p className="micro text-muted">OVER IT</p>
        <h1 className="text-[36px] md:text-[64px] font-normal leading-none mt-3">Journal</h1>
        <p className="text-[14px] text-muted mt-4 max-w-[520px] mx-auto">Stories from the studio, the stores and the streets — campaigns, process and the people behind OVER IT.</p>
      </header>

      {featured && filter === 'All' ? (
        <section className="px-0 md:px-10">
          <Link to={`${basePath}/${featured.slug}`} className="group grid md:grid-cols-12 max-w-[1440px] mx-auto">
            <div className="md:col-span-8 aspect-[3/2] bg-tile overflow-hidden">
              <img src={assetUrl(featured.cover)} alt={featured.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            </div>
            <div className="md:col-span-4 flex items-center bg-tile">
              <div className="px-5 py-8 md:p-12">
                <p className="micro text-muted">Featured — {featured.category}</p>
                <h2 className="text-[26px] md:text-[34px] font-normal leading-[1.1] mt-3">{featured.title}</h2>
                <p className="text-[14px] text-muted leading-relaxed mt-4">{featured.dek}</p>
                <p className="micro mt-6">
                  <span className="link-underline">Read Story</span>
                  <span className="text-muted"> · {featured.readMinutes} min</span>
                </p>
              </div>
            </div>
          </Link>
        </section>
      ) : null}

      <nav aria-label="Journal categories" className="mt-12 md:mt-16 border-y border-hair">
        <ul className="flex md:justify-center overflow-x-auto no-scrollbar px-3 md:px-10">
          {(['All', ...cats] as const).map((c) => (
            <li key={c}>
              <button
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`micro px-4 py-4 whitespace-nowrap border-b ${filter === c ? 'text-black border-black' : 'text-muted border-transparent hover:text-black'}`}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-12 md:py-16">
        {list.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {list.map((a) => (
              <ArticleCard key={a.slug} a={a} basePath={basePath} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted text-[14px] py-16">No stories in this category yet.</p>
        )}
      </section>
    </div>
  )
}
