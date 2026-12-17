# Mobile & Tablet UX — Session 17

Polish for 390px phones and 768px tablets: sticky PDP buy bar, ≥44px touch targets,
iOS zoom/safe-area fixes and zero horizontal overflow. Everything lives in
`src/features/mobile/`; no existing files were modified.

## Exports (`import … from './features/mobile'`)

| Export | Kind | Purpose |
| --- | --- | --- |
| `StickyMobileBuyBar` (default) | component | Fixed bottom purchase bar for a `Product` |
| `PdpMobileBuyBar` | component | Route-aware wrapper (reads `:slug`) — zero-touch drop-in for the PDP |
| `MobileSizeSheet` | component | Bottom-sheet size picker (48px tiles, scroll-locked, Esc to close) |
| `MobileUX` | component | Adds `oi-mobile` to `<html>` → activates the global fixes in `mobile.css` |
| `useMediaQuery(query, serverDefault?)` | hook | `useSyncExternalStore`-based media query |
| `useIsMobile` / `useIsTablet` / `useIsBelowDesktop` / `useIsTouch` / `usePrefersReducedMotion` | hooks | Presets |
| `MQ` | const | Breakpoint queries (mobile <768, tablet 768–1023, desktop ≥1024) |
| `useLockBodyScroll(active?)` | hook | Ref-counted scroll lock (safe with nested sheets/drawers) |
| `useScrollDirection(threshold?)` | hook | `'up' \| 'down'` |
| `useElementOutOfView({ ref \| selector, topOffset, fallbackScrollY })` | hook | True once an element scrolls above the viewport |

### `StickyMobileBuyBar` props
- `product: Product` (required)
- `size?: string | null`, `onSizeChange?(size)` — controlled mode; omit for uncontrolled
- `onAdd?(product, size)` — default: `addToCart` + open the cart drawer
- `watchRef?` / `watchSelector?` — the in-page Add to Cart; the bar slides up once it scrolls away
- `showAfter = 480` — scroll fallback when no watch target is found
- `query = MQ.belowDesktop` — where the bar renders (390 & 768 by default)
- `alwaysVisible = false`, `headerOffset = 96`, `addOnSizeSelect = true`, `className`

Behaviour: no size chosen → "Select Size" opens the sheet; picking a size adds to bag
(set `addOnSizeSelect={false}` to only select). Hidden while any store overlay is open,
`inert` when hidden, honours `env(safe-area-inset-bottom)`, and adds `oi-buybar-on` to
`<html>` so the body gets bottom padding (footer never covered). z-index 60 (below
drawers/modals at 70+); the sheet is z-66.

## Wiring for Session 20

1. **Global fixes** — render once inside `Layout` in `src/App.tsx`:
   ```tsx
   import { MobileUX } from './features/mobile'
   // …
   <MobileUX />
   <Header />
   ```
2. **PDP buy bar** — simplest (no PDP edits), inside the product route element:
   ```tsx
   import { PdpMobileBuyBar } from './features/mobile'
   <Route path="products/:slug" element={<><ProductPage /><PdpMobileBuyBar /></>} />
   ```
   It watches `[data-pdp-atc]`, falling back to the PDP's `main button.btn-black.w-full`.
   Better: add `data-pdp-atc` to the PDP Add-to-Cart button, or render
   `<StickyMobileBuyBar product={product} size={size} onSizeChange={setSize} watchRef={atcRef} />`
   inside `ProductPage` to share size state.
3. **Optional** — replace StoreContext's inline scroll lock with `useLockBodyScroll(!!overlay)`;
   wrap wide tables/size charts in `<div className="oi-scroll-x">`.

## What `mobile.css` fixes (scoped to `html.oi-mobile`)
- `overflow-x: clip` on html/body/main/footer (keeps `position: sticky` working), media
  `max-width: 100%`, long-word wrapping, `min-width: 0` on grid children.
- Touch: no tap highlight, `touch-action: manipulation`, 44px header icons, invisible
  hit-area expansion on 32px quick-add buttons, 44px size tiles, `:active` feedback.
- Inputs at 16px under 768px (no iOS zoom-on-focus); safe-area padding on drawer footers.
- Reduced-motion support.
