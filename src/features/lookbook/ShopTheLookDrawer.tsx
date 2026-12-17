import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckIcon, CloseIcon } from '../../components/Icons'
import Price from '../../components/Price'
import { useStore } from '../../context/StoreContext'
import type { Product } from '../../data/products'
import { productsForLook, type Look } from './data'
import { assetUrl } from '../../utils/assetUrl'

export interface ShopTheLookDrawerProps {
  /** Whether the drawer is visible. */
  open: boolean
  /** Called on scrim click, close button, Escape, or "View Bag". */
  onClose: () => void
  /** The look to shop. Only `title`, `image` and `products` (slugs) are required. */
  look: Pick<Look, 'title' | 'image' | 'products'> & Partial<Pick<Look, 'number' | 'caption'>> | null
}

/**
 * Right-side slide-over listing every piece in a look. Each piece has its own size picker and
 * "Add" button, plus an "Add All" action. Self-contained: manages its own Escape key and body
 * scroll lock (it is not a StoreContext overlay), so it can be dropped into any page.
 */
export default function ShopTheLookDrawer({ open, onClose, look }: ShopTheLookDrawerProps) {
  const { addToCart, openOverlay } = useStore()
  const panelRef = useRef<HTMLDivElement>(null)
  const lookKey = look ? look.products.join('|') : ''
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const items = useMemo(() => (look ? productsForLook(look) : []), [lookKey])
  const [sizes, setSizes] = useState<Record<string, string>>({})
  const [added, setAdded] = useState<Record<string, boolean>>({})
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  // Reset selection whenever a new look is opened; preselect one-size items.
  useEffect(() => {
    if (!open) return
    const pre: Record<string, string> = {}
    for (const p of items) if (p.sizes.length === 1 && !p.soldOut?.includes(p.sizes[0])) pre[p.id] = p.sizes[0]
    setSizes(pre)
    setAdded({})
    setErrors({})
  }, [open, items])

  // Escape + scroll lock + focus.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open || !look) return null

  const add = (p: Product) => {
    const size = sizes[p.id]
    if (!size) {
      setErrors((e) => ({ ...e, [p.id]: true }))
      return false
    }
    addToCart(p, size, 1)
    setAdded((a) => ({ ...a, [p.id]: true }))
    window.setTimeout(() => setAdded((a) => ({ ...a, [p.id]: false })), 2200)
    return true
  }

  const addAll = () => {
    const missing = items.filter((p) => !sizes[p.id])
    if (missing.length) {
      setErrors(Object.fromEntries(missing.map((p) => [p.id, true])))
      return
    }
    items.forEach(add)
  }

  const total = items.reduce((n, p) => n + p.price, 0)
  const anyAdded = Object.values(added).some(Boolean)
  const label = look.number ? `Look ${String(look.number).padStart(2, '0')}` : 'Shop the Look'

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={`Shop the look: ${look.title}`}>
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={onClose} />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="absolute top-0 right-0 bottom-0 w-full sm:w-[480px] max-w-full bg-white flex flex-col outline-none animate-slide-in-right"
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-hair shrink-0">
          <p className="micro">Shop the Look</p>
          <button onClick={onClose} aria-label="Close shop the look" className="p-2 -mr-2 hover:opacity-60">
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="flex gap-4 p-5 border-b border-hair">
            <div className="w-20 aspect-[3/4] bg-tile overflow-hidden shrink-0">
              <img src={assetUrl(look.image)} alt={look.title} className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="micro text-muted">{label}</p>
              <h2 className="text-[18px] font-normal mt-1 leading-tight">{look.title}</h2>
              {look.caption ? <p className="text-[13px] text-muted mt-2 leading-relaxed">{look.caption}</p> : null}
              <p className="micro text-muted mt-3">{items.length} {items.length === 1 ? 'Piece' : 'Pieces'}</p>
            </div>
          </div>

          <ul>
            {items.map((p) => (
              <li key={p.id} className="p-5 border-b border-hair">
                <div className="flex gap-4">
                  <Link to={`/products/${p.slug}`} onClick={onClose} className="w-24 aspect-[4/5] bg-white overflow-hidden shrink-0 block">
                    <img src={assetUrl(p.images[0])} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <Link to={`/products/${p.slug}`} onClick={onClose} className="text-[13px] font-medium leading-snug hover:underline">
                        {p.title}
                      </Link>
                      <Price eur={p.price} compareAt={p.compareAt} className="text-[13px] whitespace-nowrap" />
                    </div>
                    <p className="text-[12px] text-muted mt-1">{p.color.name}</p>

                    <fieldset className="mt-3">
                      <legend className="sr-only">Size for {p.title}</legend>
                      <div className="flex flex-wrap gap-1.5">
                        {p.sizes.map((s) => {
                          const sold = p.soldOut?.includes(s)
                          const active = sizes[p.id] === s
                          return (
                            <button
                              key={s}
                              type="button"
                              disabled={sold}
                              aria-pressed={active}
                              onClick={() => {
                                setSizes((m) => ({ ...m, [p.id]: s }))
                                setErrors((e) => ({ ...e, [p.id]: false }))
                              }}
                              className={`h-8 min-w-10 px-2 border text-[11px] transition-colors ${
                                active
                                  ? 'bg-black text-white border-black'
                                  : sold
                                    ? 'border-hair text-neutral-300 line-through'
                                    : 'border-hair hover:border-black'
                              }`}
                            >
                              {s}
                            </button>
                          )
                        })}
                      </div>
                    </fieldset>
                    {errors[p.id] ? <p className="text-[12px] text-[#B3261E] mt-2" role="alert">Please select a size</p> : null}

                    <button
                      type="button"
                      onClick={() => add(p)}
                      className={`mt-3 w-full h-10 micro border transition-colors inline-flex items-center justify-center gap-2 ${
                        added[p.id] ? 'bg-white text-black border-black' : 'bg-black text-white border-black hover:bg-neutral-800'
                      }`}
                    >
                      {added[p.id] ? (
                        <>
                          <CheckIcon width={14} height={14} /> Added
                        </>
                      ) : (
                        'Add to Bag'
                      )}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="shrink-0 border-t border-hair p-5 space-y-3">
          <div className="flex items-center justify-between text-[13px]">
            <span className="micro">Complete Look</span>
            <Price eur={total} />
          </div>
          <button type="button" onClick={addAll} className="btn-black w-full">
            Add All to Bag
          </button>
          {anyAdded ? (
            <button
              type="button"
              onClick={() => {
                onClose()
                openOverlay('cart')
              }}
              className="btn-outline w-full"
            >
              View Bag
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
