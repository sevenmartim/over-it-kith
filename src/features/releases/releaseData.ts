// Release calendar data for the OVER IT Drops & Release Calendar (/releases).
// Dates are absolute ISO timestamps (Europe/Lisbon = UTC in winter, UTC+1 in summer).
// Status (upcoming / live / past) is derived at runtime from the current time,
// so drops move into the archive automatically once their window closes.

import { productBySlug, type Product } from '../../data/products'
import { assetUrl } from '../../utils/assetUrl'

export type ReleaseMethod = 'Online & In-Store' | 'Online Only' | 'Raffle' | 'In-Store Only'
export type ReleaseCategory = 'Apparel' | 'Outerwear' | 'Footwear' | 'Accessories' | 'Womens' | 'Kids'
export type ReleaseStatus = 'upcoming' | 'live' | 'past'

export interface Release {
  id: string
  title: string
  /** Short eyebrow label, e.g. "Chapter Three" */
  eyebrow: string
  description: string
  /** ISO timestamp of the release moment */
  date: string
  /** Portrait image (4:5) */
  image: string
  /** Optional wide hero image (16:9) used when the drop is featured */
  heroImage?: string
  category: ReleaseCategory
  method: ReleaseMethod
  location: string
  /** Number of pieces in the capsule */
  pieces: number
  /** Edition size if limited */
  edition?: number
  /** Catalog product slugs previewed for this drop */
  productSlugs: string[]
  /** Where to shop once live / in the archive */
  shopTo: string
}

/** Hours after the release moment during which the drop shows as "Available Now". */
export const LIVE_WINDOW_HOURS = 48

export const releases: Release[] = [
  // ——— Upcoming ———
  {
    id: 'washed-leather',
    eyebrow: 'Winter 2026 — Chapter Three',
    title: 'Washed Leather Capsule',
    description:
      'Lambskin washed by hand until it softens, with a message on the back. A numbered run of the Washed Leather Jacket, released alongside the Nothing Was Given tee.',
    date: '2026-12-19T11:00:00Z',
    image: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'),
    heroImage: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'),
    category: 'Outerwear',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon · Porto',
    pieces: 2,
    edition: 150,
    productSlugs: ['washed-leather-jacket-brown', 'nothing-was-given-tee-black'],
    shopTo: '/collections/winter-2026',
  },
  {
    id: 'holiday-gift-box',
    eyebrow: 'Holiday 2026',
    title: 'After Hours Gift Box',
    description:
      'The After Hours tee packed in a numbered gift box, alongside the Eye Box Logo tee and the washed eye cap. Made for giving, or keeping.',
    date: '2026-12-23T11:00:00Z',
    image: assetUrl('/images/overit-brand/after-hours-tee-gift-box.jpg'),
    category: 'Apparel',
    method: 'Online Only',
    location: 'overit.com',
    pieces: 3,
    productSlugs: ['after-hours-tee-green', 'eye-box-logo-tee-cream', 'eye-logo-washed-cap-burgundy'],
    shopTo: '/collections/new',
  },
  {
    id: 'eye-knit',
    eyebrow: 'Knitwear',
    title: 'The Eye Knit Program',
    description:
      'The intarsia eye, knitted in — never printed. A heavy cardigan in black and ecru and the eye intarsia sweater, linked by hand in northern Portugal.',
    date: '2027-01-09T11:00:00Z',
    image: assetUrl('/images/overit-brand/eye-knit-cardigan-black.jpg'),
    heroImage: assetUrl('/images/overit-brand/eye-knit-cardigan-ecru.jpg'),
    category: 'Apparel',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon · Porto',
    pieces: 3,
    productSlugs: ['over-it-eye-knit-cardigan-black', 'over-it-eye-knit-cardigan-ecru', 'eye-intarsia-knit-sweater-ecru'],
    shopTo: '/collections/knitwear',
  },
  {
    id: 'field-kit',
    eyebrow: 'Accessories',
    title: 'Field Kit',
    description:
      'Waxed olive canvas and a blue striped oxford — a small capsule for days spent outside the studio.',
    date: '2027-01-23T11:00:00Z',
    image: assetUrl('/images/overit-brand/canvas-field-backpack-olive.jpg'),
    heroImage: assetUrl('/images/overit-brand/striped-oxford-shirt-blue.jpg'),
    category: 'Accessories',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon',
    pieces: 2,
    productSlugs: ['over-it-canvas-field-backpack-olive', 'over-it-striped-oxford-shirt-blue'],
    shopTo: '/collections/accessories',
  },
  {
    id: 'ceramic-eye-lamp',
    eyebrow: 'OVER IT Home',
    title: 'Ceramic Eye Lamp — Numbered Edition',
    description:
      'Hand-thrown in Portugal and glazed one at a time. Entry is by online raffle only — winners are notified by email 24 hours after the draw closes.',
    date: '2027-02-06T11:00:00Z',
    image: assetUrl('/images/overit-brand/ceramic-eye-table-lamp.jpg'),
    category: 'Accessories',
    method: 'Raffle',
    location: 'overit.com/raffle',
    pieces: 2,
    edition: 100,
    productSlugs: ['ceramic-eye-table-lamp', 'burgundy-stacked-ceramic-lamp'],
    shopTo: '/collections/home-objects',
  },
  {
    id: 'publishing-spring',
    eyebrow: 'OVER IT Publishing',
    title: 'Mendo Dornellas Monographs',
    description:
      'Two cloth-bound monographs from the darkroom of Mendo Dornellas, launched with a small exhibition at the OVER IT Gallery.',
    date: '2027-02-20T11:00:00Z',
    image: assetUrl('/images/overit-brand/mundo-book-red-cover.jpg'),
    heroImage: assetUrl('/images/overit-brand/mundo-darkroom-book-sofa.jpg'),
    category: 'Accessories',
    method: 'In-Store Only',
    location: 'Lisbon · Porto',
    pieces: 2,
    productSlugs: ['mendo-dornellas-darkroom-book', 'mendo-dornellas-red-edition-book'],
    shopTo: '/collections/books',
  },

  // ——— Archive ———
  {
    id: 'im-over-it-hoodie',
    eyebrow: 'Core',
    title: "I'm Over It Hoodie",
    description: "The hand-lettered back print on washed fleece, released in burgundy and ecru.",
    date: '2026-11-21T11:00:00Z',
    image: assetUrl('/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg'),
    category: 'Apparel',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon · Porto',
    pieces: 2,
    edition: 500,
    productSlugs: ['im-over-it-hoodie-burgundy', 'im-over-it-hoodie-ecru'],
    shopTo: '/collections/hoodies',
  },
  {
    id: 'selvedge-program',
    eyebrow: 'Denim',
    title: 'Eye Patch Selvedge Program',
    description: 'Selvedge denim with the embroidered eye patch, released with a wide-leg vintage wash. Cut and sewn in Portugal.',
    date: '2026-10-31T11:00:00Z',
    image: assetUrl('/images/overit-brand/denim-jeans-eye-patch-detail.jpg'),
    category: 'Apparel',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon · Porto',
    pieces: 2,
    productSlugs: ['eye-patch-selvedge-jean-indigo', 'wide-leg-vintage-denim-light'],
    shopTo: '/collections/pants',
  },
  {
    id: 'plutonio',
    eyebrow: 'Collaboration',
    title: 'OVER IT × Plutónio',
    description: 'A collaboration tee with Plutónio, shot with the crew in the studio.',
    date: '2026-10-10T10:00:00Z',
    image: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
    category: 'Apparel',
    method: 'Online Only',
    location: 'overit.com',
    pieces: 2,
    productSlugs: ['over-it-x-plutonio-tee-black', 'built-from-nothing-tee-cream'],
    shopTo: '/collections/tees',
  },
  {
    id: 'rugby-stripe',
    eyebrow: 'Winter 2026',
    title: 'Rugby Stripe Polo',
    description: "Chocolate and cream rugby stripes with \"I'm over it.\" stitched at the chest.",
    date: '2026-09-19T10:00:00Z',
    image: assetUrl('/images/overit-brand/rugby-stripe-polo-chocolate.jpg'),
    category: 'Apparel',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon',
    pieces: 1,
    productSlugs: ['rugby-stripe-polo-chocolate'],
    shopTo: '/collections/shirts',
  },
  {
    id: 'wavy-tee',
    eyebrow: 'Summer 2026',
    title: 'OVER IT Wavy Tee',
    description: 'The wavy OVER IT wordmark on heavyweight jersey, in green and chocolate.',
    date: '2026-06-27T10:00:00Z',
    image: assetUrl('/images/overit-brand/over-it-tee-green.jpg'),
    category: 'Apparel',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon',
    pieces: 2,
    productSlugs: ['over-it-wavy-tee-green', 'over-it-wavy-tee-chocolate'],
    shopTo: '/collections/tees',
  },
  {
    id: 'publishing-tokyo',
    eyebrow: 'OVER IT Publishing',
    title: 'Tokyo After Hours',
    description: 'Our first photo book: Tokyo after dark, cloth-bound with a debossed eye.',
    date: '2026-05-16T10:00:00Z',
    image: assetUrl('/images/overit-brand/tokyo-night-book.jpg'),
    category: 'Accessories',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon · Porto',
    pieces: 2,
    productSlugs: ['tokyo-after-hours-book', 'tokyo-burgundy-circle-monograph'],
    shopTo: '/collections/books',
  },
]

export const releaseById = (id: string) => releases.find((r) => r.id === id)

export function releaseProducts(release: Release): Product[] {
  return release.productSlugs.map(productBySlug).filter((p): p is Product => Boolean(p))
}

export function releaseStatus(release: Release, now: number = Date.now()): ReleaseStatus {
  const t = new Date(release.date).getTime()
  if (now < t) return 'upcoming'
  if (now < t + LIVE_WINDOW_HOURS * 3600_000) return 'live'
  return 'past'
}

/** Upcoming + live drops, soonest first. */
export function upcomingReleases(now: number = Date.now()): Release[] {
  return releases
    .filter((r) => releaseStatus(r, now) !== 'past')
    .sort((a, b) => +new Date(a.date) - +new Date(b.date))
}

/** Archived drops, newest first. */
export function pastReleases(now: number = Date.now()): Release[] {
  return releases
    .filter((r) => releaseStatus(r, now) === 'past')
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
}

const TZ = 'Europe/Lisbon'
export const fmt = {
  month: (d: string) => new Date(d).toLocaleString('en-GB', { month: 'short', timeZone: TZ }),
  monthYear: (d: string) => new Date(d).toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: TZ }),
  day: (d: string) => new Date(d).toLocaleString('en-GB', { day: '2-digit', timeZone: TZ }),
  weekday: (d: string) => new Date(d).toLocaleString('en-GB', { weekday: 'short', timeZone: TZ }),
  time: (d: string) => new Date(d).toLocaleString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: TZ, hour12: false }),
  full: (d: string) =>
    new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ }),
}
