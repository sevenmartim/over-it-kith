import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { brand, footer as brandFooter } from '../../config/brand'
import BoxLogo from '../../components/BoxLogo'
import CurrencySwitcher from './CurrencySwitcher'
import Newsletter from './Newsletter'
import type { FooterCurrency } from './currency'

export interface FooterLink {
  label: string
  to: string
}
export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface KithFooterProps {
  /** Override link columns (defaults to OVER IT / Help / Shop / Legal). */
  columns?: FooterColumn[]
  /** Controlled currency. Omit to use the built-in localStorage-backed useCurrency(). */
  currency?: FooterCurrency
  onCurrencyChange?: (c: FooterCurrency) => void
  onSubscribe?: (email: string) => void
  /** Base path for institutional pages (default `/pages`). */
  pagesBase?: string
  className?: string
}

export function defaultFooterColumns(pagesBase = '/pages'): FooterColumn[] {
  return [
    {
      title: brand.name,
      links: [
        { label: 'About', to: `${pagesBase}/about` },
        { label: 'Stores', to: '/stores' },
        { label: 'Café OVER IT', to: '/hospitality' },
        { label: 'Journal', to: '/journal' },
        { label: 'Careers', to: `${pagesBase}/careers` },
        { label: 'Contact', to: `${pagesBase}/contact` },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'FAQ', to: `${pagesBase}/faq` },
        { label: 'Shipping & Returns', to: `${pagesBase}/shipping-returns` },
        { label: 'Size Guide', to: `${pagesBase}/size-guide` },
        { label: 'My Account', to: '/account' },
        { label: 'Accessibility', to: `${pagesBase}/accessibility` },
      ],
    },
    {
      title: 'Shop',
      links: [
        { label: 'New Arrivals', to: '/collections/new' },
        { label: 'Mens', to: '/collections/mens' },
        { label: 'Womens', to: '/collections/womens' },
        { label: 'The Catalog', to: '/catalog' },
        { label: 'Release Calendar', to: '/releases' },
        { label: 'Lookbook', to: '/lookbook' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', to: `${pagesBase}/privacy` },
        { label: 'Terms of Service', to: `${pagesBase}/terms` },
      ],
    },
  ]
}

const socialIcons: Record<string, ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </svg>
  ),
  TikTok: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M14 3.5v11.2a3.8 3.8 0 1 1-3.8-3.8M14 3.5c.4 2.6 2.2 4.3 5 4.5" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" /><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor" />
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M4 4l16 16M20 4 4 20" />
    </svg>
  ),
}

function LinkColumn({ col }: { col: FooterColumn }) {
  const [open, setOpen] = useState(false)
  const id = `kith-footer-col-${col.title.toLowerCase().replace(/\W+/g, '-')}`
  return (
    <div className="border-b border-hair md:border-0">
      {/* Mobile: accordion header */}
      <button
        type="button"
        className="md:hidden w-full flex items-center justify-between py-4 micro font-semibold"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        {col.title}
        <span aria-hidden className="text-[16px] leading-none font-light">{open ? '−' : '+'}</span>
      </button>
      {/* Desktop: static header */}
      <h2 className="hidden md:block micro font-semibold mb-4">{col.title}</h2>
      <ul id={id} className={`${open ? 'block' : 'hidden'} md:block space-y-2.5 pb-5 md:pb-0`}>
        {col.links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-[13px] text-muted hover:text-black transition-colors">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Kith-style multi-column footer: newsletter, link columns, social, stores and currency switcher. */
export default function KithFooter({
  columns,
  currency,
  onCurrencyChange,
  onSubscribe,
  pagesBase = '/pages',
  className = '',
}: KithFooterProps) {
  const cols = columns ?? defaultFooterColumns(pagesBase)
  return (
    <footer className={`bg-white border-t border-hair ${className}`}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 pt-12 md:pt-20 pb-8">
        <div className="grid gap-10 lg:gap-8 lg:grid-cols-[1.5fr_repeat(4,minmax(0,1fr))]">
          <Newsletter
            title={brandFooter.newsletter.title}
            copy={brandFooter.newsletter.copy}
            onSubscribe={onSubscribe}
            className="lg:pr-10"
          />
          <div className="md:grid md:grid-cols-4 md:gap-8 lg:contents border-t border-hair md:border-0">
            {cols.map((col) => <LinkColumn key={col.title} col={col} />)}
          </div>
        </div>

        <div className="mt-12 md:mt-16 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            {brandFooter.stores.map((s) => (
              <div key={s.city} className="text-[12px] leading-relaxed">
                <Link to={`/stores/${s.city.toLowerCase()}`} className="micro font-semibold mb-1.5 block hover:text-muted transition-colors">{brand.name} {s.city}</Link>
                <p className="text-muted">{s.address}</p>
                <p className="text-muted">{s.hours}</p>
              </div>
            ))}
          </div>
          <ul className="flex items-center gap-5" aria-label="Social media">
            {brandFooter.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer noopener" aria-label={s.label} className="text-black hover:text-muted transition-colors flex items-center justify-center w-6 h-6">
                  {socialIcons[s.label] ?? <span className="micro">{s.label}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 pt-6 border-t border-hair flex flex-col-reverse md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link to="/" aria-label={`${brand.name} home`} className="self-start"><BoxLogo className="!text-[12px]" /></Link>
            <p className="text-[11px] text-muted">© {brand.year} {brand.legalName} All rights reserved.</p>
          </div>
          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="micro text-muted">Region / Currency</span>
            <CurrencySwitcher value={currency} onChange={onCurrencyChange} direction="up" />
          </div>
        </div>
      </div>
    </footer>
  )
}
