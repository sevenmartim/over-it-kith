import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { prefersReducedMotion, useInViewOnce } from './motion'

/* ——— Portuguese-format count-up that always ends on the exact deck string ——— */

const NUM_RE = /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g

interface Tok { text: string; num?: number; dec: number; group: boolean }

function tokenize(s: string): Tok[] {
  const out: Tok[] = []
  let last = 0
  for (const m of s.matchAll(NUM_RE)) {
    const i = m.index ?? 0
    if (i > last) out.push({ text: s.slice(last, i), dec: 0, group: false })
    const raw = m[0]
    const [int, frac] = raw.split(',')
    out.push({ text: raw, num: Number(int.replace(/\./g, '') + (frac ? `.${frac}` : '')), dec: frac ? frac.length : 0, group: raw.includes('.') })
    last = i + raw.length
  }
  if (last < s.length) out.push({ text: s.slice(last), dec: 0, group: false })
  return out
}

function fmt(n: number, dec: number, group: boolean) {
  const fixed = n.toFixed(dec)
  const [int, frac] = fixed.split('.')
  const g = group ? int.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : int
  return frac ? `${g},${frac}` : g
}

const ease = (t: number) => 1 - Math.pow(1 - t, 3)

export function Count({ value, className, duration = 1300, style }: { value: string; className?: string; duration?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInViewOnce(ref)
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? value : tokenize(value).map((t) => (t.num === undefined ? t.text : fmt(0, t.dec, t.group))).join('')))
  const fromRef = useRef<number[] | null>(null)

  useEffect(() => {
    if (!seen) return
    if (prefersReducedMotion()) {
      setShown(value)
      return
    }
    const toks = tokenize(value)
    const from = fromRef.current ?? []
    const nums = toks.filter((t) => t.num !== undefined)
    let raf = 0
    const t0 = performance.now()
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / duration)
      const e = ease(k)
      let ni = 0
      const s = toks
        .map((t) => {
          if (t.num === undefined) return t.text
          const f = from[ni++] ?? 0
          return fmt(f + (t.num - f) * e, t.dec, t.group)
        })
        .join('')
      if (k < 1) {
        setShown(s)
        raf = requestAnimationFrame(step)
      } else {
        setShown(value) // exact deck string
        fromRef.current = nums.map((t) => t.num as number)
      }
    }
    raf = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(raf)
      fromRef.current = nums.map((t) => t.num as number)
    }
  }, [seen, value, duration])

  return (
    <span ref={ref} className={`ir-count ${className ?? ''}`} data-final={value} style={style}>
      <span aria-hidden="true">{shown}</span>
      <span className="ir-sr">{value}</span>
    </span>
  )
}

/* ——— Chapter scaffolding ——— */

export type Theme = 'ink' | 'white' | 'stone' | 'deep'

export function Chapter({
  id,
  slides,
  nav,
  theme,
  num,
  label,
  children,
  className = '',
}: {
  id: string
  slides: string
  nav: string
  theme: Theme
  num?: string
  label?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} data-slides={slides} data-nav={nav} className={`ir-ch ir-t-${theme} ${className}`} aria-labelledby={label ? `${id}-label` : undefined}>
      {num ? (
        <div className="ir-wrap ir-chead">
          <span className="ir-chnum" aria-hidden="true">{num}</span>
          <p className="ir-eyebrow" id={`${id}-label`} data-reveal>
            {label}
          </p>
          <span className="ir-hair" data-reveal="line" />
        </div>
      ) : null}
      {children}
    </section>
  )
}

/** A deck slide block: slide-number kicker + headline (second clause italic, as in the deck). */
export function SlideHead({ n, kicker, title, em, after, className = '', as = 'h2' }: { n: string; kicker: string; title?: ReactNode; em?: ReactNode; after?: ReactNode; className?: string; as?: 'h2' | 'h3' }) {
  const H = as
  return (
    <header className={`ir-shead ${className}`}>
      <p className="ir-kicker" data-reveal>
        <span className="ir-kicker-n">{n}</span>
        {kicker}
      </p>
      {title || em ? (
        <H className="ir-display" data-reveal>
          {title}
          {em ? <em> {em}</em> : null}
          {after}
        </H>
      ) : null}
    </header>
  )
}

export function Ref({ n }: { n: number }) {
  return (
    <a className="ir-ref" href={`#fonte-${n}`} aria-label={`Fonte ${n}, Anexo A4`}>
      [{n}]
    </a>
  )
}

export function Badge({ children, tone = 'gold' }: { children: ReactNode; tone?: 'gold' | 'line' }) {
  return <span className={`ir-badge ir-badge--${tone}`}>{children}</span>
}

export function Note({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`ir-note ${className}`} data-reveal>
      {children}
    </p>
  )
}

export function Fold({ summary, children, id }: { summary: ReactNode; children: ReactNode; id?: string }) {
  return (
    <details className="ir-fold" id={id}>
      <summary>
        <span>{summary}</span>
        <span className="ir-fold-ic" aria-hidden="true" />
      </summary>
      <div className="ir-fold-body">{children}</div>
    </details>
  )
}

export function Star({ className = '' }: { className?: string }) {
  return (
    <svg className={`ir-star ${className}`} viewBox="-12 -12 24 24" aria-hidden="true" focusable="false">
      {[0, 30, 60, 90, 120, 150].map((a) => (
        <rect key={a} x="-1.1" y="-11" width="2.2" height="22" rx="1.1" transform={`rotate(${a})`} />
      ))}
    </svg>
  )
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(history.state, '', `#${id}`)
}
