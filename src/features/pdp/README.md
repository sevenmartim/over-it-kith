# Luxury PDP (Session 08)

A product detail page in the style of Kith for OVER IT. Everything lives in `src/features/pdp/`. It reads `src/data/*`, `src/config/brand.ts` and `src/context/StoreContext.tsx` but never modifies them. No new dependencies.

## Integration (Session 20)

In `src/App.tsx`, change what the existing product route renders:

```tsx
import LuxuryProductPage from './features/pdp'
// …
<Route path="products/:slug" element={<LuxuryProductPage />} />
```

After that, `src/pages/Product.tsx` is no longer used and can be deleted. Notes:

- The page must render inside `<StoreProvider>` and a router, which the existing `main.tsx` already provides.
- The page renders its own `SizeGuideModal`, so the old `/pages/size-guide` link isn't needed on the PDP anymore.
- Overlays use these z-indexes: lightbox `z-[100]`, size guide `z-[90]`, mobile sticky add-to-cart bar `z-40`. The header uses `z-50`.
- The sticky offset is `top-[120px]` to clear the existing header plus the announcement bar. If the header height changes, update the value in `PdpGallery.tsx`, `BuyBox.tsx` and `CompleteTheLook.tsx`.

## Exports (`src/features/pdp/index.ts`)

| Export | Props | Notes |
|---|---|---|
| `default` / `LuxuryProductPage` | `{ slug?: string; hideRelated?: boolean }` | Reads `:slug` from `useParams()` unless you pass `slug`. If you pass `slug`, it overrides the route, so colour switching changes the URL but not the rendered product. Renders `NotFound` for unknown slugs. |
| `PdpGallery` | `{ images: GalleryImage[]; title: string; variantKey: string; badge?: string }` | Desktop: sticky thumbnail rail plus a vertical stack of frames, with the rail tracking the frame in view. Mobile: snap carousel with a counter and progress hairline. Clicking a frame opens the lightbox. When `variantKey` changes, the gallery cross-fades and resets to the first frame. |
| `ZoomLightbox` | `{ images; index: number \| null; onIndexChange; onClose; title; zoomScale?: number }` | Full-screen viewer. Click or tap zooms to the pointer position. With a mouse, moving pans; on touch, dragging pans and swiping changes image. Keys: ←/→, +/−, Esc. Locks body scroll and traps focus. |
| `BuyBox` (forwardRef → Add to Cart button) | `{ product; variants; onVariantChange; onVariantPreview?; size; onSizeChange; onOpenSizeGuide?; onAddToCart; added; fitNote? }` | Sticky buy box: breadcrumb, title, wishlist, price/sale, colour swatches, size grid (sold-out sizes struck through), trust row and accordions. |
| `PdpAccordion` | `{ title; children; defaultOpen? }` | |
| `SizeGuideModal` | `{ open; onClose; chart: SizeChart; availableSizes?; selectedSize?; onSelectSize?; productTitle?; defaultUnit?: 'cm' \| 'in' }` | Tabs for Tops, Bottoms, Footwear, Womens Footwear and Kids. The cm/in toggle is saved to `localStorage` (`overit.sizeguide.unit`). Clicking a row selects that size. The fit finder recommends a size from a body measurement. |
| `CompleteTheLook` | `{ product; items?; image?; count?; className? }` | Shows an editorial frame plus 3 complementary pieces, each with a size select and checkbox, and an "Add Look to Bag" button with a running total. It uses the curated `lookbookLooks` entry when the product is part of one. |
| `MobileStickyAddBar` | `{ product; size; visible; onAdd; onChooseSize }` | Bottom bar shown on mobile once the main button has scrolled out of view. |
| `useModalBehavior(open, onClose)` | Returns a ref | Handles scroll lock, Esc, focus trap and focus restore. |
| Data helpers (`pdpData.ts`) | `galleryFor`, `variantsFor`, `chartFor`, `SIZE_CHARTS`, `formatMeasure`, `recommendSize`, `completeTheLook`, `lookFor`, `relatedFor` | |

## Variant-synced gallery

`variantsFor(product)` turns each entry in `product.colors` into the product record for that colourway. It checks a small explicit map first (for colourways that have different titles, e.g. the Vintage Box Logo Tee and Classic Logo Tee), then falls back to `siblingForColor`. Choosing a stocked swatch runs `navigate('/products/<variant>', { replace: true, preventScrollReset: true })`. The gallery then cross-fades to the new colourway's images and scrolls back to the first frame. The selected size is kept if the new colourway has it in stock. Swatches for colourways that aren't stocked online are disabled and shown struck through. Hovering a swatch preloads that variant's images.

## Images

The gallery shows the product's own packshots followed by up to two frames from `/images/editorial/`. Editorial frames are matched to the product's gender (mens / womens / neutral still lifes). Frames that a perceptual-hash check found to be crops of a product packshot are excluded (`EDITORIAL_DUPES`), so the same photo never appears twice. Every path points to an existing file in `public/images`; no new images were added.
