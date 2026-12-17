import { journalArticles } from '../lookbook/data'
import { stores } from '../stores/data'
import { campaigns } from '../../config/brand'
import { collections, lookbookLooks, productsIn } from '../../data/collections'
import { infoPages } from '../../data/pages'
import { categoryLabels, isListingPrimary, products, type Product } from '../../data/products'
import { assetUrl } from '../../utils/assetUrl'

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export type SearchGroup = 'products' | 'collections' | 'editorial'

export interface CollectionHit {
  slug: string
  title: string
  href: string
  count: number
  image?: string
}

export interface EditorialHit {
  id: string
  kind: 'Campaign' | 'Lookbook' | 'Journal' | 'Releases' | 'Stores' | 'Guide'
  title: string
  excerpt: string
  href: string
  image?: string
}

export interface SearchResults {
  products: Product[]
  productTotal: number
  collections: CollectionHit[]
  editorial: EditorialHit[]
}

/* ------------------------------------------------------------------ */
/* Normalisation + scoring                                            */
/* ------------------------------------------------------------------ */

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export const tokenize = (q: string) => {
  const raw = normalize(q).split(' ').filter(Boolean)
  // naive singularisation so "hoodies" matches "hoodie", "coats" -> "coat"
  return raw.map((t) => (t.length > 3 && t.endsWith('s') && !t.endsWith('ss') ? t.slice(0, -1) : t))
}

interface Doc {
  title: string
  body: string
}

/**
 * Every term must appear somewhere (AND). Weighted: title word-prefix > title substring > body.
 * Returns 0 when not a match.
 */
function scoreDoc(doc: Doc, terms: string[]): number {
  if (!terms.length) return 0
  const title = normalize(doc.title)
  const titleWords = title.split(' ')
  const body = normalize(doc.body)
  let total = 0
  for (const t of terms) {
    if (titleWords.some((w) => w === t)) total += 6
    else if (titleWords.some((w) => w.startsWith(t))) total += 4
    else if (title.includes(t)) total += 2
    else if (body.includes(t)) total += 1
    else return 0
  }
  if (title.startsWith(terms[0])) total += 2
  return total
}

/* ------------------------------------------------------------------ */
/* Indexes (built once at module load)                                */
/* ------------------------------------------------------------------ */

const productDocs = products.filter(isListingPrimary).map((p) => ({
  item: p,
  doc: {
    title: `${p.title} ${p.color.name}`,
    body: [
      categoryLabels[p.category],
      p.category,
      p.subcategory ?? '',
      p.gender,
      p.gender === 'womens' ? 'women woman' : p.gender === 'mens' ? 'men man' : '',
      p.tags.join(' '),
      p.colors.map((c) => c.name).join(' '),
      p.fabric,
    ].join(' '),
  },
}))

const collectionDocs = collections
  .filter((c) => !c.editorial)
  .map((c) => {
    const items = productsIn(c.slug)
    return {
      item: {
        slug: c.slug,
        title: c.title,
        href: `/collections/${c.slug}`,
        count: items.length,
        image: c.heroImage ?? items[0]?.images[0],
      } satisfies CollectionHit,
      doc: { title: c.title, body: `${c.slug.replace(/-/g, ' ')} ${c.description ?? ''}` },
    }
  })
  .filter((d) => d.item.count > 0)

const editorialEntries: EditorialHit[] = [
  ...campaigns.map((c) => ({
    id: `campaign-${c.slug}`,
    kind: 'Campaign' as const,
    title: c.title,
    excerpt: c.description,
    href: c.ctas[0]?.to ?? `/collections/${c.slug}`,
    image: c.image,
  })),
  ...collections
    .filter((c) => c.editorial)
    .map((c) => ({
      id: `editorial-${c.slug}`,
      kind: 'Lookbook' as const,
      title: c.title,
      excerpt: c.description ?? '',
      href: c.slug === 'lookbook' ? '/lookbook' : `/collections/${c.slug}`,
      image: c.heroImage,
    })),
  ...lookbookLooks.map((l) => {
    const names = l.products
      .map((slug) => products.find((p) => p.slug === slug)?.title)
      .filter(Boolean)
      .join(' · ')
    return {
      id: `look-${l.title}`,
      kind: 'Lookbook' as const,
      title: `Winter 2026 Lookbook — ${l.title}`,
      excerpt: names,
      href: '/lookbook',
      image: l.image,
    }
  }),
  ...journalArticles.map((a) => ({
    id: `journal-${a.slug}`,
    kind: 'Journal' as const,
    title: a.title,
    excerpt: a.dek,
    href: `/journal/${a.slug}`,
    image: a.cover,
  })),
  {
    id: 'releases',
    kind: 'Releases' as const,
    title: 'Release Calendar — Upcoming Drops',
    excerpt: 'Countdowns, drop dates and Notify Me alerts for every upcoming OVER IT release. Archive of past drops.',
    href: '/releases',
    image: assetUrl('/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg'),
  },
  ...stores.map((st) => ({
    id: `store-${st.slug}`,
    kind: 'Stores' as const,
    title: st.name,
    excerpt: `${st.neighborhood}, ${st.city} — ${st.address.join(', ')}. Store locations, opening hours and directions.`,
    href: `/stores/${st.slug}`,
    image: st.image,
  })),
  {
    id: 'over-it-gallery',
    kind: 'Stores' as const,
    title: 'OVER IT Gallery',
    excerpt: 'Rotating exhibitions, sculptural objects and photography monographs curated in-house. Gallery spaces in Lisbon and Porto.',
    href: '/hospitality',
    image: assetUrl('/images/nowness/oi-im-over-it-black-tee-gallery.jpg'),
  },
  ...Object.entries(infoPages).map(([slug, page]) => ({
    id: `page-${slug}`,
    kind: 'Guide' as const,
    title: page.title,
    excerpt: page.sections[0]?.body[0] ?? '',
    href: `/pages/${slug}`,
  })),
]

const editorialDocs = editorialEntries.map((e) => ({
  item: e,
  doc: { title: e.title, body: `${e.kind} ${e.excerpt}` },
}))

function rank<T>(docs: { item: T; doc: Doc }[], terms: string[]) {
  return docs
    .map((d, i) => ({ item: d.item, s: scoreDoc(d.doc, terms), i }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((r) => r.item)
}

/* ------------------------------------------------------------------ */
/* Public API                                                         */
/* ------------------------------------------------------------------ */

export interface SearchLimits {
  products?: number
  collections?: number
  editorial?: number
}

export function search(query: string, limits: SearchLimits = {}): SearchResults {
  const terms = tokenize(query)
  if (!terms.length) return { products: [], productTotal: 0, collections: [], editorial: [] }
  const allProducts = rank(productDocs, terms)
  return {
    products: allProducts.slice(0, limits.products ?? 6),
    productTotal: allProducts.length,
    collections: rank(collectionDocs, terms).slice(0, limits.collections ?? 5),
    editorial: rank(editorialDocs, terms).slice(0, limits.editorial ?? 3),
  }
}

/** Autocomplete-style term suggestions drawn from product titles / categories. */
const suggestionVocabulary = Array.from(
  new Set([
    ...products.filter(isListingPrimary).map((p) => p.title),
    ...Object.values(categoryLabels),
    ...collections.filter((c) => !c.editorial).map((c) => c.title),
  ]),
)

export function suggestTerms(query: string, limit = 5): string[] {
  const q = normalize(query)
  if (q.length < 2) return []
  const terms = tokenize(query)
  return suggestionVocabulary
    .map((s, i) => ({ s, score: scoreDoc({ title: s, body: '' }, terms), i }))
    .filter((r) => r.score > 0 && normalize(r.s) !== q)
    .sort((a, b) => b.score - a.score || a.s.length - b.s.length || a.i - b.i)
    .slice(0, limit)
    .map((r) => r.s)
}

/** Split text into segments flagged when they match a query term — used for <mark>-style highlighting. */
export function highlight(text: string, query: string): { text: string; match: boolean }[] {
  const terms = tokenize(query).filter((t) => t.length > 0)
  if (!terms.length) return [{ text, match: false }]
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${escaped.join('|')})`, 'gi')
  return text
    .split(re)
    .filter(Boolean)
    .map((part) => ({ text: part, match: terms.some((t) => part.toLowerCase() === t) }))
}

export const trendingProducts = (limit = 4) => products.filter((p) => p.tags.includes('best-seller')).slice(0, limit)

export const featuredEditorial = (limit = 2) => editorialEntries.filter((e) => e.kind === 'Campaign').slice(0, limit)
