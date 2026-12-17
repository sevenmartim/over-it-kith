import { useId, useState } from 'react'

export interface FaqItem {
  q: string
  a: string[]
}
export interface FaqGroup {
  title: string
  items: FaqItem[]
}

export interface FaqAccordionProps {
  /** Either flat items or grouped sections. */
  items?: FaqItem[]
  groups?: FaqGroup[]
  /** Allow several panels open at once (default true). */
  multiple?: boolean
  /** Keys (`groupIndex-itemIndex`) open on first render. */
  defaultOpen?: string[]
  className?: string
}

/** Hairline-separated accordion with +/− toggles, Kith help-centre style. */
export default function FaqAccordion({ items, groups, multiple = true, defaultOpen = [], className = '' }: FaqAccordionProps) {
  const baseId = useId()
  const [open, setOpen] = useState<Set<string>>(() => new Set(defaultOpen))
  const all: FaqGroup[] = groups ?? [{ title: '', items: items ?? [] }]

  const toggle = (key: string) =>
    setOpen((prev) => {
      const next = new Set(multiple ? prev : [])
      if (prev.has(key)) next.delete(key)
      else next.add(key)
      return next
    })

  return (
    <div className={`space-y-12 ${className}`}>
      {all.map((g, gi) => (
        <section key={g.title || gi} aria-label={g.title || 'Frequently asked questions'}>
          {g.title ? <h2 className="micro font-semibold mb-4">{g.title}</h2> : null}
          <ul className="border-t border-hair">
            {g.items.map((it, ii) => {
              const key = `${gi}-${ii}`
              const isOpen = open.has(key)
              const panelId = `${baseId}-panel-${key}`
              const btnId = `${baseId}-btn-${key}`
              return (
                <li key={it.q} className="border-b border-hair">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(key)}
                      className="w-full flex items-center justify-between gap-6 py-5 text-left text-[14px] font-medium hover:text-muted transition-colors"
                    >
                      <span>{it.q}</span>
                      <span className="relative w-3 h-3 shrink-0" aria-hidden>
                        <span className="absolute left-0 top-1/2 w-3 h-px bg-current" />
                        <span className={`absolute left-1/2 top-0 h-3 w-px bg-current transition-transform duration-200 ${isOpen ? 'scale-y-0' : ''}`} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <div className="pb-6 pr-8 space-y-3">
                        {it.a.map((p) => <p key={p} className="text-[13px] leading-relaxed text-muted">{p}</p>)}
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
