import type { CSSProperties } from 'react'
import { tokens, kithMeasured, type TypeRole } from './tokens'

export interface TokenSpecimenProps {
  /** Show the exact kith.com colour values next to the OVER IT palette. Default true. */
  showKithReference?: boolean
  className?: string
}

const roleStyle = (role: TypeRole, desktop: boolean): CSSProperties => {
  const t = tokens.type[role]
  const size = Array.isArray(t.size) ? t.size[desktop ? 1 : 0] : t.size
  return {
    fontFamily: tokens.font[t.family],
    fontSize: size,
    fontWeight: t.weight,
    letterSpacing: t.tracking,
    lineHeight: t.leading,
    textTransform: 'uppercase' in t && t.uppercase ? 'uppercase' : undefined,
  }
}

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div>
      <div className="aspect-square border border-hair" style={{ background: value }} />
      <p className="micro mt-2">{name}</p>
      <p className="text-[11px] text-muted">{value}</p>
    </div>
  )
}

/**
 * Visual reference sheet for the Kith-aligned tokens (Session 02).
 * Uses no images. Mount it on a dev-only route such as /dev/tokens.
 */
export default function TokenSpecimen({ showKithReference = true, className = '' }: TokenSpecimenProps) {
  const roles = Object.keys(tokens.type) as TypeRole[]
  const gutter = { paddingInline: tokens.layout.gutter.mobile }
  return (
    <div className={`bg-white text-ink ${className}`}>
      <header className="border-b border-hair py-6" style={gutter}>
        <p className="micro text-muted">Session 02 · Kith audit</p>
        <h1 style={roleStyle('h1', true)} className="mt-2">
          OVER IT design tokens
        </h1>
      </header>

      <section className="py-10 border-b border-hair" style={gutter} aria-label="Colour">
        <h2 className="micro mb-6">Colour: OVER IT</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-[18px]">
          {Object.entries(tokens.color).map(([k, v]) => (
            <Swatch key={k} name={k} value={v} />
          ))}
        </div>
        {showKithReference ? (
          <>
            <h2 className="micro mt-10 mb-6 text-muted">Colour: kith.com (measured)</h2>
            <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-[18px]">
              {Object.entries(kithMeasured.colors).map(([k, v]) => (
                <Swatch key={k} name={k} value={v} />
              ))}
            </div>
          </>
        ) : null}
      </section>

      <section className="py-10 border-b border-hair" style={gutter} aria-label="Type roles">
        <h2 className="micro mb-6">Type roles (mobile / ≥768)</h2>
        <ul className="divide-y divide-hair">
          {roles.map((r) => (
            <li key={r} className="grid grid-cols-1 md:grid-cols-[160px_1fr_1fr] gap-3 py-4 items-baseline">
              <span className="micro text-muted">{r}</span>
              <span style={roleStyle(r, false)}>Over It Heavyweight Hoodie</span>
              <span style={roleStyle(r, true)} className="hidden md:block">
                Over It Heavyweight Hoodie
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-10 border-b border-hair" style={gutter} aria-label="Spacing">
        <h2 className="micro mb-6">Spacing scale</h2>
        <ul className="space-y-3">
          {Object.entries(tokens.space).map(([k, v]) => (
            <li key={k} className="flex items-center gap-4">
              <span className="micro w-12">{k}</span>
              <span className="block h-3 bg-ink" style={{ width: v }} />
              <span className="text-[11px] text-muted">{v}px</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-10" style={gutter} aria-label="Buttons">
        <h2 className="micro mb-6">Button (Kith .btn spec)</h2>
        <div className="flex flex-wrap gap-[18px]">
          {(['outline', 'solid'] as const).map((variant) => (
            <button
              key={variant}
              type="button"
              style={{
                minWidth: tokens.button.minWidth,
                padding: `${tokens.button.paddingY}px ${tokens.button.paddingX}px`,
                fontSize: tokens.button.fontSize,
                fontWeight: tokens.button.fontWeight,
                letterSpacing: tokens.button.tracking,
                borderWidth: tokens.button.borderWidth,
                transition: tokens.button.transition,
              }}
              className={`uppercase border-solid border-ink ${
                variant === 'solid' ? 'bg-ink text-white hover:bg-white hover:text-ink' : 'bg-white text-ink hover:bg-ink hover:text-white'
              }`}
            >
              Shop now
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
