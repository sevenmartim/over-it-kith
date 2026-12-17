// Session 09 — Kith-style slide-over cart with free-shipping bar, upsell, order note and promo codes.
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Drawer from '../../components/Drawer'
import { MinusIcon, PlusIcon } from '../../components/Icons'
import { useStore } from '../../context/StoreContext'
import { products, type Product } from '../../data/products'
import { computeTotals, useCheckoutExtras } from './checkoutState'
import { FreeShippingProgress, OrderNote, PromoField, TotalsRows } from './parts'
import { assetUrl } from '../../utils/assetUrl'
import { productImageFit } from '../../utils/productImage'

export interface EnhancedCartDrawerProps {
  /** Controlled open state. Defaults to `overlay === 'cart'` from StoreContext. */
  open?: boolean
  /** Defaults to StoreContext `closeOverlay`. */
  onClose?: () => void
  /** Called by the Checkout button. Defaults to `openOverlay('checkout')`. */
  onCheckout?: () => void
  /** Number of "Complete the look" upsell products (0 hides the module). Default 6. */
  upsellCount?: number
}

/** Pick upsell products: not already in the bag, prefer accessories & cheaper add-ons that close the free-shipping gap. */
function pickUpsell(inCart: Set<string>, gap: number, count: number): Product[] {
  const pool = products.filter((p) => !inCart.has(p.id) && !p.tags.includes('archive') && p.sizes.some((s) => !p.soldOut?.includes(s)))
  const score = (p: Product) =>
    (p.category === 'accessories' ? 0 : p.category === 'tees' ? 1 : 2) * 1000 +
    (gap > 0 ? Math.abs(p.price - gap) : p.price)
  return [...pool].sort((a, b) => score(a) - score(b)).slice(0, count)
}

function UpsellCard({ product }: { product: Product }) {
  const { addToCart, formatPrice } = useStore()
  const [choosing, setChoosing] = useState(false)
  const [added, setAdded] = useState(false)
  const available = product.sizes.filter((s) => !product.soldOut?.includes(s))
  const add = (size: string) => {
    addToCart(product, size, 1)
    setChoosing(false)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }
  return (
    <li className="w-[148px] shrink-0 snap-start">
      <div className="aspect-[4/5] bg-white overflow-hidden">
        <img src={assetUrl(product.images[0])} alt={product.title} loading="lazy" className={`h-full w-full ${productImageFit(product.images[0])}`} />
      </div>
      <p className="text-[12px] font-medium leading-snug mt-2 line-clamp-1">{product.title}</p>
      <p className="text-[12px] text-muted">{formatPrice(product.price)}</p>
      {choosing ? (
        <div className="mt-2 flex flex-wrap gap-1" role="group" aria-label={`Select size for ${product.title}`}>
          {available.map((s) => (
            <button key={s} onClick={() => add(s)} className="h-7 min-w-8 px-1.5 border border-hair text-[11px] hover:border-black">
              {s}
            </button>
          ))}
        </div>
      ) : (
        <button
          className="mt-2 micro !text-[10px] h-8 w-full border border-black hover:bg-black hover:text-white transition-colors"
          onClick={() => (available.length === 1 ? add(available[0]) : setChoosing(true))}
          aria-label={`Quick add ${product.title}`}
        >
          {added ? 'Added ✓' : '+ Quick Add'}
        </button>
      )}
    </li>
  )
}

export default function EnhancedCartDrawer({ open, onClose, onCheckout, upsellCount = 6 }: EnhancedCartDrawerProps) {
  const { overlay, closeOverlay, openOverlay, lines, count, subtotal, formatPrice, setQty, removeLine } = useStore()
  const { promo } = useCheckoutExtras()
  const isOpen = open ?? overlay === 'cart'
  const close = onClose ?? closeOverlay
  const checkout = onCheckout ?? (() => openOverlay('checkout'))
  const totals = computeTotals(subtotal, promo)

  const cartIds = lines.map((l) => l.productId).join(',')
  const gapBucket = Math.ceil(totals.freeShippingRemaining / 50)
  const upsell = useMemo(
    () => (upsellCount > 0 ? pickUpsell(new Set(cartIds.split(',')), gapBucket * 50, upsellCount) : []),
    // re-pick only when the bag's products or the rough shipping gap change
    [cartIds, gapBucket, upsellCount],
  )

  return (
    <Drawer
      open={isOpen}
      onClose={close}
      label="Shopping bag"
      title={`Bag (${count})`}
      widthClass="w-full sm:w-[460px]"
      footer={
        lines.length ? (
          <div className="p-5 space-y-4">
            {totals.discount > 0 ? <TotalsRows totals={totals} promoCode={promo?.code} showTotal={false} /> : null}
            <div className={`flex justify-between items-baseline ${totals.discount > 0 ? 'border-t border-hair pt-3' : ''}`}>
              <span className="micro">Estimated Total</span>
              <span className="text-[15px] font-semibold">{formatPrice(totals.total)}</span>
            </div>
            <p className="text-[11px] text-muted -mt-2">Taxes included. Shipping calculated at checkout.</p>
            <button className="btn-black w-full" onClick={checkout}>
              Checkout · {formatPrice(totals.total)}
            </button>
            <button className="micro w-full text-center underline underline-offset-4 text-muted hover:text-black" onClick={close}>
              Continue Shopping
            </button>
          </div>
        ) : null
      }
    >
      {lines.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center px-8 py-20">
          <p className="micro !text-[12px]">Your bag is empty</p>
          <p className="text-[13px] text-muted mt-3 mb-8">Discover the latest from OVER IT Winter 2026.</p>
          <div className="flex flex-col gap-3 w-full max-w-[260px]">
            <Link to="/collections/new" onClick={close} className="btn-black">Shop New Arrivals</Link>
            <Link to="/collections/best-sellers" onClick={close} className="btn-outline">Shop Best Sellers</Link>
          </div>
        </div>
      ) : (
        <>
          <FreeShippingProgress totals={totals} className="px-5 py-4 border-b border-hair" />
          <ul className="divide-y divide-hair">
            {lines.map((l) => (
              <li key={l.key} className="flex gap-4 p-5">
                <Link to={`/products/${l.product.slug}`} onClick={close} className="w-[92px] shrink-0 aspect-[4/5] bg-white overflow-hidden">
                  <img src={assetUrl(l.product.images[0])} alt={l.product.title} className={`h-full w-full ${productImageFit(l.product.images[0])}`} />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex justify-between gap-3">
                    <Link to={`/products/${l.product.slug}`} onClick={close} className="text-[13px] font-medium leading-snug">
                      {l.product.title}
                    </Link>
                    <span className="text-[13px] whitespace-nowrap">
                      {l.product.compareAt ? (
                        <span className="text-muted line-through mr-1.5">{formatPrice(l.product.compareAt * l.qty)}</span>
                      ) : null}
                      {formatPrice(l.product.price * l.qty)}
                    </span>
                  </div>
                  <p className="text-[12px] text-muted mt-1">{l.product.color.name}</p>
                  <p className="text-[12px] text-muted">Size: {l.size}</p>
                  <div className="mt-auto pt-3 flex items-center justify-between">
                    <div className="flex items-center border border-hair h-8">
                      <button className="w-8 h-full flex items-center justify-center hover:bg-tile" aria-label={`Decrease quantity of ${l.product.title}`} onClick={() => setQty(l.key, l.qty - 1)}>
                        <MinusIcon width={14} height={14} />
                      </button>
                      <span className="w-8 text-center text-[12px]" aria-live="polite">{l.qty}</span>
                      <button className="w-8 h-full flex items-center justify-center hover:bg-tile disabled:opacity-30" aria-label={`Increase quantity of ${l.product.title}`} disabled={l.qty >= 10} onClick={() => setQty(l.key, l.qty + 1)}>
                        <PlusIcon width={14} height={14} />
                      </button>
                    </div>
                    <button className="micro !text-[10px] text-muted underline underline-offset-4 hover:text-black" onClick={() => removeLine(l.key)} aria-label={`Remove ${l.product.title}`}>
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="border-t border-hair p-5 space-y-5 bg-white">
            <PromoField subtotal={subtotal} compact />
            <OrderNote />
          </div>
          {upsell.length ? (
            <section className="border-t border-hair py-5" aria-label="Complete the look">
              <div className="flex items-baseline justify-between px-5 mb-3">
                <h3 className="micro">Complete the Look</h3>
                {!totals.freeShipping ? <span className="text-[11px] text-muted">Unlock free shipping</span> : null}
              </div>
              <ul className="flex gap-3 overflow-x-auto no-scrollbar px-5 snap-x snap-mandatory scroll-px-5">
                {upsell.map((p) => (
                  <UpsellCard key={p.id} product={p} />
                ))}
              </ul>
            </section>
          ) : null}
        </>
      )}
    </Drawer>
  )
}
