# Carousel feature (Session 05)

Kith-style 4-up product carousels and an enhanced product tile. The tile has a hover image swap, color swatches, and a Quick-Add size bar with sold-out states and instant "Added" feedback.

Everything is exported from `src/features/carousel/index.ts`. These files are self-contained and import `data/products`, `context/StoreContext`, `components/Price` and `components/Icons` read-only.

## Components

### `ProductRail` (default export of `ProductRail.tsx`)
A horizontal scroll-snap carousel. It shows 4 cards at ≥1024px, 3 at ≥768px and about 2.2 on mobile. It has paged ←/→ arrows that disable at the ends, keyboard ←/→ when the track has focus, and a hairline progress bar.

| prop | type | default | notes |
|---|---|---|---|
| `title` | `string` | — | uppercase micro heading |
| `products` | `Product[]` | — | renders `null` when empty |
| `eyebrow` | `string?` | | small muted label above the title |
| `viewAllHref` / `viewAllLabel` | `string?` | `'View All'` | |
| `onAddToCart` | `(product, size) => void \| Promise<void>` | `StoreContext.addToCart` | passed to every card |
| `onAdded` | `(product, size) => void` | | e.g. `() => openOverlay('cart')` |
| `onColorChange` | `(product, color) => void` | | |
| `desktopColumns` | `3 \| 4 \| 5` | `4` | |
| `priorityCount` | `number` | `0` | the first N images load eagerly |
| `showProgress` | `boolean` | `true` | |
| `renderCard` | `(product, i) => ReactNode` | | swaps in a different card component |
| `contained` | `boolean` | `true` | wraps the rail in the `max-w-[1440px] px-4 md:px-10` container |

### `EnhancedProductCard` (default export of `EnhancedProductCard.tsx`)
- Uses a `#F5F5F5` 4:5 image tile. On desktop (`md+`), hovering cross-fades to `images[1]`.
- **Swatches** come from `product.colors`. Clicking one swaps the whole card (image, title, price, link, sizes) to the matching colorway, which is found by `resolveColorProduct`. That function first tries `siblingForColor`, then looks for a product in the same category that lists this product's color as a colorway. Colors with no matching product show as static chips that can't be clicked.
- **Quick Add**: on desktop, a size bar slides up on hover or focus. On touch, a `+` button opens a size sheet. Sold-out sizes (`product.soldOut` or the `soldOutSizes` prop) are disabled, struck through, and labelled "sold out" for screen readers. If every size is sold out, the card shows a "Sold Out" badge and hides Quick Add.
- **Feedback**: the bar goes Adding… → ✓ Added — Size M. The chosen size is highlighted and an "Added" chip appears on the image for `feedbackMs` (1800ms). If `onAddToCart` throws or rejects, the bar shows an error message. Status text is in an `aria-live` region.

Props: `product`, `onAddToCart?`, `onAdded?`, `onColorChange?`, `resolveColor?`, `soldOutSizes?`, `priority?`, `showSwatches?` (true), `showQuickAdd?` (true), `feedbackMs?` (1800), `className?`.

### Building blocks
`QuickAddBar`, `ColorSwatches`, `useQuickAdd(handler, ms)`, `resolveColorProduct`, and the types `AddToCartHandler` and `QuickAddStatus`.

### `CarouselShowcase`
A demo/QA page with four rails (New Arrivals, Best Sellers, More Colors, Footwear). It is not routed.

## Wiring notes for Session 20
1. **Home page**: replace `components/ProductCarousel` with `ProductRail`. The props map directly: `title` stays `title`, `viewAll` becomes `viewAllHref`, `products` stays `products`.
   ```tsx
   import { ProductRail } from './features/carousel'
   <ProductRail title="New Arrivals" products={list} viewAllHref="/collections/new" priorityCount={4} />
   ```
2. **Collection grid** (optional): swap `components/ProductCard` for `EnhancedProductCard`. It fits the same grid cell.
3. **Cart drawer**: by default the cart drawer stays closed so the inline feedback is enough. Kith-style behaviour that also opens the drawer:
   ```tsx
   const { openOverlay } = useStore()
   <ProductRail ... onAdded={() => openOverlay('cart')} />
   ```
4. **Custom cart or analytics**: pass `onAddToCart={async (p, size) => { await api.add(p.id, size) }}`. The card shows "Adding…" until the promise settles.
5. **Optional dev route**: `<Route path="dev/carousel" element={<CarouselShowcase />} />`
6. The components must render inside `StoreProvider` (they use `formatPrice` and the default add-to-cart) and inside a Router (they use `Link`).
