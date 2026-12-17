import { useCallback, useEffect, useState } from 'react'

/** Currencies supported by the footer / localization layer. Base prices are stored in EUR. */
export type FooterCurrency = 'EUR' | 'USD' | 'GBP'

export const CURRENCIES: FooterCurrency[] = ['EUR', 'USD', 'GBP']

export const currencyConfig: Record<FooterCurrency, { symbol: string; rate: number; locale: string; label: string; region: string }> = {
  EUR: { symbol: '€', rate: 1, locale: 'en-IE', label: 'Euro', region: 'Europe' },
  USD: { symbol: '$', rate: 1.08, locale: 'en-US', label: 'US Dollar', region: 'United States' },
  GBP: { symbol: '£', rate: 0.85, locale: 'en-GB', label: 'British Pound', region: 'United Kingdom' },
}

export const FOOTER_CURRENCY_KEY = 'overit.currency.footer.v1'
const EVENT = 'overit:currency-change'

export function isFooterCurrency(v: unknown): v is FooterCurrency {
  return v === 'EUR' || v === 'USD' || v === 'GBP'
}

/** Convert a EUR base amount and format it in the target currency. */
export function formatMoney(eur: number, currency: FooterCurrency, opts: { decimals?: boolean } = {}): string {
  const cfg = currencyConfig[currency]
  const value = eur * cfg.rate
  const decimals = opts.decimals ?? !Number.isInteger(value)
  return new Intl.NumberFormat(cfg.locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: decimals ? 2 : 0,
    maximumFractionDigits: decimals ? 2 : 0,
  }).format(value)
}

/**
 * Kith price format: symbol + amount (always 2 decimals) + ISO code.
 * EUR uses continental separators ("€1.650,00 EUR"); USD/GBP use "$70.00 USD" / "£55.00 GBP".
 */
export function formatKithMoney(eur: number, currency: FooterCurrency): string {
  const cfg = currencyConfig[currency]
  const value = eur * cfg.rate
  const num = new Intl.NumberFormat(currency === 'EUR' ? 'de-DE' : 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
  return `${cfg.symbol}${num} ${currency}`
}

function readStored(fallback: FooterCurrency): FooterCurrency {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(FOOTER_CURRENCY_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    return isFooterCurrency(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

/**
 * localStorage-backed currency state. Every component calling useCurrency() stays
 * in sync (same tab via a custom event, other tabs via the `storage` event).
 */
export function useCurrency(fallback: FooterCurrency = 'EUR') {
  const [currency, setState] = useState<FooterCurrency>(() => readStored(fallback))

  useEffect(() => {
    const onLocal = (e: Event) => {
      const next = (e as CustomEvent<FooterCurrency>).detail
      if (isFooterCurrency(next)) setState(next)
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === FOOTER_CURRENCY_KEY) setState(readStored(fallback))
    }
    window.addEventListener(EVENT, onLocal)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(EVENT, onLocal)
      window.removeEventListener('storage', onStorage)
    }
  }, [fallback])

  const setCurrency = useCallback((next: FooterCurrency) => {
    setState(next)
    try {
      window.localStorage.setItem(FOOTER_CURRENCY_KEY, JSON.stringify(next))
    } catch {
      /* storage unavailable — keep in-memory state */
    }
    window.dispatchEvent(new CustomEvent<FooterCurrency>(EVENT, { detail: next }))
  }, [])

  const format = useCallback((eur: number) => formatMoney(eur, currency), [currency])

  return { currency, setCurrency, format, symbol: currencyConfig[currency].symbol }
}
