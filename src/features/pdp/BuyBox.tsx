import { forwardRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Price from '../../components/Price'
import { CheckIcon, HeartIcon, MinusIcon, PlusIcon } from '../../components/Icons'
import { brand } from '../../config/brand'
import { useStore } from '../../context/StoreContext'
import { categoryLabels, type Product } from '../../data/products'
import type { Variant } from './pdpData'

export function PdpAccordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-hair">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full h-14 flex items-center justify-between micro">
        {title}
        {open ? <MinusIcon /> : <PlusIcon />}
      </button>
      {open ? <div className="pb-6 text-[13px] leading-relaxed text-neutral-700 animate-fade-in">{children}</div> : null}
    </div>
  )
}

export interface BuyBoxProps {
  product: Product
  variants: Variant[]
  /** Called with the variant product when a stocked colorway swatch is chosen */
  onVariantChange: (product: Product) => void
  /** Optional hover preview of a colorway (null when leaving) */
  onVariantPreview?: (product: Product | null) => void
  size: string | null
  onSizeChange: (size: string) => void
  /** Opens the size guide; omit for one-size products to hide the link */
  onOpenSizeGuide?: () => void
  onAddToCart: () => void
  added: boolean
  /** Shows a short sizing hint under the size grid */
  fitNote?: string
}

/**
 * Sticky buy box. The forwarded ref points at the Add to Cart button so the page
 * can show a mobile sticky bar when it scrolls out of view.
 */
const BuyBox = forwardRef<HTMLButtonElement, BuyBoxProps>(function BuyBox(
  { product, variants, onVariantChange, onVariantPreview, size, onSizeChange, onOpenSizeGuide, onAddToCart, added, fitNote },
  addRef,
) {
  const { wishlist, toggleWishlist } = useStore()
  const [hoverColor, setHoverColor] = useState<string | null>(null)
  const saved = wishlist.includes(product.id)
  const collectionSlug = product.gender === 'womens' ? 'womens' : product.gender === 'kids' ? 'kids' : 'mens'
  const oneSize = product.sizes.length === 1
  const available = product.sizes.filter((s) => !product.soldOut?.includes(s))
  const lowStock = product.soldOut?.length && available.length ? 'Low stock — some sizes have sold out' : null

  return (
    <div className="md:sticky md:top-[120px] pt-6 md:pt-2 pb-10">
      <nav aria-label="Breadcrumb" className="text-[11px] text-muted">
        <Link to="/" className="hover:text-black">Home</Link>
        <span className="mx-1.5">/</span>
        <Link to={`/collections/${collectionSlug}`} className="hover:text-black capitalize">{collectionSlug}</Link>
        <span className="mx-1.5">/</span>
        <Link to={`/collections/${product.category}`} className="hover:text-black">{categoryLabels[product.category]}</Link>
      </nav>

      <div className="flex items-start justify-between gap-4 mt-4">
        <div className="min-w-0">
          <p className="micro !text-[10px] text-muted mb-1.5">{brand.name}</p>
          <h1 className="text-[20px] md:text-[24px] font-semibold leading-tight tracking-[-0.01em]">{product.title}</h1>
        </div>
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={saved}
          className="p-1 -mr-1 mt-5 hover:opacity-60"
        >
          <HeartIcon filled={saved} />
        </button>
      </div>
      <Price eur={product.price} compareAt={product.compareAt} className="block text-[15px] mt-2" />
      {product.compareAt ? (
        <p className="micro !text-[10px] text-[#B3261E] mt-1">
          Save {Math.round((1 - product.price / product.compareAt) * 100)}%
        </p>
      ) : null}

      {/* Color */}
      <div className="mt-7">
        <p className="micro mb-3">
          Color: <span className="text-muted">{hoverColor ?? product.color.name}</span>
        </p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Color">
          {variants.map((v) => {
            const current = v.color.name === product.color.name
            const target = v.product
            return (
              <button
                key={v.color.name}
                role="radio"
                aria-checked={current}
                aria-label={`Color ${v.color.name}${target ? '' : ' — unavailable online'}`}
                title={target ? v.color.name : `${v.color.name} — unavailable online`}
                disabled={!target}
                onMouseEnter={() => {
                  setHoverColor(v.color.name)
                  if (target && !current) onVariantPreview?.(target)
                }}
                onMouseLeave={() => {
                  setHoverColor(null)
                  onVariantPreview?.(null)
                }}
                onClick={() => target && !current && onVariantChange(target)}
                className={`relative h-10 w-10 p-[3px] border transition-colors ${
                  current ? 'border-black' : 'border-transparent hover:border-neutral-400'
                } disabled:opacity-40 disabled:hover:border-transparent`}
              >
                <span className="block h-full w-full border border-black/10" style={{ background: v.color.hex }} />
                {!target ? (
                  <span aria-hidden="true" className="absolute inset-0 m-auto h-px w-[130%] -left-[15%] bg-neutral-500 rotate-45" />
                ) : null}
              </button>
            )
          })}
        </div>
      </div>

      {/* Size */}
      <div className="mt-7">
        <div className="flex items-center justify-between mb-3">
          <p className="micro">
            Size{size ? <span className="text-muted">: {size}</span> : null}
          </p>
          {onOpenSizeGuide ? (
            <button onClick={onOpenSizeGuide} className="micro !text-[10px] text-muted underline underline-offset-4 hover:text-black">
              Size Guide
            </button>
          ) : null}
        </div>
        {oneSize ? (
          <p className="h-11 flex items-center px-4 border border-black micro !text-[11px] w-max">One Size</p>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-4 lg:grid-cols-6 gap-1.5" role="radiogroup" aria-label="Size">
            {product.sizes.map((s) => {
              const out = product.soldOut?.includes(s)
              return (
                <button
                  key={s}
                  role="radio"
                  aria-checked={size === s}
                  aria-label={out ? `${s} — sold out` : s}
                  disabled={out}
                  onClick={() => onSizeChange(s)}
                  className={`h-11 micro !text-[11px] border transition-colors ${
                    size === s ? 'bg-black text-white border-black' : 'border-hair hover:border-black'
                  } ${out ? 'text-neutral-300 line-through hover:border-hair' : ''}`}
                >
                  {s}
                </button>
              )
            })}
          </div>
        )}
        {fitNote || lowStock ? (
          <div className="mt-3 space-y-1">
            {fitNote ? <p className="text-[12px] text-muted">{fitNote}</p> : null}
            {lowStock ? <p className="text-[12px] text-[#B3261E]">{lowStock}</p> : null}
          </div>
        ) : null}
      </div>

      <button ref={addRef} onClick={onAddToCart} disabled={!size} className="btn-black w-full mt-6 !h-14 gap-2">
        {added ? <CheckIcon width={16} height={16} /> : null}
        {!size ? 'Select a Size' : added ? 'Added — Add Another' : 'Add to Cart'}
      </button>

      <ul className="mt-4 grid grid-cols-3 border-y border-hair divide-x divide-hair text-center">
        {['Free shipping over ' + brand.currency.symbols.EUR + brand.freeShippingThreshold, '30-day returns', 'Authentic OVER IT'].map((t) => (
          <li key={t} className="micro !text-[9px] text-muted py-3 px-1 leading-snug">
            {t}
          </li>
        ))}
      </ul>

      <p className="text-[13px] leading-relaxed text-neutral-700 mt-8">{product.description}</p>

      <div className="mt-6 border-t border-hair">
        <PdpAccordion title="Details & Fit" defaultOpen>
          <ul className="list-disc pl-4 space-y-1">
            {product.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
            <li>Style: OI-{product.id.toUpperCase()}</li>
          </ul>
        </PdpAccordion>
        <PdpAccordion title="Fabric & Care">
          <p>{product.fabric}</p>
          <p className="mt-2">Made in Portugal.</p>
        </PdpAccordion>
        <PdpAccordion title="Shipping & Returns">
          <p>
            Standard shipping 3–5 business days; express 1–2 business days. Complimentary standard shipping on orders over{' '}
            {brand.currency.symbols.EUR}
            {brand.freeShippingThreshold}.
          </p>
          <p className="mt-2">
            Unworn items may be returned within 30 days of delivery.{' '}
            <Link to="/pages/returns" className="underline">
              Read our returns policy
            </Link>
            .
          </p>
        </PdpAccordion>
      </div>
    </div>
  )
})

export default BuyBox
