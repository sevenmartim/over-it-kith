# Lookbook & Journal (Session 11)

Self-contained editorial feature: full-bleed lookbook at `/lookbook` and the journal at `/journal` and `/journal/:slug`, with a "Shop the Look" drawer that adds individual pieces (or the whole look) to the bag.

Import everything from the barrel:

```ts
import { LookbookPage, JournalPage, JournalArticlePage, ShopTheLookDrawer } from './features/lookbook'
```

## Exports

| Export | Props | Notes |
| --- | --- | --- |
| `LookbookPage` (default of `LookbookPage.tsx`) | `chapter?: LookbookChapter` (default: Winter 2026 "After Dark"), `journalPath?: string` (default `/journal`) | Hero, intro, sticky look index (01–10), alternating split and pair spreads, full-bleed interludes, outro CTAs. Supports deep links such as `/lookbook#look-04`. |
| `JournalPage` | `articles?: JournalArticle[]`, `basePath?: string` (default `/journal`) | Featured story, category filter, grid of articles. |
| `JournalArticlePage` | `slug?: string` (otherwise read from the `:slug` route param), `basePath?: string`, `lookbookPath?: string` (default `/lookbook`) | Long-form blocks (paragraph, h2, quote, image, image pair, product row, inline look with Shop the Look). Shows a "Story not found" state for unknown slugs. |
| `ShopTheLookDrawer` | `open: boolean`, `onClose: () => void`, `look: { title, image, products: string[] (product slugs), number?, caption? } \| null` | Right slide-over at z-[70]. Each piece has a size picker and Add to Bag, plus Add All to Bag and View Bag (which closes the drawer and calls `openOverlay('cart')`). Handles its own Escape key and scroll lock; it is **not** a StoreContext overlay. |
| `data.ts` (re-exported) | `lookbook`, `journalArticles`, `journalCategories`, `productsForLook`, `lookById`, `articleBySlug`, `formatJournalDate`, plus types | Product references are slugs from `src/data/products.ts` (all validated). |

Requires `StoreProvider` (uses `useStore` for `addToCart`, `openOverlay`, and `formatPrice` via `Price`) and a router.

## Wiring for Session 20

1. Routes, inside the existing `<Route element={<Layout />}>`:
   ```tsx
   <Route path="lookbook" element={<LookbookPage />} />
   <Route path="journal" element={<JournalPage />} />
   <Route path="journal/:slug" element={<JournalArticlePage />} />
   ```
2. Layout: add `/lookbook` to the `fullBleed` check in `App.tsx` (`pathname === '/lookbook'`) so it gets the full-bleed padding with no `min-h`. It renders correctly either way.
3. Navigation: optionally point the existing "Lookbook" links in `src/config/brand.ts` (nav, footer, promo) from `/collections/lookbook` to `/lookbook`, and add a "Journal" link (`/journal`), for example in the footer "Site" column or the Lookbook mega-menu.
4. Optional: redirect `/collections/lookbook` to `/lookbook`.

## Assets

All images are in `public/images/lookbook/` (26 JPEGs: `hero`, `hero-mobile`, `look-01..10`, `spread-01..02`, `journal-01..06`, `inline-01..06`). Product thumbnails reuse the existing `/images/products/*`. To re-fetch and verify the images, run `bash scripts/session-11-fetch-lookbook-images.sh`. The script checks that every file is a real JPEG.
