# Advanced Collection page (Session 07)

A faceted collection page in the Kith style for `/collections/:slug`. It only reads from `data/products`, `data/collections`, `context/StoreContext` and the shared components. It does not modify any of them.

## Files

| File | Export | Purpose |
| --- | --- | --- |
| `AdvancedCollectionPage.tsx` | **default** `AdvancedCollectionPage`, type `AdvancedCollectionPageProps` | The full page: hero/header, sticky toolbar, sidebar, chips, grid, Load More, mobile drawer |
| `FilterPanel.tsx` | default `FilterPanel` | Collapsible facet groups: Category, Size, Color, Price, Availability (with live counts; options with no matches are disabled) |
| `ActiveFilterChips.tsx` | default `ActiveFilterChips` | Removable chips for each active value, plus "Clear All" |
| `GridToggle.tsx` | default `GridToggle` | 2 / 3 / 4 column density switch |
| `useCollectionQuery.ts` | `useCollectionQuery(syncUrl, resetKey)` | Filter and sort state, optionally synced to the URL |
| `filtering.ts` | pure helpers | `applyFilters`, `sortProducts`, `computeFacets`, `SORT_OPTIONS`, `PRICE_BANDS`, URL (de)serialisers, types |
| `index.ts` | barrel | Re-exports everything above |

## `AdvancedCollectionPage` props (all optional)

| Prop | Default | Notes |
| --- | --- | --- |
| `slug` | `:slug` route param, then `'all'` | Looks up `collectionBySlug` |
| `products` | `products.filter(collection.filter)` | Overrides the product source, e.g. for search results. Skips the NotFound and editorial handling |
| `title` / `description` / `heroImage` | from the collection | When there is a hero image, a `-mobile.jpg` variant is used under 768px for `/images/hero/*.jpg` (every hero has one) |
| `pageSize` | `12` | Number of products each "Load More" click adds. Pagination resets when the filters, sort or slug change |
| `defaultColumns` | `4` | `2 \| 3 \| 4`. At 390px the grid is always 2 columns and the toggle is hidden |
| `syncUrl` | `true` | Keeps filters and sort in the query string: `?category=tees,hoodies&size=M&color=Black&price=u100&availability=in-stock&sort=price-asc` |
| `delegateEditorial` | `true` | `editorial` collections (`lookbook`) render the existing `pages/Collection` lookbook layout |

Behaviour:
- Facet counts are computed against the other active facets, so counts stay accurate as you combine filters.
- Availability is "In Stock" when at least one size is purchasable, otherwise "Sold Out". If "In Stock" is the only availability selected, a size filter matches only sizes that are not sold out.
- Sort options: Featured (data order), Price Low–High, Price High–Low, Newest (`createdAt`).
- Desktop (lg+) has a sticky 230px sidebar with a "Hide Filters" toggle. Mobile and tablet use a left `Drawer` that also contains the sort buttons. It locks body scroll, closes on Esc, and has "Clear All" and "View N" in the footer.
- Unknown slugs render `pages/NotFound`.

## Wiring (Session 20)

```tsx
// src/App.tsx
import AdvancedCollectionPage from './features/collections/AdvancedCollectionPage'

<Route path="collections/:slug" element={<AdvancedCollectionPage />} />
<Route path="collections" element={<AdvancedCollectionPage slug="all" />} />
```

This replaces `pages/Collection` for those two routes. Keep `pages/Collection.tsx` in the repo, because the lookbook delegates to it. The page expects the same layout offsets as the current one: `<main>` gets `pt-[88px] md:pt-[96px]` from `Layout`, and the sticky toolbar sits at `top-[88px] md:top-[96px]`. If the header height changes, update the `sticky top-[…]` classes in `AdvancedCollectionPage.tsx`.

The page needs `StoreProvider` (for `formatPrice` and `ProductCard` quick-add) and a router context (it uses `useParams` and `useSearchParams`).
