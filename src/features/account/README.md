# Account, Wishlist & Loyalty — Session 12

Self-contained feature module for `/account`: simulated auth, order history,
persistent wishlist, saved addresses and a tiered Loyalty / Early Access view.
Everything is stored in `localStorage`; there is no backend. Import from the barrel:

```ts
import { AccountPage, WishlistButton, WishlistProvider, useWishlist, accountActions } from './features/account'
```

## Exports

| Export | Kind | Notes |
| --- | --- | --- |
| `AccountPage` (default of `AccountPage.tsx`) | page | Props: `defaultView?: AccountView` (`'overview'`), `syncWithUrl?: boolean` (`true`; the view lives in `?view=`). Must render inside the Router and `StoreProvider` (it uses `Price`/`formatPrice` and `ProductCard`). |
| `AccountView` | type | `'overview' \| 'orders' \| 'wishlist' \| 'addresses' \| 'loyalty' \| 'profile'`. Deep links: `/account?view=wishlist`, `/account?view=loyalty`, … Wishlist and loyalty also work when signed out. |
| `WishlistProvider` | context | Optional. Mount it once inside `StoreProvider`. `useWishlist()` also works without it because the state lives in a shared external store. |
| `useWishlist()` | hook | `{ ids, items: {product, addedAt}[], count, has, add, remove, toggle, clear }` |
| `wishlistStore` | object | The same operations without React (`get/has/add/remove/toggle/clear/subscribe`). |
| `WishlistButton` (default of `WishlistButton.tsx`) | component | Props: `productId: string`, `variant?: 'icon' \| 'overlay' \| 'full'`, `className?`, `onToggle?(saved)`. It calls `preventDefault`/`stopPropagation`, so it is safe inside a tile `<Link>`. |
| `useAccount()` | hook | `{ customer, isSignedIn, addresses, orders, actions }` |
| `accountActions` | object | `signIn`, `signInDemo`, `register`, `signOut`, `updateProfile`, `saveAddress`, `deleteAddress`, `setDefaultAddress`, `toggleEarlyAccess`, `recordOrder` |
| `AuthPanel`, `OrdersView`, `WishlistView`, `AddressesView`, `LoyaltyView`, `TierCard` | components | The sub-views, in case another surface (such as the account modal) needs to reuse them. |
| `tiers`, `drops`, `loyaltyStatus`, `pointsFor` | data/helpers | Tiers: Member 0 → Insider 750 → Early Access 2,000 → Inner Circle 5,000 points (€1 = 1 pt, and returned orders don't count). |

Demo login: **demo@overit.studio / overit2026**, or use the "Use demo account" link. This account comes with 4 orders and 2 addresses and sits in the Insider tier.

## localStorage keys

- `overit.wishlist.v1`: `string[]` of product ids. **This is the same key and shape as `StoreContext`**, so items saved before this change carry over.
- `overit.wishlist.meta.v1`: `{ [productId]: addedAtISO }`
- `overit.account.users.v1`: the simulated user DB (customer, password hash, addresses, orders)
- `overit.account.session.v1`: the signed-in email, or `null`

## Wiring for Session 20

1. **Route** (in `src/App.tsx`, inside the `<Layout />` route):
   ```tsx
   <Route path="account" element={<AccountPage />} />
   ```
2. **Provider** (optional): wrap the app in `<WishlistProvider>` inside `<StoreProvider>`.
3. **Single source of truth for the wishlist.** Right now `StoreContext` keeps its own in-memory `wishlist` state on the same key. If both are used at once, toggling through the old API can overwrite changes made through the new one. Pick one of these:
   - Replace `useStore().wishlist/toggleWishlist` everywhere with `useWishlist()` and `<WishlistButton>`. The places to change are `src/pages/Product.tsx` (heart next to the title → `<WishlistButton productId={product.id} />`) and `src/components/AccountModal.tsx` (wishlist tab). **Or:**
   - Make `StoreContext` delegate: `wishlist = useWishlist().ids` and `toggleWishlist = wishlistStore.toggle`.
4. **Product tiles:** `src/components/ProductCard.tsx` has no heart. Add one with
   `<WishlistButton productId={product.id} variant="overlay" className="absolute top-2 right-2 z-10" />` inside the image container.
5. **Header account icon:** link it to `/account` (with `?view=wishlist` for a heart icon), or keep `AccountModal` for quick sign-in. Both read the same session once the modal uses `accountActions.signIn/register`.
6. **Checkout → order history:** in `Checkout.tsx`'s place-order handler, call
   ```ts
   accountActions.recordOrder({ id: orderNo, lines: lines.map(l => ({ productId: l.productId, size: l.size, qty: l.qty, price: l.product.price })), shipping, shippingMethod, shipTo })
   ```
   This does nothing when nobody is signed in. Recorded orders earn loyalty points.
7. The page does not set `<main>` padding itself. Use the standard non-full-bleed layout padding.
