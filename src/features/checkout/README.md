# Checkout feature (Session 09)

A Kith-style slide-over cart and a full multi-step simulated checkout. Everything is in `src/features/checkout/`. No existing files were changed.

```ts
import { EnhancedCartDrawer, CheckoutFlow } from './features/checkout'
```

## Exported components

### `EnhancedCartDrawer` (default export of `EnhancedCartDrawer.tsx`)
A drop-in replacement for `src/components/CartDrawer.tsx`. It uses the existing `Drawer` shell and reads cart state from `StoreContext` (`useStore()`) without changing it.

| Prop | Type | Default |
|---|---|---|
| `open` | `boolean?` | `overlay === 'cart'` |
| `onClose` | `() => void` | `closeOverlay` |
| `onCheckout` | `() => void` | `openOverlay('checkout')` |
| `upsellCount` | `number` | `6` (`0` hides the upsell) |

Features:
- **Free-shipping bar** that updates as the bag changes. It measures the subtotal *after* any discount against `brand.freeShippingThreshold` (€150), and `FREESHIP` fills it completely.
- **Quantity stepper** and remove button on each line. Compare-at prices are shown when a product has one.
- **"Complete the Look" upsell**: a horizontal row of products that aren't already in the bag. It favours accessories and tees, and prices close to the amount still needed for free shipping. Quick add puts one-size items straight in the bag and opens a size picker for everything else.
- **Order note**: a collapsible textarea, up to 500 characters.
- **Promo codes**, validated inline (see below). Shows the discount line, the estimated total, and a Checkout button that includes the price.

### `CheckoutFlow` (default export of `CheckoutFlow.tsx`)
Replaces `src/components/Checkout.tsx`. It has five steps: **Information → Shipping → Payment → Review → Confirmation**.

| Prop | Type | Default |
|---|---|---|
| `open` | `boolean?` | `overlay === 'checkout'` (overlay variant only) |
| `variant` | `'overlay' \| 'page'` | `'overlay'`: a fixed, full-screen dialog. `'page'` renders inline for a `/checkout` route |
| `onClose` | `() => void` | overlay: `closeOverlay`; page: `openOverlay('cart')` |
| `onComplete` | `(order: PlacedOrder) => void` | — |

Step by step:
- **Information**: PayPal express toggle, email with newsletter opt-in, address (with apartment field and optional phone) and country. Fields are validated, including the PT postal format `1200-123`.
- **Shipping**: Standard and Express come from `brand.shippingRates`. Free in-store pickup for each `footer.stores` location is added automatically. Each option shows an estimated delivery date range in business days. The order note is editable here too.
- **Payment**: card (Luhn check, brand detection, expiry/CVC checks) or PayPal. Billing address can be the same as shipping or a different one. **`4000 0000 0000 0002` simulates a decline.**
- **Review**: summary of every choice with "Change" links, the line items, a terms checkbox, and Place Order with a simulated 1.6 s processing state.
- **Confirmation**: order number, estimated delivery, address, payment, note, and a print receipt button. On this step the cart is cleared and the promo and note are reset.

Layout: the order summary sits in a sticky `#F5F5F5` panel on desktop. On mobile it becomes a collapsible "Show order summary" bar, Shopify-style. You can click back to any earlier step from the breadcrumb.

## Promo codes (`PROMO_CODES` in `checkoutState.ts`)
| Code | Effect |
|---|---|
| `OVERIT10` | 10% off |
| `WELCOME15` | 15% off orders of €200 or more |
| `WINTER25` | €25 off orders of €250 or more |
| `FREESHIP` | complimentary shipping on any method |

The promo code and order note live in a small external store (`useCheckoutExtras`). It is saved to localStorage under `overit.checkout-extras.v1`, so the drawer and the checkout always show the same values. Prices include tax; the line "Including €X in taxes" uses 23% PT VAT.

## Wiring for Session 20
In `src/App.tsx` → `Layout`:
```diff
-import CartDrawer from './components/CartDrawer'
-import Checkout from './components/Checkout'
+import { EnhancedCartDrawer, CheckoutFlow } from './features/checkout'
 ...
-      <CartDrawer />
+      <EnhancedCartDrawer />
 ...
-      <Checkout />
+      <CheckoutFlow />
```
That's the whole change. Both components still respond to the existing `openOverlay('cart')` and `openOverlay('checkout')` calls in the Header and product page.

Optional `/checkout` route, placed **outside** `<Layout>` so the store header and footer don't show:
```tsx
<Route path="checkout" element={<CheckoutFlow variant="page" onClose={() => navigate(-1)} />} />
```
To use the route, pass `onCheckout={() => { closeOverlay(); navigate('/checkout') }}` to `EnhancedCartDrawer`.

Helpers are also exported for other features, such as a mini-cart or the product page: `FreeShippingProgress`, `PromoField`, `OrderNote`, `TotalsRows`, `computeTotals`, `validatePromo`, `SHIPPING_METHODS`.

## Preview harness
`scripts/session-09-preview/` holds a standalone Vite entry used only for screenshots. It is not part of the app build.
