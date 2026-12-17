import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { brand, footer, type Currency } from '../config/brand'
import { useStore } from '../context/StoreContext'
import BoxLogo from './BoxLogo'
import { ChevronDown } from './Icons'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setStatus(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? 'done' : 'error')
  }
  return (
    <div>
      <h3 className="micro font-semibold mb-3">{footer.newsletter.title}</h3>
      <p className="text-[13px] text-muted mb-5 max-w-[360px]">{footer.newsletter.copy}</p>
      {status === 'done' ? (
        <p className="text-[13px] border border-black px-4 py-3.5" role="status">{footer.newsletter.success}</p>
      ) : (
        <form onSubmit={submit} noValidate className="flex max-w-[420px]">
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle') }}
            placeholder="Email address"
            aria-label="Email address"
            aria-invalid={status === 'error'}
            className={`input flex-1 ${status === 'error' ? '!border-[#B3261E]' : ''}`}
          />
          <button className="btn-black !px-6 shrink-0">Sign Up</button>
        </form>
      )}
      {status === 'error' ? <p className="text-[12px] text-[#B3261E] mt-2" role="alert">Please enter a valid email address.</p> : null}
    </div>
  )
}

function CurrencySwitcher() {
  const { currency, setCurrency } = useStore()
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Currency</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as Currency)}
        className="appearance-none micro bg-transparent border border-hair h-9 pl-3 pr-8 outline-none hover:border-black cursor-pointer"
      >
        {(Object.keys(brand.currency.rates) as Currency[]).map((c) => (
          <option key={c} value={c}>{c} {brand.currency.symbols[c]}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-2.5 pointer-events-none" />
    </label>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-hair mt-8">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 pt-14 md:pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <Newsletter />
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="micro font-semibold mb-4">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}><Link to={l.to} className="text-[13px] text-muted hover:text-black">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="micro font-semibold mb-4">Follow Us</h3>
            <ul className="space-y-2.5">
              {footer.social.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer noopener" className="text-[13px] text-muted hover:text-black">{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="micro font-semibold mb-4">Stores</h3>
            <ul className="space-y-4">
              {footer.stores.map((s) => (
                <li key={s.city} className="text-[13px]">
                  <Link to={`/pages/stores`} className="font-medium hover:underline">{s.city}</Link>
                  <p className="text-muted">{s.address}</p>
                  <p className="text-muted">{s.hours}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-hair flex flex-col-reverse md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <BoxLogo className="!text-[12px]" />
            <p className="text-[11px] text-muted">© {brand.year} {brand.name}. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="micro text-muted">Currency</span>
            <CurrencySwitcher />
          </div>
        </div>
      </div>
    </footer>
  )
}
