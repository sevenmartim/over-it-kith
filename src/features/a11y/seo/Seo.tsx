import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { brand } from '../../../config/brand'
import JsonLd from './JsonLd'
import type { JsonLdObject } from './jsonld'
import { absUrl, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, TITLE_SUFFIX } from './siteConfig'
import { assetUrl } from '../../../utils/assetUrl'

export interface SeoProps {
  /** Page title without brand suffix. Omit on Home for "OVER IT — tagline". */
  title?: string
  description?: string
  /** Site-relative or absolute image for og:image / twitter:image. Must be a real file. */
  image?: string
  imageAlt?: string
  /** Canonical path; defaults to current pathname (query + hash stripped). */
  canonicalPath?: string
  type?: 'website' | 'product' | 'article'
  noindex?: boolean
  /** JSON-LD objects to render (see jsonld.ts helpers). */
  jsonLd?: JsonLdObject | JsonLdObject[]
  /** Extra product meta (og product namespace). */
  price?: { amount: number; currency: string }
}

const MANAGED = 'data-seo'

function upsertMeta(attr: 'name' | 'property', key: string, content: string | undefined) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!content) {
    if (el?.hasAttribute(MANAGED)) el.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    el.setAttribute(MANAGED, '')
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    el.setAttribute(MANAGED, '')
    document.head.appendChild(el)
  }
  el.href = href
}

/**
 * Per-page <title>, description, canonical, robots, Open Graph, Twitter card,
 * and optional JSON-LD. Render once per page component; the last mounted wins.
 * Must render inside <BrowserRouter>.
 */
export default function Seo({ title, description = DEFAULT_DESCRIPTION, image = DEFAULT_OG_IMAGE, imageAlt, canonicalPath, type = 'website', noindex, jsonLd, price }: SeoProps) {
  const { pathname } = useLocation()
  const fullTitle = title ? `${title}${TITLE_SUFFIX}` : `${brand.name} — ${brand.tagline}`
  const url = absUrl(canonicalPath ?? pathname)
  const img = absUrl(assetUrl(image))

  useEffect(() => {
    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertLink('canonical', url)
    upsertMeta('property', 'og:site_name', brand.name)
    upsertMeta('property', 'og:type', type === 'product' ? 'product' : type)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', img)
    upsertMeta('property', 'og:image:alt', imageAlt ?? title ?? brand.name)
    upsertMeta('property', 'og:locale', 'en_IE')
    upsertMeta('property', 'product:price:amount', price ? price.amount.toFixed(2) : undefined)
    upsertMeta('property', 'product:price:currency', price?.currency)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', img)
  }, [fullTitle, description, url, img, imageAlt, title, type, noindex, price])

  return jsonLd ? <JsonLd data={jsonLd} /> : null
}
