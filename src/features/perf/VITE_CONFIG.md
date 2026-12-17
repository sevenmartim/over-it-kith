# Vite config suggestion (Session 19 → Session 20)

Session 19 may not edit `vite.config.ts`. This is the proposed replacement for Session 20 to apply.
Vite here is **8.x (Rolldown)**, so chunking uses `build.rolldownOptions.output.codeSplitting`
(the Rollup-style `rollupOptions` / `manualChunks` still work but are deprecated).

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',          // matches tsconfig; avoids needless down-levelling
    cssCodeSplit: true,        // per-route CSS once routes are lazy
    modulePreload: { polyfill: false }, // every target browser supports <link rel=modulepreload>
    reportCompressedSize: false,        // faster builds; use scripts/session-19-bundle-report.mjs instead
    chunkSizeWarningLimit: 400,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            // React + router change rarely → long-lived cache entry.
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/, priority: 20 },
            // Catalog data is shared by Home / Collection / PDP / Search → one shared chunk instead of duplication.
            { name: 'catalog', test: /src[\\/](data|config)[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },
})
```

## Other suggestions

| Change | Where | Why |
| --- | --- | --- |
| Lazy routes via `LazyHome`/`LazyCollection`/`LazyProduct`/`LazyInfoPage`/`LazyNotFound` + `<Suspense fallback={<RouteFallback/>}>` | `src/App.tsx` | Entry chunk only ships the shell (header/footer/cart). |
| Lazy-load overlays (`SearchOverlay`, `AccountModal`, `Checkout`) with `lazyWithPreload`, preload on header icon hover | `src/App.tsx`, `Header.tsx` | They are closed on first paint. |
| `<link rel="preconnect">` is **not** needed — all images are same-origin under `/public/images`. | — | — |
| Preload the hero: `useHeroPreload(campaigns[0].image, campaigns[0].mobileImage)` in Home, or a static `<link rel="preload" as="image" … media>` in `index.html` | `Home.tsx` / `index.html` | Hero is the LCP element. |
| Use `<LazyImage aspect="4/5" …>` for below-the-fold grids / editorial tiles; keep `priority` for the first row | `ProductCard`, collection grids | No CLS, deferred decode. |
| `preloadRoutesWhenIdle(['/collections/all', '/products/x'])` once after mount | `Layout` in `App.tsx` | Instant first navigation on fast connections; skipped on Save-Data / 2G. |
| Add npm scripts `"test:smoke": "node --test scripts/session-19-smoke-test.mjs"` and `"perf:report": "node scripts/session-19-bundle-report.mjs"` | `package.json` | No new dependencies — `node:test` built-in. |

## Measured (verified in a scratch copy with the README's App.tsx wiring + this config)

| | Today (static routes) | Lazy routes + config above |
| --- | --- | --- |
| JS chunks | 1 | 10 (`react-vendor`, `catalog`, `index`, one per page, shared `ProductCard`) |
| Initial JS (gzip, entry + modulepreloads) | 105.4 KB | 101.3 KB — page code moves to on-demand chunks of 0.5–3.6 KB |
| Cache behaviour | any change busts the whole bundle | vendor chunk (78 KB gz) survives app deploys |

`catalog` is still in the initial load because `Header`/`SearchOverlay` import the product data; lazy-loading
`SearchOverlay` (see table above) is the next win.
