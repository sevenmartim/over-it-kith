import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { CloseIcon } from '../../components/Icons'
import Price from '../../components/Price'
import type { Product } from '../../data/products'
import { useLockBodyScroll } from './hooks/useLockBodyScroll'
import { assetUrl } from '../../utils/assetUrl'
import { primaryImageForView, type GenderView } from '../../data/modelGender'
import './mobile.css'

export interface MobileSizeSheetProps {
  open: boolean
  product: Product
  selected?: string | null
  onSelect: (size: string) => void
  onClose: () => void
  /** Heading copy, default "Select a Size". */
  title?: string
  sizeGuideHref?: string
  /** PDP gender view (?view=mens|womens): thumbnail uses the first view-appropriate image. */
  view?: GenderView
}

/** Bottom sheet with large (48px) size tiles — thumb-reachable size picker for phones/tablets. */
export default function MobileSizeSheet({ open, product, selected, onSelect, onClose, title = 'Select a Size', sizeGuideHref = '/pages/size-guide', view }: MobileSizeSheetProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return
    panelRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const thumb = primaryImageForView(product, view)

  return (
    <div className="oi-sheet fixed inset-0 z-[66]" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={onClose} />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="oi-sheet-panel absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto overscroll-contain bg-white outline-none"
      >
        <div className="flex items-center justify-between h-14 px-4 border-b border-hair sticky top-0 bg-white">
          <p className="micro">{title}</p>
          <button onClick={onClose} aria-label="Close size selector" className="oi-tap -mr-2 h-11 w-11 flex items-center justify-center">
            <CloseIcon />
          </button>
        </div>
        <div className="flex gap-3 px-4 pt-4">
          <div className="h-[75px] w-[60px] shrink-0 bg-white overflow-hidden">
            <img src={assetUrl(thumb)} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-medium leading-snug line-clamp-2">{product.title}</p>
            <p className="text-[12px] text-muted mt-0.5">{product.color.name}</p>
            <Price eur={product.price} compareAt={product.compareAt} className="block text-[13px] mt-1" />
          </div>
        </div>
        <div className="grid grid-cols-4 gap-1.5 p-4" role="radiogroup" aria-label="Size">
          {product.sizes.map((s) => {
            const out = product.soldOut?.includes(s)
            const active = selected === s
            return (
              <button
                key={s}
                role="radio"
                aria-checked={active}
                disabled={out}
                onClick={() => onSelect(s)}
                className={`h-12 micro !text-[12px] border transition-colors ${active ? 'bg-black text-white border-black' : 'border-hair active:border-black'} ${out ? 'text-neutral-300 line-through' : ''}`}
              >
                {s}
              </button>
            )
          })}
        </div>
        <div className="flex justify-center px-4 pb-[calc(20px+env(safe-area-inset-bottom))]">
          <Link to={sizeGuideHref} onClick={onClose} className="micro !text-[10px] text-muted underline underline-offset-4 h-11 inline-flex items-center">
            Size Guide
          </Link>
        </div>
      </div>
    </div>
  )
}
