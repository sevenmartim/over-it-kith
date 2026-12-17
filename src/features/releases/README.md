# Releases — Drops & Release Calendar (Session 14)

Self-contained feature for `/releases`. No existing files were modified.

## Exports (`src/features/releases/index.ts`)

| Export | Kind | Props / notes |
| --- | --- | --- |
| `ReleasesPage` (default of `ReleasesPage.tsx`) | page | `releases?: Release[]` (defaults to built-in calendar), `now?: number` (freeze the clock for previews/tests). Includes breadcrumb, featured "Next Drop" with big countdown + Notify Me, sticky Upcoming / Past Drops tabs with category filters, month-grouped upcoming rows, archive grid, "My Release Alerts" panel and "How Releases Work". |
| `ReleaseCountdown` (default of `ReleaseCountdown.tsx`) | component | `target: string \| number \| Date` (required), `variant?: 'block' \| 'inline' \| 'text'` (default `inline`), `tone?: 'dark' \| 'light'` (use `light` over photography), `label?`, `doneLabel?` (default "Available Now"), `onComplete?()`, `className?`. Ticks every second, `role="timer"`. |
| `NotifyMeForm` | component | `release: Release`, `layout?: 'row' \| 'stacked'`, `className?`. Validates email, stores the alert locally, shows a confirmation state with "Cancel Reminder". |
| `useReleaseAlerts()` | hook | `{ alerts, subscribe(id, email), unsubscribe(id), alertFor(id) }`. localStorage key `overit.release-alerts.v1`; synced across components and tabs. |
| `useCountdown`, `useNow`, `splitMs` | hooks/utils | countdown primitives |
| `releases`, `releaseById`, `releaseProducts`, `releaseStatus`, `upcomingReleases`, `pastReleases`, `LIVE_WINDOW_HOURS`, `Release` types | data | `releaseData.ts`. Status is derived from the clock: `upcoming` → `live` (48h after release, "Shop Now") → `past` (archive). |

Data reads `src/data/products.ts` read-only (`productBySlug`) for "In This Drop" previews; images are existing files in `public/images/editorial` and product photography.

## Wiring for Session 20

```tsx
// src/App.tsx
import { ReleasesPage } from './features/releases'
<Route path="/releases" element={<ReleasesPage />} />
```

- Render inside the normal (non-full-bleed) `<main>` padding (`pt-[88px] md:pt-[96px]`). The tab bar is `sticky top-[88px] md:top-[96px]` to sit under the fixed header.
- Suggested nav/footer link: `{ label: 'Release Calendar', to: '/releases' }` (e.g. in the "New → Latest" mega column and footer "Site" column).
- Optional: drop `<ReleaseCountdown target={upcomingReleases()[0].date} variant="text" />` into the announcement bar or a Home promo tile (`tone="light"` over images).
- Requires `StoreProvider` (for `Price` currency formatting) and a Router — both already provided by the app shell.
