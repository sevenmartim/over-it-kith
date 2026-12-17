// Session 09 — shared checkout state (promo code + order note) and pricing helpers.
// Persisted to localStorage and shared between the cart drawer and the checkout flow
// via a tiny external store (no changes to StoreContext required).
import { useSyncExternalStore } from 'react'
import { brand, footer } from '../../config/brand'

/* ------------------------------------------------------------------ promos */

export type PromoKind = 'percent' | 'fixed' | 'shipping'

export interface PromoCode {
  code: string
  kind: PromoKind
  /** percent (0–100) for 'percent', EUR amount for 'fixed', ignored for 'shipping' */
  value: number
  /** minimum merchandise subtotal in EUR */
  minSubtotal?: number
  label: string
}

export const PROMO_CODES: PromoCode[] = [
  { code: 'OVERIT10', kind: 'percent', value: 10, label: '10% off your order' },
  { code: 'WELCOME15', kind: 'percent', value: 15, minSubtotal: 200, label: '15% off orders over €200' },
  { code: 'WINTER25', kind: 'fixed', value: 25, minSubtotal: 250, label: '€25 off orders over €250' },
  { code: 'FREESHIP', kind: 'shipping', value: 0, label: 'Complimentary shipping' },
]

export type PromoResult = { ok: true; promo: PromoCode } | { ok: false; error: string }

export function validatePromo(raw: string, subtotal: number, formatPrice: (eur: number) => string): PromoResult {
  const code = raw.trim().toUpperCase()
  if (!code) return { ok: false, error: 'Enter a discount code.' }
  const promo = PROMO_CODES.find((p) => p.code === code)
  if (!promo) return { ok: false, error: `“${code}” is not a valid discount code.` }
  if (promo.minSubtotal && subtotal < promo.minSubtotal)
    return { ok: false, error: `${promo.code} requires a subtotal of ${formatPrice(promo.minSubtotal)} or more.` }
  return { ok: true, promo }
}

/* ---------------------------------------------------------------- shipping */

export interface ShippingMethod {
  id: string
  label: string
  eta: string
  /** EUR */
  price: number
  /** true when the method qualifies for the free-shipping threshold */
  freeEligible: boolean
  pickup?: boolean
}

export const SHIPPING_METHODS: ShippingMethod[] = [
  ...brand.shippingRates.map((r) => ({ ...r, freeEligible: r.id === 'standard' })),
  ...footer.stores.map((s) => ({
    id: `pickup-${s.city.toLowerCase()}`,
    label: `Pick up — OVER IT ${s.city}`,
    eta: `${s.address} · Ready in 2 hours`,
    price: 0,
    freeEligible: true,
    pickup: true,
  })),
]

/* ------------------------------------------------------------------ totals */

export const VAT_RATE = 0.23 // prices are VAT-inclusive (PT)

export interface Totals {
  subtotal: number
  discount: number
  discountedSubtotal: number
  /** null = not yet calculated */
  shipping: number | null
  freeShipping: boolean
  /** EUR left before the free-shipping threshold is reached */
  freeShippingRemaining: number
  total: number
  tax: number
}

export function computeTotals(subtotal: number, promo: PromoCode | null, method?: ShippingMethod | null): Totals {
  const valid = promo && (!promo.minSubtotal || subtotal >= promo.minSubtotal) ? promo : null
  let discount = 0
  if (valid?.kind === 'percent') discount = Math.round(subtotal * valid.value) / 100
  if (valid?.kind === 'fixed') discount = Math.min(subtotal, valid.value)
  const discountedSubtotal = Math.max(0, subtotal - discount)
  const freeShipping = valid?.kind === 'shipping' || discountedSubtotal >= brand.freeShippingThreshold
  const freeShippingRemaining = freeShipping ? 0 : brand.freeShippingThreshold - discountedSubtotal
  let shipping: number | null = null
  if (method) shipping = method.pickup ? 0 : freeShipping && (method.freeEligible || valid?.kind === 'shipping') ? 0 : method.price
  const total = discountedSubtotal + (shipping ?? 0)
  const tax = Math.round((total - total / (1 + VAT_RATE)) * 100) / 100
  return { subtotal, discount, discountedSubtotal, shipping, freeShipping, freeShippingRemaining, total, tax }
}

/* ----------------------------------------------------------- shared store */

export interface CheckoutExtras {
  promoCode: string | null
  note: string
}

const KEY = 'overit.checkout-extras.v1'
const EMPTY: CheckoutExtras = { promoCode: null, note: '' }

function load(): CheckoutExtras {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<CheckoutExtras>) } : EMPTY
  } catch {
    return EMPTY
  }
}

let state: CheckoutExtras = typeof window === 'undefined' ? EMPTY : load()
const listeners = new Set<() => void>()

function setState(patch: Partial<CheckoutExtras>) {
  state = { ...state, ...patch }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

/** Shared promo code + order note, synchronised between drawer and checkout. */
// eslint-disable-next-line react-refresh/only-export-components
export function useCheckoutExtras() {
  const s = useSyncExternalStore(subscribe, () => state, () => EMPTY)
  const promo = s.promoCode ? PROMO_CODES.find((p) => p.code === s.promoCode) ?? null : null
  return {
    promo,
    note: s.note,
    setNote: (note: string) => setState({ note: note.slice(0, 500) }),
    applyPromo: (code: string) => setState({ promoCode: code }),
    removePromo: () => setState({ promoCode: null }),
    reset: () => setState(EMPTY),
  }
}
