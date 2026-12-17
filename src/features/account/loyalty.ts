import { productBySlug, type Product } from '../../data/products'
import type { Customer, Order } from './account'

export type TierId = 'member' | 'insider' | 'early-access' | 'inner-circle'

export interface Tier {
  id: TierId
  name: string
  /** Lifetime points required. €1 spent = 1 point. */
  min: number
  summary: string
  benefits: string[]
}

export const tiers: Tier[] = [
  {
    id: 'member',
    name: 'Member',
    min: 0,
    summary: 'Welcome to OVER IT.',
    benefits: ['Order tracking & saved addresses', 'Persistent wishlist across devices', 'Birthday gift each year'],
  },
  {
    id: 'insider',
    name: 'Insider',
    min: 750,
    summary: 'Get there first.',
    benefits: ['24-hour Early Access to seasonal drops', 'Complimentary standard shipping', 'Extended 45-day returns'],
  },
  {
    id: 'early-access',
    name: 'Early Access',
    min: 2000,
    summary: 'Before the doors open.',
    benefits: ['48-hour Early Access to every release', 'Complimentary express shipping', 'Private sale invitations', 'Priority raffle entry'],
  },
  {
    id: 'inner-circle',
    name: 'Inner Circle',
    min: 5000,
    summary: 'The front row.',
    benefits: ['Guaranteed allocation on limited releases', 'Personal stylist in Lisbon & Porto', 'Invitations to launch events', 'Complimentary alterations'],
  },
]

export interface LoyaltyStatus {
  points: number
  tier: Tier
  next: Tier | null
  /** 0–1 progress from current tier floor to next tier. */
  progress: number
  toNext: number
}

export function pointsFor(customer: Customer | null, orders: Order[]): number {
  if (!customer) return 0
  const earned = orders.filter((o) => o.status !== 'returned').reduce((n, o) => n + Math.floor(o.subtotal), 0)
  return earned + customer.bonusPoints
}

export function loyaltyStatus(points: number): LoyaltyStatus {
  let idx = 0
  tiers.forEach((t, i) => {
    if (points >= t.min) idx = i
  })
  const tier = tiers[idx]
  const next = tiers[idx + 1] ?? null
  const progress = next ? Math.min(1, (points - tier.min) / (next.min - tier.min)) : 1
  return { points, tier, next, progress, toNext: next ? next.min - points : 0 }
}

export const tierRank = (id: TierId) => tiers.findIndex((t) => t.id === id)

export interface Drop {
  id: string
  title: string
  releaseAt: string
  /** Minimum tier that may register for early access. */
  minTier: TierId
  /** Hours of early access before public release. */
  earlyHours: number
  product: Product
}

const dropSeeds: { id: string; title: string; releaseAt: string; minTier: TierId; earlyHours: number; slug: string }[] = [
  { id: 'drop-shearling-rider', title: 'Washed Leather Jacket — Final Run', releaseAt: '2026-12-22T10:00:00.000Z', minTier: 'member', earlyHours: 12, slug: 'washed-leather-jacket-brown' },
  { id: 'drop-prism-runner', title: 'Canvas Field Backpack — Olive', releaseAt: '2027-01-08T10:00:00.000Z', minTier: 'insider', earlyHours: 24, slug: 'over-it-canvas-field-backpack-olive' },
  { id: 'drop-overcoat', title: 'Eye Knit Cardigan — Ecru', releaseAt: '2027-01-15T10:00:00.000Z', minTier: 'insider', earlyHours: 24, slug: 'over-it-eye-knit-cardigan-ecru' },
  { id: 'drop-parka', title: 'Eye Knit Cardigan — Black', releaseAt: '2027-01-29T10:00:00.000Z', minTier: 'early-access', earlyHours: 48, slug: 'over-it-eye-knit-cardigan-black' },
  { id: 'drop-cardigan', title: 'Ceramic Eye Table Lamp — Numbered Edition', releaseAt: '2027-02-12T10:00:00.000Z', minTier: 'inner-circle', earlyHours: 72, slug: 'ceramic-eye-table-lamp' },
]

export const drops: Drop[] = dropSeeds
  .map(({ slug, ...d }) => ({ ...d, product: productBySlug(slug) }))
  .filter((d): d is Drop => d.product !== undefined)
