// Session 09 — public API of the checkout feature module.
export { default as EnhancedCartDrawer } from './EnhancedCartDrawer'
export type { EnhancedCartDrawerProps } from './EnhancedCartDrawer'
export { default as CheckoutFlow, CHECKOUT_STEPS } from './CheckoutFlow'
export type { CheckoutFlowProps, PlacedOrder, CheckoutAddress, CheckoutStep } from './CheckoutFlow'
export { FreeShippingProgress, PromoField, OrderNote, TotalsRows } from './parts'
export {
  PROMO_CODES,
  SHIPPING_METHODS,
  VAT_RATE,
  computeTotals,
  validatePromo,
  useCheckoutExtras,
} from './checkoutState'
export type { PromoCode, ShippingMethod, Totals, CheckoutExtras } from './checkoutState'
