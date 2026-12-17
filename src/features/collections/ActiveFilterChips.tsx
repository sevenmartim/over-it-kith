import { CloseIcon } from '../../components/Icons'
import type { CollectionFilters, FacetKey, Facets } from './filtering'

export interface ActiveFilterChipsProps {
  filters: CollectionFilters
  facets: Facets
  onRemove: (key: FacetKey, value: string) => void
  onClearAll: () => void
  className?: string
}

const PREFIX: Partial<Record<FacetKey, string>> = { sizes: 'Size ' }

/** Removable pills for every active filter value + "Clear All". Renders nothing when no filters are active. */
export default function ActiveFilterChips({ filters, facets, onRemove, onClearAll, className = '' }: ActiveFilterChipsProps) {
  const chips = (Object.keys(filters) as FacetKey[]).flatMap((k) =>
    (filters[k] as string[]).map((v) => {
      const opt = (facets[k] as { value: string; label: string; swatch?: string }[]).find((o) => o.value === v)
      return { k, v, label: `${PREFIX[k] ?? ''}${opt?.label ?? v}`, swatch: opt?.swatch }
    }),
  )
  if (!chips.length) return null

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`} aria-label="Active filters">
      {chips.map((c) => (
        <button
          type="button"
          key={`${c.k}-${c.v}`}
          onClick={() => onRemove(c.k, c.v)}
          aria-label={`Remove filter ${c.label}`}
          className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#333] flex items-center gap-2 border border-hair bg-white px-2.5 h-7 hover:border-[#333] transition-colors"
        >
          {c.swatch ? <span className="h-2.5 w-2.5 rounded-full border border-hair" style={{ background: c.swatch }} /> : null}
          {c.label}
          <CloseIcon width={10} height={10} />
        </button>
      ))}
      <button type="button" onClick={onClearAll} className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#333] underline underline-offset-4 px-2 h-7 hover:opacity-60">
        Clear All
      </button>
    </div>
  )
}
