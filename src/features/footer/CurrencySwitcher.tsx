import { useEffect, useId, useRef, useState } from 'react'
import { CURRENCIES, currencyConfig, useCurrency, type FooterCurrency } from './currency'

export interface CurrencySwitcherProps {
  /** Controlled value. Omit to use the built-in localStorage-backed useCurrency hook. */
  value?: FooterCurrency
  onChange?: (c: FooterCurrency) => void
  /** Open the menu upward (default, for footer placement) or downward. */
  direction?: 'up' | 'down'
  className?: string
}

/** Kith-style "Region / Currency" dropdown — EUR €, USD $, GBP £. */
export default function CurrencySwitcher({ value, onChange, direction = 'up', className = '' }: CurrencySwitcherProps) {
  const internal = useCurrency()
  const current = value ?? internal.currency
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const choose = (c: FooterCurrency) => {
    if (value === undefined) internal.setCurrency(c)
    onChange?.(c)
    setOpen(false)
  }

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`Currency: ${current}`}
        onClick={() => setOpen((o) => !o)}
        className="micro inline-flex items-center gap-3 h-10 pl-4 pr-3 border border-hair bg-white hover:border-black transition-colors"
      >
        <span>{current} {currencyConfig[current].symbol}</span>
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="m5 9 7 7 7-7" />
        </svg>
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label="Select currency"
          className={`absolute right-0 z-30 min-w-[220px] bg-white border border-black animate-fade-in ${direction === 'up' ? 'bottom-full mb-1' : 'top-full mt-1'}`}
        >
          {CURRENCIES.map((c) => {
            const cfg = currencyConfig[c]
            const selected = c === current
            return (
              <li key={c} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => choose(c)}
                  className={`w-full flex items-center justify-between gap-4 px-4 py-3 text-left text-[12px] hover:bg-tile ${selected ? 'font-semibold' : ''}`}
                >
                  <span>{cfg.region}</span>
                  <span className="micro text-muted">{c} {cfg.symbol}</span>
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
