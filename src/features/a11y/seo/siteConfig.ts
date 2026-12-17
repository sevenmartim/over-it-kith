import { brand, footer } from '../../../config/brand'
import { assetUrl } from '../../../utils/assetUrl'

/**
 * Canonical origin. Session 20 / deploy can set VITE_SITE_URL; otherwise the
 * current origin is used at runtime (and a placeholder during SSR/prerender).
 */
export const SITE_URL: string = ((import.meta.env.VITE_SITE_URL as string | undefined) ??
  (typeof window !== 'undefined' ? window.location.origin : 'https://overit.example')).replace(/\/$/, '')

export const DEFAULT_OG_IMAGE = assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg')
export const DEFAULT_DESCRIPTION = `${brand.name} — ${brand.tagline}`
export const TITLE_SUFFIX = ` | ${brand.name}`
export const SOCIAL_PROFILES = footer.social.map((s) => s.href)

/** Absolute URL from a site-relative path. */
export const absUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`)
