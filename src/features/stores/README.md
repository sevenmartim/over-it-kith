# Stores & Hospitality (Session 13)

Flagship store directory (`/stores`), single-store pages (`/stores/:slug`) and the
Café OVER IT hospitality page (`/hospitality`). Everything lives in `src/features/stores/`;
images live in `public/images/stores/` (fetched by `scripts/session-13-fetch-store-images.sh`,
Unsplash, all verified JPEGs).

## Exports (`src/features/stores/index.ts`)

| Export | Kind | Props |
| --- | --- | --- |
| `StoresPage` (default of `StoresPage.tsx`) | page | `stores?: StoreLocation[]`, `heroImage?: string`, `hospitalityHref?: string` (default `/hospitality`) |
| `HospitalityPage` (default of `HospitalityPage.tsx`) | page | `cafes?: Cafe[]`, `heroImage?: string`, `storesHref?: string` (default `/stores`) |
| `StoreDetailPage` (default of `StoreDetailPage.tsx`) | page | `slug?: string` (else `:slug` route param), `storesHref?`, `hospitalityHref?` |
| `StoreMap` | component | `stores`, `view: 'world' \| 'europe'`, `onViewChange?`, `activeSlug?`, `onSelect?`, `className?` |
| `StoreDetail`, `OpenBadge`, `HoursTable` | components | see `StoreParts.tsx` |
| `stores`, `cafes`, `menu`, `getStore`, `regions`, `openStatus`, `compactHours` | data / utils | |

Features: region filter + "Open Now" toggle, dot-matrix world/Europe map (Natural Earth 110m
land mask pre-baked into `mapDots.ts`, no map tiles or deps) with clickable pins, live open/closed
status computed in each store's own IANA timezone, weekly hours table with "today" highlight,
gallery, services, directions (Google Maps link), and café cross-links. Selection is mirrored to
`?store=<slug>` so `/stores?store=tokyo` deep-links. Menu prices use the shared `Price`
component, so they follow the EUR/USD currency switch (requires `StoreProvider`, already in `main.tsx`).

## Wiring for Session 20

```tsx
// src/App.tsx
import { StoresPage, StoreDetailPage, HospitalityPage } from './features/stores'

<Route path="stores" element={<StoresPage />} />
<Route path="stores/:slug" element={<StoreDetailPage />} />
<Route path="hospitality" element={<HospitalityPage />} />
```

- **Layout:** both `StoresPage` and `HospitalityPage` open with a full-bleed hero, so add
  `/stores` and `/hospitality` to the `fullBleed` regex in `Layout` (keeps the header offset
  but drops `min-h`). `/stores/:slug` works with the default padded layout.
- **Footer:** `footer.stores` in `src/config/brand.ts` lists Lisbon/Porto; point a "Stores"
  link at `/stores` and, optionally, each city at `/stores/<slug>` (`lisbon`, `porto`, `paris`,
  `london`, `new-york`, `tokyo`). Add "Café OVER IT" → `/hospitality`.
- **Header/nav:** suggested entries "Stores" → `/stores`, "Café" → `/hospitality`.
