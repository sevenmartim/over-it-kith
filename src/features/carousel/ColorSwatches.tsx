import type { ProductColor } from '../../data/products'

export interface ColorSwatchesProps {
  colors: ProductColor[]
  /** Name of the active color. */
  active: string
  onSelect?: (color: ProductColor) => void
  /** Colors returning false render as non-interactive chips. Default: all selectable. */
  selectable?: (color: ProductColor) => boolean
  /** Max swatches before collapsing into a "+N" counter. Default 5. */
  max?: number
  /** Used in aria labels. */
  productTitle?: string
  className?: string
}

const isLight = (hex: string) => {
  if (!hex.startsWith('#') || hex.length !== 7) return false
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return 0.299 * r + 0.587 * g + 0.114 * b > 225
}

/** Small square Kith-style color chips. Gradients (multi/floral) are supported. */
export default function ColorSwatches({ colors, active, onSelect, max = 5, selectable = () => true, productTitle = '', className = '' }: ColorSwatchesProps) {
  if (colors.length < 2) return null
  const shown = colors.slice(0, max)
  const extra = colors.length - shown.length
  return (
    <div role="group" aria-label={`${productTitle} colors`} className={`flex items-center gap-1.5 ${className}`}>
      {shown.map((c) => {
        const selected = c.name === active
        const chip = (
          <span
            className={`absolute inset-0 ${isLight(c.hex) ? 'border border-hair' : ''}`}
            style={{ background: c.hex }}
          />
        )
        if (!onSelect || !selectable(c))
          return (
            <span key={c.name} title={c.name} aria-label={c.name} role="img" className={`relative h-[14px] w-[14px] ${selected ? 'shadow-[0_0_0_1px_#fff,0_0_0_2px_#000]' : ''}`}>
              {chip}
            </span>
          )
        return (
          <button
            key={c.name}
            type="button"
                        aria-pressed={selected}
            aria-label={c.name}
            title={c.name}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onSelect?.(c)
            }}
            className={`relative h-[14px] w-[14px] p-0 transition-shadow ${
              selected ? 'shadow-[0_0_0_1px_#fff,0_0_0_2px_#000]' : 'hover:shadow-[0_0_0_1px_#fff,0_0_0_2px_#666]'
            }`}
          >
            {chip}
          </button>
        )
      })}
      {extra > 0 ? <span className="text-[11px] text-muted ml-0.5">+{extra}</span> : null}
    </div>
  )
}
