# Header feature (Session 03)

Kith-style storefront header for OVER IT: black utility bar, a left primary nav (NEW / MENS / WOMENS / KIDS / LOOKBOOK) with full-width desktop mega-menus showing editorial images, the centred OVER IT box logo, search/account/bag icons on the right, and a two-level slide-out drawer below `lg`.

Import from `src/features/header` (`index.ts`).

## Exports

| Export | What it is |
| --- | --- |
| `KithHeader` (default) | The full header. Store-agnostic: everything comes in through props and callbacks. |
| `ConnectedKithHeader` | `KithHeader` already wired to `StoreContext`: cart count, `openOverlay('search' \| 'account' \| 'cart' \| 'menu')`, currency. Any prop you pass overrides the wiring. |
| `MegaMenu` | Desktop mega-menu panel (`absolute top-full`; render it inside a `relative` bar). |
| `MobileNavDrawer` | Left drawer: top-level list → sliding sub-panel with link columns and editorial tiles. |
| `UtilityBar` | 32px black bar: currency dropdown, rotating announcement, utility links. |
| `defaultHeaderNav`, `defaultUtilityLinks` | Default data. `defaultHeaderNav` reads `navigation` from `src/config/brand.ts` (read-only) and adds 2–3 editorial tiles per menu. |
| `KITH_HEADER_HEIGHT` | `{ mobile: 88, desktop: 96 }`: the header's total fixed height. |
| Types | `KithHeaderProps`, `MegaMenuProps`, `MobileNavDrawerProps`, `UtilityBarProps`, `HeaderNavItem`, `HeaderMenuColumn`, `HeaderEditorialTile`, `HeaderCurrencyOption` |

### `KithHeaderProps` (all optional)

- `items: HeaderNavItem[]`: nav and mega-menu content. Default: `defaultHeaderNav`.
- `cartCount: number`: number shown on the bag icon (the badge is hidden at 0).
- `onOpenSearch`, `onOpenAccount`, `onOpenCart: () => void`
- `transparent: boolean`: transparent over the hero with white text. The header turns solid on scroll (past `scrollThreshold`, default 40px), on hover, when a mega-menu opens, or when the drawer opens. Default: `true` only on `/`.
- `showUtilityBar` (default `true`), `announcements` (default `brand.announcement`), `utilityLinks`
- `currencies: {code, symbol}[]`, `currency`, `onCurrencyChange(code)`: the currency switcher appears only when there are 2 or more currencies and a handler.
- `mobileMenuOpen` and `onMobileMenuOpenChange`: optional controlled drawer state. Uncontrolled by default.
- `manageDrawerScrollLock` (default `true`): the drawer handles body scroll lock and Escape itself. Set it to `false` when a parent already does this (StoreContext does).
- `logo: ReactNode`, `className`

Behaviour:
- Mega-menus open after 90ms of hover, and switching between items while one is open is instant. They close 160ms after the mouse leaves.
- Keyboard focus opens a menu. Escape closes it.
- Every menu and the drawer close on route change.
- The drawer stays mounted, so it animates both in and out.

## How Session 20 should wire it in

In `src/App.tsx` `Layout`:

```tsx
import { ConnectedKithHeader } from './features/header'
// replace <Header /> with:
<ConnectedKithHeader />
```

- The old `src/components/Header.tsx` (with its inline `MegaMenu` and `MobileMenu`) can then be deleted or left unused.
- Heights match the old header: 32px utility bar + 56px nav (mobile) or 64px nav (≥ `lg`), giving 88/96px. The existing `pt-[88px] md:pt-[96px]` on `<main>` works. For exact parity at 768–1023px, change it to `pt-[88px] lg:pt-[96px]`.
- Transparent mode defaults to the home route. To also use it on full-bleed hero pages, pass `transparent={fullBleed}`. That only works if those pages render their hero under the header, without the top padding.
- `SearchOverlay`, `AccountModal` and `CartDrawer` keep working unchanged, because `ConnectedKithHeader` opens them through `openOverlay`.
- To use the header without the store, render `<KithHeader cartCount={n} onOpenCart={...} ... />`.

No routes are added. Every link targets existing `/collections/:slug` and `/pages/:slug` routes.

## Preview harness

`scripts/session-03-header-preview/` is a dev-only page and is not part of the build. To use it:

1. Run `npx vite --port 5303`.
2. Open `/scripts/session-03-header-preview/index.html`.

Query parameters: `?static=1` renders the unconnected header, `&menu=Mens` pins a mega-menu open, `&drawer=1` opens the drawer.
