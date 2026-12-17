// Session 09 — small building blocks shared by EnhancedCartDrawer and CheckoutFlow.
import { useId, useState, type FormEvent } from 'react'
import { brand } from '../../config/brand'
import { useStore } from '../../context/StoreContext'
import { CloseIcon, MinusIcon, PlusIcon } from '../../components/Icons'
import { useCheckoutExtras, validatePromo, type Totals } from './checkoutState'

/** Dynamic free-shipping progress bar (reacts to discounts and FREESHIP). */
export function FreeShippingProgress({ totals, className = '' }: { totals: Totals; className?: string }) {
  const { formatPrice } = useStore()
  const pct = totals.freeShipping ? 100 : Math.min(100, (totals.discountedSubtotal / brand.freeShippingThreshold) * 100)
  return (
    <div className={className}>
      <p className="text-[12px] mb-2.5" aria-live="polite">
        {totals.freeShipping ? (
          <>
            Congratulations — your order ships <strong className="font-semibold">free</strong>.
          </>
        ) : (
          <>
            You are <strong className="font-semibold">{formatPrice(totals.freeShippingRemaining)}</strong> away from complimentary shipping.
          </>
        )}
      </p>
      <div
        className="h-[3px] bg-hair"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        aria-label="Free shipping progress"
      >
        <div className="h-full bg-black transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
      </div>
      <div className="flex justify-between mt-1.5 text-[10px] text-muted">
        <span>{formatPrice(0)}</span>
        <span>{formatPrice(brand.freeShippingThreshold)}</span>
      </div>
    </div>
  )
}

/** Promo code input with apply / remove and inline validation. */
export function PromoField({ subtotal, compact = false }: { subtotal: number; compact?: boolean }) {
  const { formatPrice } = useStore()
  const { promo, applyPromo, removePromo } = useCheckoutExtras()
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const id = useId()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const res = validatePromo(value, subtotal, formatPrice)
    if (!res.ok) return setError(res.error)
    setError(null)
    setValue('')
    applyPromo(res.promo.code)
  }

  const inactive = promo?.minSubtotal && subtotal < promo.minSubtotal

  return (
    <div>
      <form onSubmit={submit} className="flex gap-2" noValidate>
        <label htmlFor={id} className="sr-only">Discount code</label>
        <input
          id={id}
          className={`input uppercase placeholder:normal-case ${compact ? '!h-10' : ''}`}
          placeholder="Discount code"
          autoComplete="off"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            if (error) setError(null)
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
        />
        <button className={`btn-outline shrink-0 !px-5 ${compact ? '!h-10' : ''}`} disabled={!value.trim()}>
          Apply
        </button>
      </form>
      {error ? (
        <p id={`${id}-err`} role="alert" className="text-[11px] text-[#B3261E] mt-1.5">{error}</p>
      ) : null}
      {promo ? (
        <div className="mt-2.5 flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-2 bg-tile border border-hair h-7 pl-2.5 pr-1 micro !text-[10px]">
            {promo.code}
            <button type="button" onClick={removePromo} aria-label={`Remove discount ${promo.code}`} className="p-1 hover:opacity-60">
              <CloseIcon width={12} height={12} />
            </button>
          </span>
          <span className={`text-[11px] ${inactive ? 'text-[#B3261E]' : 'text-muted'}`}>
            {inactive ? `Add ${formatPrice(promo.minSubtotal! - subtotal)} more to activate` : promo.label}
          </span>
        </div>
      ) : null}
    </div>
  )
}

/** Collapsible order note textarea. */
export function OrderNote({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const { note, setNote } = useCheckoutExtras()
  const [open, setOpen] = useState(defaultOpen || note.length > 0)
  const id = useId()
  return (
    <div>
      <button
        type="button"
        className="micro !text-[10px] flex items-center gap-2 hover:opacity-60"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <MinusIcon width={12} height={12} /> : <PlusIcon width={12} height={12} />}
        {note && !open ? 'Edit order note' : 'Add order note'}
      </button>
      {open ? (
        <div id={id} className="mt-2.5">
          <label htmlFor={`${id}-ta`} className="sr-only">Order note</label>
          <textarea
            id={`${id}-ta`}
            rows={3}
            maxLength={500}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Gift message, delivery instructions…"
            className="w-full border border-hair p-3 text-[13px] outline-none focus:border-black resize-none placeholder:text-neutral-400"
          />
          <p className="text-[10px] text-muted text-right">{note.length}/500</p>
        </div>
      ) : null}
    </div>
  )
}

/** Subtotal / discount / shipping / total rows. */
export function TotalsRows({ totals, promoCode, showTotal = true, shippingPending = 'Calculated at checkout' }: {
  totals: Totals
  promoCode?: string | null
  showTotal?: boolean
  shippingPending?: string
}) {
  const { formatPrice, currency } = useStore()
  return (
    <dl className="space-y-2 text-[13px]">
      <div className="flex justify-between">
        <dt className="text-muted">Subtotal</dt>
        <dd>{formatPrice(totals.subtotal)}</dd>
      </div>
      {totals.discount > 0 ? (
        <div className="flex justify-between">
          <dt className="text-muted">Discount{promoCode ? <span className="micro !text-[10px] ml-2 text-black">{promoCode}</span> : null}</dt>
          <dd>−{formatPrice(totals.discount)}</dd>
        </div>
      ) : null}
      <div className="flex justify-between">
        <dt className="text-muted">Shipping</dt>
        <dd>{totals.shipping === null ? (totals.freeShipping ? 'Free' : <span className="text-muted">{shippingPending}</span>) : totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)}</dd>
      </div>
      {showTotal ? (
        <div className="flex justify-between items-baseline border-t border-hair pt-3 mt-3">
          <dt className="micro">Total</dt>
          <dd className="text-[16px] font-semibold">
            <span className="text-[11px] text-muted font-normal mr-2">{currency}</span>
            {formatPrice(totals.total)}
          </dd>
        </div>
      ) : null}
      {showTotal ? <p className="text-[11px] text-muted">Including {formatPrice(totals.tax)} in taxes</p> : null}
    </dl>
  )
}
