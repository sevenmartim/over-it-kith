import { Link } from 'react-router-dom'
import { brand } from '../config/brand'
import { useStore } from '../context/StoreContext'
import Drawer from './Drawer'
import { MinusIcon, PlusIcon } from './Icons'

export function FreeShippingBar() {
  const { subtotal, formatPrice } = useStore()
  const threshold = brand.freeShippingThreshold
  const pct = Math.min(100, (subtotal / threshold) * 100)
  const remaining = Math.max(0, threshold - subtotal)
  return (
    <div className="px-5 py-4 border-b border-hair">
      <p className="text-[12px] mb-2.5">
        {remaining > 0 ? (
          <>
            You are <strong className="font-semibold">{formatPrice(remaining)}</strong> away from complimentary shipping.
          </>
        ) : (
          <>You qualify for <strong className="font-semibold">complimentary shipping</strong>.</>
        )}
      </p>
      <div className="h-[3px] bg-hair" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label="Free shipping progress">
        <div className="h-full bg-black transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function CartDrawer() {
  const { overlay, closeOverlay, openOverlay, lines, count, subtotal, formatPrice, setQty, removeLine } = useStore()
  const open = overlay === 'cart'

  return (
    <Drawer
      open={open}
      onClose={closeOverlay}
      label="Shopping bag"
      title={`Bag (${count})`}
      footer={
        lines.length ? (
          <div className="p-5 space-y-4">
            <div className="flex justify-between text-[13px]">
              <span className="micro">Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-[11px] text-muted">Shipping and taxes calculated at checkout.</p>
            <button className="btn-black w-full" onClick={() => openOverlay('checkout')}>
              Checkout
            </button>
            <button className="micro w-full text-center underline underline-offset-4 text-muted hover:text-black" onClick={closeOverlay}>
              Continue Shopping
            </button>
          </div>
        ) : null
      }
    >
      {lines.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center px-8 py-24">
          <p className="micro !text-[12px]">Your bag is empty</p>
          <p className="text-[13px] text-muted mt-3 mb-8">Discover the latest from OVER IT Winter 2026.</p>
          <div className="flex flex-col gap-3 w-full max-w-[260px]">
            <Link to="/collections/new" onClick={closeOverlay} className="btn-black">Shop New Arrivals</Link>
            <Link to="/collections/best-sellers" onClick={closeOverlay} className="btn-outline">Shop Best Sellers</Link>
          </div>
        </div>
      ) : (
        <>
          <FreeShippingBar />
          <ul className="divide-y divide-hair">
            {lines.map((l) => (
              <li key={l.key} className="flex gap-4 p-5">
                <Link to={`/products/${l.product.slug}`} onClick={closeOverlay} className="w-[92px] shrink-0 aspect-[4/5] bg-tile overflow-hidden">
                  <img src={l.product.images[0]} alt={l.product.title} className="h-full w-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex justify-between gap-3">
                    <Link to={`/products/${l.product.slug}`} onClick={closeOverlay} className="text-[13px] font-medium leading-snug">
                      {l.product.title}
                    </Link>
                    <span className="text-[13px] whitespace-nowrap">{formatPrice(l.product.price * l.qty)}</span>
                  </div>
                  <p className="text-[12px] text-muted mt-1">{l.product.color.name}</p>
                  <p className="text-[12px] text-muted">Size: {l.size}</p>
                  <div className="mt-auto pt-3 flex items-center justify-between">
                    <div className="flex items-center border border-hair h-8">
                      <button className="w-8 h-full flex items-center justify-center hover:bg-tile" aria-label={`Decrease quantity of ${l.product.title}`} onClick={() => setQty(l.key, l.qty - 1)}>
                        <MinusIcon />
                      </button>
                      <span className="w-8 text-center text-[12px]" aria-live="polite">{l.qty}</span>
                      <button className="w-8 h-full flex items-center justify-center hover:bg-tile disabled:opacity-30" aria-label={`Increase quantity of ${l.product.title}`} disabled={l.qty >= 10} onClick={() => setQty(l.key, l.qty + 1)}>
                        <PlusIcon />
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
        </>
      )}
    </Drawer>
  )
}
