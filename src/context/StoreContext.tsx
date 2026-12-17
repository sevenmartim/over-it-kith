import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { brand, type Currency } from '../config/brand'
import { products, type Product } from '../data/products'
import { useWishlist, wishlistStore } from '../features/account/wishlist'
import { FOOTER_CURRENCY_KEY, isFooterCurrency } from '../features/footer/currency'

export interface CartLine {
  key: string
  productId: string
  size: string
  qty: number
}

export interface CartLineDetailed extends CartLine {
  product: Product
}

export type Overlay = null | 'cart' | 'search' | 'account' | 'menu' | 'checkout'

interface StoreState {
  currency: Currency
  setCurrency: (c: Currency) => void
  formatPrice: (eur: number) => string
  lines: CartLineDetailed[]
  count: number
  subtotal: number
  addToCart: (product: Product, size: string, qty?: number) => void
  setQty: (key: string, qty: number) => void
  removeLine: (key: string) => void
  clearCart: () => void
  overlay: Overlay
  openOverlay: (o: Overlay) => void
  closeOverlay: () => void
  wishlist: string[]
  toggleWishlist: (productId: string) => void
}

const StoreContext = createContext<StoreState | null>(null)

const CART_KEY = 'overit.cart.v1'
const CURRENCY_KEY = 'overit.currency.v1'
/** Same custom event the footer module's useCurrency() listens to. */
const CURRENCY_EVENT = 'overit:currency-change'

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    const c = readJSON<string>(CURRENCY_KEY, brand.currency.default)
    return isFooterCurrency(c) ? c : brand.currency.default
  })
  const [cart, setCart] = useState<CartLine[]>(() =>
    readJSON<CartLine[]>(CART_KEY, []).filter((l) => products.some((p) => p.id === l.productId)),
  )
  // Wishlist: delegated to the account module's shared external store (same localStorage key).
  const { ids: wishlist } = useWishlist()
  const [overlay, setOverlay] = useState<Overlay>(null)

  useEffect(() => localStorage.setItem(CART_KEY, JSON.stringify(cart)), [cart])
  // Currency: StoreContext is the single source of truth. It is mirrored to the footer
  // module's key/event so any uncontrolled useCurrency() consumer stays in sync, and it
  // follows changes made in other tabs.
  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_KEY, JSON.stringify(currency))
      localStorage.setItem(FOOTER_CURRENCY_KEY, JSON.stringify(currency))
    } catch {
      /* storage unavailable */
    }
    window.dispatchEvent(new CustomEvent(CURRENCY_EVENT, { detail: currency }))
  }, [currency])
  useEffect(() => {
    const onLocal = (e: Event) => {
      const next = (e as CustomEvent<unknown>).detail
      if (isFooterCurrency(next)) setCurrencyState(next)
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === CURRENCY_KEY || e.key === FOOTER_CURRENCY_KEY) {
        const next = readJSON<string>(e.key, '')
        if (isFooterCurrency(next)) setCurrencyState(next)
      }
    }
    window.addEventListener(CURRENCY_EVENT, onLocal)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(CURRENCY_EVENT, onLocal)
      window.removeEventListener('storage', onStorage)
    }
  }, [])
  // Cart persistence also follows other tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_KEY) setCart(readJSON<CartLine[]>(CART_KEY, []).filter((l) => products.some((p) => p.id === l.productId)))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  // Body scroll lock + Escape for any open overlay
  useEffect(() => {
    if (!overlay) return
    const prevOverflow = document.body.style.overflow
    const prevPadding = document.body.style.paddingRight
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOverlay(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.body.style.paddingRight = prevPadding
      window.removeEventListener('keydown', onKey)
    }
  }, [overlay])

  const formatPrice = useCallback(
    (eur: number) => {
      const value = eur * brand.currency.rates[currency]
      return new Intl.NumberFormat(brand.currency.locales[currency], {
        style: 'currency',
        currency,
        minimumFractionDigits: value % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
      }).format(value)
    },
    [currency],
  )

  const lines = useMemo<CartLineDetailed[]>(
    () =>
      cart
        .map((l) => ({ ...l, product: products.find((p) => p.id === l.productId) }))
        .filter((l): l is CartLineDetailed => l.product !== undefined),
    [cart],
  )

  const addToCart = useCallback((product: Product, size: string, qty = 1) => {
    const key = `${product.id}:${size}`
    setCart((prev) => {
      const existing = prev.find((l) => l.key === key)
      if (existing) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(10, l.qty + qty) } : l))
      return [...prev, { key, productId: product.id, size, qty }]
    })
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(10, qty) } : l)),
    )
  }, [])

  const value: StoreState = {
    currency,
    setCurrency: setCurrencyState,
    formatPrice,
    lines,
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
    addToCart,
    setQty,
    removeLine: (key) => setCart((prev) => prev.filter((l) => l.key !== key)),
    clearCart: () => setCart([]),
    overlay,
    openOverlay: setOverlay,
    closeOverlay: () => setOverlay(null),
    wishlist,
    toggleWishlist: (id) => wishlistStore.toggle(id),
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore(): StoreState {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
