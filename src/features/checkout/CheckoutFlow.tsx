// Session 09 — multi-step simulated checkout: Information → Shipping → Payment → Review → Confirmation.
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import BoxLogo from '../../components/BoxLogo'
import { CheckIcon, ChevronDown, CloseIcon } from '../../components/Icons'
import { useStore, type CartLineDetailed } from '../../context/StoreContext'
import { computeTotals, SHIPPING_METHODS, useCheckoutExtras, type ShippingMethod, type Totals } from './checkoutState'
import { OrderNote, PromoField, TotalsRows } from './parts'
import { assetUrl } from '../../utils/assetUrl'

export const CHECKOUT_STEPS = ['Information', 'Shipping', 'Payment', 'Review', 'Confirmation'] as const
export type CheckoutStep = (typeof CHECKOUT_STEPS)[number]

export interface CheckoutAddress {
  email: string
  newsletter: boolean
  firstName: string
  lastName: string
  address: string
  apartment: string
  city: string
  postal: string
  country: string
  phone: string
}

export interface PlacedOrder {
  orderNumber: string
  placedAt: string
  lines: CartLineDetailed[]
  totals: Totals
  promoCode: string | null
  note: string
  address: CheckoutAddress
  shipping: ShippingMethod
  payment: { method: 'card' | 'paypal'; brand?: string; last4?: string }
  estimatedDelivery: string
}

export interface CheckoutFlowProps {
  /** Overlay mode only: controlled open state. Defaults to `overlay === 'checkout'`. */
  open?: boolean
  /** 'overlay' (default) renders a fixed full-screen dialog; 'page' renders inline for a /checkout route. */
  variant?: 'overlay' | 'page'
  /** Close / "Return to bag". Defaults to StoreContext `closeOverlay` (overlay) or opening the cart (page). */
  onClose?: () => void
  /** Fired once the simulated order is placed (cart already cleared). */
  onComplete?: (order: PlacedOrder) => void
}

const COUNTRIES = ['Portugal', 'Spain', 'France', 'Germany', 'Italy', 'Netherlands', 'United Kingdom', 'United States']
const EMPTY_ADDRESS: CheckoutAddress = {
  email: '', newsletter: true, firstName: '', lastName: '', address: '', apartment: '', city: '', postal: '', country: 'Portugal', phone: '',
}
const EMPTY_CARD = { number: '', expiry: '', cvc: '', name: '' }
const DECLINE_CARD = '4000000000000002'

type Errors = Partial<Record<string, string>>

function cardBrand(num: string): string {
  const n = num.replace(/\D/g, '')
  if (/^4/.test(n)) return 'Visa'
  if (/^(5[1-5]|2[2-7])/.test(n)) return 'Mastercard'
  if (/^3[47]/.test(n)) return 'Amex'
  return 'Card'
}

function luhn(num: string): boolean {
  const d = num.replace(/\D/g, '')
  let sum = 0
  for (let i = 0; i < d.length; i++) {
    let x = Number(d[d.length - 1 - i])
    if (i % 2) {
      x *= 2
      if (x > 9) x -= 9
    }
    sum += x
  }
  return d.length >= 13 && sum % 10 === 0
}

function addBusinessDays(from: Date, days: number): Date {
  const d = new Date(from)
  let left = days
  while (left > 0) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0 && d.getDay() !== 6) left--
  }
  return d
}

function etaFor(method: ShippingMethod): string {
  const fmt = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
  if (method.pickup) return 'Ready for pickup today'
  const m = method.eta.match(/(\d+)\D+(\d+)/)
  const [a, b] = m ? [Number(m[1]), Number(m[2])] : [3, 5]
  const now = new Date()
  return `${fmt(addBusinessDays(now, a))} – ${fmt(addBusinessDays(now, b))}`
}

function Field({ label, error, children, optional }: { label: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="micro !text-[10px] text-muted block mb-1.5">
        {label}
        {optional ? <span className="normal-case tracking-normal ml-1 text-neutral-400">(optional)</span> : null}
      </span>
      {children}
      {error ? <span role="alert" className="block text-[11px] text-[#B3261E] mt-1">{error}</span> : null}
    </label>
  )
}

const inputCls = (err?: string) => `input ${err ? '!border-[#B3261E]' : ''}`

function SummaryRow({ label, children, onChange }: { label: string; children: ReactNode; onChange?: () => void }) {
  return (
    <div className="flex gap-4 p-4 text-[13px]">
      <span className="text-muted w-20 shrink-0">{label}</span>
      <span className="flex-1 min-w-0 break-words">{children}</span>
      {onChange ? (
        <button type="button" className="micro !text-[10px] underline underline-offset-4 shrink-0 hover:opacity-60" onClick={onChange}>
          Change
        </button>
      ) : null}
    </div>
  )
}

function LineList({ lines }: { lines: CartLineDetailed[] }) {
  const { formatPrice } = useStore()
  return (
    <ul className="space-y-4">
      {lines.map((l) => (
        <li key={l.key} className="flex gap-4 items-center">
          <div className="relative w-16 aspect-[4/5] bg-white border border-hair shrink-0">
            <img src={assetUrl(l.product.images[0])} alt={l.product.title} className="h-full w-full object-cover" />
            <span className="absolute -top-2 -right-2 h-5 min-w-5 px-1 bg-black text-white text-[10px] flex items-center justify-center">{l.qty}</span>
          </div>
          <div className="flex-1 min-w-0 text-[12px]">
            <p className="font-medium leading-snug">{l.product.title}</p>
            <p className="text-muted">{l.product.color.name} / {l.size}</p>
          </div>
          <span className="text-[12px] whitespace-nowrap">{formatPrice(l.product.price * l.qty)}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CheckoutFlow({ open, variant = 'overlay', onClose, onComplete }: CheckoutFlowProps) {
  const { overlay, closeOverlay, openOverlay, lines, subtotal, formatPrice, clearCart } = useStore()
  const extras = useCheckoutExtras()
  const [step, setStep] = useState(0)
  const [addr, setAddr] = useState<CheckoutAddress>(EMPTY_ADDRESS)
  const [shipId, setShipId] = useState(SHIPPING_METHODS[0].id)
  const [payMethod, setPayMethod] = useState<'card' | 'paypal'>('card')
  const [card, setCard] = useState(EMPTY_CARD)
  const [billingSame, setBillingSame] = useState(true)
  const [billing, setBilling] = useState({ address: '', city: '', postal: '' })
  const [terms, setTerms] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [processing, setProcessing] = useState(false)
  const [payError, setPayError] = useState<string | null>(null)
  const [placed, setPlaced] = useState<PlacedOrder | null>(null)
  const [summaryOpen, setSummaryOpen] = useState(false)
  const topRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  const isPage = variant === 'page'
  const isOpen = isPage || (open ?? overlay === 'checkout')
  const method = SHIPPING_METHODS.find((m) => m.id === shipId) ?? SHIPPING_METHODS[0]
  const totals = computeTotals(subtotal, extras.promo, step >= 1 ? method : null)

  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    topRef.current?.scrollIntoView({ block: 'start' })
  }, [step])

  if (!isOpen) return null

  const resetAll = () => {
    setStep(0)
    setAddr(EMPTY_ADDRESS)
    setCard(EMPTY_CARD)
    setTerms(false)
    setErrors({})
    setPayError(null)
    setPlaced(null)
  }

  const close = () => {
    if (placed) resetAll()
    if (onClose) onClose()
    else if (isPage) openOverlay('cart')
    else closeOverlay()
  }

  const setA = (k: keyof CheckoutAddress) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setAddr((a) => ({ ...a, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }))

  const submitInfo = (e: FormEvent) => {
    e.preventDefault()
    const errs: Errors = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(addr.email)) errs.email = 'Enter a valid email address'
    for (const k of ['firstName', 'lastName', 'address', 'city', 'postal'] as const) if (!addr[k].trim()) errs[k] = 'Required'
    if (addr.postal && addr.country === 'Portugal' && !/^\d{4}-?\d{3}$/.test(addr.postal.trim())) errs.postal = 'Use format 1200-123'
    if (addr.phone && !/^[+\d][\d\s()-]{6,}$/.test(addr.phone)) errs.phone = 'Enter a valid phone number'
    setErrors(errs)
    if (!Object.keys(errs).length) setStep(1)
  }

  const submitPayment = (e: FormEvent) => {
    e.preventDefault()
    setPayError(null)
    const errs: Errors = {}
    if (payMethod === 'card') {
      if (!luhn(card.number)) errs.card = 'Enter a valid card number'
      const m = card.expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/)
      if (!m) errs.expiry = 'Use MM/YY'
      else {
        const exp = new Date(2000 + Number(m[2]), Number(m[1]), 1)
        if (exp <= new Date()) errs.expiry = 'Card has expired'
      }
      if (!/^\d{3,4}$/.test(card.cvc)) errs.cvc = '3–4 digits'
      if (!card.name.trim()) errs.cardName = 'Required'
    }
    if (!billingSame) for (const k of ['address', 'city', 'postal'] as const) if (!billing[k].trim()) errs[`billing-${k}`] = 'Required'
    setErrors(errs)
    if (!Object.keys(errs).length) setStep(3)
  }

  const placeOrder = () => {
    if (!terms) {
      setErrors({ terms: 'Please accept the Terms of Service to continue.' })
      return
    }
    setErrors({})
    setPayError(null)
    setProcessing(true)
    timer.current = window.setTimeout(() => {
      setProcessing(false)
      if (payMethod === 'card' && card.number.replace(/\D/g, '') === DECLINE_CARD) {
        setPayError('Your card was declined. Please use a different payment method.')
        setStep(2)
        return
      }
      const digits = card.number.replace(/\D/g, '')
      const order: PlacedOrder = {
        orderNumber: `OI-${Math.floor(100000 + Math.random() * 900000)}`,
        placedAt: new Date().toISOString(),
        lines,
        totals,
        promoCode: totals.discount > 0 || extras.promo?.kind === 'shipping' ? extras.promo?.code ?? null : null,
        note: extras.note,
        address: addr,
        shipping: method,
        payment: payMethod === 'card' ? { method: 'card', brand: cardBrand(digits), last4: digits.slice(-4) } : { method: 'paypal' },
        estimatedDelivery: etaFor(method),
      }
      setPlaced(order)
      setStep(4)
      clearCart()
      extras.reset()
      onComplete?.(order)
    }, 1600)
  }

  const summaryLines = placed ? placed.lines : lines
  const summaryTotals = placed ? placed.totals : totals
  const empty = !placed && lines.length === 0
  const shipTo = `${addr.address}${addr.apartment ? `, ${addr.apartment}` : ''}, ${addr.postal} ${addr.city}, ${addr.country}`

  const summaryPanel = (
    <div className="space-y-6">
      <LineList lines={summaryLines} />
      {!placed ? (
        <div className="border-t border-hair pt-5">
          <PromoField subtotal={subtotal} />
        </div>
      ) : null}
      <div className="border-t border-hair pt-5">
        <TotalsRows totals={summaryTotals} promoCode={placed ? placed.promoCode : extras.promo?.code} shippingPending="Calculated at next step" />
      </div>
    </div>
  )

  const body = (
    <>
      <div ref={topRef} className="border-b border-hair scroll-mt-0">
        <div className="mx-auto max-w-[1200px] h-16 px-5 md:px-10 flex items-center justify-between">
          <BoxLogo height={30} />
          <span className="micro !text-[10px] text-muted hidden sm:inline">Secure Checkout</span>
          <button onClick={close} aria-label="Close checkout" className="p-2 -mr-2 hover:opacity-60">
            <CloseIcon />
          </button>
        </div>
      </div>

      {/* Mobile order-summary toggle */}
      {!empty ? (
        <div className="md:hidden bg-tile border-b border-hair">
          <button
            className="w-full flex items-center justify-between px-5 h-14"
            aria-expanded={summaryOpen}
            aria-controls="co-summary-mobile"
            onClick={() => setSummaryOpen((o) => !o)}
          >
            <span className="micro !text-[10px] flex items-center gap-2">
              {summaryOpen ? 'Hide' : 'Show'} order summary
              <ChevronDown width={14} height={14} className={`transition-transform ${summaryOpen ? 'rotate-180' : ''}`} />
            </span>
            <span className="text-[15px] font-semibold">{formatPrice(summaryTotals.total)}</span>
          </button>
          {summaryOpen ? (
            <div id="co-summary-mobile" className="px-5 pb-6 pt-2">
              {summaryPanel}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mx-auto max-w-[1200px] px-5 md:px-10 py-8 md:py-12 grid md:grid-cols-[minmax(0,1fr)_400px] gap-10 md:gap-16">
        <div className="min-w-0">
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-10" aria-label="Checkout progress">
            {CHECKOUT_STEPS.map((s, i) => {
              const reachable = i < step && step < 4
              return (
                <li key={s} className="flex items-center gap-3">
                  {reachable ? (
                    <button className="micro !text-[10px] text-black/70 hover:text-black underline-offset-4 hover:underline" onClick={() => setStep(i)}>
                      {s}
                    </button>
                  ) : (
                    <span
                      className={`micro !text-[10px] ${i === step ? 'text-black' : i < step ? 'text-black/70' : 'text-neutral-400'}`}
                      aria-current={i === step ? 'step' : undefined}
                    >
                      {s}
                    </span>
                  )}
                  {i < CHECKOUT_STEPS.length - 1 ? <span className="text-neutral-300" aria-hidden>/</span> : null}
                </li>
              )
            })}
          </ol>

          {empty ? (
            <div className="py-10">
              <h1 className="micro !text-[13px]">Your bag is empty</h1>
              <p className="text-[13px] text-muted mt-3 mb-8">Add something to your bag to check out.</p>
              <Link to="/collections/new" onClick={close} className="btn-black">Shop New Arrivals</Link>
            </div>
          ) : null}

          {/* ——— 1. Information */}
          {!empty && step === 0 && (
            <form onSubmit={submitInfo} noValidate className="space-y-6">
              <div className="space-y-3">
                <p className="micro !text-[10px] text-muted text-center">Express Checkout</p>
                <button
                  type="button"
                  className={`w-full h-11 border text-[15px] font-semibold italic tracking-tight transition-colors ${payMethod === 'paypal' ? 'bg-black text-white border-black' : 'bg-white border-black hover:bg-black hover:text-white'}`}
                  onClick={() => setPayMethod((m) => (m === 'paypal' ? 'card' : 'paypal'))}
                  aria-pressed={payMethod === 'paypal'}
                >
                  PayPal{payMethod === 'paypal' ? <span className="not-italic micro !text-[10px] ml-3">Selected ✓</span> : null}
                </button>
                <div className="flex items-center gap-4 text-[11px] text-muted pt-2">
                  <span className="h-px flex-1 bg-hair" /> OR <span className="h-px flex-1 bg-hair" />
                </div>
              </div>
              <h2 className="micro !text-[13px]">Contact</h2>
              <Field label="Email" error={errors.email}>
                <input className={inputCls(errors.email)} type="email" autoComplete="email" value={addr.email} onChange={setA('email')} />
              </Field>
              <label className="flex items-center gap-3 text-[12px] cursor-pointer -mt-2">
                <input type="checkbox" className="accent-black h-4 w-4" checked={addr.newsletter} onChange={setA('newsletter')} />
                Email me with news and offers
              </label>
              <h2 className="micro !text-[13px] pt-4">Shipping Address</h2>
              <Field label="Country / Region">
                <select className="input" value={addr.country} onChange={setA('country')} autoComplete="country-name">
                  {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="First name" error={errors.firstName}><input className={inputCls(errors.firstName)} autoComplete="given-name" value={addr.firstName} onChange={setA('firstName')} /></Field>
                <Field label="Last name" error={errors.lastName}><input className={inputCls(errors.lastName)} autoComplete="family-name" value={addr.lastName} onChange={setA('lastName')} /></Field>
              </div>
              <Field label="Address" error={errors.address}><input className={inputCls(errors.address)} autoComplete="address-line1" value={addr.address} onChange={setA('address')} /></Field>
              <Field label="Apartment, suite, etc." optional><input className="input" autoComplete="address-line2" value={addr.apartment} onChange={setA('apartment')} /></Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Postal code" error={errors.postal}><input className={inputCls(errors.postal)} autoComplete="postal-code" value={addr.postal} onChange={setA('postal')} /></Field>
                <Field label="City" error={errors.city}><input className={inputCls(errors.city)} autoComplete="address-level2" value={addr.city} onChange={setA('city')} /></Field>
              </div>
              <Field label="Phone" optional error={errors.phone}><input className={inputCls(errors.phone)} type="tel" autoComplete="tel" value={addr.phone} onChange={setA('phone')} /></Field>
              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-4">
                <button type="button" onClick={close} className="micro underline underline-offset-4 text-muted hover:text-black">Return to bag</button>
                <button className="btn-black w-full sm:w-auto">Continue to Shipping</button>
              </div>
            </form>
          )}

          {/* ——— 2. Shipping */}
          {!empty && step === 1 && (
            <div className="space-y-6">
              <div className="border border-hair divide-y divide-hair">
                <SummaryRow label="Contact" onChange={() => setStep(0)}>{addr.email}</SummaryRow>
                <SummaryRow label="Ship to" onChange={() => setStep(0)}>{shipTo}</SummaryRow>
              </div>
              <h2 className="micro !text-[13px]">Shipping Method</h2>
              <fieldset className="border border-hair divide-y divide-hair">
                <legend className="sr-only">Shipping method</legend>
                {SHIPPING_METHODS.map((m) => {
                  const cost = computeTotals(subtotal, extras.promo, m).shipping
                  return (
                    <label key={m.id} className={`flex items-center gap-4 p-4 cursor-pointer text-[13px] ${shipId === m.id ? 'bg-tile' : ''}`}>
                      <input type="radio" name="ship" checked={shipId === m.id} onChange={() => setShipId(m.id)} className="accent-black h-4 w-4" />
                      <span className="flex-1 min-w-0">
                        {m.label}
                        <span className="block text-muted text-[12px]">{m.eta}</span>
                        {!m.pickup ? <span className="block text-muted text-[11px]">Est. delivery {etaFor(m)}</span> : null}
                      </span>
                      <span className="whitespace-nowrap">{cost === 0 ? 'Free' : formatPrice(cost ?? m.price)}</span>
                    </label>
                  )
                })}
              </fieldset>
              <div className="pt-2">
                <OrderNote />
              </div>
              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-4">
                <button onClick={() => setStep(0)} className="micro underline underline-offset-4 text-muted hover:text-black">Return to information</button>
                <button onClick={() => setStep(2)} className="btn-black w-full sm:w-auto">Continue to Payment</button>
              </div>
            </div>
          )}

          {/* ——— 3. Payment */}
          {!empty && step === 2 && (
            <form onSubmit={submitPayment} noValidate className="space-y-6">
              <div className="border border-hair divide-y divide-hair">
                <SummaryRow label="Contact" onChange={() => setStep(0)}>{addr.email}</SummaryRow>
                <SummaryRow label="Ship to" onChange={() => setStep(0)}>{method.pickup ? method.eta : shipTo}</SummaryRow>
                <SummaryRow label="Method" onChange={() => setStep(1)}>
                  {method.label} · {totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping ?? 0)}
                </SummaryRow>
              </div>
              <div>
                <h2 className="micro !text-[13px]">Payment</h2>
                <p className="text-[12px] text-muted mt-2">
                  All transactions are simulated — no payment is processed. Test card 4242 4242 4242 4242; use 4000 0000 0000 0002 to simulate a decline.
                </p>
              </div>
              {payError ? <p role="alert" className="border border-[#B3261E] text-[#B3261E] text-[12px] p-3">{payError}</p> : null}
              <fieldset className="border border-hair divide-y divide-hair">
                <legend className="sr-only">Payment method</legend>
                <label className={`flex items-center gap-4 p-4 cursor-pointer text-[13px] ${payMethod === 'card' ? 'bg-tile' : ''}`}>
                  <input type="radio" name="pay" className="accent-black h-4 w-4" checked={payMethod === 'card'} onChange={() => setPayMethod('card')} />
                  <span className="flex-1">Credit card</span>
                  <span className="micro !text-[9px] text-muted">Visa · Mastercard · Amex</span>
                </label>
                {payMethod === 'card' ? (
                  <div className="p-4 md:p-5 space-y-4 bg-tile">
                    <Field label="Card number" error={errors.card}>
                      <div className="relative">
                        <input className={`${inputCls(errors.card)} pr-24`} inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={card.number}
                          onChange={(e) => setCard((c) => ({ ...c, number: e.target.value.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim() }))} />
                        {card.number ? <span className="absolute right-4 top-1/2 -translate-y-1/2 micro !text-[10px] text-muted">{cardBrand(card.number)}</span> : null}
                      </div>
                    </Field>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Expiry" error={errors.expiry}>
                        <input className={inputCls(errors.expiry)} inputMode="numeric" placeholder="MM/YY" autoComplete="cc-exp" value={card.expiry}
                          onChange={(e) => { const d = e.target.value.replace(/\D/g, '').slice(0, 4); setCard((c) => ({ ...c, expiry: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d })) }} />
                      </Field>
                      <Field label="Security code" error={errors.cvc}>
                        <input className={inputCls(errors.cvc)} inputMode="numeric" autoComplete="cc-csc" placeholder="CVC" value={card.cvc} onChange={(e) => setCard((c) => ({ ...c, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) }))} />
                      </Field>
                    </div>
                    <Field label="Name on card" error={errors.cardName}>
                      <input className={inputCls(errors.cardName)} autoComplete="cc-name" value={card.name} onChange={(e) => setCard((c) => ({ ...c, name: e.target.value }))} />
                    </Field>
                  </div>
                ) : null}
                <label className={`flex items-center gap-4 p-4 cursor-pointer text-[13px] ${payMethod === 'paypal' ? 'bg-tile' : ''}`}>
                  <input type="radio" name="pay" className="accent-black h-4 w-4" checked={payMethod === 'paypal'} onChange={() => setPayMethod('paypal')} />
                  <span className="flex-1">PayPal</span>
                </label>
                {payMethod === 'paypal' ? (
                  <p className="p-4 md:p-5 bg-tile text-[12px] text-muted">After reviewing your order you will be redirected to PayPal to complete your purchase securely (simulated).</p>
                ) : null}
              </fieldset>

              <div>
                <h2 className="micro !text-[13px] mb-3">Billing Address</h2>
                <div className="border border-hair divide-y divide-hair text-[13px]">
                  <label className="flex items-center gap-4 p-4 cursor-pointer">
                    <input type="radio" name="billing" className="accent-black h-4 w-4" checked={billingSame} onChange={() => setBillingSame(true)} />
                    Same as shipping address
                  </label>
                  <label className="flex items-center gap-4 p-4 cursor-pointer">
                    <input type="radio" name="billing" className="accent-black h-4 w-4" checked={!billingSame} onChange={() => setBillingSame(false)} />
                    Use a different billing address
                  </label>
                  {!billingSame ? (
                    <div className="p-4 md:p-5 space-y-4 bg-tile">
                      <Field label="Address" error={errors['billing-address']}>
                        <input className={inputCls(errors['billing-address'])} autoComplete="billing address-line1" value={billing.address} onChange={(e) => setBilling((b) => ({ ...b, address: e.target.value }))} />
                      </Field>
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Postal code" error={errors['billing-postal']}>
                          <input className={inputCls(errors['billing-postal'])} autoComplete="billing postal-code" value={billing.postal} onChange={(e) => setBilling((b) => ({ ...b, postal: e.target.value }))} />
                        </Field>
                        <Field label="City" error={errors['billing-city']}>
                          <input className={inputCls(errors['billing-city'])} autoComplete="billing address-level2" value={billing.city} onChange={(e) => setBilling((b) => ({ ...b, city: e.target.value }))} />
                        </Field>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-4">
                <button type="button" onClick={() => setStep(1)} className="micro underline underline-offset-4 text-muted hover:text-black">Return to shipping</button>
                <button className="btn-black w-full sm:w-auto">Review Order</button>
              </div>
            </form>
          )}

          {/* ——— 4. Review */}
          {!empty && step === 3 && (
            <div className="space-y-6">
              <h2 className="micro !text-[13px]">Review Your Order</h2>
              <div className="border border-hair divide-y divide-hair">
                <SummaryRow label="Contact" onChange={processing ? undefined : () => setStep(0)}>
                  {addr.email}
                  {addr.phone ? <span className="block text-muted">{addr.phone}</span> : null}
                </SummaryRow>
                <SummaryRow label="Ship to" onChange={processing ? undefined : () => setStep(0)}>
                  {addr.firstName} {addr.lastName}
                  <span className="block text-muted">{method.pickup ? method.eta : shipTo}</span>
                </SummaryRow>
                <SummaryRow label="Method" onChange={processing ? undefined : () => setStep(1)}>
                  {method.label}
                  <span className="block text-muted">{etaFor(method)}</span>
                </SummaryRow>
                <SummaryRow label="Payment" onChange={processing ? undefined : () => setStep(2)}>
                  {payMethod === 'card' ? `${cardBrand(card.number)} ending in ${card.number.replace(/\D/g, '').slice(-4)}` : 'PayPal'}
                  <span className="block text-muted">Billing: {billingSame ? 'same as shipping' : `${billing.address}, ${billing.postal} ${billing.city}`}</span>
                </SummaryRow>
                {extras.note ? <SummaryRow label="Note" onChange={processing ? undefined : () => setStep(1)}><span className="whitespace-pre-line">{extras.note}</span></SummaryRow> : null}
              </div>
              <div className="border border-hair p-4 md:p-5">
                <LineList lines={lines} />
              </div>
              <label className="flex items-start gap-3 text-[12px] cursor-pointer">
                <input type="checkbox" className="accent-black h-4 w-4 mt-0.5" checked={terms} onChange={(e) => { setTerms(e.target.checked); if (e.target.checked) setErrors({}) }} />
                <span>
                  I agree to the <Link to="/pages/terms" onClick={close} className="underline underline-offset-2">Terms of Service</Link> and{' '}
                  <Link to="/pages/returns" onClick={close} className="underline underline-offset-2">Returns Policy</Link>.
                </span>
              </label>
              {errors.terms ? <p role="alert" className="text-[11px] text-[#B3261E] -mt-3">{errors.terms}</p> : null}
              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-2">
                <button onClick={() => setStep(2)} disabled={processing} className="micro underline underline-offset-4 text-muted hover:text-black disabled:opacity-40">Return to payment</button>
                <button onClick={placeOrder} disabled={processing} className="btn-black w-full sm:w-auto min-w-[240px]" aria-busy={processing}>
                  {processing ? (
                    <span className="flex items-center gap-3">
                      <span className="h-3.5 w-3.5 border-[1.5px] border-white/40 border-t-white rounded-full animate-spin" aria-hidden />
                      Processing…
                    </span>
                  ) : (
                    `Place Order · ${formatPrice(totals.total)}`
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ——— 5. Confirmation */}
          {step === 4 && placed && (
            <div className="space-y-8">
              <div>
                <div className="h-12 w-12 border border-black flex items-center justify-center mb-6"><CheckIcon width={22} height={22} /></div>
                <p className="micro text-muted">Order {placed.orderNumber}</p>
                <h1 className="text-[26px] md:text-[30px] font-normal mt-2 leading-tight">Thank you, {placed.address.firstName}.</h1>
                <p className="text-[14px] text-muted mt-3 max-w-[480px] leading-relaxed">
                  Your order is confirmed. A confirmation has been sent to <span className="text-black">{placed.address.email}</span>. We will notify you when it {placed.shipping.pickup ? 'is ready for pickup' : 'ships'}.
                </p>
              </div>
              <div className="border border-hair">
                <div className="p-4 md:p-5 border-b border-hair">
                  <p className="micro !text-[10px] text-muted">{placed.shipping.pickup ? 'Pickup' : 'Estimated Delivery'}</p>
                  <p className="text-[15px] font-medium mt-1">{placed.estimatedDelivery}</p>
                </div>
                <div className="grid sm:grid-cols-2 text-[13px]">
                  <div className="p-4 md:p-5 border-b sm:border-b-0 sm:border-r border-hair">
                    <p className="micro !text-[10px] text-muted mb-2">{placed.shipping.pickup ? 'Pickup Location' : 'Shipping Address'}</p>
                    <p>{placed.address.firstName} {placed.address.lastName}</p>
                    {placed.shipping.pickup ? <p className="text-muted">{placed.shipping.label.replace('Pick up — ', '')}<br />{placed.shipping.eta.split(' · ')[0]}</p> : (
                      <p className="text-muted">
                        {placed.address.address}{placed.address.apartment ? `, ${placed.address.apartment}` : ''}<br />
                        {placed.address.postal} {placed.address.city}<br />
                        {placed.address.country}
                      </p>
                    )}
                  </div>
                  <div className="p-4 md:p-5">
                    <p className="micro !text-[10px] text-muted mb-2">Payment</p>
                    <p>{placed.payment.method === 'card' ? `${placed.payment.brand} •••• ${placed.payment.last4}` : 'PayPal'}</p>
                    <p className="text-muted">{formatPrice(placed.totals.total)} · {placed.shipping.label}</p>
                  </div>
                </div>
                {placed.note ? (
                  <div className="p-4 md:p-5 border-t border-hair text-[13px]">
                    <p className="micro !text-[10px] text-muted mb-2">Order Note</p>
                    <p className="whitespace-pre-line">{placed.note}</p>
                  </div>
                ) : null}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/collections/new" onClick={close} className="btn-black">Continue Shopping</Link>
                <button onClick={() => window.print()} className="btn-outline">Print Receipt</button>
              </div>
            </div>
          )}
        </div>

        {!empty ? (
          <aside className="hidden md:block bg-tile p-8 h-fit md:sticky md:top-8" aria-label="Order summary">
            <h2 className="micro mb-6">Order Summary</h2>
            {summaryPanel}
          </aside>
        ) : null}
      </div>

      <footer className="border-t border-hair">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10 py-6 flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-muted">
          <Link to="/pages/returns" onClick={close} className="hover:text-black">Refund policy</Link>
          <Link to="/pages/shipping" onClick={close} className="hover:text-black">Shipping</Link>
          <Link to="/pages/privacy" onClick={close} className="hover:text-black">Privacy policy</Link>
          <Link to="/pages/terms" onClick={close} className="hover:text-black">Terms of service</Link>
        </div>
      </footer>
    </>
  )

  if (isPage) return <div className="bg-white min-h-screen">{body}</div>

  return (
    <div className="fixed inset-0 z-[80] bg-white overflow-y-auto animate-fade-in" role="dialog" aria-modal="true" aria-label="Checkout">
      {body}
    </div>
  )
}
