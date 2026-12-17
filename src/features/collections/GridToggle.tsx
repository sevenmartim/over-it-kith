import type { SVGProps } from 'react'
import type { GridColumns } from './filtering'

const Bars = ({ n, ...p }: { n: GridColumns } & SVGProps<SVGSVGElement>) => {
  const gap = 1.5
  const w = (19 - gap * (n - 1)) / n
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={1} {...p}>
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={2.5 + i * (w + gap)} y={3.5} width={w} height={17} />
      ))}
    </svg>
  )
}

export interface GridToggleProps {
  value: GridColumns
  onChange: (c: GridColumns) => void
  options?: GridColumns[]
  className?: string
}

/** 2 / 3 / 4 column density switcher (Kith-style bar icons). */
export default function GridToggle({ value, onChange, options = [2, 3, 4], className = '' }: GridToggleProps) {
  return (
    <div className={`flex items-center gap-1 ${className}`} role="group" aria-label="Grid density">
      {options.map((n) => (
        <button
          type="button"
          key={n}
          onClick={() => onChange(n)}
          aria-label={`${n} column grid`}
          aria-pressed={value === n}
          className={`p-1 transition-opacity ${value === n ? 'text-[#333]' : 'text-[#333] opacity-30 hover:opacity-70'}`}
        >
          <Bars n={n} />
        </button>
      ))}
    </div>
  )
}
