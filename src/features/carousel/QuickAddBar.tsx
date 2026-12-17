import type { ReactNode } from 'react'
import { CheckIcon } from '../../components/Icons'
import type { QuickAddStatus } from './types'

export interface QuickAddBarProps {
  sizes: string[]
  soldOut?: string[]
  onSelect: (size: string) => void
  status: QuickAddStatus
  /** Size currently being added / just added. */
  activeSize?: string | null
  productTitle: string
  /** 'hover' = desktop slide-up panel styling, 'sheet' = touch panel styling */
  variant?: 'hover' | 'sheet'
  /** Optional control rendered at the right of the label row (e.g. close button). */
  headerAction?: ReactNode
}

/**
 * Size grid used for Quick Add. Sold-out sizes are disabled, struck through
 * and announced as "sold out" to screen readers. Shows instant feedback.
 */
export default function QuickAddBar({ sizes, soldOut = [], onSelect, status, activeSize, productTitle, variant = 'hover', headerAction }: QuickAddBarProps) {
  const allOut = sizes.length > 0 && sizes.every((s) => soldOut.includes(s))
  const busy = status === 'adding'

  let label: ReactNode = 'Quick Add'
  if (allOut) label = 'Sold Out'
  else if (status === 'adding') label = 'Adding…'
  else if (status === 'added')
    label = (
      <span className="inline-flex items-center gap-1.5 text-ink">
        <CheckIcon width={12} height={12} /> Added{activeSize && activeSize !== 'OS' ? ` — Size ${activeSize}` : ''}
      </span>
    )
  else if (status === 'error') label = <span className="text-[#B3261E]">Could not add — try again</span>

  return (
    <div className={variant === 'hover' ? 'px-2 pt-2.5 pb-2.5' : 'p-2'}>
      <div className={`relative flex items-center justify-center pb-1.5 ${headerAction ? 'min-h-7 px-8' : ''}`}>
        <p className={`micro !text-[10px] text-center ${status === 'added' ? '' : 'text-muted'}`} aria-live="polite">
          {label}
        </p>
        {headerAction ? <div className="absolute right-0 top-1/2 -translate-y-1/2 pb-1.5">{headerAction}</div> : null}
      </div>
      <div
        className="grid gap-px"
        style={{ gridTemplateColumns: `repeat(${variant === 'hover' ? Math.min(sizes.length, 7) : Math.min(sizes.length, 3)}, minmax(0, 1fr))` }}
      >
        {sizes.map((s) => {
          const out = soldOut.includes(s)
          const isActive = activeSize === s && (status === 'adding' || status === 'added')
          return (
            <button
              key={s}
              type="button"
              disabled={out || busy}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onSelect(s)
              }}
              aria-label={out ? `${productTitle} size ${s} — sold out` : `Add ${productTitle} size ${s} to bag`}
              className={[
                'micro !text-[10px] !tracking-[0.06em] h-8 px-1 transition-colors duration-150',
                out
                  ? 'text-neutral-300 line-through decoration-neutral-300'
                  : isActive
                    ? 'bg-black text-white'
                    : 'text-ink hover:bg-black hover:text-white disabled:cursor-wait',
              ].join(' ')}
            >
              {isActive && status === 'added' ? <CheckIcon width={12} height={12} className="mx-auto" /> : s}
            </button>
          )
        })}
      </div>
    </div>
  )
}
