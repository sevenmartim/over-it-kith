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
      <button type="button" className="w-full flex items-center justify-between py-4 micro" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>
          {title}
          {count ? <span className="ml-1.5 text-muted">({count})</span> : null}
        </span>
        <ChevronDown className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? <div className="pb-5">{children}</div> : null}
    </div>
  )
}

function CheckList({ options, selected, onToggle }: { options: FacetOption[]; selected: string[]; onToggle: (v: string) => void }) {
  return (
    <ul className="space-y-2.5">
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
              className={`flex w-full items-center gap-3 text-[13px] text-left ${disabled ? 'text-neutral-300' : 'hover:opacity-70'}`}
            >
              <span className={`h-4 w-4 shrink-0 border flex items-center justify-center ${on ? 'bg-black border-black text-white' : disabled ? 'border-neutral-200' : 'border-neutral-400'}`}>
                {on ? <CheckIcon width={11} height={11} strokeWidth={2.5} /> : null}
              </span>
              <span className="flex-1">{o.label}</span>
              <span className={`text-[11px] ${disabled ? '' : 'text-muted'}`}>{o.count}</span>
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
        <div className="grid grid-cols-4 gap-1.5">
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
                className={`h-9 micro !text-[10px] border transition-colors ${
                  on ? 'bg-black text-white border-black' : disabled ? 'border-hair text-neutral-300 line-through' : 'border-hair hover:border-black'
                }`}
              >
                {s.label}
              </button>
            )
          })}
        </div>
      </Group>

      <Group title="Color" count={filters.colors.length} defaultOpen={open()}>
        <div className="grid grid-cols-2 gap-y-3 gap-x-2">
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
                className={`flex items-center gap-2.5 text-[12px] text-left ${disabled ? 'opacity-30' : 'hover:opacity-70'}`}
              >
                <span
                  className={`h-4 w-4 shrink-0 border ${on ? 'ring-1 ring-black ring-offset-2 border-black' : 'border-neutral-300'}`}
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
