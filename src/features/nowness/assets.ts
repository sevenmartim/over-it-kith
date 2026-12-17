/**
 * Every image in the NOWNESS feature goes through `img()` so it resolves correctly both at `/`
 * and under a GitHub Pages sub-path (e.g. `/over-it-kith/`). `BASE_URL` always ends with `/`.
 *
 *   img('stores/lisbon.jpg')          → `${BASE_URL}images/stores/lisbon.jpg`
 *   img('/images/products/x.jpg')     → `${BASE_URL}images/products/x.jpg` (catalog paths)
 */
export function img(path: string): string {
  const clean = path.replace(/^\/+/, '').replace(/^images\//, '')
  return `${import.meta.env.BASE_URL}images/${clean}`
}

/** Google Font used as the futura-pt stand-in. Injected once by NownessApp. */
export const FONT_HREF = 'https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600&display=swap'
