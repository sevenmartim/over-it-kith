import { useMemo } from 'react'
import { productBySlug, products, type Product } from '../../data/products'
import { createPersistentStore, usePersistentStore } from './storage'

/* ————————————————————————————————————————————————————————————————
 * Simulated customer accounts. Everything lives in localStorage — there is no
 * backend. Passwords are stored as a non-cryptographic hash purely so the
 * demo can reject a wrong password; this is NOT real security.
 * ———————————————————————————————————————————————————————————————— */

export interface Address {
  id: string
  firstName: string
  lastName: string
  company?: string
  address1: string
  address2?: string
  city: string
  postalCode: string
  country: string
  phone?: string
  isDefault: boolean
}

export type AddressInput = Omit<Address, 'id' | 'isDefault'> & { isDefault?: boolean }

export type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'returned'

export interface OrderLine {
  productId: string
  size: string
  qty: number
  /** Unit price in EUR at time of purchase. */
  price: number
}

export interface Order {
  id: string
  placedAt: string
  status: OrderStatus
  lines: OrderLine[]
  subtotal: number
  shipping: number
  total: number
  shippingMethod: string
  shipTo: string
  payment: string
  tracking?: string
}

export interface Customer {
  email: string
  firstName: string
  lastName: string
  createdAt: string
  marketing: boolean
  /** Points granted outside of purchases (welcome bonus, etc.). */
  bonusPoints: number
  /** Drop ids the customer has registered for via Early Access. */
  earlyAccess: string[]
}

interface AccountRecord {
  customer: Customer
  passwordHash: string
  addresses: Address[]
  orders: Order[]
}

type AccountDB = Record<string, AccountRecord>

export const DEMO_EMAIL = 'demo@overit.studio'
export const DEMO_PASSWORD = 'overit2026'
export const WELCOME_POINTS = 100

const dbStore = createPersistentStore<AccountDB>('overit.account.users.v1', {}, (raw) =>
  raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as AccountDB) : {},
)
const sessionStore = createPersistentStore<string | null>('overit.account.session.v1', null, (raw) =>
  typeof raw === 'string' ? raw : null,
)

/* ——— helpers ——— */

const norm = (email: string) => email.trim().toLowerCase()
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

function hash(s: string): string {
  // FNV-1a 32-bit — demo only.
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16)
}

const uid = () => Math.random().toString(36).slice(2, 10)

function line(slug: string, size: string, qty = 1): OrderLine | null {
  const p = productBySlug(slug)
  return p ? { productId: p.id, size, qty, price: p.price } : null
}

function buildOrder(id: string, placedAt: string, status: OrderStatus, lines: (OrderLine | null)[], shipTo: string, tracking?: string): Order {
  const ls = lines.filter((l): l is OrderLine => l !== null)
  const subtotal = ls.reduce((n, l) => n + l.price * l.qty, 0)
  const shipping = subtotal >= 150 ? 0 : 8
  return {
    id,
    placedAt,
    status,
    lines: ls,
    subtotal,
    shipping,
    total: subtotal + shipping,
    shippingMethod: shipping ? 'Standard' : 'Standard — Complimentary',
    shipTo,
    payment: 'Visa ending 4242',
    tracking,
  }
}

function demoRecord(): AccountRecord {
  const shipTo = 'Rua Garrett 12, 2º Esq, 1200-204 Lisboa, Portugal'
  return {
    passwordHash: hash(DEMO_PASSWORD),
    customer: {
      email: DEMO_EMAIL,
      firstName: 'Alex',
      lastName: 'Moreira',
      createdAt: '2025-03-14T10:00:00.000Z',
      marketing: true,
      bonusPoints: WELCOME_POINTS,
      earlyAccess: [],
    },
    addresses: [
      { id: 'addr-demo-1', firstName: 'Alex', lastName: 'Moreira', address1: 'Rua Garrett 12', address2: '2º Esq', city: 'Lisboa', postalCode: '1200-204', country: 'Portugal', phone: '+351 912 345 678', isDefault: true },
      { id: 'addr-demo-2', firstName: 'Alex', lastName: 'Moreira', company: 'Studio Norte', address1: 'Rua das Flores 88', city: 'Porto', postalCode: '4050-265', country: 'Portugal', isDefault: false },
    ],
    orders: [
      buildOrder('OI-480217', '2026-12-11T15:42:00.000Z', 'shipped', [line('washed-leather-jacket-brown', 'M'), line('eye-logo-washed-cap-burgundy', 'OS')], shipTo, 'CTT RR482917305PT'),
      buildOrder('OI-471905', '2026-11-20T11:05:00.000Z', 'delivered', [line('im-over-it-hoodie-burgundy', 'M'), line('eye-patch-selvedge-jean-indigo', '32')], shipTo),
      buildOrder('OI-455310', '2026-10-02T18:21:00.000Z', 'delivered', [line('wide-leg-vintage-denim-light', '32'), line('eye-intarsia-knit-sweater-ecru', 'M')], shipTo),
      buildOrder('OI-439882', '2026-08-15T09:33:00.000Z', 'returned', [line('im-over-it-heavyweight-tee-black', 'L', 2)], shipTo),
    ],
  }
}

/** Lazily inject the demo account so "Use demo account" always works. */
function ensureDemo() {
  if (!dbStore.get()[DEMO_EMAIL]) dbStore.set((db) => ({ ...db, [DEMO_EMAIL]: demoRecord() }))
}

function updateCurrent(fn: (r: AccountRecord) => AccountRecord) {
  const email = sessionStore.get()
  if (!email) return
  dbStore.set((db) => (db[email] ? { ...db, [email]: fn(db[email]) } : db))
}

export type AuthResult = { ok: true } | { ok: false; error: string }

/* ——— imperative API ——— */

export const accountActions = {
  signIn(email: string, password: string): AuthResult {
    const key = norm(email)
    if (!isEmail(key)) return { ok: false, error: 'Please enter a valid email address.' }
    if (!password) return { ok: false, error: 'Please enter your password.' }
    if (key === DEMO_EMAIL) ensureDemo()
    const rec = dbStore.get()[key]
    if (!rec || rec.passwordHash !== hash(password)) return { ok: false, error: 'Incorrect email or password.' }
    sessionStore.set(key)
    return { ok: true }
  },

  signInDemo(): AuthResult {
    return accountActions.signIn(DEMO_EMAIL, DEMO_PASSWORD)
  },

  register(input: { firstName: string; lastName: string; email: string; password: string; marketing?: boolean }): AuthResult {
    const key = norm(input.email)
    if (!input.firstName.trim() || !input.lastName.trim()) return { ok: false, error: 'Please enter your first and last name.' }
    if (!isEmail(key)) return { ok: false, error: 'Please enter a valid email address.' }
    if (input.password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' }
    if (key === DEMO_EMAIL || dbStore.get()[key]) return { ok: false, error: 'An account with this email already exists. Please sign in.' }
    const rec: AccountRecord = {
      passwordHash: hash(input.password),
      customer: {
        email: key,
        firstName: input.firstName.trim(),
        lastName: input.lastName.trim(),
        createdAt: new Date().toISOString(),
        marketing: !!input.marketing,
        bonusPoints: WELCOME_POINTS,
        earlyAccess: [],
      },
      addresses: [],
      orders: [],
    }
    dbStore.set((db) => ({ ...db, [key]: rec }))
    sessionStore.set(key)
    return { ok: true }
  },

  signOut() {
    sessionStore.set(null)
  },

  updateProfile(patch: Partial<Pick<Customer, 'firstName' | 'lastName' | 'marketing'>>) {
    updateCurrent((r) => ({ ...r, customer: { ...r.customer, ...patch } }))
  },

  saveAddress(input: AddressInput, id?: string) {
    updateCurrent((r) => {
      let list = r.addresses
      const makeDefault = input.isDefault || list.length === 0 || (list.length === 1 && list[0].id === id)
      if (id && list.some((a) => a.id === id)) {
        list = list.map((a) => (a.id === id ? { ...a, ...input, id, isDefault: makeDefault || a.isDefault } : a))
      } else {
        id = `addr-${uid()}`
        list = [...list, { ...input, id, isDefault: makeDefault }]
      }
      if (makeDefault) list = list.map((a) => ({ ...a, isDefault: a.id === id }))
      return { ...r, addresses: list }
    })
  },

  deleteAddress(id: string) {
    updateCurrent((r) => {
      const list = r.addresses.filter((a) => a.id !== id)
      if (list.length && !list.some((a) => a.isDefault)) list[0] = { ...list[0], isDefault: true }
      return { ...r, addresses: list }
    })
  },

  setDefaultAddress(id: string) {
    updateCurrent((r) => ({ ...r, addresses: r.addresses.map((a) => ({ ...a, isDefault: a.id === id })) }))
  },

  toggleEarlyAccess(dropId: string) {
    updateCurrent((r) => {
      const has = r.customer.earlyAccess.includes(dropId)
      return {
        ...r,
        customer: { ...r.customer, earlyAccess: has ? r.customer.earlyAccess.filter((d) => d !== dropId) : [...r.customer.earlyAccess, dropId] },
      }
    })
  },

  /**
   * Append an order to the signed-in customer's history (no-op when signed out).
   * Session 20: call this from Checkout's place-order handler.
   */
  recordOrder(input: {
    id?: string
    lines: { productId: string; size: string; qty: number; price?: number }[]
    shipping?: number
    shippingMethod?: string
    shipTo?: string
    payment?: string
  }): Order | null {
    if (!sessionStore.get()) return null
    const lines: OrderLine[] = input.lines.map((l) => ({
      productId: l.productId,
      size: l.size,
      qty: l.qty,
      price: l.price ?? products.find((p) => p.id === l.productId)?.price ?? 0,
    }))
    const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0)
    const shipping = input.shipping ?? (subtotal >= 150 ? 0 : 8)
    const order: Order = {
      id: input.id ?? `OI-${Math.floor(100000 + Math.random() * 900000)}`,
      placedAt: new Date().toISOString(),
      status: 'processing',
      lines,
      subtotal,
      shipping,
      total: subtotal + shipping,
      shippingMethod: input.shippingMethod ?? 'Standard',
      shipTo: input.shipTo ?? '',
      payment: input.payment ?? 'Card',
    }
    updateCurrent((r) => ({ ...r, orders: [order, ...r.orders] }))
    return order
  },
}

/* ——— hook ——— */

export interface AccountState {
  customer: Customer | null
  isSignedIn: boolean
  addresses: Address[]
  orders: Order[]
  actions: typeof accountActions
}

export function useAccount(): AccountState {
  const email = usePersistentStore(sessionStore)
  const db = usePersistentStore(dbStore)
  return useMemo(() => {
    const rec = email ? db[email] : undefined
    return {
      customer: rec?.customer ?? null,
      isSignedIn: !!rec,
      addresses: rec?.addresses ?? [],
      orders: rec ? [...rec.orders].sort((a, b) => b.placedAt.localeCompare(a.placedAt)) : [],
      actions: accountActions,
    }
  }, [email, db])
}

export function orderProduct(l: OrderLine): Product | undefined {
  return products.find((p) => p.id === l.productId)
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' }) {
  return new Date(iso).toLocaleDateString('en-GB', opts)
}
