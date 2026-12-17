# Catalog (Session 06)

Expanded OVER IT catalog — **80 products** with verified, locally hosted high-res photography.

| Section | Count | `category` |
|---|---|---|
| Outerwear (incl. tailoring) | 15 | `outerwear` |
| Knitwear | 10 | `knitwear` |
| Shirting | 14 | `shirts` |
| Hoodies & Sweatshirts | 7 | `hoodies` |
| Pants & Denim | 9 | `pants` |
| Footwear | 9 | `sneakers` |
| Accessories (eyewear, headwear, bags, watches, leather goods, jewelry, scarves) | 16 | `accessories` |

## Files

- `catalog.ts` — data + helpers. Every item is a plain `Product` from `src/data/products.ts` (no adapter needed).
  - IDs are `c001…c080` (base products use `p001…`), slugs are prefixed `oi-` → no collisions with base products.
  - Every product carries the tag `catalog` plus the existing tag vocabulary (`new`, `best-seller`, `winter-2026`, `womens-winter-2026`, `atelier`, `essentials`, `technical`, `sale`), so existing collection filters in `src/data/collections.ts` pick them up once merged.
- `CatalogPage.tsx` — default export, Kith-style listing page (section tabs, sticky count/sort toolbar, 2-col @390 / 3–4-col @1440 grid of the existing `ProductCard`).
- `index.ts` — barrel.
- Images: `public/images/catalog/<unsplash-id>.jpg` — 91 files, 1200×1500 JPEG (4:5, matches `aspect-[4/5]` tiles).
- Verifier: `node scripts/verify-catalog-images.mjs [--remote]` — checks every path referenced in `src/features/catalog/` exists, is a real JPEG/PNG/WebP with ≥800px short edge, flags unused files; `--remote` re-checks each Unsplash source for HTTP 200 + `image/*`.

## Exports

```ts
import CatalogPage, { type CatalogPageProps } from './features/catalog/CatalogPage'
import {
  catalog,              // Product[] (80)
  allProducts,          // base products + catalog, deduped by slug (base wins)
  findAnyProductBySlug, // (slug) => Product | undefined across both sets
  catalogBySlug, catalogByCategory, catalogBySection,
  CATALOG_SECTIONS,     // { id, label, category }[]
  catalogImages,        // string[] of every referenced image path
  CATALOG_PHOTOS, CATALOG_COLORS,
} from './features/catalog'
```

`CatalogPageProps`:

| prop | type | default |
|---|---|---|
| `title` | `string` | `'The Catalog'` |
| `description` | `string` | intro copy |
| `initialSection` | `CatalogSectionId \| 'all'` | `'all'` |
| `products` | `Product[]` | `catalog` |
| `hideBreadcrumb` | `boolean` | `false` |

## Integration notes for Session 20

1. **Route** (in `src/App.tsx`): `<Route path="/catalog" element={<CatalogPage />} />`, optionally
   `/catalog/:section` → `<CatalogPage initialSection={section} />` (`outerwear | knitwear | shirting | hoodies | pants | footwear | accessories`).
2. **Product detail pages must resolve catalog slugs.** `ProductCard` links to `/products/:slug`, and `src/pages/Product.tsx` uses `productBySlug` from `src/data/products.ts`, which only knows base products. Either:
   - change `products` in `src/data/products.ts` to also include `catalog` (simplest: `export const products = [...base, ...catalog]` — beware the circular import; prefer the next option), or
   - in Product.tsx / Collection.tsx / SearchOverlay, swap `products` → `allProducts` and `productBySlug` → `findAnyProductBySlug` from `src/features/catalog`.
3. Collections / search: feed `allProducts` instead of `products` so the new items appear in `/collections/*` and search.
4. Header/footer nav: add a "Catalog" or per-section links (`/catalog/outerwear`, …).
5. Images are static assets under `public/` — nothing to import. Run `node scripts/verify-catalog-images.mjs` in CI next to `npm run images:verify`.
