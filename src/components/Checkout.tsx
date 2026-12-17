import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '../config/brand'
import { useStore, type CartLineDetailed } from '../context/StoreContext'
import BoxLogo from './BoxLogo'
import { CheckIcon, CloseIcon } from './Icons'

const STEPS = ['Information', 'Shipping', 'Payment', 'Confirmation'] as const

interface Info {
  email: string
  firstName: string
  lastName: string
  address: string
  city: string
  postal: string
  country: string
}

const emptyInfo: Info = { email: '', firstName: '', lastName: '', address: '', city: '', postal: '', country: 'Portugal' }

function Field({ label, children, error }: { label: string; children: ReactNode; error?: string }) {
  return (
    <label className="block">
      <span className="micro !text-[10px] text-muted block mb-1.5">{label}</span>
      {children}
      {error ? <span className="block text-[11px] text-[#B3261E] mt-1">{error}</span> : null}
    </label>
  )
}

export default function Checkout() {
  const { overlay, closeOverlay, lines, subtotal, formatPrice, clearCart } = useStore()
  const [step, setStep] = useState(0)
  const [info, setInfo] = useState<Info>(emptyInfo)
  const [errors, setErrors] = useState<Partial<Record<keyof Info | 'card' | 'expiry' | 'cvc' | 'name', string>>>({})
  const [shipId, setShipId] = useState(brand.shippingRates[0].id)
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' })
  const [placed, setPlaced] = useState<{ lines: CartLineDetailed[]; total: number; order: string } | null>(null)

  const freeShip = subtotal >= brand.freeShippingThreshold
  const ship = brand.shippingRates.find((r) => r.id === shipId) ?? brand.shippingRates[0]
  const shipCost = freeShip && ship.id === 'standard' ? 0 : ship.price
  const total = subtotal + shipCost
  const summaryLines = placed ? placed.lines : lines
  const summaryTotal = placed ? placed.total : total

  const orderNo = useMemo(() => `OI-${Math.floor(100000 + Math.random() * 900000)}`, [])

  if (overlay !== 'checkout') return null

  const close = () => {
    closeOverlay()
    if (placed) {
      setPlaced(null)
      setStep(0)
      setInfo(emptyInfo)
      setCard({ number: '', expiry: '', cvc: '', name: '' })
    }
  }

  const submitInfo = (e: FormEvent) => {
    e.preventDefault()
    const errs: typeof errors = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(info.email)) errs.email = 'Enter a valid email address'
    ;(['firstName', 'lastName', 'address', 'city', 'postal'] as const).forEach((k) => {
      if (!info[k].trim()) errs[k] = 'Required'
    })
    setErrors(errs)
    if (!Object.keys(errs).length) setStep(1)
  }

  const submitPayment = (e: FormEvent) => {
    e.preventDefault()
    const errs: typeof errors = {}
    if (card.number.replace(/\s/g, '').length < 15) errs.card = 'Enter a valid card number'
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry)) errs.expiry = 'MM/YY'
    if (!/^\d{3,4}$/.test(card.cvc)) errs.cvc = '3–4 digits'
    if (!card.name.trim()) errs.name = 'Required'
    setErrors(errs)
    if (Object.keys(errs).length) return
    setPlaced({ lines, total, order: orderNo })
    clearCart()
    setStep(3)
  }

  const set = (k: keyof Info) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setInfo((i) => ({ ...i, [k]: e.target.value }))

  return (
    <div className="fixed inset-0 z-[80] bg-white overflow-y-auto animate-fade-in" role="dialog" aria-modal="true" aria-label="Checkout">
      <div className="border-b border-hair">
        <div className="mx-auto max-w-[1200px] h-16 px-5 md:px-10 flex items-center justify-between">
          <BoxLogo />
          <button onClick={close} aria-label="Close checkout" className="p-2 -mr-2 hover:opacity-60">
            <CloseIcon />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-5 md:px-10 py-8 md:py-12 grid md:grid-cols-[1fr_400px] gap-10 md:gap-16">
        <div>
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-10" aria-label="Checkout progress">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className={`micro !text-[10px] ${i === step ? 'text-black' : i < step ? 'text-black/70' : 'text-neutral-400'}`} aria-current={i === step ? 'step' : undefined}>
                  {i < step ? '✓ ' : ''}
                  {s}
                </span>
                {i < STEPS.length - 1 ? <span className="text-neutral-300">/</span> : null}
              </li>
            ))}
          </ol>

          {step === 0 && (
            <form onSubmit={submitInfo} noValidate className="space-y-6">
              <h2 className="micro !text-[13px]">Contact</h2>
              <Field label="Email" error={errors.email}>
                <input className="input" type="email" autoComplete="email" value={info.email} onChange={set('email')} />
              </Field>
              <h2 className="micro !text-[13px] pt-4">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <Field label="First name" error={errors.firstName}><input className="input" autoComplete="given-name" value={info.firstName} onChange={set('firstName')} /></Field>
                <Field label="Last name" error={errors.lastName}><input className="input" autoComplete="family-name" value={info.lastName} onChange={set('lastName')} /></Field>
              </div>
              <Field label="Address" error={errors.address}><input className="input" autoComplete="street-address" value={info.address} onChange={set('address')} /></Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="City" error={errors.city}><input className="input" autoComplete="address-level2" value={info.city} onChange={set('city')} /></Field>
                <Field label="Postal code" error={errors.postal}><input className="input" autoComplete="postal-code" value={info.postal} onChange={set('postal')} /></Field>
              </div>
              <Field label="Country">
                <select className="input" value={info.country} onChange={set('country')}>
                  {['Portugal', 'Spain', 'France', 'Germany', 'United Kingdom', 'United States'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <div className="flex items-center justify-between pt-4">
                <button type="button" onClick={close} className="micro underline underline-offset-4 text-muted">Return to bag</button>
                <button className="btn-black">Continue to Shipping</button>
              </div>
            </form>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div className="border border-hair text-[13px] divide-y divide-hair">
                <div className="flex justify-between gap-4 p-4"><span className="text-muted w-20">Contact</span><span className="flex-1 truncate">{info.email}</span><button className="micro underline" onClick={() => setStep(0)}>Change</button></div>
                <div className="flex justify-between gap-4 p-4"><span className="text-muted w-20">Ship to</span><span className="flex-1">{info.address}, {info.postal} {info.city}, {info.country}</span><button className="micro underline" onClick={() => setStep(0)}>Change</button></div>
              </div>
              <h2 className="micro !text-[13px]">Shipping Method</h2>
              <div className="border border-hair divide-y divide-hair">
                {brand.shippingRates.map((r) => {
                  const cost = freeShip && r.id === 'standard' ? 0 : r.price
                  return (
                    <label key={r.id} className="flex items-center gap-4 p-4 cursor-pointer text-[13px]">
                      <input type="radio" name="ship" checked={shipId === r.id} onChange={() => setShipId(r.id)} className="accent-black" />
                      <span className="flex-1">{r.label}<span className="block text-muted text-[12px]">{r.eta}</span></span>
                      <span>{cost === 0 ? 'Free' : formatPrice(cost)}</span>
                    </label>
                  )
                })}
              </div>
              <div className="flex items-center justify-between pt-4">
                <button onClick={() => setStep(0)} className="micro underline underline-offset-4 text-muted">Back</button>
                <button onClick={() => setStep(2)} className="btn-black">Continue to Payment</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={submitPayment} noValidate className="space-y-6">
              <h2 className="micro !text-[13px]">Payment</h2>
              <p className="text-[12px] text-muted">This is a simulated checkout. No payment will be processed — enter any test values (e.g. 4242 4242 4242 4242).</p>
              <div className="border border-hair p-5 space-y-4 bg-tile">
                <Field label="Card number" error={errors.card}>
                  <input className="input" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={card.number}
                    onChange={(e) => setCard((c) => ({ ...c, number: e.target.value.replace(/[^\d]/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim() }))} />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Expiry" error={errors.expiry}>
                    <input className="input" placeholder="MM/YY" autoComplete="cc-exp" value={card.expiry}
                      onChange={(e) => { const d = e.target.value.replace(/[^\d]/g, '').slice(0, 4); setCard((c) => ({ ...c, expiry: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d })) }} />
                  </Field>
                  <Field label="CVC" error={errors.cvc}>
                    <input className="input" inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={card.cvc} onChange={(e) => setCard((c) => ({ ...c, cvc: e.target.value.replace(/[^\d]/g, '').slice(0, 4) }))} />
                  </Field>
                </div>
                <Field label="Name on card" error={errors.name}>
                  <input className="input" autoComplete="cc-name" value={card.name} onChange={(e) => setCard((c) => ({ ...c, name: e.target.value }))} />
                </Field>
              </div>
              <div className="flex items-center justify-between pt-4">
                <button type="button" onClick={() => setStep(1)} className="micro underline underline-offset-4 text-muted">Back</button>
                <button className="btn-black">Pay {formatPrice(total)}</button>
              </div>
            </form>
          )}

          {step === 3 && placed && (
            <div className="py-6">
              <div className="h-12 w-12 border border-black flex items-center justify-center mb-6"><CheckIcon width={22} height={22} /></div>
              <p className="micro text-muted">Order {placed.order}</p>
              <h2 className="text-[28px] font-semibold mt-2">Thank you, {info.firstName}.</h2>
              <p className="text-[14px] text-muted mt-3 max-w-[460px] leading-relaxed">
                Your order is confirmed. A confirmation has been sent to <span className="text-black">{info.email}</span>. We will notify you when it ships.
              </p>
              <Link to="/collections/new" onClick={close} className="btn-black mt-8">Continue Shopping</Link>
            </div>
          )}
        </div>

        <aside className="bg-tile p-6 md:p-8 h-fit md:sticky md:top-8">
          <h2 className="micro mb-6">Order Summary</h2>
          <ul className="space-y-4">
            {summaryLines.map((l) => (
              <li key={l.key} className="flex gap-4">
                <div className="relative w-16 aspect-[4/5] bg-white shrink-0">
                  <img src={l.product.images[0]} alt={l.product.title} className="h-full w-full object-cover" />
                  <span className="absolute -top-2 -right-2 h-5 min-w-5 px-1 bg-black text-white text-[10px] flex items-center justify-center">{l.qty}</span>
                </div>
                <div className="flex-1 text-[12px]">
                  <p className="font-medium">{l.product.title}</p>
                  <p className="text-muted">{l.product.color.name} / {l.size}</p>
                </div>
                <span className="text-[12px]">{formatPrice(l.product.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-hair mt-6 pt-4 space-y-2 text-[13px]">
            {!placed ? (
              <>
                <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{step === 0 ? 'Calculated next' : shipCost === 0 ? 'Free' : formatPrice(shipCost)}</span></div>
              </>
            ) : null}
            <div className="flex justify-between font-semibold pt-2 text-[14px]"><span>Total</span><span>{formatPrice(summaryTotal)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  )
}
