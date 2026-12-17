/**
 * Every image in the NOWNESS feature goes through `img()` so it resolves correctly both at `/`
 * and under a GitHub Pages sub-path (e.g. `/over-it-kith/`). `BASE_URL` always ends with `/`.
 *
 *   img('stores/lisbon.jpg')          → `${BASE_URL}images/stores/lisbon.jpg`
 *   img('/images/products/x.jpg')     → `${BASE_URL}images/products/x.jpg` (catalog paths)
 */
export function img(path: string): string {
  const base = import.meta.env.BASE_URL
  // Already resolved: absolute URL, data URI, or already prefixed with a non-root base.
  if (/^(https?:)?\/\//i.test(path) || /^data:/i.test(path)) return path
  if (base !== '/' && path.startsWith(base)) return path
  // GitHub Pages deploy rewrites literal '/images/…' to '/over-it-kith/images/…' — strip that too.
  const clean = path
    .replace(/^\/+/, '')
    .replace(/^over-it-kith\//, '')
    .replace(/^images\//, '')
  return `${base}images/${clean}`
}

/** Google Font used as the futura-pt stand-in. Injected once by NownessApp. */
export const FONT_HREF = 'https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600&display=swap'
