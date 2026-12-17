// Release calendar data for the OVER IT Drops & Release Calendar (/releases).
// Dates are absolute ISO timestamps (Europe/Lisbon = UTC in winter, UTC+1 in summer).
// Status (upcoming / live / past) is derived at runtime from the current time,
// so drops move into the archive automatically once their window closes.

import { productBySlug, type Product } from '../../data/products'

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
    id: 'nightshift-leather',
    eyebrow: 'Winter 2026 — Chapter Three',
    title: 'Nightshift Leather Capsule',
    description:
      'Vegetable-tanned leathers finished by hand in Porto. A moto, a rider and a field jacket cut for the city after dark, each numbered inside the placket.',
    date: '2026-12-19T11:00:00Z',
    image: '/images/editorial/ed-11.jpg',
    heroImage: '/images/hero/winter-2026.jpg',
    category: 'Outerwear',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon · Porto',
    pieces: 3,
    edition: 150,
    productSlugs: ['moto-leather-jacket-black', 'shearling-rider-jacket-brown', 'field-leather-jacket-cognac'],
    shopTo: '/collections/winter-2026',
  },
  {
    id: 'holiday-box-logo',
    eyebrow: 'Holiday 2026',
    title: 'Holiday Box Logo Pack',
    description:
      'The box logo, reworked in tonal flock for the holidays. Heavyweight tees and fleece, packed in a numbered gift box.',
    date: '2026-12-23T11:00:00Z',
    image: '/images/editorial/ed-05.jpg',
    category: 'Apparel',
    method: 'Online Only',
    location: 'overit.com',
    pieces: 4,
    productSlugs: ['vintage-box-logo-tee-white', 'classic-logo-tee-black', 'williams-hoodie-heather-grey', 'nelson-crewneck-white'],
    shopTo: '/collections/new',
  },
  {
    id: 'summit-shell',
    eyebrow: 'Technical Outerwear',
    title: 'Summit Shell Program',
    description:
      'Three-layer seam-sealed shells and insulated parkas tested on the Serra da Estrela. Fully taped, packable, and built for altitude and asphalt alike.',
    date: '2027-01-09T11:00:00Z',
    image: '/images/editorial/ed-13.jpg',
    heroImage: '/images/hero/technical-outerwear.jpg',
    category: 'Outerwear',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon · Porto',
    pieces: 3,
    productSlugs: ['technical-shell-parka-olive', 'nylon-bomber-rust', 'womens-utility-field-jacket-olive'],
    shopTo: '/collections/technical-outerwear',
  },
  {
    id: 'womens-chapter-three',
    eyebrow: 'Womens Winter 2026',
    title: 'Powder & Ink Tailoring',
    description:
      'Soft-shouldered overcoats in double-face wool, cut in a palette of powder, blush and ink. A limited run of tailored outerwear for late winter.',
    date: '2027-01-23T11:00:00Z',
    image: '/images/editorial/ed-03.jpg',
    heroImage: '/images/hero/womens-winter-2026.jpg',
    category: 'Womens',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon',
    pieces: 4,
    productSlugs: ['womens-overcoat-powder-blue', 'womens-overcoat-blush', 'womens-wool-coat-burgundy', 'womens-plaid-wool-coat-navy'],
    shopTo: '/collections/womens-winter-2026',
  },
  {
    id: 'prism-runner',
    eyebrow: 'Footwear',
    title: 'Prism Runner Pack',
    description:
      'Our lightweight runner in three new colourways. Entry is by online raffle only — winners are notified by email 24 hours after the draw closes.',
    date: '2027-02-06T11:00:00Z',
    image: '/images/editorial/ed-08.jpg',
    category: 'Footwear',
    method: 'Raffle',
    location: 'overit.com/raffle',
    pieces: 3,
    edition: 300,
    productSlugs: ['prism-runner-multi', 'aero-knit-trainer-black', 'court-runner-burgundy'],
    shopTo: '/collections/sneakers',
  },
  {
    id: 'atelier-undyed',
    eyebrow: 'Atelier Essentials',
    title: 'Undyed Atelier Knits',
    description:
      'Undyed wool and loopback cotton, spun and knit in northern Portugal. The quiet foundation of every wardrobe, released in natural tones only.',
    date: '2027-02-20T11:00:00Z',
    image: '/images/editorial/ed-07.jpg',
    heroImage: '/images/hero/atelier-essentials.jpg',
    category: 'Apparel',
    method: 'In-Store Only',
    location: 'Lisbon · Porto',
    pieces: 3,
    productSlugs: ['shawl-collar-cardigan-charcoal', 'womens-chevron-knit-rust', 'heavyweight-pocket-tee-grey'],
    shopTo: '/collections/atelier-essentials',
  },

  // ——— Archive ———
  {
    id: 'williams-anniversary',
    eyebrow: 'Five Years',
    title: 'Williams Hoodie Anniversary',
    description: 'Five years of the Williams Hoodie, celebrated with a numbered run in heather grey and a garment-dyed crewneck.',
    date: '2026-11-21T11:00:00Z',
    image: '/images/editorial/ed-02.jpg',
    category: 'Apparel',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon · Porto',
    pieces: 2,
    edition: 500,
    productSlugs: ['williams-hoodie-heather-grey', 'garment-dyed-crewneck-blush'],
    shopTo: '/collections/hoodies',
  },
  {
    id: 'selvedge-program',
    eyebrow: 'Denim',
    title: 'Raw Selvedge Program',
    description: 'Fourteen-ounce raw selvedge, a sherpa-lined trucker and a washed straight jean, cut and sewn in Portugal.',
    date: '2026-10-31T11:00:00Z',
    image: '/images/editorial/ed-09.jpg',
    category: 'Apparel',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon · Porto',
    pieces: 3,
    productSlugs: ['raw-selvedge-denim-indigo', 'sherpa-denim-jacket-indigo', 'washed-straight-jean-light'],
    shopTo: '/collections/pants',
  },
  {
    id: 'trench-capsule',
    eyebrow: 'Womens',
    title: 'The Belted Trench',
    description: 'A single-style capsule: the belted trench in camel, released alongside a relaxed trouser.',
    date: '2026-10-10T10:00:00Z',
    image: '/images/editorial/ed-04.jpg',
    category: 'Womens',
    method: 'Online Only',
    location: 'overit.com',
    pieces: 2,
    productSlugs: ['womens-belted-trench-camel', 'womens-relaxed-trouser-blue'],
    shopTo: '/collections/womens',
  },
  {
    id: 'court-runner',
    eyebrow: 'Footwear',
    title: 'Court Runner "Burgundy"',
    description: 'The court runner in burgundy suede, released by raffle with 200 pairs worldwide.',
    date: '2026-09-19T10:00:00Z',
    image: '/images/editorial/ed-10.jpg',
    category: 'Footwear',
    method: 'Raffle',
    location: 'overit.com/raffle',
    pieces: 1,
    edition: 200,
    productSlugs: ['court-runner-burgundy'],
    shopTo: '/collections/sneakers',
  },
  {
    id: 'camp-shirt',
    eyebrow: 'Summer 2026',
    title: 'Leopard Camp Shirt',
    description: 'A printed camp shirt in a hand-drawn leopard, paired with a distressed denim short for summer.',
    date: '2026-06-27T10:00:00Z',
    image: '/images/editorial/ed-14.jpg',
    category: 'Apparel',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon',
    pieces: 2,
    productSlugs: ['printed-camp-shirt-leopard', 'distressed-denim-short-light'],
    shopTo: '/collections/shirts',
  },
  {
    id: 'kids-box-logo',
    eyebrow: 'Kids',
    title: 'Kids Box Logo',
    description: 'The OVER IT box logo, scaled down. Tees, a henley and a knit cardigan for the next generation.',
    date: '2026-05-16T10:00:00Z',
    image: '/images/editorial/ed-16.jpg',
    category: 'Kids',
    method: 'Online & In-Store',
    location: 'overit.com · Lisbon · Porto',
    pieces: 3,
    productSlugs: ['kids-box-logo-tee-white', 'kids-essential-henley-cream', 'kids-knit-cardigan-navy'],
    shopTo: '/collections/kids',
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
