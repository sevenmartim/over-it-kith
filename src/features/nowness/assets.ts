/**
 * Every image in the Films feature goes through `img()` so it resolves correctly both at `/`
 * and under a GitHub Pages sub-path (e.g. `/over-it-kith/`). `BASE_URL` always ends with `/`.
 *
 *   img('overit-brand/x.jpg')        → `${BASE_URL}images/overit-brand/x.jpg`
 *   img('/images/nowness/oi-x.jpg')   → `${BASE_URL}images/nowness/oi-x.jpg` (absolute paths)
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
