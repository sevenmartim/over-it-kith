/**
 * Prefix a public-folder asset path with Vite's BASE_URL so it resolves both at `/` and under a
 * GitHub Pages sub-path (e.g. `/over-it-kith/`). Idempotent: already-prefixed paths, absolute URLs,
 * data: and blob: URIs pass through unchanged.
 */
export function assetUrl(path: string): string {
  if (!path || /^(https?:|data:|blob:)/.test(path)) return path
  const base = import.meta.env.BASE_URL || '/'
  if (base !== '/' && path.startsWith(base)) return path
  return `${base}${path.replace(/^\/+/, '')}`
}
