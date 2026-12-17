import { assetUrl } from '../../../utils/assetUrl'
import { brand, footer } from '../../../config/brand'
import type { Collection } from '../../../data/collections'
import type { Product } from '../../../data/products'
import { absUrl, DEFAULT_DESCRIPTION, SITE_URL, SOCIAL_PROFILES } from './siteConfig'

export type JsonLdObject = Record<string, unknown>

const GENDER: Record<Product['gender'], string> = { mens: 'male', womens: 'female', unisex: 'unisex', kids: 'unisex' }

/** schema.org Organization (+ retail stores from brand config). Use on every page or on Home. */
export function organizationJsonLd(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: brand.name,
    legalName: brand.legalName,
    url: `${SITE_URL}/`,
    logo: absUrl(assetUrl('/favicon.png')),
    description: DEFAULT_DESCRIPTION,
    sameAs: SOCIAL_PROFILES,
    location: footer.stores.map((s) => ({
      '@type': 'ClothingStore',
      name: `${brand.name} ${s.city}`,
      address: { '@type': 'PostalAddress', streetAddress: s.address, addressLocality: s.city, addressCountry: 'PT' },
      openingHours: s.hours,
    })),
  }
}

/** schema.org WebSite with sitelinks search box pointing at /search?q=. */
export function websiteJsonLd(searchPath = '/search?q={search_term_string}'): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: brand.name,
    url: `${SITE_URL}/`,
    publisher: { '@id': `${SITE_URL}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: absUrl(searchPath) },
      'query-input': 'required name=search_term_string',
    },
  }
}

export interface ProductJsonLdOptions {
  currency?: 'EUR' | 'USD' | 'GBP'
  /** Override price (already converted to `currency`). Defaults to product.price (EUR). */
  price?: number
}

/** schema.org Product with Offer per size (AggregateOffer when there are several sizes). */
export function productJsonLd(product: Product, { currency = 'EUR', price }: ProductJsonLdOptions = {}): JsonLdObject {
  const url = absUrl(`/products/${product.slug}`)
  const amount = (price ?? product.price).toFixed(2)
  const soldOut = new Set(product.soldOut ?? [])
  const inStock = product.sizes.some((s) => !soldOut.has(s))
  const validUntil = `${new Date().getFullYear() + 1}-12-31`
  const offer = (size?: string): JsonLdObject => ({
    '@type': 'Offer',
    url,
    priceCurrency: currency,
    price: amount,
    priceValidUntil: validUntil,
    itemCondition: 'https://schema.org/NewCondition',
    availability: `https://schema.org/${(size ? !soldOut.has(size) : inStock) ? 'InStock' : 'OutOfStock'}`,
    seller: { '@id': `${SITE_URL}/#organization` },
    ...(size ? { sku: `${product.id}-${size}`, name: `${product.title} — ${size}` } : {}),
  })
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.title,
    sku: product.id,
    productID: product.id,
    url,
    image: product.images.map(absUrl),
    description: product.description,
    brand: { '@type': 'Brand', name: brand.name },
    color: product.color.name,
    material: product.fabric,
    category: product.category,
    audience: { '@type': 'PeopleAudience', suggestedGender: GENDER[product.gender] },
    size: product.sizes.join(', '),
    offers:
      product.sizes.length > 1
        ? {
            '@type': 'AggregateOffer',
            priceCurrency: currency,
            lowPrice: amount,
            highPrice: amount,
            offerCount: product.sizes.length,
            availability: `https://schema.org/${inStock ? 'InStock' : 'OutOfStock'}`,
            offers: product.sizes.map((s) => offer(s)),
          }
        : offer(),
  }
}

export interface Crumb {
  name: string
  path: string
}

/** schema.org BreadcrumbList, e.g. Home › Mens › Hoodie. */
export function breadcrumbJsonLd(crumbs: Crumb[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absUrl(c.path) })),
  }
}

/** schema.org CollectionPage + ItemList of the products shown. */
export function collectionJsonLd(collection: Pick<Collection, 'slug' | 'title' | 'description'>, items: Product[]): JsonLdObject {
  const url = absUrl(`/collections/${collection.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': url,
    name: collection.title,
    url,
    description: collection.description ?? `Shop ${collection.title} at ${brand.name}.`,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl(`/products/${p.slug}`), name: p.title })),
    },
  }
}

/** Serialise safely for an inline <script> (prevents `</script>` breakouts). */
export function serializeJsonLd(data: JsonLdObject | JsonLdObject[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')
}
