# Advanced Instant Search (Session 10)

Self-contained Kith-style instant search overlay. Nothing outside `src/features/search/` was modified.

## Files
| File | Purpose |
| --- | --- |
| `AdvancedSearchOverlay.tsx` | **Default export.** The overlay UI. |
| `searchIndex.ts` | In-memory index + weighted ranking over products, collections and editorial (campaigns, lookbook + looks, info pages). Also `suggestTerms`, `highlight`. |
| `useRecentSearches.ts` | `localStorage` hook (`overit:recent-searches`), newest first, de-duped, max 6, synced across tabs. |
| `index.ts` | Barrel re-exports. |

## `<AdvancedSearchOverlay />` props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Renders nothing when `false`. |
| `onClose` | `() => void` | — | Esc, backdrop, ✕, or after selecting a result. |
| `initialQuery` | `string` | `''` | Pre-fills input on open. |
| `popularTerms` | `string[]` | `brand.popularSearches` | |
| `searchPagePath` | `string` | — | If set, Enter (no highlighted row) and "View all" go to `${path}?q=…`. Otherwise Enter opens the top product (or top collection). |
| `limits` | `{ products?, collections?, editorial? }` | `8 / 5 / 3` | Rows per group. |

Must be rendered inside the router (`useNavigate`) and `StoreProvider` (`Price` uses `formatPrice`).

## Behaviour
- **Idle:** Recent searches (remove one / clear all), Popular searches, Trending Now (best-sellers), From the Journal (campaigns).
- **Typing:** live results (`useDeferredValue`), grouped into Suggestions, Collections, Products (count + optional View all), Editorial. Matched terms are bolded. Empty state offers popular terms.
- **Keyboard:** ↑/↓ cycle through every row in visual order (Home/End jump), Enter activates the highlighted row (terms fill the input, links navigate), or submits when none is highlighted. Esc clears the query first, then closes. ARIA combobox/listbox with `aria-activedescendant`.
- Locks body scroll while open and restores focus on close. Responsive: 2-column tiles + chip-style popular terms at 390px; 260px sidebar + 4-column grid at 1440px.

## Session 20 wiring
Replace the existing `components/SearchOverlay` mount in `App.tsx` / layout:

```tsx
import AdvancedSearchOverlay from './features/search/AdvancedSearchOverlay'

const { overlay, closeOverlay } = useStore()
<AdvancedSearchOverlay open={overlay === 'search'} onClose={closeOverlay} />
// if a search results page/route exists:
// <AdvancedSearchOverlay open={overlay === 'search'} onClose={closeOverlay} searchPagePath="/search" />
```

The Header's search button already calls `openOverlay('search')`, so no header change is needed. Optionally add a global `/` or `⌘K` shortcut that calls `openOverlay('search')`.
Editorial hits link to existing routes only (`/collections/<slug>`, `/pages/<slug>`); if a journal route lands, update `href`s in `searchIndex.ts`.
