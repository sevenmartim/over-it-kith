# Session 18 — Accessibility (WCAG 2.2 AA) & SEO

Everything is self-contained under `src/features/a11y/` and exported from `src/features/a11y/index.ts`.
There are no new dependencies and no edits to shared files.

## Exports

### Accessibility
| Export | Kind | Props / signature | Purpose |
|---|---|---|---|
| `SkipLink` (default of `SkipLink.tsx`) | component | `targetId?='main'`, `label?='Skip to content'`, `className?` | Hidden until focused. Moves **focus** (not only scroll) to the target. |
| `SkipLinks` | component | `links: {targetId,label}[]` | Several skip links inside a labelled `<nav>`. |
| `useFocusTrap<T>(active, opts)` | hook → `RefObject<T>` | `opts: { onEscape?, initialFocus?, restoreFocus?=true, lockScroll?=false }` | Tab/Shift+Tab wrap, Escape, initial focus, returns focus to the opener, pulls stray focus back. |
| `getFocusable(el)`, `FOCUSABLE_SELECTOR` | util | | Visible tabbable descendants. |
| `useRovingFocus(opts)` | hook → `onKeyDown` | `{ orientation?, loop?, selectOnFocus?, itemSelector?='[data-roving]' }` | Arrow/Home/End navigation for size pickers, swatches, tabs, menus and carousels. |
| `AccessibleDialog` | component | `open, onClose, title, label?, description?, variant?: 'drawer-right'\|'drawer-left'\|'modal'\|'fullscreen', children, footer?, widthClass?, dismissOnScrim?, lockScroll?` | Drop-in replacement for `components/Drawer.tsx`, with the same visual design and a focus trap. |
| `Banner`, `Nav`, `Main`, `Region`, `Complementary`, `ContentInfo`, `SearchLandmark` | components | Native element props, plus `label`/`labelledBy` where a name is required | Landmark helpers. `Main` defaults to `id="main" tabIndex={-1}`. |
| `VisuallyHidden` | component | `children, as?` | `sr-only` text. |
| `LiveRegionProvider` + `useAnnounce()` | provider + hook | `announce(message, 'polite'\|'assertive')` | Status messages such as "Added to bag" or "24 results" (WCAG 4.1.3). |
| `RouteAnnouncer` | component | `mainId?='main'`, `focusMain?=true` | Announces `document.title` after an SPA navigation and moves focus to `<main>`. |
| `A11yGlobalStyles` | component | — | Global `:focus-visible` ring (black with a white halo) and `prefers-reduced-motion` support. |

### SEO
| Export | Props | Notes |
|---|---|---|
| `Seo` (default of `seo/Seo.tsx`) | `title?, description?, image?, imageAlt?, canonicalPath?, type?, noindex?, jsonLd?, price?` | Sets the `<title>` (`"<title> \| OVER IT"`), description, canonical, robots, Open Graph, Twitter card and `product:price:*`. It updates the existing `index.html` description tag instead of duplicating it. |
| `HomeSeo` | — | Organization and WebSite (SearchAction) JSON-LD. |
| `ProductSeo` | `product, currency?, price?` | Product with an AggregateOffer (one Offer per size, availability from `soldOut`) and BreadcrumbList. |
| `CollectionSeo` | `collection, products` | CollectionPage/ItemList and BreadcrumbList. |
| `NoIndexSeo` | `title` | For 404, checkout and account pages. |
| `JsonLd` | `data` | Renders `<script type="application/ld+json">` with `<`, `>` and `&` escaped. |
| `organizationJsonLd()`, `websiteJsonLd(searchPath?)`, `productJsonLd(product, {currency, price})`, `breadcrumbJsonLd(crumbs)`, `collectionJsonLd(collection, items)` | | Pure helpers that return plain objects. |
| `SITE_URL`, `absUrl(path)` | | Origin comes from `VITE_SITE_URL`, then `window.location.origin`. |

The default OG image `/images/hero/winter-2026.jpg` exists: it is a 2400×1350 JPEG. Product and collection pages use their own first image or hero image, which already exist in `public/images`.

## Session 20 wiring

1. **`src/main.tsx` / `App.tsx` Layout**
   ```tsx
   import { A11yGlobalStyles, LiveRegionProvider, RouteAnnouncer, SkipLink, Main } from './features/a11y'
   // Wrap the Layout return in <LiveRegionProvider>
   <A11yGlobalStyles />
   <SkipLink />                      {/* replaces the inline <a href="#main"> in Layout */}
   <Header />
   <Main className={…existing classes…}><Outlet /></Main>   {/* replaces <main id="main"> */}
   <Footer />
   <RouteAnnouncer />
   ```
   RouteAnnouncer and the Seo components need router context, so they must render inside `<BrowserRouter>`.
2. **Drawers and modals**: swap `components/Drawer.tsx` for `AccessibleDialog` in CartDrawer and the mobile menu (`variant="drawer-left"`). For AccountModal (`variant="modal"`), SearchOverlay and Checkout (`variant="fullscreen"`), add `const ref = useFocusTrap(open, { onEscape: closeOverlay })` to their existing root element and give it `role="dialog" aria-modal="true" aria-labelledby=…`.
3. **Keyboard support**
   - The size picker in `pages/Product.tsx` and the swatches/quick-add in `ProductCard` should use `role="radiogroup"` and `onKeyDown={useRovingFocus({ selectOnFocus: true })}`. Mark items with `data-roving`, `role="radio"`, `aria-checked` and a roving tabIndex.
   - The Header mega-menu should open on Enter/Space/ArrowDown, using `aria-expanded` and `aria-controls`. Columns can use `useRovingFocus({ orientation: 'vertical' })`, and Escape should close the menu and return focus to the trigger.
   - Carousels need prev/next `<button>`s with `aria-label` and a list that uses `useRovingFocus()`. Do not put `tabindex` on slides that contain no focusable items.
4. **SEO per page**
   - `Home`: `<HomeSeo />`
   - `Product`: `<ProductSeo product={p} currency={currency} price={convertedPrice} />`
   - `Collection`: `<CollectionSeo collection={c} products={items} />`
   - `InfoPage`: `<Seo title={page.title} description={…} />`
   - `NotFound`: `<NoIndexSeo title="Page not found" />`
5. **Status messages**: call `useAnnounce()('Added to bag: <title>, size M')` after `addToCart`, and announce the result count after filtering.
6. **Images**: product images should use `alt={`${title} in ${color}`}`. Purely decorative editorial duplicates should use `alt=""`.

## Contrast notes (WCAG 1.4.3 / 1.4.11)

These ratios are computed with the WCAG relative-luminance formula. AA requires 4.5:1 for normal text, 3:1 for large text (≥18.66px bold or ≥24px), and 3:1 for UI components and focus indicators.

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `#000` ink | `#FFF` | 21.0 | ✅ AAA |
| `#000` ink | `#F5F5F5` tile | 19.26 | ✅ AAA |
| `#666` muted | `#FFF` | 5.74 | ✅ AA (fine at 11px micro labels) |
| `#666` muted | `#F5F5F5` tile | 5.27 | ✅ AA |
| `#B3261E` sale/error | `#FFF` | 6.54 | ✅ AA |
| `#B3261E` sale/error | `#F5F5F5` | 6.00 | ✅ AA |
| `#FFF` | `#000` (btn-black) | 21.0 | ✅ AAA |
| `#E5E5E5` hairline | `#FFF` | 1.26 | ⚠️ Decorative only. Never use it as the sole boundary of an input; inputs need a `#000` or `#666` border (≥3:1). |
| `neutral-400` (`#A3A3A3`) | `#FFF` | 2.52 | ❌ Fails. Used in Checkout's future step labels and the search placeholder. Use `text-muted` (#666) instead. |
| `neutral-300` (`#D4D4D4`) | `#FFF` | 1.48 | ⚠️ Used for sold-out sizes and separators. This is allowed for disabled controls (1.4.3 exception) and decorative "/" separators, but sold-out state must also be conveyed by `line-through` + `aria-disabled`/`disabled` + label text ("M — sold out"). |
| `#999` (avoid) | `#FFF` | 2.85 | ❌ Lightest AA-passing grey on white is `#767676` (4.54), and on `#F5F5F5` it is `#737373` (4.35, large text only). Prefer `#666`. |

Other notes:
- **Text on imagery** (campaign heroes, editorial tiles): white text needs a scrim. Use at least `bg-black/40` behind headline and CTA, or `bg-gradient-to-t from-black/60`, so that ratio stays ≥4.5:1 over light areas of the photo. `btn-ghost-white` (1px white border) is only acceptable over a scrimmed area.
- **Focus indicator**: `A11yGlobalStyles` draws a 2px `#000` outline with a 2px offset and a white halo. Against white that is 21:1, and on black buttons a white inner ring is used, which satisfies 2.4.7, 2.4.11 and 1.4.11.
- **Micro labels** (11px, uppercase, 0.12em tracking, weight 500) count as *normal* text, so they need 4.5:1. Black and `#666` both pass.
- **Target size (2.5.8)**: icon buttons must stay ≥24×24px. Header icons use `p-2` around 20px icons, which gives 36px. Quick-add size buttons are 34×32px, which passes.
- **Colour swatches**: never rely on colour alone. Every swatch needs `aria-label={color.name}` and a selected state shown by border plus `aria-checked`/`aria-pressed`.
- **Reduced motion**: the announcement marquee and drawer slides are disabled under `prefers-reduced-motion`. The marquee also needs a pause button (2.2.2) when it animates more than 5 seconds.
