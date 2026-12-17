import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Price from '../../components/Price'
import { CheckIcon, ChevronDown } from '../../components/Icons'
import { useStore } from '../../context/StoreContext'
import type { Product } from '../../data/products'
import { completeTheLook } from './pdpData'
import { assetUrl } from '../../utils/assetUrl'
import { primaryImageForView, type GenderView } from '../../data/modelGender'

export interface CompleteTheLookProps {
  product: Product
  /** Override the auto-selected look */
  items?: Product[]
  image?: string
  /** Number of pieces to suggest (default 3) */
  count?: number
  /** Gendered view (?view=mens|womens): recommend only suitable pieces/images. */
  view?: GenderView
  className?: string
}

interface RowState {
  checked: boolean
  size: string | null
}

const initial = (items: Product[]): Record<string, RowState> =>
  Object.fromEntries(items.map((p) => [p.id, { checked: true, size: p.sizes.length === 1 ? p.sizes[0] : null }]))

/**
 * "Complete the Look": editorial frame + complementary pieces, each with an inline
 * size picker, and a single "Add Look to Bag" action for the checked pieces.
 */
export default function CompleteTheLook({ product, items: itemsProp, image: imageProp, count = 3, view, className = '' }: CompleteTheLookProps) {
  const { addToCart, openOverlay, formatPrice } = useStore()
  const look = useMemo(() => completeTheLook(product, count, view), [product, count, view])
  const items = itemsProp ?? look.items
  const image = imageProp ?? look.image
  const [rows, setRows] = useState<Record<string, RowState>>(() => initial(items))
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const itemKey = items.map((p) => p.id).join(',')
  useEffect(() => {
    setRows(initial(items))
    setError(null)
    setDone(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemKey])

  if (!items.length) return null

  const update = (id: string, patch: Partial<RowState>) => {
    setRows((r) => ({ ...r, [id]: { ...(r[id] ?? { checked: true, size: null }), ...patch } }))
    setError(null)
    setDone(false)
  }

  const checked = items.filter((p) => rows[p.id]?.checked)
  const total = checked.reduce((n, p) => n + p.price, 0)

  const addLook = () => {
    const missing = checked.filter((p) => !rows[p.id]?.size)
    if (!checked.length) return setError('Select at least one piece.')
    if (missing.length) return setError(`Choose a size for ${missing.map((p) => p.title).join(', ')}.`)
    checked.forEach((p) => addToCart(p, rows[p.id].size as string))
    setDone(true)
    openOverlay('cart')
  }

  return (
    <section className={`mx-auto max-w-[1440px] px-4 md:px-10 py-14 md:py-20 border-t border-hair ${className}`} aria-labelledby="pdp-ctl-title">
      <div className="flex items-end justify-between mb-7 md:mb-10">
        <div>
          <p className="micro !text-[10px] text-muted mb-2">{look.title === 'The Look' ? 'Styled by OVER IT' : `Lookbook · ${look.title}`}</p>
          <h2 id="pdp-ctl-title" className="micro !text-[13px] font-semibold">
            Complete the Look
          </h2>
        </div>
        <Link to="/lookbook" className="micro !text-[10px] text-muted underline underline-offset-4 hover:text-black">
          View Lookbook
        </Link>
      </div>

      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 md:gap-10 lg:gap-16">
        <div className="relative bg-tile aspect-[4/5] overflow-hidden md:sticky md:top-[120px] md:self-start">
          <img src={assetUrl(image)} alt={`${product.title} styled in an OVER IT look`} loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute bottom-4 left-4 micro !text-[10px] bg-white px-2 py-1">Shop the Look</span>
        </div>

        <div>
          <ul className="border-t border-hair">
            {items.map((p) => {
              const row = rows[p.id] ?? { checked: true, size: null }
              const available = p.sizes.filter((s) => !p.soldOut?.includes(s))
              return (
                <li key={p.id} className="flex gap-4 md:gap-6 py-5 border-b border-hair">
                  <button
                    role="checkbox"
                    aria-checked={row.checked}
                    aria-label={`Include ${p.title}`}
                    onClick={() => update(p.id, { checked: !row.checked })}
                    className={`mt-1 h-5 w-5 shrink-0 border flex items-center justify-center transition-colors ${
                      row.checked ? 'bg-black border-black text-white' : 'border-neutral-400 hover:border-black'
                    }`}
                  >
                    {row.checked ? <CheckIcon width={12} height={12} /> : null}
                  </button>
                  <Link to={view ? `/products/${p.slug}?view=${view}` : `/products/${p.slug}`} className="shrink-0 w-[84px] md:w-[112px] aspect-[4/5] bg-white overflow-hidden group">
                    <img
                      src={assetUrl(primaryImageForView(p, view))}
                      alt={`${p.title} — ${p.color.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </Link>
                  <div className={`flex-1 min-w-0 flex flex-col transition-opacity ${row.checked ? '' : 'opacity-50'}`}>
                    <Link to={view ? `/products/${p.slug}?view=${view}` : `/products/${p.slug}`} className="text-[13px] font-medium leading-snug hover:underline underline-offset-4">
                      {p.title}
                    </Link>
                    <p className="text-[12px] text-muted mt-0.5">{p.color.name}</p>
                    <Price eur={p.price} compareAt={p.compareAt} className="block text-[13px] mt-1" />
                    <div className="mt-auto pt-3">
                      {p.sizes.length === 1 ? (
                        <p className="micro !text-[10px] text-muted">One Size</p>
                      ) : (
                        <label className="relative inline-flex items-center">
                          <span className="sr-only">Size for {p.title}</span>
                          <select
                            value={row.size ?? ''}
                            onChange={(e) => update(p.id, { size: e.target.value || null, checked: true })}
                            className={`appearance-none h-10 min-w-[140px] pl-3 pr-9 border bg-white micro !text-[10px] outline-none focus:border-black ${
                              error && row.checked && !row.size ? 'border-[#B3261E]' : 'border-hair'
                            }`}
                          >
                            <option value="">Select Size</option>
                            {p.sizes.map((s) => (
                              <option key={s} value={s} disabled={!available.includes(s)}>
                                {s}
                                {available.includes(s) ? '' : ' — Sold Out'}
                              </option>
                            ))}
                          </select>
                          <ChevronDown width={14} height={14} className="pointer-events-none absolute right-3" />
                        </label>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-[13px]">
              <span className="micro !text-[10px] text-muted mr-2">
                {checked.length} {checked.length === 1 ? 'Piece' : 'Pieces'}
              </span>
              {formatPrice(total)}
            </p>
            <button onClick={addLook} disabled={!checked.length} className="btn-black !h-12 sm:min-w-[240px]">
              {done ? 'Look Added to Bag' : 'Add Look to Bag'}
            </button>
          </div>
          {error ? (
            <p role="alert" className="text-[12px] text-[#B3261E] mt-3">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
