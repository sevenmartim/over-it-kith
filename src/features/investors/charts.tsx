import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent } from 'react'
import './charts.css'

/*
 * OVER IT /investors — interactive editorial visuals.
 * Pure SVG/CSS/React. Every label and figure is copied verbatim from the Seed pitch brief
 * (over-it-brand-assets/investors/BRIEF.md). Bar lengths / arc sizes are proportional to those
 * figures; no derived numbers are printed.
 */

/* ——— hooks & helpers ——— */

function useMedia(query: string) {
  const get = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(query).matches
  const [match, setMatch] = useState(get)
  useEffect(() => {
    if (!window.matchMedia) return
    const mq = window.matchMedia(query)
    const f = () => setMatch(mq.matches)
    f()
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [query])
  return match
}

const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')

/** Flips to true once the element has scrolled into view (drives the draw-in transitions). */
function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen, threshold])
  return [ref, seen] as const
}

/** Roving arrow-key navigation inside a [role=tablist]. */
function tabKeys(e: KeyboardEvent<HTMLElement>, i: number, n: number, set: (j: number) => void) {
  let j = -1
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % n
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + n) % n
  else if (e.key === 'Home') j = 0
  else if (e.key === 'End') j = n - 1
  if (j < 0) return
  e.preventDefault()
  set(j)
  const tabs = e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]')
  tabs?.[j]?.focus()
}

/** Inline style carrying a 0–1 scale factor for CSS-driven bar growth. */
const k = (v: number, extra?: CSSProperties): CSSProperties => ({ ['--k' as string]: Math.max(0, Math.min(1, v)), ...extra })

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

/* ═════════════════ 1 · ENGINE FLYWHEEL (s9) ═════════════════ */

const STEPS = [
  { n: '01', t: 'O criador', d: 'Pessoa, história, comunidade' },
  { n: '02', t: 'A ideia', d: 'Conceito criativo, cocriado' },
  { n: '03', t: 'O produto', d: 'Prototipagem e fabrico' },
  { n: '04', t: 'O documentário', d: 'Um filme sobre o processo criativo' },
  { n: '05', t: 'O lançamento', d: 'Mobilização orgânica da comunidade' },
  { n: '→', t: 'O catálogo', d: 'Continua a receber novas audiências' },
]

const FW_R = 34
const fwAng = (i: number) => -90 + i * 60
const polar = (deg: number, r: number, c = 50) => {
  const a = (deg * Math.PI) / 180
  return [c + r * Math.cos(a), c + r * Math.sin(a)] as const
}
const arcPath = (a1: number, a2: number, r: number) => {
  const [x1, y1] = polar(a1, r)
  const [x2, y2] = polar(a2, r)
  return `M${x1.toFixed(3)} ${y1.toFixed(3)} A${r} ${r} 0 0 1 ${x2.toFixed(3)} ${y2.toFixed(3)}`
}

export function EngineFlywheel() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const [ref, seen] = useInView<HTMLDivElement>(0.25)
  const s = STEPS[active]
  const n = STEPS.length
  const GAP = 13

  return (
    <div ref={ref} className={cx('ir-viz ir-fw', seen && 'is-in')}>
      <div className="ir-fw-stage">
        <svg className="ir-fw-svg" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <marker id="ir-fw-h" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="2.6" markerHeight="2.6" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M1 1.5 L8 5 L1 8.5" fill="none" stroke="#b9b4ac" strokeWidth="1.4" />
            </marker>
            <marker id="ir-fw-h-on" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3" markerHeight="3" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M1 1.5 L8 5 L1 8.5" fill="none" stroke="#111" strokeWidth="1.6" />
            </marker>
            <marker id="ir-fw-h-loop" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3" markerHeight="3" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M1 1.5 L8 5 L1 8.5" fill="none" stroke="#8a7a66" strokeWidth="1.6" />
            </marker>
            <radialGradient id="ir-fw-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f5f5f3" stopOpacity="1" />
              <stop offset="100%" stopColor="#f5f5f3" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="50" cy="50" r="27" fill="url(#ir-fw-glow)" />
          {/* outer graduated ring */}
          <circle className="ir-fw-hair" cx="50" cy="50" r="41" />
          {Array.from({ length: 72 }, (_, i) => {
            const deg = i * 5 - 90
            const major = i % 12 === 6
            const [x1, y1] = polar(deg, 41)
            const [x2, y2] = polar(deg, major ? 38.4 : 39.6)
            return <line key={i} className={major ? 'ir-fw-tick ir-fw-tick--maj' : 'ir-fw-tick'} x1={x1} y1={y1} x2={x2} y2={y2} />
          })}
          {/* inner orbit */}
          <circle className="ir-fw-orbit" cx="50" cy="50" r="22" />

          {/* flow arcs between steps */}
          {STEPS.map((_, i) => {
            const loop = i === n - 1
            const on = (i + 1) % n === active
            return (
              <path
                key={i}
                className={cx('ir-fw-arc', loop && 'ir-fw-arc--loop', on && 'is-on')}
                d={arcPath(fwAng(i) + GAP, fwAng(i + 1) - GAP, FW_R)}
                markerEnd={`url(#${on ? 'ir-fw-h-on' : loop ? 'ir-fw-h-loop' : 'ir-fw-h'})`}
              />
            )
          })}

          {/* spoke to the active node */}
          {(() => {
            const [x1, y1] = polar(fwAng(active), 22)
            const [x2, y2] = polar(fwAng(active), FW_R - 6.5)
            return <line className="ir-fw-spoke" x1={x1} y1={y1} x2={x2} y2={y2} />
          })()}

          {seen && !reduced ? (
            <circle r="0.85" className="ir-fw-comet">
              <animateMotion dur="16s" repeatCount="indefinite" path={`M50 ${50 - FW_R} A${FW_R} ${FW_R} 0 1 1 50 ${50 + FW_R} A${FW_R} ${FW_R} 0 1 1 50 ${50 - FW_R}`} />
            </circle>
          ) : null}
        </svg>

        {/* outer labels (≥640px) */}
        <div className="ir-fw-labels" aria-hidden="true">
          {STEPS.map((st, i) => {
            const [x, y] = polar(fwAng(i), 46.5)
            return (
              <span
                key={st.t}
                className={cx('ir-fw-lab', i === active && 'is-on')}
                style={{ left: `${x}%`, top: `${y}%` }}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                {st.t}
              </span>
            )
          })}
        </div>

        <div className="ir-fw-nodes" role="tablist" aria-label="Os seis passos do motor de comércio criativo">
          {STEPS.map((st, i) => {
            const [x, y] = polar(fwAng(i), FW_R)
            const on = i === active
            return (
              <button
                key={st.t}
                type="button"
                role="tab"
                id={`ir-fw-tab-${i}`}
                aria-selected={on}
                aria-controls="ir-fw-panel"
                tabIndex={on ? 0 : -1}
                className={cx('ir-fw-node', on && 'is-on', i === n - 1 && 'ir-fw-node--loop')}
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onKeyDown={(e) => tabKeys(e, i, n, setActive)}
              >
                <span className="ir-serif" aria-hidden="true">{st.n}</span>
                <span className="ir-sr">{st.n !== '→' ? `${st.n} ` : ''}{st.t}</span>
              </button>
            )
          })}
        </div>

        <div className="ir-fw-center" aria-hidden="true">
          <span key={`n${active}`} className="ir-fw-center-n ir-serif ir-swap">{s.n}</span>
          <span key={`t${active}`} className="ir-fw-center-t ir-serif ir-swap">{s.t}</span>
        </div>
      </div>

      <div className="ir-fw-card" role="tabpanel" id="ir-fw-panel" aria-labelledby={`ir-fw-tab-${active}`} aria-live="polite">
        <div className="ir-fw-prog" aria-hidden="true">
          {STEPS.map((st, i) => (
            <i key={st.t} className={cx(i <= active && 'is-done', i === active && 'is-on')} />
          ))}
        </div>
        <div key={active} className="ir-swap">
          <span className="ir-fw-card-n ir-serif">{s.n}</span>
          <p className="ir-fw-card-t ir-serif">{s.t}</p>
          <p className="ir-fw-card-d">{s.d}</p>
        </div>
        <p className={cx('ir-fw-loop', active === n - 1 && 'is-on')}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M15.5 6.5 A6.5 6.5 0 1 0 16.4 12" fill="none" stroke="currentColor" strokeWidth="1.3" />
            <path d="M12.6 6.4 L15.8 6.6 L15.9 3.3" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          Cada lançamento alimenta o catálogo.
        </p>
        <div className="ir-fw-nav">
          <button type="button" className="ir-icon-btn" aria-label="Passo anterior" onClick={() => setActive((active - 1 + n) % n)}>
            ←
          </button>
          <button type="button" className="ir-icon-btn" aria-label="Passo seguinte" onClick={() => setActive((active + 1) % n)}>
            →
          </button>
        </div>
      </div>
    </div>
  )
}

/* ═════════════════ 2 · CREATOR TIERS (s15 × s21) ═════════════════ */

const TIER_DATA = [
  { t: 'Estrelas', p: '12,5%', share: 12.5, n: '13', d: 'Grande alcance, trazem atenção e tráfego.', u: '2.000', rev: 1221000, revD: '1.221.000 €' },
  { t: 'Ícones culturais', p: '25%', share: 25, n: '26', d: 'Definiram uma geração: significado e legado.', u: '800', rev: 1033500, revD: '1.033.500 €' },
  { t: 'Líderes de nicho', p: '62,5%', share: 62.5, n: '65', d: 'Referências numa comunidade especializada: fidelidade.', u: '400', rev: 1341500, revD: '1.341.500 €' },
]
const TIER_MAX_SHARE = 62.5
const TIER_MAX_REV = 1341500

export function CreatorTiers() {
  const [active, setActive] = useState(0)
  const [ref, seen] = useInView<HTMLDivElement>(0.2)
  const t = TIER_DATA[active]
  const n = TIER_DATA.length

  return (
    <div ref={ref} className={cx('ir-viz ir-tiers', seen && 'is-in')}>
      <div className="ir-tiers-head" aria-hidden="true">
        <span className="ir-label">Nível</span>
        <span className="ir-label">Colaborações · parte das 104</span>
        <span className="ir-label">Potencial do 1.º ano</span>
      </div>
      <div className="ir-tiers-rows" role="tablist" aria-orientation="vertical" aria-label="Três níveis da rede de criadores">
        {TIER_DATA.map((r, i) => {
          const on = i === active
          return (
            <button
              key={r.t}
              type="button"
              role="tab"
              id={`ir-tier-tab-${i}`}
              aria-selected={on}
              aria-controls="ir-tier-panel"
              tabIndex={on ? 0 : -1}
              className={cx('ir-tier', on && 'is-on')}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => tabKeys(e, i, n, setActive)}
            >
              <span className="ir-tier-name">
                <span className="ir-tier-t ir-serif">{r.t}</span>
                <span className="ir-tier-p">{r.p}</span>
                <span className="ir-tier-d">{r.d}</span>
              </span>
              <span className="ir-tier-col">
                <span className="ir-tier-k">Colaborações</span>
                <span className="ir-tier-pyr">
                  <span className="ir-tier-band" style={k(r.share / TIER_MAX_SHARE, { width: `${(r.share / TIER_MAX_SHARE) * 100}%` })}>
                    <span className="ir-serif">{r.n}</span>
                  </span>
                </span>
              </span>
              <span className="ir-tier-col">
                <span className="ir-tier-k">Potencial do 1.º ano</span>
                <span className="ir-tier-rev">
                  <span className="ir-tier-revv ir-serif">{r.revD}</span>
                  <span className="ir-tier-revbar">
                    <i style={k(r.rev / TIER_MAX_REV)} />
                  </span>
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="ir-tier-panel" role="tabpanel" id="ir-tier-panel" aria-labelledby={`ir-tier-tab-${active}`}>
        <div key={active} className="ir-swap ir-tier-panel-in">
          <div>
            <p className="ir-label">Breakout · {t.p} das colaborações</p>
            <p className="ir-tier-panel-t ir-serif">{t.t}</p>
          </div>
          <dl className="ir-tier-stats">
            <div>
              <dt>Unidades / parceria</dt>
              <dd className="ir-serif">{t.u}</dd>
            </div>
            <div>
              <dt>Parcerias</dt>
              <dd className="ir-serif">{t.n}</dd>
            </div>
            <div>
              <dt>Potencial</dt>
              <dd className="ir-serif">{t.revD}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="ir-tiers-sum">
        <p className="ir-serif ir-tiers-eq">
          13 <span>+</span> 26 <span>+</span> 65 <span>=</span> 104 <small>colaborações</small>
        </p>
        <p className="ir-serif ir-tiers-eq">
          3.596.000 € <small>potencial do primeiro ano nos três níveis</small>
        </p>
      </div>
      <p className="ir-note" style={{ marginTop: 12 }}>
        5× o volume de um lançamento de nicho com uma colaboração de estrela (2.000 ÷ 400). Larguras proporcionais ao número de colaborações e ao potencial em euros.
      </p>
    </div>
  )
}

/* ═════════════════ 3 · YEAR-1 SCENARIO EXPLORER (s23) ═════════════════ */

const SCN = [
  { s: 'Adverso', sup: '¹', v: 2.99, rev: '2,99 M€', e: 0.459, ebitda: '459 mil €', m: '15,3%', note: 'Menos 50% de volume comercial' },
  { s: 'Base', sup: '', v: 5.98, rev: '5,98 M€', e: 1.27, ebitda: '1,27 M€', m: '21,2%', note: 'Cenário base' },
  { s: 'Aceleração', sup: '', v: 11.96, rev: '11,96 M€', e: 2.88, ebitda: '2,88 M€', m: '24,1%', note: '2× o volume base' },
  { s: 'Excecional', sup: '', v: 14.95, rev: '14,95 M€', e: 3.64, ebitda: '3,64 M€', m: '24,4%', note: '2,5× o volume base' },
]
const SCN_MAX = 14.95

export function ScenarioExplorer() {
  const [active, setActive] = useState(1)
  const [ref, seen] = useInView<HTMLDivElement>(0.2)
  const s = SCN[active]
  const n = SCN.length

  return (
    <div ref={ref} className={cx('ir-viz ir-scn', seen && 'is-in')}>
      <div className="ir-pills" role="tablist" aria-label="Cenários do primeiro ano">
        {SCN.map((r, i) => {
          const on = i === active
          return (
            <button
              key={r.s}
              type="button"
              role="tab"
              id={`ir-scn-tab-${i}`}
              aria-selected={on}
              aria-controls="ir-scn-panel"
              tabIndex={on ? 0 : -1}
              className={cx('ir-pill', on && 'is-on')}
              onClick={() => setActive(i)}
              onKeyDown={(e) => tabKeys(e, i, n, setActive)}
            >
              {r.s}
              {r.sup}
            </button>
          )
        })}
      </div>

      <div className="ir-scn-panel" role="tabpanel" id="ir-scn-panel" aria-labelledby={`ir-scn-tab-${active}`} aria-live="polite">
        <div className="ir-scn-kpis">
          <div className="ir-scn-kpi ir-scn-kpi--lead">
            <p className="ir-label">Faturação · 1.º ano</p>
            <span key={`r${active}`} className="ir-serif ir-swap">{s.rev}</span>
            <small>
              {s.s}
              {s.sup} · {s.note}
            </small>
          </div>
          <div className="ir-scn-kpi">
            <p className="ir-label">Margem de contribuição</p>
            <span className="ir-serif">30,4%</span>
            <small>nos quatro cenários</small>
          </div>
          <div className="ir-scn-kpi">
            <p className="ir-label">EBITDA</p>
            <span key={`e${active}`} className="ir-serif ir-swap">{s.ebitda}</span>
            <small>simulação antes de impostos</small>
          </div>
          <div className="ir-scn-kpi">
            <p className="ir-label">Margem EBITDA</p>
            <span key={`m${active}`} className="ir-serif ir-swap">{s.m}</span>
            <small>
              EBITDA {s.ebitda} ({s.m})
            </small>
          </div>
        </div>
      </div>

      <div className="ir-scn-chart" role="group" aria-label="Comparação dos quatro cenários: faturação e EBITDA">
        <div className="ir-scn-legend" aria-hidden="true">
          <span><i className="ir-sw ir-sw--rev" />Faturação</span>
          <span><i className="ir-sw ir-sw--ebitda" />EBITDA</span>
          <span className="ir-muted">Mesma escala em euros</span>
        </div>
        {SCN.map((r, i) => {
          const on = i === active
          return (
            <button
              key={r.s}
              type="button"
              aria-pressed={on}
              className={cx('ir-scn-row', on && 'is-on')}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <span className="ir-scn-row-name">
                {r.s}
                {r.sup}
              </span>
              <span className="ir-scn-bars">
                <svg viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true">
                  <rect className="ir-scn-track" x="0" y="0" width="100" height="12" />
                  <rect className="ir-scn-rev" x="0" y="0" width="100" height="12" style={k(r.v / SCN_MAX)} />
                  <rect className="ir-scn-eb" x="0" y="16" width="100" height="6" style={k(r.e / SCN_MAX)} />
                </svg>
              </span>
              <span className="ir-scn-row-v">
                <b className="ir-serif">{r.rev}</b>
                <span>EBITDA {r.ebitda} ({r.m})</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ═════════════════ 4 · FIVE-YEAR CURVE (s27) ═════════════════ */

const FY = [
  { y: 'Ano 1', c: '104', v: 5.98, d: '5,98 M€' },
  { y: 'Ano 2', c: '208', v: 11.96, d: '11,96 M€' },
  { y: 'Ano 3', c: '416', v: 23.91, d: '23,91 M€' },
  { y: 'Ano 4', c: '832', v: 47.83, d: '47,83 M€' },
  { y: 'Ano 5', c: '1.664', v: 95.65, d: '95,65 M€' },
]
const FY_X = (i: number) => 10 + i * 20
const FY_Y = (v: number) => 94 - (v / 100) * 84
const FY_BASE = 94

/** Monotone cubic (Fritsch–Carlson) path — smooth, never overshoots the data. */
function monotone(pts: (readonly [number, number])[]) {
  const n = pts.length
  const dx: number[] = []
  const m: number[] = []
  for (let i = 0; i < n - 1; i++) {
    dx.push(pts[i + 1][0] - pts[i][0])
    m.push((pts[i + 1][1] - pts[i][1]) / dx[i])
  }
  const t: number[] = pts.map((_, i) => (i === 0 ? m[0] : i === n - 1 ? m[n - 2] : m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2))
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) {
      t[i] = 0
      t[i + 1] = 0
      continue
    }
    const a = t[i] / m[i]
    const b = t[i + 1] / m[i]
    const s = a * a + b * b
    if (s > 9) {
      const tau = 3 / Math.sqrt(s)
      t[i] = tau * a * m[i]
      t[i + 1] = tau * b * m[i]
    }
  }
  let d = `M${pts[0][0]} ${pts[0][1].toFixed(3)}`
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = pts[i]
    const [x1, y1] = pts[i + 1]
    const h = dx[i] / 3
    d += ` C${(x0 + h).toFixed(3)} ${(y0 + t[i] * h).toFixed(3)} ${(x1 - h).toFixed(3)} ${(y1 - t[i + 1] * h).toFixed(3)} ${x1} ${y1.toFixed(3)}`
  }
  return d
}

export function GrowthCurve() {
  const [active, setActive] = useState(FY.length - 1)
  const [ref, seen] = useInView<HTMLDivElement>(0.25)
  const stageRef = useRef<HTMLDivElement>(null)
  const pts = FY.map((r, i) => [FY_X(i), FY_Y(r.v)] as const)
  const line = monotone(pts)
  const area = `${line} L${FY_X(FY.length - 1)} ${FY_BASE} L${FY_X(0)} ${FY_BASE} Z`
  const a = FY[active]
  const [ax] = pts[active]
  const n = FY.length

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const el = stageRef.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * 100
    let best = 0
    pts.forEach(([x], i) => {
      if (Math.abs(x - px) < Math.abs(pts[best][0] - px)) best = i
    })
    if (best !== active) setActive(best)
  }

  return (
    <div ref={ref} className={cx('ir-viz ir-curve', seen && 'is-in')}>
      <div className="ir-curve-stage" ref={stageRef} onPointerMove={onMove}>
        <svg className="ir-curve-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="ir-curve-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8a7a66" stopOpacity="0.30" />
              <stop offset="70%" stopColor="#c9bba6" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#c9bba6" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} className="ir-curve-grid" x1="0" x2="100" y1={FY_BASE - g * 84} y2={FY_BASE - g * 84} />
          ))}
 <line className="ir-curve-cross" x1={ax} x2={ax} y1="0" y2={pts[active][1]} />
          <line className="ir-curve-base" x1="0" x2="100" y1={FY_BASE} y2={FY_BASE} />
          {pts.map(([x, y], i) => (
            <line key={i} className={cx('ir-curve-drop', i === active && 'is-on')} x1={x} x2={x} y1={y} y2={FY_BASE} />
          ))}
          <g className="ir-curve-draw">
            <path className="ir-curve-area" d={area} />
            <path className="ir-curve-line" d={line} />
          </g>
        </svg>

        <div className="ir-curve-pts" role="tablist" aria-label="Potencial a cinco anos por ano (ilustrativo)">
          {FY.map((r, i) => {
            const on = i === active
            return (
              <button
                key={r.y}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="ir-curve-tip"
                tabIndex={on ? 0 : -1}
                className={cx('ir-curve-pt', on && 'is-on')}
                style={{ left: `${pts[i][0]}%`, top: `${pts[i][1]}%`, transitionDelay: seen ? `${0.25 + i * 0.18}s` : undefined }}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onKeyDown={(e) => tabKeys(e, i, n, setActive)}
              >
                <span className="ir-sr">
                  {r.y}: {r.c} colab., {r.d}
                </span>
              </button>
            )
          })}
        </div>

        <div
          id="ir-curve-tip"
          role="status"
          className="ir-curve-tip"
        >
          <span className="ir-label">{a.y}</span>
          <b className="ir-serif">{a.d}</b>
          <span>{a.c} colab.</span>
        </div>
      </div>

      <ol className="ir-curve-axis">
        {FY.map((r, i) => (
          <li key={r.y} className={cx(i === active && 'is-on')}>
            <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
              <span className="ir-label">{r.y}</span>
              <b className="ir-serif">{r.d}</b>
              <span>{r.c} colab.</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ═════════════════ 5 · CREATIVE HUBS, EXPANSION & MILESTONES (s24, s25, s31, s32) ═════════════════ */

type Hub = { c: string; f: string; g: 'eu' | 'us'; d: [number, number]; m: [number, number] }
const HUB_LIST: Hub[] = [
  { c: 'Lisboa', f: 'sede', g: 'eu', d: [14, 68], m: [50, 33] },
  { c: 'Amesterdão', f: 'eletrónica', g: 'eu', d: [27, 12], m: [50, 6] },
  { c: 'Paris', f: 'moda', g: 'eu', d: [38, 44], m: [17, 41] },
  { c: 'Berlim', f: 'techno', g: 'eu', d: [45, 20], m: [83, 18] },
  { c: 'Londres', f: 'música', g: 'eu', d: [10, 28], m: [17, 18] },
  { c: 'Nova Iorque', f: 'moda · arte · street', g: 'us', d: [72, 26], m: [50, 70] },
  { c: 'Los Angeles', f: 'entretenimento', g: 'us', d: [88, 50], m: [18, 88] },
  { c: 'Miami', f: 'cultura latina · arte', g: 'us', d: [72, 76], m: [82, 88] },
]

export function HubConstellation() {
  const [active, setActive] = useState(0)
  const mobile = useMedia('(max-width: 639px)')
  const [ref, seen] = useInView<HTMLDivElement>(0.2)
  const h = HUB_LIST[active]
  const pos = (x: Hub) => (mobile ? x.m : x.d)
  const [lx, ly] = pos(HUB_LIST[0])
  const n = HUB_LIST.length

  return (
    <div ref={ref} className={cx('ir-viz ir-hubs', seen && 'is-in')}>
      <div className="ir-hubs-map">
        <div className="ir-hubs-stage">
          <span className="ir-hubs-g ir-label" aria-hidden="true" style={{ left: 0, top: 0 }}>
            Europa · a base
          </span>
          <span className="ir-hubs-g ir-label" aria-hidden="true" style={mobile ? { left: 0, top: '58%' } : { left: '58%', top: 0 }}>
            Estados Unidos · a expansão
          </span>
          <svg className="ir-hubs-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {mobile ? <line className="ir-hubs-div" x1="0" x2="100" y1="56" y2="56" /> : <line className="ir-hubs-div" x1="56" x2="56" y1="0" y2="100" />}
            {HUB_LIST.slice(1).map((x, i) => {
              const [hx, hy] = pos(x)
              const us = x.g === 'us'
              const mx = (lx + hx) / 2
              const my = (ly + hy) / 2
              const d = us ? `M${lx} ${ly} Q${mobile ? mx + 26 : mx} ${mobile ? my : Math.min(98, my + 24)} ${hx} ${hy}` : `M${lx} ${ly} L${hx} ${hy}`
              const on = active === i + 1 || active === 0
              return <path key={x.c} className={cx('ir-hubs-link', us && 'ir-hubs-link--us', on && 'is-on')} d={d} />
            })}
          </svg>
          <div className="ir-hubs-nodes" role="tablist" aria-label="Oito Creative Hubs">
            {HUB_LIST.map((x, i) => {
              const [hx, hy] = pos(x)
              const on = i === active
              return (
                <button
                  key={x.c}
                  type="button"
                  role="tab"
                  id={`ir-hub-tab-${i}`}
                  aria-selected={on}
                  aria-controls="ir-hub-panel"
                  tabIndex={on ? 0 : -1}
                  className={cx('ir-hub', `ir-hub--${x.g}`, i === 0 && 'ir-hub--hq', on && 'is-on')}
                  style={{ left: `${hx}%`, top: `${hy}%` }}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onKeyDown={(e) => tabKeys(e, i, n, setActive)}
                >
                  <span className="ir-hub-dot" aria-hidden="true" />
                  <span className="ir-hub-lab">
                    <span className="ir-serif">{x.c}</span>
                    <small>{x.f}</small>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="ir-hub-card" role="tabpanel" id="ir-hub-panel" aria-labelledby={`ir-hub-tab-${active}`} aria-live="polite">
        <p className="ir-label">{h.g === 'eu' ? 'Europa · a base' : 'Estados Unidos · a expansão'}</p>
        <div key={active} className="ir-swap">
          <p className="ir-hub-card-t ir-serif">{h.c}</p>
          <p className="ir-hub-card-f">{h.f}</p>
          {active === 0 ? (
            <p className="ir-note">Lisboa mantém a direção criativa, o produto, a tecnologia e as finanças.</p>
          ) : h.g === 'us' ? (
            <p className="ir-note">Três Creative Hubs: Nova Iorque, Los Angeles, Miami (primeiro ano, 3.º trimestre: testar a procura).</p>
          ) : (
            <p className="ir-note">Gerido a partir de Lisboa.</p>
          )}
        </div>
        <p className="ir-hub-card-foot">Cada hub pode começar com duas pessoas.</p>
        <div className="ir-hub-count" aria-hidden="true">
          <span className="ir-serif">8</span>
          <span>Creative Hubs, geridos a partir de Lisboa</span>
        </div>
      </div>
    </div>
  )
}

const PHASE_TRACK = [
  { n: '1', t: 'Portugal', v: 'Construir e validar', d: 'Moda · arte · hip-hop · street culture' },
  { n: '2', t: 'Europa', v: 'Provar tração internacional', d: '' },
  { n: '3', t: 'Estados Unidos', v: 'Escalar', d: 'Três Creative Hubs: Nova Iorque, Los Angeles, Miami (primeiro ano, 3.º trimestre: testar a procura).' },
]

export function ExpansionTrack() {
  const [ref, seen] = useInView<HTMLOListElement>(0.2)
  return (
    <ol ref={ref} className={cx('ir-viz ir-exp', seen && 'is-in')} aria-label="Construir em Portugal, validar na Europa, escalar nos Estados Unidos">
      {PHASE_TRACK.map((p, i) => (
        <li key={p.n} className="ir-exp-step" style={{ ['--i' as string]: i } as CSSProperties}>
          <span className="ir-exp-n ir-serif" aria-hidden="true">{p.n}</span>
          <p className="ir-exp-t ir-serif">
            {p.t} <span>— {p.v}</span>
          </p>
          {p.d ? <p className="ir-note" style={{ margin: 0 }}>{p.d}</p> : null}
          <span className="ir-exp-riser" aria-hidden="true" />
        </li>
      ))}
    </ol>
  )
}

const MS = [
  { q: 'Pré-lançamento', n: '16+', v: 16, t: 'Preparar o motor', d: '16+ colaborações acumuladas; 16+ em preparação' },
  { q: 'T1', n: '26', v: 26, t: 'Provar a execução', d: '' },
  { q: 'T2', n: '52', v: 52, t: 'Provar o efeito cumulativo', d: '' },
  { q: 'T3', n: '78', v: 78, t: 'Provar a tração internacional', d: '' },
  { q: 'T4', n: '104', v: 104, t: 'Preparar a expansão', d: '' },
]
const SERIE_A = ['104 colaborações entregues', '≥50% da coleção própria', '≥25% de clientes recorrentes', 'Procura validada nos EUA']

export function MilestoneTrack() {
  const [ref, seen] = useInView<HTMLDivElement>(0.2)
  return (
    <div ref={ref} className={cx('ir-viz ir-ms', seen && 'is-in')}>
      <ol className="ir-ms-list">
        {MS.map((m, i) => (
          <li key={m.q} className="ir-ms-st" style={k(m.v / 104, { ['--i' as string]: i } as CSSProperties)}>
            <span className="ir-ms-top">
              <span className="ir-ms-n ir-serif">{m.n}</span>
              <span className="ir-ms-col" aria-hidden="true">
                <i />
              </span>
            </span>
            <span className="ir-ms-txt">
              <span className="ir-ms-dot" aria-hidden="true" />
              <span className="ir-label">{m.q}</span>
              <span className="ir-ms-t ir-serif">{m.t}</span>
              {m.d ? <span className="ir-ms-d">{m.d}</span> : null}
            </span>
          </li>
        ))}
        <li className="ir-ms-st ir-ms-a" style={{ ['--i' as string]: 5 } as CSSProperties}>
          <span className="ir-ms-top">
            <span className="ir-ms-card">
              {SERIE_A.map((s) => (
                <span key={s} className="ir-ms-check">
                  <span aria-hidden="true">✓</span>
                  {s}
                </span>
              ))}
            </span>
          </span>
          <span className="ir-ms-txt">
            <span className="ir-ms-dot" aria-hidden="true" />
            <span className="ir-label">Série A</span>
            <span className="ir-ms-t ir-serif">Condicionada ao desempenho</span>
            <span className="ir-ms-d">Série A: dimensão e calendário definidos pelos resultados.</span>
          </span>
        </li>
      </ol>
      <p className="ir-note" style={{ marginTop: 12 }}>Colaborações acumuladas por trimestre; altura proporcional ao número de colaborações.</p>
    </div>
  )
}

/* ═════════════════ 6 · SEED CAP STRUCTURE & USE OF FUNDS (s30, s34) ═════════════════ */

export function CapStructure() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3)
  return (
    <div ref={ref} className={cx('ir-viz ir-cap', seen && 'is-in')}>
      <div className="ir-cap-eq" aria-hidden="true">
        <span className="ir-cap-op ir-serif" />
        <span className="ir-label">Valorização pre-money</span>
        <b className="ir-serif">900.000 €</b>
        <span className="ir-cap-op ir-serif">+</span>
        <span className="ir-label">Investimento Seed · esta ronda</span>
        <b className="ir-serif">600.000 €</b>
        <span className="ir-cap-op ir-cap-tot ir-serif">=</span>
        <span className="ir-label ir-cap-tot">Valorização post-money</span>
        <b className="ir-serif ir-cap-tot">1.500.000 €</b>
      </div>
      <div
        className="ir-cap-bar"
        role="img"
        aria-label="Valorização pre-money 900.000 € mais investimento Seed 600.000 € igual a valorização post-money 1.500.000 €. Fundador 60%, investidores Seed 40%."
      >
        <span className="ir-cap-brk" aria-hidden="true">
          <span>Valorização post-money · 1.500.000 €</span>
        </span>
        <span className="ir-cap-seg ir-cap-seg--f" style={{ width: '60%' }} aria-hidden="true">
          <small>Fundador</small>
          <b className="ir-serif">60%</b>
        </span>
        <span className="ir-cap-seg ir-cap-seg--s" style={{ width: '40%' }} aria-hidden="true">
          <small>Investidores Seed</small>
          <b className="ir-serif">40%</b>
        </span>
      </div>
      <div className="ir-cap-foot" aria-hidden="true">
        <span>Pre-money 900.000 € · o fundador mantém 60%</span>
        <span>600.000 € · 40% participação</span>
      </div>
      <p className="ir-note" style={{ marginTop: 16 }}>Estrutura simplificada: fundador 60%, investidores Seed 40%. Termos propostos, sujeitos a negociação.</p>
    </div>
  )
}

const FUNDS = [
  { l: 'Equipa audiovisual e produções', v: 191200, d: '191.200 €', p: '31,9%' },
  { l: 'Stock inicial e fabrico', v: 180000, d: '180.000 €', p: '30,0%' },
  { l: 'Direção criativa', v: 70000, d: '70.000 €', p: '11,7%' },
  { l: 'Desenvolvimento de produto e operação', v: 55000, d: '55.000 €', p: '9,2%' },
  { l: 'Reserva de tesouraria', v: 50000, d: '50.000 €', p: '8,3%' },
  { l: 'E-commerce e marketing', v: 30000, d: '30.000 €', p: '5,0%' },
  { l: 'Equipamentos e preparação', v: 23800, d: '23.800 €', p: '4,0%' },
]
const FUND_TOTAL = 600000
const FUND_COLORS = ['#111111', '#8a7a66', '#c9bba6', '#3b2f2a', '#6f6f6f', '#b3b3b3', '#e6dfd2']

function annulus(a0: number, a1: number, r0: number, r1: number) {
  const large = a1 - a0 > 180 ? 1 : 0
  const [x0, y0] = polar(a0, r1, 100)
  const [x1, y1] = polar(a1, r1, 100)
  const [x2, y2] = polar(a1, r0, 100)
  const [x3, y3] = polar(a0, r0, 100)
  const f = (v: number) => v.toFixed(3)
  return `M${f(x0)} ${f(y0)} A${r1} ${r1} 0 ${large} 1 ${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)} A${r0} ${r0} 0 ${large} 0 ${f(x3)} ${f(y3)} Z`
}

export function FundsDonut() {
  const [hover, setHover] = useState<number | null>(null)
  const [pinned, setPinned] = useState<number | null>(null)
  const [ref, seen] = useInView<HTMLDivElement>(0.25)
  const shown = hover ?? pinned
  const f = shown === null ? null : FUNDS[shown]
  const toggle = (i: number) => setPinned((p) => (p === i ? null : i))

  let acc = -90
  const slices = FUNDS.map((x) => {
    const sweep = (x.v / FUND_TOTAL) * 360
    const a0 = acc
    acc += sweep
    return { a0, a1: acc, mid: a0 + sweep / 2 }
  })
  // bracket over the first two uses ("quase dois terços")
  const brkEnd = slices[1].a1
  const [bx0, by0] = polar(-90, 97, 100)
  const [bx1, by1] = polar(brkEnd, 97, 100)

  return (
    <div ref={ref} className={cx('ir-viz ir-donut', seen && 'is-in', shown !== null && 'has-sel')}>
      <div className="ir-donut-fig" onMouseLeave={() => setHover(null)}>
        <svg viewBox="0 0 200 200" className="ir-donut-svg" role="img" aria-label="Utilização dos fundos, total 600.000 €">
          <circle cx="100" cy="100" r="66" className="ir-donut-inner" />
          {slices.map((s, i) => {
            const [dx, dy] = polar(s.mid, 4, 0)
            const on = shown === i
            return (
              <path
                key={FUNDS[i].l}
                d={annulus(s.a0, s.a1, 64, 90)}
                fill={FUND_COLORS[i]}
                className={cx('ir-donut-slice', on && 'is-on')}
                style={{ transform: on ? `translate(${dx}px, ${dy}px)` : undefined, ['--i' as string]: i } as CSSProperties}
                onMouseEnter={() => setHover(i)}
                onClick={() => toggle(i)}
              >
                <title>
                  {FUNDS[i].l} · {FUNDS[i].p} · {FUNDS[i].d}
                </title>
              </path>
            )
          })}
          <path className="ir-donut-brk" d={`M${bx0.toFixed(2)} ${by0.toFixed(2)} A97 97 0 ${brkEnd + 90 > 180 ? 1 : 0} 1 ${bx1.toFixed(2)} ${by1.toFixed(2)}`} />
          {[[-90], [brkEnd]].map(([a]) => {
            const [x0, y0] = polar(a, 94.5, 100)
            const [x1, y1] = polar(a, 99.5, 100)
            return <line key={a} className="ir-donut-brk" x1={x0} y1={y0} x2={x1} y2={y1} />
          })}
        </svg>
        <div className="ir-donut-center" aria-hidden="true">
          {f ? (
            <div key={shown} className="ir-swap">
              <span className="ir-donut-c-l">{f.l}</span>
              <b className="ir-serif">{f.p}</b>
              <span className="ir-donut-c-v ir-serif">{f.d}</span>
            </div>
          ) : (
            <div key="total" className="ir-swap">
              <span className="ir-donut-c-l">Total</span>
              <b className="ir-serif ir-donut-c-total">600.000 €</b>
              <span className="ir-donut-c-v">Utilização dos fundos</span>
            </div>
          )}
        </div>
      </div>

      <ul className="ir-donut-legend" aria-label="Utilização dos fundos" onMouseLeave={() => setHover(null)}>
        {FUNDS.map((x, i) => {
          const on = shown === i
          return (
            <li key={x.l}>
              <button
                type="button"
                aria-pressed={pinned === i}
                className={cx('ir-donut-row', on && 'is-on')}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                onClick={() => toggle(i)}
              >
                <i className="ir-donut-sw" style={{ background: FUND_COLORS[i] }} aria-hidden="true" />
                <span className="ir-donut-l">{x.l}</span>
                <span className="ir-donut-p">{x.p}</span>
                <span className="ir-donut-v ir-serif">{x.d}</span>
                <span className="ir-donut-meter" aria-hidden="true">
                  <i style={k(x.v / FUNDS[0].v, { background: i === 0 ? '#111' : undefined })} />
                </span>
              </button>
            </li>
          )
        })}
        <li className="ir-donut-total">
          <span>Total</span>
          <b className="ir-serif">600.000 €</b>
        </li>
      </ul>
    </div>
  )
}
