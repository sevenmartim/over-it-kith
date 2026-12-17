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

/** Small round Kith-style colour swatches (18px mobile / 22px desktop, 1px ring). Gradients (multi/floral) are supported. */
export default function ColorSwatches({ colors, active, onSelect, max = 5, selectable = () => true, productTitle = '', className = '' }: ColorSwatchesProps) {
  if (colors.length < 2) return null
  const shown = colors.slice(0, max)
  const extra = colors.length - shown.length
  return (
    <div role="group" aria-label={`${productTitle} colors`} className={`flex items-center gap-2 ${className}`}>
      {shown.map((c) => {
        const selected = c.name === active
        const chip = (
          <span
            className={`absolute inset-[3px] rounded-full ${isLight(c.hex) ? 'border border-[#D9D9D9]' : ''}`}
            style={{ background: c.hex }}
          />
        )
        const ring = `relative h-[18px] w-[18px] md:h-[22px] md:w-[22px] rounded-full border p-0 transition-colors ${
          selected ? 'border-[#333]' : 'border-[#D9D9D9]'
        }`
        if (!onSelect || !selectable(c))
          return (
            <span key={c.name} title={c.name} aria-label={c.name} role="img" className={ring}>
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
            className={`${ring} ${selected ? '' : 'hover:border-[#333]'}`}
          >
            {chip}
          </button>
        )
      })}
      {extra > 0 ? <span className="text-[10px] md:text-[12px] font-light text-[#333] ml-0.5">+{extra}</span> : null}
    </div>
  )
}
