import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PlusIcon } from '../../components/Icons'
import Price from '../../components/Price'
import { productBySlug, type Product } from '../../data/products'
import {
  articleBySlug,
  formatJournalDate,
  journalArticles,
  lookById,
  productsForLook,
  type ArticleBlock,
  type JournalArticle,
  type Look,
} from './data'
import ShopTheLookDrawer from './ShopTheLookDrawer'
import { assetUrl } from '../../utils/assetUrl'

export interface JournalArticlePageProps {
  /** Article slug. If omitted, read from the `:slug` route param. */
  slug?: string
  /** Base path for journal links. */
  basePath?: string
  /** Path of the lookbook page, used for "View Lookbook" links. */
  lookbookPath?: string
}

function InlineLook({ look, onShop, lookbookPath }: { look: Look; onShop: (l: Look) => void; lookbookPath: string }) {
  const items = productsForLook(look)
  return (
    <div className="my-12 md:my-16 grid md:grid-cols-2 bg-tile">
      <div className="aspect-[3/4] overflow-hidden">
        <img src={assetUrl(look.image)} alt={look.title} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-col justify-center px-5 py-8 md:p-10">
        <p className="micro text-muted">Look {String(look.number).padStart(2, '0')}</p>
        <p className="text-[22px] font-semibold tracking-tight mt-2">{look.title}</p>
        <ul className="mt-5 space-y-3">
          {items.slice(0, 4).map((p) => (
            <li key={p.id} className="flex items-center gap-3">
              <span className="w-12 aspect-[4/5] bg-white overflow-hidden shrink-0">
                <img src={assetUrl(p.images[0])} alt="" loading="lazy" className="h-full w-full object-cover" />
              </span>
              <span className="text-[13px] min-w-0">
                <span className="block truncate">{p.title}</span>
                <Price eur={p.price} className="text-muted text-[12px]" />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="button" onClick={() => onShop(look)} className="btn-black h-10 px-5 gap-2">
            <PlusIcon width={14} height={14} /> Shop the Look
          </button>
          <Link to={`${lookbookPath}#${look.id}`} className="micro link-underline">View Lookbook</Link>
        </div>
      </div>
    </div>
  )
}

function ProductRow({ title, slugs }: { title: string; slugs: string[] }) {
  const items = slugs.map((s) => productBySlug(s)).filter((p): p is Product => p !== undefined)
  return (
    <div className="my-12 md:my-16">
      <p className="micro mb-4">{title}</p>
      <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x -mx-5 px-5 md:mx-0 md:px-0">
        {items.map((p) => (
          <Link key={p.id} to={`/products/${p.slug}`} className="group snap-start shrink-0 w-[44%] sm:w-[30%] md:w-[calc(25%-9px)]">
            <div className="aspect-[4/5] bg-tile overflow-hidden">
              <img src={assetUrl(p.images[0])} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <p className="text-[12px] font-medium mt-2 leading-snug group-hover:underline">{p.title}</p>
            <Price eur={p.price} compareAt={p.compareAt} className="text-[12px] text-muted" />
          </Link>
        ))}
      </div>
    </div>
  )
}

function Block({ b, onShop, lookbookPath }: { b: ArticleBlock; onShop: (l: Look) => void; lookbookPath: string }) {
  switch (b.type) {
    case 'p':
      return <p className="text-[16px] md:text-[17px] leading-[1.75] my-6">{b.text}</p>
    case 'h2':
      return <h2 className="text-[22px] md:text-[26px] font-normal mt-12 mb-2">{b.text}</h2>
    case 'quote':
      return (
        <blockquote className="my-12 md:my-16 border-l-2 border-black pl-5 md:pl-8">
          <p className="text-[22px] md:text-[30px] font-semibold tracking-tight leading-[1.25]">“{b.text}”</p>
          {b.cite ? <cite className="block micro text-muted not-italic mt-4">— {b.cite}</cite> : null}
        </blockquote>
      )
    case 'image':
      return (
        <figure className={`my-10 md:my-14 ${b.wide ? 'md:-mx-[12%]' : ''}`}>
          <div className={`${b.wide ? 'aspect-[3/2]' : 'aspect-[4/5]'} bg-tile overflow-hidden`}>
            <img src={assetUrl(b.src)} alt={b.alt} loading="lazy" className="h-full w-full object-cover" />
          </div>
          {b.caption ? <figcaption className="text-[12px] text-muted mt-3">{b.caption}</figcaption> : null}
        </figure>
      )
    case 'pair':
      return (
        <figure className="my-10 md:my-14 md:-mx-[12%]">
          <div className="grid grid-cols-2 gap-2 md:gap-3">
            {b.images.map((im) => (
              <div key={im.src} className="aspect-[4/5] bg-tile overflow-hidden">
                <img src={assetUrl(im.src)} alt={im.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
          {b.caption ? <figcaption className="text-[12px] text-muted mt-3">{b.caption}</figcaption> : null}
        </figure>
      )
    case 'look': {
      const look = lookById(b.lookId)
      return look ? <InlineLook look={look} onShop={onShop} lookbookPath={lookbookPath} /> : null
    }
    case 'products':
      return <ProductRow title={b.title} slugs={b.slugs} />
  }
}

/** Long-form journal article with inline "Shop the Look" modules. */
export default function JournalArticlePage({ slug: slugProp, basePath = '/journal', lookbookPath = '/lookbook' }: JournalArticlePageProps) {
  const params = useParams<{ slug: string }>()
  const slug = slugProp ?? params.slug ?? ''
  const article: JournalArticle | undefined = articleBySlug(slug)
  const [active, setActive] = useState<Look | null>(null)
  const onShop = useCallback((l: Look) => setActive(l), [])
  const onClose = useCallback(() => setActive(null), [])

  if (!article) {
    return (
      <div className="px-5 py-24 md:py-32 text-center">
        <p className="micro text-muted">Journal</p>
        <h1 className="text-[28px] md:text-[40px] font-normal mt-3">Story not found</h1>
        <p className="text-[14px] text-muted mt-3">The story you are looking for has moved or no longer exists.</p>
        <Link to={basePath} className="btn-black mt-8">Back to Journal</Link>
      </div>
    )
  }

  const sorted = [...journalArticles].sort((a, b) => b.date.localeCompare(a.date))
  const idx = sorted.findIndex((a) => a.slug === article.slug)
  const next = sorted[(idx + 1) % sorted.length]
  const more = sorted.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <article className="bg-white">
      <header className="px-5 md:px-10 pt-8 md:pt-14 pb-8 md:pb-12 text-center">
        <nav aria-label="Breadcrumb" className="micro text-muted">
          <Link to={basePath} className="hover:text-black">Journal</Link>
          <span className="mx-2">/</span>
          <span>{article.category}</span>
        </nav>
        <h1 className="text-[32px] md:text-[56px] font-normal leading-[1.05] mt-5 max-w-[960px] mx-auto">{article.title}</h1>
        <p className="text-[15px] md:text-[18px] text-muted leading-relaxed mt-5 max-w-[640px] mx-auto">{article.dek}</p>
        <p className="micro text-muted mt-6">
          {article.author} · <time dateTime={article.date}>{formatJournalDate(article.date)}</time> · {article.readMinutes} min read
        </p>
      </header>

      <div className="aspect-[4/5] sm:aspect-[3/2] md:aspect-[21/9] bg-tile overflow-hidden">
        <img src={assetUrl(article.cover)} alt={article.title} className="h-full w-full object-cover" />
      </div>

      <div className="px-5 md:px-10 py-10 md:py-16">
        <div className="max-w-[720px] mx-auto">
          {article.body.map((b, i) => (
            <Block key={i} b={b} onShop={onShop} lookbookPath={lookbookPath} />
          ))}
          <div className="mt-14 pt-6 border-t border-hair flex items-center justify-between gap-4">
            <Link to={basePath} className="micro link-underline">← All Stories</Link>
            {next && next.slug !== article.slug ? (
              <Link to={`${basePath}/${next.slug}`} className="micro link-underline text-right">Next Story →</Link>
            ) : null}
          </div>
        </div>
      </div>

      {more.length ? (
        <section className="border-t border-hair px-5 md:px-10 py-14 md:py-20">
          <div className="max-w-[1440px] mx-auto">
            <h2 className="micro mb-8">More from the Journal</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {more.map((a) => (
                <Link key={a.slug} to={`${basePath}/${a.slug}`} className="group block">
                  <div className="aspect-[3/2] bg-tile overflow-hidden">
                    <img src={assetUrl(a.cover)} alt={a.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <p className="micro text-muted mt-4">{a.category}</p>
                  <p className="text-[17px] font-semibold leading-snug mt-2 group-hover:underline underline-offset-4 decoration-1">{a.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ShopTheLookDrawer open={active !== null} onClose={onClose} look={active} />
    </article>
  )
}
