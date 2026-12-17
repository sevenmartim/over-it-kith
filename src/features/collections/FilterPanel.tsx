import { useState, type ReactNode } from 'react'
import { CheckIcon, ChevronDown } from '../../components/Icons'
import type { CollectionFilters, FacetKey, FacetOption, Facets } from './filtering'

export interface FilterPanelProps {
  facets: Facets
  filters: CollectionFilters
  onToggle: (key: FacetKey, value: string) => void
  /** Render groups collapsed except the first N (drawer UX). Defaults to all open. */
  openGroups?: number
}

function Group({ title, count, defaultOpen, children }: { title: string; count: number; defaultOpen: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-hair">
      <button
        type="button"
        className="w-full flex items-center justify-between py-[14px] text-[10px] leading-[15px] font-bold uppercase tracking-[0.1em] text-[#333]"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>
          {title}
          {count ? <span className="ml-1.5 font-light">({count})</span> : null}
        </span>
        <ChevronDown width={12} height={12} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? <div className="pb-4">{children}</div> : null}
    </div>
  )
}

function CheckList({ options, selected, onToggle }: { options: FacetOption[]; selected: string[]; onToggle: (v: string) => void }) {
  return (
    <ul className="space-y-2">
      {options.map((o) => {
        const on = selected.includes(o.value)
        const disabled = !on && o.count === 0
        return (
          <li key={o.value}>
            <button
              type="button"
              disabled={disabled}
              aria-pressed={on}
              onClick={() => onToggle(o.value)}
              className={`flex w-full items-center gap-2.5 text-[12px] leading-[15px] font-light tracking-[0.05em] text-left ${disabled ? 'text-[#C4C4C4]' : 'text-[#333] hover:opacity-70'}`}
            >
              <span className={`h-3 w-3 shrink-0 border flex items-center justify-center ${on ? 'bg-[#333] border-[#333] text-white' : disabled ? 'border-[#E5E5E5]' : 'border-[#D9D9D9]'}`}>
                {on ? <CheckIcon width={9} height={9} strokeWidth={2.5} /> : null}
              </span>
              <span className={`flex-1 ${on ? 'font-medium' : ''}`}>{o.label}</span>
              <span className="text-[10px] text-[#9B9B9B]">{o.count}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

/** Faceted filter list shared by the desktop sidebar and the mobile drawer. */
export default function FilterPanel({ facets, filters, onToggle, openGroups = 99 }: FilterPanelProps) {
  let idx = 0
  const open = () => idx++ < openGroups

  return (
    <div>
      {facets.categories.length > 1 ? (
        <Group title="Category" count={filters.categories.length} defaultOpen={open()}>
          <CheckList options={facets.categories} selected={filters.categories} onToggle={(v) => onToggle('categories', v)} />
        </Group>
      ) : null}

      <Group title="Size" count={filters.sizes.length} defaultOpen={open()}>
        <div className="grid grid-cols-4 gap-1">
          {facets.sizes.map((s) => {
            const on = filters.sizes.includes(s.value)
            const disabled = !on && s.count === 0
            return (
              <button
                type="button"
                key={s.value}
                disabled={disabled}
                aria-pressed={on}
                aria-label={`Size ${s.label}`}
                onClick={() => onToggle('sizes', s.value)}
                className={`h-8 text-[11px] uppercase tracking-[0.05em] border transition-colors ${
                  on
                    ? 'border-[#333] text-[#333] font-medium'
                    : disabled
                      ? 'border-[#EDEDED] text-[#C4C4C4] line-through font-light'
                      : 'border-[#D9D9D9] text-[#333] font-light hover:border-[#333]'
                }`}
              >
                {s.label}
              </button>
            )
          })}
        </div>
      </Group>

      <Group title="Color" count={filters.colors.length} defaultOpen={open()}>
        <div className="grid grid-cols-2 gap-y-2.5 gap-x-2">
          {facets.colors.map((c) => {
            const on = filters.colors.includes(c.value)
            const disabled = !on && c.count === 0
            return (
              <button
                type="button"
                key={c.value}
                disabled={disabled}
                aria-pressed={on}
                onClick={() => onToggle('colors', c.value)}
                className={`flex items-center gap-2 text-[12px] leading-[15px] font-light tracking-[0.05em] text-[#333] text-left ${disabled ? 'opacity-30' : 'hover:opacity-70'}`}
              >
                <span
                  className={`h-3.5 w-3.5 shrink-0 rounded-full border ${on ? 'ring-1 ring-[#333] ring-offset-2 border-[#333]' : 'border-[#D9D9D9]'}`}
                  style={{ background: c.swatch }}
                />
                <span className="truncate">{c.label}</span>
              </button>
            )
          })}
        </div>
      </Group>

      <Group title="Price" count={filters.prices.length} defaultOpen={open()}>
        <CheckList options={facets.prices} selected={filters.prices} onToggle={(v) => onToggle('prices', v)} />
      </Group>

      <Group title="Availability" count={filters.availability.length} defaultOpen={open()}>
        <CheckList options={facets.availability} selected={filters.availability} onToggle={(v) => onToggle('availability', v)} />
      </Group>
    </div>
  )
}
