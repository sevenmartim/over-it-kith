/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { products, type Product } from '../../data/products'
import { createPersistentStore, usePersistentStore } from './storage'

/**
 * Persistent wishlist.
 *
 * Storage: `overit.wishlist.v1` holds a plain `string[]` of product ids — the
 * SAME key and shape the foundation's StoreContext uses, so existing saved items
 * carry over. `overit.wishlist.meta.v1` stores the date each item was added.
 *
 * `useWishlist()` works with or without `<WishlistProvider>` (it falls back to
 * the shared external store), and stays in sync across components and tabs.
 */

export const WISHLIST_KEY = 'overit.wishlist.v1'
const META_KEY = 'overit.wishlist.meta.v1'

const validIds = new Set(products.map((p) => p.id))

const idsStore = createPersistentStore<string[]>(WISHLIST_KEY, [], (raw) =>
  Array.isArray(raw) ? Array.from(new Set(raw.filter((x): x is string => typeof x === 'string' && validIds.has(x)))) : [],
)
const metaStore = createPersistentStore<Record<string, string>>(META_KEY, {}, (raw) =>
  raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, string>) : {},
)

export interface WishlistItem {
  product: Product
  addedAt: string | null
}

export interface WishlistState {
  /** Product ids, in the order they were saved (oldest first). */
  ids: string[]
  items: WishlistItem[]
  count: number
  has: (productId: string) => boolean
  add: (productId: string) => void
  remove: (productId: string) => void
  /** Returns the new saved state. */
  toggle: (productId: string) => boolean
  clear: () => void
}

/* ——— imperative API (usable outside React, e.g. from Session 20 glue code) ——— */

export const wishlistStore = {
  get: () => idsStore.get(),
  has: (id: string) => idsStore.get().includes(id),
  add(id: string) {
    if (!validIds.has(id) || idsStore.get().includes(id)) return
    idsStore.set((prev) => [...prev, id])
    metaStore.set((m) => ({ ...m, [id]: new Date().toISOString() }))
  },
  remove(id: string) {
    idsStore.set((prev) => prev.filter((x) => x !== id))
    metaStore.set((m) => {
      const next = { ...m }
      delete next[id]
      return next
    })
  },
  toggle(id: string): boolean {
    if (idsStore.get().includes(id)) {
      wishlistStore.remove(id)
      return false
    }
    wishlistStore.add(id)
    return true
  },
  clear() {
    idsStore.set([])
    metaStore.set({})
  },
  subscribe: (l: () => void) => {
    const a = idsStore.subscribe(l)
    const b = metaStore.subscribe(l)
    return () => {
      a()
      b()
    }
  },
}

function useWishlistState(): WishlistState {
  const ids = usePersistentStore(idsStore)
  const meta = usePersistentStore(metaStore)
  return useMemo<WishlistState>(() => {
    const items = ids
      .map((id) => ({ product: products.find((p) => p.id === id), addedAt: (meta[id] ?? null) as string | null }))
      .filter((i): i is WishlistItem => i.product !== undefined)
    return {
      ids,
      items,
      count: items.length,
      has: (id) => ids.includes(id),
      add: wishlistStore.add,
      remove: wishlistStore.remove,
      toggle: wishlistStore.toggle,
      clear: wishlistStore.clear,
    }
  }, [ids, meta])
}

const WishlistContext = createContext<WishlistState | null>(null)

/** Optional provider — mount once near the root (inside the Router). */
export function WishlistProvider({ children }: { children: ReactNode }) {
  const value = useWishlistState()
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist(): WishlistState {
  const ctx = useContext(WishlistContext)
  const local = useWishlistState()
  return ctx ?? local
}
