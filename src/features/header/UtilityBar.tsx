import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from '../../components/Icons'
import type { HeaderCurrencyOption, NavLink } from './types'

export interface UtilityBarProps {
  /** Rotating announcement messages (centre). */
  announcements: string[]
  /** Rotation interval in ms. */
  interval?: number
  currencies?: HeaderCurrencyOption[]
  currency?: string
  onCurrencyChange?: (code: string) => void
  /** Small text links on the right (desktop only). */
  links?: NavLink[]
}

/** 32px black top bar: currency switcher · rotating announcement · utility links. */
export default function UtilityBar({ announcements, interval = 4500, currencies, currency, onCurrencyChange, links = [] }: UtilityBarProps) {
  const [i, setI] = useState(0)
  const [currencyOpen, setCurrencyOpen] = useState(false)

  useEffect(() => {
    if (announcements.length < 2) return
    const t = window.setInterval(() => setI((n) => (n + 1) % announcements.length), interval)
    return () => window.clearInterval(t)
  }, [announcements.length, interval])

  const current = currencies?.find((c) => c.code === currency)
  const canSwitch = !!(currencies && currencies.length > 1 && onCurrencyChange)

  return (
    <div className="relative h-8 bg-black text-white">
      <div className="mx-auto max-w-[1440px] h-full px-4 md:px-10 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Currency (desktop) */}
        <div className="hidden lg:flex items-center">
          {canSwitch ? (
            <div className="relative" onMouseLeave={() => setCurrencyOpen(false)}>
              <button
                className="micro !text-[10px] flex items-center gap-1.5 h-8 hover:opacity-70"
                aria-haspopup="listbox"
                aria-expanded={currencyOpen}
                onClick={() => setCurrencyOpen((o) => !o)}
              >
                {current ? `${current.code} ${current.symbol}` : currency}
                <ChevronDown width={10} height={10} className={`transition-transform ${currencyOpen ? 'rotate-180' : ''}`} />
              </button>
              {currencyOpen ? (
                <ul role="listbox" aria-label="Currency" className="absolute left-0 top-full z-10 min-w-[96px] bg-white text-black border border-hair py-1 animate-fade-in">
                  {currencies!.map((c) => (
                    <li key={c.code}>
                      <button
                        role="option"
                        aria-selected={c.code === currency}
                        onClick={() => {
                          onCurrencyChange!(c.code)
                          setCurrencyOpen(false)
                        }}
                        className={`micro !text-[10px] w-full text-left px-3 py-2 hover:bg-tile ${c.code === currency ? '' : 'text-muted'}`}
                      >
                        {c.code} {c.symbol}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Announcement */}
        <p key={i} className="col-start-2 micro !text-[10px] animate-fade-in truncate text-center max-w-[86vw]" aria-live="polite">
          {announcements[i] ?? ''}
        </p>

        {/* Links (desktop) */}
        <ul className="hidden lg:flex items-center justify-end gap-6">
          {links.map((l) => (
            <li key={l.label}>
              <Link to={l.to} className="micro !text-[10px] hover:opacity-70">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
