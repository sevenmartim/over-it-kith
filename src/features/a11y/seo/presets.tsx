import { brand } from '../../../config/brand'
import { categoryLabels, type Product } from '../../../data/products'
import type { Collection } from '../../../data/collections'
import Seo from './Seo'
import { breadcrumbJsonLd, collectionJsonLd, organizationJsonLd, productJsonLd, websiteJsonLd } from './jsonld'

const clip = (s: string, n = 158) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`)

/** Home: title "OVER IT — tagline" + Organization + WebSite JSON-LD. */
export function HomeSeo() {
  return <Seo jsonLd={[organizationJsonLd(), websiteJsonLd()]} />
}

/** Product page: Product + BreadcrumbList JSON-LD, og:type=product, product image as og:image. */
export function ProductSeo({ product, currency = 'EUR', price }: { product: Product; currency?: 'EUR' | 'USD' | 'GBP'; price?: number }) {
  const amount = price ?? product.price
  return (
    <Seo
      title={product.title}
      description={clip(product.description)}
      image={product.images[0]}
      imageAlt={`${product.title} in ${product.color.name}`}
      canonicalPath={`/products/${product.slug}`}
      type="product"
      price={{ amount, currency }}
      jsonLd={[
        productJsonLd(product, { currency, price: amount }),
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: categoryLabels[product.category], path: `/collections/${product.category}` },
          { name: product.title, path: `/products/${product.slug}` },
        ]),
      ]}
    />
  )
}

/** Collection page: CollectionPage/ItemList + BreadcrumbList JSON-LD. */
export function CollectionSeo({ collection, products }: { collection: Collection; products: Product[] }) {
  return (
    <Seo
      title={collection.title}
      description={clip(collection.description ?? `Shop ${collection.title} at ${brand.name}. ${brand.tagline}`)}
      image={collection.heroImage ?? products[0]?.images[0]}
      canonicalPath={`/collections/${collection.slug}`}
      jsonLd={[
        collectionJsonLd(collection, products),
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: collection.title, path: `/collections/${collection.slug}` },
        ]),
      ]}
    />
  )
}

/** 404 / utility pages that should not be indexed. */
export function NoIndexSeo({ title }: { title: string }) {
  return <Seo title={title} noindex />
}
