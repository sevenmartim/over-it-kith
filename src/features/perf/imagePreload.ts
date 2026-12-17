import { useEffect } from 'react'
import { assetUrl } from '../../utils/assetUrl'

const warmed = new Set<string>()

/** Fetch + decode images ahead of time (e.g. next carousel slide, PDP gallery). Resolves when all settle. */
export function preloadImages(urls: string[]): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()
  const todo = urls.filter((u) => u && !warmed.has(u))
  return Promise.all(
    todo.map(
      (u) =>
        new Promise<void>((resolve) => {
          warmed.add(u)
          const img = new Image()
          img.decoding = 'async'
          img.onload = () => {
            if (img.decode) img.decode().then(() => resolve(), () => resolve())
            else resolve()
          }
          img.onerror = () => {
            warmed.delete(u)
            resolve()
          }
          img.src = assetUrl(u)
        }),
    ),
  ).then(() => undefined)
}

/**
 * Inject <link rel="preload" as="image"> into <head> for a critical (LCP) image, e.g. the home hero.
 * Returns a cleanup that removes the tag.
 */
export function addImagePreloadHint(href: string, opts: { media?: string; fetchPriority?: 'high' | 'low' | 'auto' } = {}): () => void {
  if (typeof document === 'undefined') return () => {}
  href = assetUrl(href)
  const selector = `link[rel="preload"][as="image"][href="${CSS.escape(href)}"]`
  if (document.head.querySelector(selector)) return () => {}
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'image'
  link.href = href
  if (opts.media) link.media = opts.media
  link.setAttribute('fetchpriority', opts.fetchPriority ?? 'high')
  document.head.appendChild(link)
  return () => link.remove()
}

/** Hook: warm images when the browser is idle (no-op on Save-Data). */
export function useIdleImagePreload(urls: string[], enabled = true): void {
  const key = urls.join('|')
  useEffect(() => {
    if (!enabled || !urls.length) return
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (conn?.saveData) return
    const run = () => void preloadImages(urls)
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(run, { timeout: 3000 })
      return () => window.cancelIdleCallback(id)
    }
    const id = globalThis.setTimeout(run, 1500)
    return () => globalThis.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled])
}

/** Hook: add a high-priority preload hint for the LCP hero (desktop + optional mobile art direction). */
export function useHeroPreload(desktop: string, mobile?: string, breakpoint = 768): void {
  useEffect(() => {
    if (!mobile) return addImagePreloadHint(desktop)
    const a = addImagePreloadHint(desktop, { media: `(min-width: ${breakpoint}px)` })
    const b = addImagePreloadHint(mobile, { media: `(max-width: ${breakpoint - 1}px)` })
    return () => {
      a()
      b()
    }
  }, [desktop, mobile, breakpoint])
}
