# `src/features/perf` — Session 19

Performance building blocks: route-level code splitting, intent-based prefetching, lazy images,
and zero-dependency smoke tests. Everything is exported from `src/features/perf/index.ts`.
Nothing here is wired into the app yet — that is Session 20's job (see below).

## Exports

### `LazyImage` (default export of `LazyImage.tsx`)
Kith-style image: renders a `#F5F5F5` tile (`bg-tile`) that reserves space, assigns `src` only when near the
viewport, fades in on load, and never shows a broken-image icon (falls back to `fallbackSrc`, then the empty tile).

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `src` | `string` | — | Real file under `/public/images/…` |
| `alt` | `string` | — | `""` for decorative |
| `aspect` | `string` | — | e.g. `"4/5"` (product tile), `"16/9"`. Omit to fill the parent. |
| `priority` | `boolean` | `false` | Eager + `fetchpriority="high"`; use for the first row / hero. |
| `rootMargin` | `string` | `"300px 0px"` | How early to start loading. |
| `fit` | `'cover' \| 'contain'` | `'cover'` | |
| `frameClassName` / `className` | `string` | | Frame vs. `<img>` classes (hover-zoom goes on `className`). |
| `fallbackSrc` | `string` | — | |
| `fadeMs` | `number` | `400` | `0` disables. |
| …rest | `img` attrs | | `sizes`, `srcSet`, `draggable`, etc. pass through. |

### Route splitting — `lazyRoute.ts`
- `lazyWithPreload(factory)` → `React.lazy` component with `.preload()`; retries the import twice and
  hard-reloads once if a stale chunk 404s after a deploy.
- Ready-made: `LazyHome`, `LazyCollection`, `LazyProduct`, `LazyInfoPage`, `LazyNotFound` (existing `src/pages/*`).
- `preloadRoute(to)` — fetches the chunk matching a path (`/`, `/collections/*`, `/products/*`, `/pages/*`).
- `registerRoutePreload({ test, preload })` — add routes from other feature sessions (returns unregister).
- `preloadRoutesWhenIdle(paths)` — idle-time prefetch; skipped on Save-Data / 2G.
- `importWithRetry(factory)` — the retry helper on its own.

### `PreloadLink` (default export of `PreloadLink.tsx`)
Drop-in `<Link>` replacement. Extra props: `preload?: 'intent' | 'viewport' | 'none'` (default `intent` =
hover/focus/touchstart) and `preloadImages?: string[]` (warm e.g. the PDP hero alongside the chunk).

### `RouteFallback` (default export of `RouteFallback.tsx`)
Suspense fallback skeleton — `variant?: 'grid' | 'product' | 'page'` (default `grid`), `tiles?: number` (default 8).
Uses `bg-tile` blocks and `border-hair` rules; no spinner.

### Image helpers — `imagePreload.ts`
`preloadImages(urls)`, `addImagePreloadHint(href, { media, fetchPriority })`,
`useIdleImagePreload(urls, enabled?)`, `useHeroPreload(desktop, mobile?, breakpoint = 768)`.

## Session 20 wiring

```tsx
// src/App.tsx
import { Suspense, useEffect } from 'react'
import { LazyHome, LazyCollection, LazyProduct, LazyInfoPage, LazyNotFound, RouteFallback, preloadRoutesWhenIdle } from './features/perf'

// inside Layout():
useEffect(() => preloadRoutesWhenIdle(['/collections/all', '/products/_']), [])
// wrap the outlet so the header/footer stay mounted:
<Suspense fallback={<RouteFallback variant={pathname.startsWith('/products/') ? 'product' : pathname.startsWith('/pages/') ? 'page' : 'grid'} />}>
  <Outlet />
</Suspense>

<Route index element={<LazyHome />} />
<Route path="collections/:slug" element={<LazyCollection />} />
<Route path="collections" element={<LazyCollection />} />
<Route path="products/:slug" element={<LazyProduct />} />
<Route path="pages/:slug" element={<LazyInfoPage />} />
<Route path="*" element={<LazyNotFound />} />
```

Feature pages from other sessions: `const LazyX = lazyWithPreload(() => import('./features/x/XPage'))` and
`registerRoutePreload({ test: p => p.startsWith('/x'), preload: LazyX.preload })`.

Replacements (optional, incremental):
- `ProductCard` / header mega-menu / footer `Link` → `PreloadLink` so PDP/collection chunks load on hover.
- Below-the-fold `<img>` in grids, lookbook and editorial tiles → `<LazyImage aspect="4/5" …>`; keep `priority` on the first 4 tiles.
- `Home`: `useHeroPreload(campaigns[0].image, campaigns[0].mobileImage)`.
- Apply `VITE_CONFIG.md` to `vite.config.ts`.

## Tests & reports (no dependencies)

```bash
node --test scripts/session-19-smoke-test.mjs   # catalog / collections / links / images / perf exports (node:test)
npm run build && node scripts/session-19-bundle-report.mjs --budget-js=250 --budget-css=60
```

Suggested `package.json` scripts: `"test:smoke"` and `"perf:report"` for the two commands above.

The smoke test loads the real `src/data/*.ts` and `src/config/brand.ts` with Node's built-in type stripping
(Node ≥ 22.18) and a small resolve hook for extensionless imports. It checks: unique URL-safe slugs/ids, prices
and `compareAt`, sizes and sold-out sizes, colours, dates, every product/hero/campaign/lookbook/promo image decodes,
every collection is non-empty, every nav/footer/campaign link points to a real route target, info pages have
content, and every `/images/…` literal in `src/` exists.
Swatch colours with no sibling product are reported as diagnostics rather than failures, because the PDP renders
them disabled. There are 7 right now, e.g. `vintage-box-logo-tee-white → Black`.
