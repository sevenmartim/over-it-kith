import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/* eslint-disable @typescript-eslint/no-explicit-any */
type AnyComponent = ComponentType<any>

export type PreloadableComponent<T extends AnyComponent> = LazyExoticComponent<T> & {
  /** Start fetching the chunk now. Safe to call repeatedly; resolves once loaded. */
  preload: () => Promise<{ default: T }>
}

const RELOAD_KEY = 'overit:chunk-reload'

/**
 * Retry a dynamic import a few times (flaky networks), and if a chunk 404s after a deploy
 * (stale hashed filename), hard-reload once so the user gets the new manifest.
 */
export function importWithRetry<T>(factory: () => Promise<T>, retries = 2, delayMs = 400): Promise<T> {
  return factory()
    .then((mod) => {
      try {
        sessionStorage.removeItem(RELOAD_KEY)
      } catch {
        /* storage unavailable */
      }
      return mod
    })
    .catch((err: unknown) => {
      if (retries > 0) {
        return new Promise<T>((resolve) => setTimeout(resolve, delayMs)).then(() =>
          importWithRetry(factory, retries - 1, delayMs * 2),
        )
      }
      if (typeof window !== 'undefined') {
        try {
          if (!sessionStorage.getItem(RELOAD_KEY)) {
            sessionStorage.setItem(RELOAD_KEY, '1')
            window.location.reload()
          }
        } catch {
          /* storage unavailable */
        }
      }
      throw err
    })
}

/**
 * React.lazy with a `.preload()` method and built-in retry.
 *
 *   const Product = lazyWithPreload(() => import('../../pages/Product'))
 *   Product.preload() // e.g. on link hover
 */
export function lazyWithPreload<T extends AnyComponent>(
  factory: () => Promise<{ default: T }>,
): PreloadableComponent<T> {
  let promise: Promise<{ default: T }> | undefined
  const load = () => {
    if (!promise) {
      promise = importWithRetry(factory)
      promise.catch(() => {
        promise = undefined // allow a later retry
      })
    }
    return promise
  }
  const Component = lazy(load) as PreloadableComponent<T>
  Component.preload = load
  return Component
}

/**
 * Route-level code splitting for every storefront page (wired in src/App.tsx by Session 20).
 * Each page imports its module file directly (not a barrel) so Vite can split it into its own chunk.
 */
export const LazyHome = lazyWithPreload(() => import('../../pages/Home'))
export const LazyCollection = lazyWithPreload(() => import('../collections/AdvancedCollectionPage'))
export const LazyProduct = lazyWithPreload(() => import('../pdp/LuxuryProductPage'))
export const LazyInfoPage = lazyWithPreload(() => import('../footer/InfoPage'))
export const LazyNotFound = lazyWithPreload(() => import('../../pages/NotFound'))
export const LazyCatalog = lazyWithPreload(() => import('../catalog/CatalogPage'))
export const LazyLookbook = lazyWithPreload(() => import('../lookbook/LookbookPage'))
export const LazyJournal = lazyWithPreload(() => import('../lookbook/JournalPage'))
export const LazyJournalArticle = lazyWithPreload(() => import('../lookbook/JournalArticlePage'))
export const LazyAccount = lazyWithPreload(() => import('../account/AccountPage'))
export const LazyStores = lazyWithPreload(() => import('../stores/StoresPage'))
export const LazyStoreDetail = lazyWithPreload(() => import('../stores/StoreDetailPage'))
export const LazyHospitality = lazyWithPreload(() => import('../stores/HospitalityPage'))
export const LazyReleases = lazyWithPreload(() => import('../releases/ReleasesPage'))

export interface RoutePreloadEntry {
  /** Matches a pathname (leading slash). */
  test: (pathname: string) => boolean
  preload: () => Promise<unknown>
}

/** Ordered table of route → chunk. Feature sessions can push their own entries via `registerRoutePreload`. */
const routeTable: RoutePreloadEntry[] = [
  { test: (p) => p === '/' || p === '', preload: LazyHome.preload },
  { test: (p) => p.startsWith('/collections'), preload: LazyCollection.preload },
  { test: (p) => p.startsWith('/products/'), preload: LazyProduct.preload },
  { test: (p) => p.startsWith('/pages/'), preload: LazyInfoPage.preload },
  { test: (p) => p.startsWith('/catalog'), preload: LazyCatalog.preload },
  { test: (p) => p === '/lookbook', preload: LazyLookbook.preload },
  { test: (p) => p === '/journal', preload: LazyJournal.preload },
  { test: (p) => p.startsWith('/journal/'), preload: LazyJournalArticle.preload },
  { test: (p) => p.startsWith('/account'), preload: LazyAccount.preload },
  { test: (p) => p === '/stores', preload: LazyStores.preload },
  { test: (p) => p.startsWith('/stores/'), preload: LazyStoreDetail.preload },
  { test: (p) => p.startsWith('/hospitality'), preload: LazyHospitality.preload },
  { test: (p) => p.startsWith('/releases'), preload: LazyReleases.preload },
]

/** Register a preloader for a new route (e.g. a feature page added by another session). Added entries take priority. */
export function registerRoutePreload(entry: RoutePreloadEntry): () => void {
  routeTable.unshift(entry)
  return () => {
    const i = routeTable.indexOf(entry)
    if (i >= 0) routeTable.splice(i, 1)
  }
}

/** Normalise a link target ("/products/x?color=y#top", absolute same-origin URLs) to a pathname. */
export function toPathname(to: string): string | null {
  if (!to) return null
  if (/^(mailto:|tel:|#)/.test(to)) return null
  try {
    const base = typeof window !== 'undefined' ? window.location.origin : 'http://localhost'
    const url = new URL(to, base)
    if (url.origin !== base) return null
    return url.pathname
  } catch {
    return null
  }
}

/** Preload the chunk for the route a link points to. Returns false if no route matched. */
export function preloadRoute(to: string): boolean {
  const path = toPathname(to)
  if (path === null) return false
  const entry = routeTable.find((e) => e.test(path))
  if (!entry) return false
  entry.preload().catch(() => {
    /* real navigation will surface the error */
  })
  return true
}

/** Preload several routes when the browser is idle (call once after first paint). */
export function preloadRoutesWhenIdle(paths: string[], timeout = 2500): () => void {
  if (typeof window === 'undefined') return () => {}
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? '')) return () => {}
  const run = () => paths.forEach((p) => preloadRoute(p))
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout })
    return () => window.cancelIdleCallback(id)
  }
  const id = globalThis.setTimeout(run, 1200)
  return () => globalThis.clearTimeout(id)
}
