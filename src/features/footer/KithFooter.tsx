import { useId, type ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import { brand, footer as brandFooter } from '../../config/brand'
import Newsletter from './Newsletter'
import { CURRENCIES, currencyConfig, useCurrency, type FooterCurrency } from './currency'

export interface FooterLink {
  label: string
  /** Internal route, or an absolute URL when `external` is set. */
  to: string
  external?: boolean
}
export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface KithFooterProps {
  /** Override link columns (defaults to LEARN / OVER IT / POLICIES / FOLLOW US). */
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
      title: 'Learn',
      links: [
        { label: 'About', to: `${pagesBase}/about` },
        { label: 'FAQs', to: `${pagesBase}/faq` },
        { label: `The ${brand.name} Loyalty Program`, to: '/account' },
      ],
    },
    {
      title: brand.name,
      links: [
        { label: 'Discover', to: '/journal' },
        { label: 'Locations', to: '/stores' },
        { label: 'Contact Us', to: `${pagesBase}/contact` },
        { label: 'Releases', to: '/releases' },
        { label: 'Lookbook', to: '/lookbook' },
        { label: 'Careers', to: `${pagesBase}/careers` },
        { label: 'Investors', to: '/investors' },
      ],
    },
    {
      title: 'Policies',
      links: [
        { label: 'Shipping & Returns', to: `${pagesBase}/shipping-returns` },
        { label: 'Privacy Statement', to: `${pagesBase}/privacy` },
        { label: 'Terms & Conditions', to: `${pagesBase}/terms` },
        { label: 'Accessibility Statement', to: `${pagesBase}/accessibility` },
        { label: 'Size Guide', to: `${pagesBase}/size-guide` },
      ],
    },
    {
      title: 'Follow Us',
      links: brandFooter.social.map((s) => ({ label: s.label === 'X' ? 'Twitter / X' : s.label, to: s.href, external: true })),
    },
  ]
}

/* Kith footer type: headings 10/700 .05em, links 10/500 .06em, all uppercase #333. */
const HEADING = 'font-sans text-[10px] leading-[15px] font-bold uppercase tracking-[0.05em] text-[#333]'
const LINK = 'text-[10px] leading-[15px] font-medium uppercase tracking-[0.06em] text-[#333] hover:underline underline-offset-2'
const META = 'text-[10px] leading-[15px] font-medium uppercase tracking-[2px] text-[#333]'

function LinkColumn({ col }: { col: FooterColumn }) {
  return (
    <div>
      <h2 className={HEADING}>{col.title}</h2>
      <ul className="mt-[18px] flex flex-col gap-[19px]">
        {col.links.map((l) => (
          <li key={l.label}>
            {l.external ? (
              <a href={l.to} target="_blank" rel="noreferrer noopener" className={LINK}>
                {l.label}
              </a>
            ) : (
              <Link to={l.to} className={LINK}>
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

const Chevron = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
    <path d="m3 6 5 5 5-5" />
  </svg>
)

const CURRENCY_LABEL: Record<FooterCurrency, string> = { EUR: 'PT / €', USD: 'US / $', GBP: 'UK / £' }

const SELECT =
  'appearance-none h-10 bg-transparent border border-[#333] pl-3 pr-9 text-[10px] font-medium uppercase tracking-[2px] text-[#333] rounded-none cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#333]'

/** Kith footer: #F2F2F2, 5 equal columns, hairline, then © · site/currency selects · privacy choices. */
export default function KithFooter({
  columns,
  currency,
  onCurrencyChange,
  onSubscribe,
  pagesBase = '/pages',
  className = '',
}: KithFooterProps) {
  const cols = columns ?? defaultFooterColumns(pagesBase)
  const internal = useCurrency()
  const current = currency ?? internal.currency
  const siteId = useId()
  const curId = useId()

  const changeCurrency = (e: ChangeEvent<HTMLSelectElement>) => {
    const next = e.target.value as FooterCurrency
    if (currency === undefined) internal.setCurrency(next)
    onCurrencyChange?.(next)
  }

  return (
    <footer className={`bg-[#F2F2F2] text-[#333] ${className}`}>
      <div className="px-[18px] md:px-6 py-[30px] lg:min-h-[447px] flex flex-col">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-5 lg:gap-y-0 pt-1.5">
          <Newsletter onSubscribe={onSubscribe} privacyHref={`${pagesBase}/privacy`} termsHref={`${pagesBase}/terms`} textHref={`${pagesBase}/contact`} className="col-span-2 lg:col-span-1" />
          {cols.map((col) => (
            <LinkColumn key={col.title} col={col} />
          ))}
        </div>

        <div className="mt-10 lg:mt-auto pt-[18px] border-t border-[#333] flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className={META}>
            © {brand.year} {brand.name} Lisboa
          </p>

          <div className="flex flex-wrap items-center gap-x-[18px] gap-y-4">
            <div className="flex items-center gap-2">
              <label htmlFor={siteId} className="text-[10px] leading-[15px] font-normal uppercase tracking-[0.06em] text-[#333]">
                Select Site
              </label>
              <span className="relative inline-flex">
                <select id={siteId} defaultValue="com" className={`${SELECT} w-[180px]`}>
                  <option value="com">overit.com</option>
                </select>
                <Chevron />
              </span>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor={curId} className="text-[10px] leading-[15px] font-normal uppercase tracking-[0.06em] text-[#333]">
                Select Currency
              </label>
              <span className="relative inline-flex">
                <select id={curId} value={current} onChange={changeCurrency} className={`${SELECT} w-[100px]`}>
                  {CURRENCIES.map((c) => (
                    <option key={c} value={c} title={currencyConfig[c].region}>
                      {CURRENCY_LABEL[c]}
                    </option>
                  ))}
                </select>
                <Chevron />
              </span>
            </div>
          </div>

          <Link to={`${pagesBase}/privacy`} className={`${META} font-normal text-[#666] hover:text-[#333]`}>
            Your Privacy Choices
          </Link>
        </div>
      </div>
    </footer>
  )
}
