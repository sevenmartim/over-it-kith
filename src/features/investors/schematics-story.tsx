import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { assetUrl } from '../../utils/assetUrl'
import { ASSETS, BOOKS, COMPARE, ENGINE, FOUNDER_TIMELINE, MANIFESTO, MATRIX_COLS, MATRIX_ROWS, OUTCOMES, PHASES, QUADRANT, WHY } from './data'
import { useReducedMotion, useScrollProgress } from './motion'
import { Count, Ref, Star } from './ui'

export const STICKY_TOP = 116 // fixed site header (64) + chapter bar (52)

const v = (o: Record<string, string | number>) => o as CSSProperties

/* ═══════════ Slide 9 · O motor — sticky scrollytelling flywheel ═══════════ */

const FW = { w: 1440, h: 1000, cx: 720, cy: 500, R: 300, r: 46, lr: 402 }
const fwAngle = (i: number) => ((-90 + i * 60) * Math.PI) / 180
const fwPt = (i: number, rad: number) => [FW.cx + rad * Math.cos(fwAngle(i)), FW.cy + rad * Math.sin(fwAngle(i))] as const

function arcPath(i: number) {
  const gap = 0.2 // radians kept clear around each node
  const a0 = fwAngle(i) + gap
  const a1 = fwAngle(i + 1) - gap
  const p0 = [FW.cx + FW.R * Math.cos(a0), FW.cy + FW.R * Math.sin(a0)]
  const p1 = [FW.cx + FW.R * Math.cos(a1), FW.cy + FW.R * Math.sin(a1)]
  return { d: `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${FW.R} ${FW.R} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`, end: p1, a1 }
}

function fwLabel(i: number) {
  const [x, y] = fwPt(i, FW.lr)
  const c = Math.cos(fwAngle(i))
  const s = Math.sin(fwAngle(i))
  const anchor = c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle'
  if (s < -0.9) return { x, ty: y - 34, dy: y - 4, anchor } // top
  if (s > 0.9) return { x, ty: y + 18, dy: y + 48, anchor } // bottom
  return { x, ty: y - 4, dy: y + 26, anchor }
}

export function Flywheel() {
  const ref = useRef<HTMLDivElement>(null)
  const rm = useReducedMotion()
  const [step, setStep] = useState(0)
  const [compact, setCompact] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 699px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 699px)')
    const on = () => setCompact(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const pad = FW.R + 84
  const viewBox = compact ? `${FW.cx - pad} ${FW.cy - pad} ${pad * 2} ${pad * 2}` : `0 0 ${FW.w} ${FW.h}`
  // Scroll is the single source of truth for the active step — on every width, touch or not, and
  // under reduced motion too (only the rotation / cross-fade animation is dropped there, in CSS).
  useScrollProgress(
    ref,
    'sticky',
    (p) => {
      const s = Math.min(5, Math.max(0, Math.floor(p * 6)))
      setStep((prev) => (prev === s ? prev : s))
    },
    STICKY_TOP,
    '--p',
    true,
  )

  /** Scrolls the window to the middle of step i's scroll band; the scroll listener then sets the step. */
  const go = (i: number) => {
    const el = ref.current
    if (!el) return
    const stage = el.firstElementChild as HTMLElement | null
    const stick = (stage && parseFloat(getComputedStyle(stage).top)) || STICKY_TOP
    const top = el.getBoundingClientRect().top + window.scrollY - stick
    const span = Math.max(0, el.offsetHeight - (window.innerHeight - stick))
    window.scrollTo({ top: Math.round(top + ((i + 0.5) / 6) * span), behavior: rm ? 'auto' : 'smooth' })
  }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const n = (step + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : 5)) % 6
    go(n)
    ;(e.currentTarget.querySelectorAll('button')[n] as HTMLButtonElement | undefined)?.focus()
  }
  const cur = ENGINE[step]

  return (
    <div ref={ref} className="ir-fw" data-step={step} data-testid="flywheel">
      <div className="ir-fw-stage">
        <div className="ir-fw-copy">
          <div className="ir-fw-card" aria-live="polite">
            <span className="ir-fw-card-n" key={`n${step}`}>{cur.n}</span>
            <div key={`t${step}`} className="ir-fw-card-t">
              <p className="ir-fw-card-k">Passo {step + 1} de 6</p>
              <h3>{cur.t}</h3>
              <p>{cur.d}</p>
            </div>
          </div>
          <div className="ir-fw-steps" role="group" aria-label="Seis passos do motor" onKeyDown={onKey}>
            {ENGINE.map((s, i) => (
              <button key={s.n} type="button" aria-pressed={i === step} className={i === step ? 'is-on' : i < step ? 'is-past' : ''} onClick={() => go(i)} data-fw-step={i}>
                <span>{s.n}</span>
                <span>{s.t}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="ir-fw-ring">
          <svg viewBox={viewBox} role="img" aria-label="Motor de comércio criativo: O criador, A ideia, O produto, O documentário, O lançamento e O catálogo, num ciclo contínuo. Cada lançamento alimenta o catálogo.">
            <g className="ir-fw-rot">
              <circle cx={FW.cx} cy={FW.cy} r={FW.R + 70} className="ir-fw-ticks" />
              <circle cx={FW.cx} cy={FW.cy} r={FW.R - 86} className="ir-fw-inner" />
            </g>
            <circle cx={FW.cx} cy={FW.cy} r={FW.R} className="ir-fw-track" />
            {ENGINE.map((_, i) => {
              const a = arcPath(i)
              const ang = (a.a1 * 180) / Math.PI + 90
              return (
                <g key={i} className="ir-fw-seg" style={v({ '--i': i })}>
                  <path d={a.d} pathLength={1} className="ir-fw-arc" />
                  <path d="M-9 -8 L3 0 L-9 8" className="ir-fw-head" transform={`translate(${a.end[0].toFixed(1)} ${a.end[1].toFixed(1)}) rotate(${ang.toFixed(1)})`} />
                </g>
              )
            })}
            {ENGINE.map((s, i) => {
              const [x, y] = fwPt(i, FW.R)
              const L = fwLabel(i)
              const cls = `ir-fw-node ${i === step ? 'is-on' : ''} ${i < step ? 'is-past' : ''} ${i === 5 ? 'is-cat' : ''}`
              return (
                <g key={s.n} className={cls} onClick={() => go(i)} data-fw-node={i}>
                  <circle cx={x} cy={y} r={FW.r} className="ir-fw-dot" />
                  <circle cx={x} cy={y} r={FW.r + 14} className="ir-fw-halo" />
                  <text x={x} y={y + (i === 5 ? 13 : 9)} textAnchor="middle" className={`ir-fw-num ${i === 5 ? 'is-inf' : ''}`}>
                    {s.n}
                  </text>
                  <text x={L.x} y={L.ty} textAnchor={L.anchor as 'start'} className="ir-fw-lbl ir-fw-lbl-t" data-label>
                    {s.t}
                  </text>
                  <text x={L.x} y={L.dy} textAnchor={L.anchor as 'start'} className="ir-fw-lbl ir-fw-lbl-d" data-label>
                    {s.d}
                  </text>
                </g>
              )
            })}
            <g className="ir-fw-center">
              <g transform={`translate(${FW.cx} ${FW.cy - 62}) scale(2.2)`}>
                <g className="ir-fw-star">
                  {[0, 30, 60, 90, 120, 150].map((a) => (
                    <rect key={a} x="-1.1" y="-11" width="2.2" height="22" rx="1.1" transform={`rotate(${a})`} />
                  ))}
                </g>
              </g>
              <text x={FW.cx} y={FW.cy + 18} textAnchor="middle" className="ir-fw-ctext">Cada lançamento</text>
              <text x={FW.cx} y={FW.cy + 58} textAnchor="middle" className="ir-fw-ctext">alimenta o catálogo.</text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  )
}

/* ═══════════ Slide 4 · Modelo de negócio — two-way flow ═══════════ */

export function ModelFlow() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const Node = ({ t, d, main, pill }: { t: string; d: string; main?: boolean; pill?: string }) => (
    <div className={`ir-flow-node ${main ? 'is-main' : ''}`}>
      <div className="ir-flow-disc">
        {main ? <Star /> : null}
        <span>{t}</span>
      </div>
      <p>{d}</p>
      {pill ? <span className="ir-pill">{pill}</span> : null}
    </div>
  )
  const Link = ({ fwd, back, i }: { fwd: string; back: string; i: number }) => (
    <div className="ir-flow-link" style={v({ '--i': i })}>
      <div className="ir-lane is-fwd">
        <span className="ir-lane-line" />
        <span className="ir-lane-t">{fwd}</span>
      </div>
      <div className="ir-lane is-back">
        <span className="ir-lane-line" />
        <span className="ir-lane-t">{back}</span>
      </div>
    </div>
  )
  return (
    <div ref={ref} className="ir-flow" data-testid="model-flow">
      <Node t="Criador" d="Zero custos à cabeça." />
      <Link fwd="História + comunidade" back="€ Royalties por unidade" i={0} />
      <Node t="OVER IT" main d="Desenha, fabrica, filma e vende internamente. Financia tudo à cabeça." pill="Fica com a margem, o cliente e os dados" />
      <Link fwd="Produtos + documentário" back="€ O cliente paga à OVER IT" i={1} />
      <Node t="Cliente" d="Compra nos canais próprios da OVER IT." />
    </div>
  )
}

/* ═══════════ Slide 3 · O quadrante em aberto ═══════════ */

type QItem = (typeof QUADRANT.ownSingle)[number]
function QCard({ q, i }: { q: QItem; i: number }) {
  return (
    <div className="ir-q-item" style={v({ '--i': i })}>
      <span className="ir-q-mark" aria-hidden="true">{q.mark}</span>
      <div>
        <p className="ir-q-name">{q.name}</p>
        <p className="ir-q-desc">{q.desc}</p>
        <p className="ir-q-val">
          <Count value={q.value} /> <span className="ir-q-year">{q.year}</span> <Ref n={q.ref} />
        </p>
      </div>
    </div>
  )
}

export function Quadrant() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const dots = Array.from({ length: 44 }, (_, i) => {
    const a = (i / 44) * Math.PI * 2
    const rr = 84 + (i % 3) * 13
    return { x: 120 + rr * Math.cos(a), y: 120 + rr * Math.sin(a), i }
  })
  return (
    <div ref={ref} className="ir-quad" data-testid="quadrant">
      <p className="ir-quad-cap">
        <strong>FATURAÇÃO ANUAL</strong> · último ano disponível · moeda original
      </p>
      <div className="ir-quad-grid">
        <span className="ir-quad-y ir-quad-y1">Marca própria</span>
        <span className="ir-quad-y ir-quad-y2">Marca de terceiros</span>
        <span className="ir-quad-axis-v" aria-hidden="true" />
        <span className="ir-quad-axis-h" aria-hidden="true" />
        <div className="ir-q-cell ir-q-tl">
          <p className="ir-q-tag">Marca própria × Uma personalidade</p>
          {QUADRANT.ownSingle.map((q) => <QCard key={q.name} q={q} i={0} />)}
        </div>
        <div className="ir-q-cell ir-q-tr is-ours">
          <p className="ir-q-tag">Marca própria × Milhares de criadores</p>
          <div className="ir-q-ours">
            <svg viewBox="0 0 240 240" aria-hidden="true">
              <g className="ir-q-orbit">
                {dots.map((d) => (
                  <circle key={d.i} cx={d.x} cy={d.y} r={3.2} style={v({ '--d': d.i / 44 })} />
                ))}
              </g>
              <circle cx="120" cy="120" r="54" className="ir-q-core" />
              <g transform="translate(120 120) scale(2)" className="ir-q-corestar">
                {[0, 30, 60, 90, 120, 150].map((a) => (
                  <rect key={a} x="-1.1" y="-11" width="2.2" height="22" rx="1.1" transform={`rotate(${a})`} />
                ))}
              </g>
            </svg>
            <div>
              <p className="ir-q-name">OVER IT</p>
              <p className="ir-q-desc">Milhares de criadores · uma marca própria</p>
              <span className="ir-pill ir-pill--solid">A oportunidade</span>
            </div>
          </div>
        </div>
        <div className="ir-q-cell ir-q-bl">
          <p className="ir-q-tag">Marca de terceiros × Uma personalidade</p>
          {QUADRANT.thirdSingle.map((q, i) => <QCard key={q.name} q={q} i={i + 1} />)}
        </div>
        <div className="ir-q-cell ir-q-br">
          <p className="ir-q-tag">Marca de terceiros × Milhares de criadores</p>
          {QUADRANT.thirdMany.map((q) => <QCard key={q.name} q={q} i={3} />)}
        </div>
        <div className="ir-quad-x">
          <span>Uma personalidade</span>
          <span className="ir-quad-arrow" aria-hidden="true" />
          <span>Milhares de criadores</span>
        </div>
      </div>
    </div>
  )
}

/* ═══════════ Slide 5 · Três fases ═══════════ */

export function Phases() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-phases" data-testid="phases">
      {PHASES.map((p, i) => (
        <div key={p.n} className={`ir-phase ir-phase-${i + 1}`} style={v({ '--i': i })}>
          <div className="ir-phase-disc">
            {i === 2 ? <Star className="ir-phase-sun" /> : null}
            <span className="ir-phase-n">{p.n}</span>
            <Count value={p.v} className="ir-phase-v" />
          </div>
          <div className="ir-phase-t">
            <h3>{p.name}</h3>
            <p>{p.goal}</p>
            {p.pill ? <span className="ir-pill ir-pill--solid">{p.pill}</span> : null}
          </div>
          {i < 2 ? <span className="ir-phase-arrow" aria-hidden="true" /> : null}
        </div>
      ))}
    </div>
  )
}

/* ═══════════ Slide 6 · Manifesto (pinned sentence reveal, deck order) ═══════════ */

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'sticky', undefined, STICKY_TOP)
  return (
    <div ref={ref} className="ir-mani" data-testid="manifesto">
      <div className="ir-mani-stage">
        <div className="ir-wrap ir-mani-inner">
          <p className="ir-kicker"><span className="ir-kicker-n">06</span>Oportunidade</p>
          <h2 className="ir-mani-lead ir-mani-s" style={v({ '--i': 0 })}>
            As pessoas mais influentes do mundo construíram <em>comunidades extraordinárias.</em>
          </h2>
          <div className="ir-mani-right">
            {MANIFESTO.map((t, i) => (
              <p key={t} className="ir-mani-s ir-mani-line" style={v({ '--i': i + 1 })}>
                {t}
              </p>
            ))}
            <span className="ir-mani-rule" aria-hidden="true" />
            <p className="ir-mani-s ir-mani-not" style={v({ '--i': 4 })}>
              Não estamos a construir uma marca que depende da influência.
            </p>
          </div>
          <p className="ir-mani-s ir-mani-climax ir-mani-climax-row" style={v({ '--i': 5 })}>
            <em>Estamos a construir uma marca que a multiplica.</em>
          </p>
        </div>
      </div>
    </div>
  )
}

/* ═══════════ Slide 7 · Comparação com setas ═══════════ */

export function Compare() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-cmp" data-testid="compare">
      <div className="ir-cmp-head">
        <span>Modelo tradicional</span>
        <span aria-hidden="true" />
        <span>O modelo OVER IT</span>
      </div>
      <ol>
        {COMPARE.map(([a, b], i) => (
          <li key={a} style={v({ '--i': i })}>
            <span className="ir-cmp-a">
              <span>{a}</span>
            </span>
            <span className="ir-cmp-arrow" aria-label="leva a" />
            <span className="ir-cmp-b">{b}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ═══════════ Slides 2 & 29 · Timeline spine ═══════════ */

export function Spine({ items, testid }: { items: Array<{ y: string; t: string; ref?: number; kind?: string }>; testid?: string }) {
  const ref = useRef<HTMLOListElement>(null)
  useScrollProgress(ref, 'line')
  const n = items.length
  return (
    <ol ref={ref} className="ir-spine" data-testid={testid}>
      {items.map((it, i) => (
        <li key={it.y} className={`ir-spine-i is-${it.kind ?? 'solid'}`} style={v({ '--pos': (i + 0.2) / n })}>
          <span className="ir-spine-dot" aria-hidden="true" />
          <span className="ir-spine-y">{it.y}</span>
          <span className="ir-spine-t">
            {it.t} {it.ref ? <Ref n={it.ref} /> : null}
          </span>
        </li>
      ))}
    </ol>
  )
}

export const FounderSpine = () => <Spine items={FOUNDER_TIMELINE} testid="founder-spine" />

/* ═══════════ Slide 10 · Porque é que os criadores escolhem a OVER IT ═══════════ */

export function CreatorBenefits() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-why" data-testid="why">
      <svg className="ir-why-x" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[
          [14, 16],
          [86, 16],
          [14, 84],
          [86, 84],
        ].map(([x, y], i) => (
          <path key={i} d={`M50 50 L${x} ${y}`} pathLength={1} style={v({ '--i': i })} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="ir-why-core">
        <span className="ir-why-core-t">O criador</span>
        <span className="ir-why-core-d">total liberdade criativa</span>
      </div>
      {WHY.map((w, i) => (
        <div key={w.n} className={`ir-why-b ir-why-b${i + 1}`} style={v({ '--i': i })}>
          <span className="ir-why-n">{w.n}</span>
          <h3>{w.t}</h3>
          <p>{w.d}</p>
          {i === 3 ? (
            <span className="ir-why-eq" aria-hidden="true">
              <i>30.000 €</i>
              <i>30.000 €</i>
              <i>30.000 €</i>
              <b>+10%</b>
              <strong>9.000 €</strong>
            </span>
          ) : null}
        </div>
      ))}
    </div>
  )
}

/* ═══════════ Slide 11 · Uma colaboração, cinco ativos ═══════════ */

const AT = { w: 1240, h: 700 }
const assetY = (i: number) => 90 + i * 128
const outY: Record<string, number> = { aud: 154, ed: 410, rev: 602 }
const DESC_LINES: string[][] = [
  ['1 por colaboração'],
  ['10 reels e Shorts · 5 peças de fotografia', 'e grafismo · 3 posts collab · 10 stories'],
  ['Livro de mesa · mínimo de 2.500 · 60 € PVP'],
  ['Cidades e Países · Fotógrafos · Fashion Nosso ·', 'Pessoas · Desportos · Artes'],
  ['Casacos, sweatshirts, t-shirts'],
]

export function AssetsTree() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const ox = 120
  const oy = 350
  const ax = 300
  const px = 800
  const sx = 1120
  return (
    <div ref={ref} className="ir-tree" data-testid="assets-tree">
      <svg className="ir-tree-svg" viewBox={`0 0 ${AT.w} ${AT.h}`} role="img" aria-label="Uma colaboração gera cinco ativos; documentário e conteúdos digitais geram audiência, livro individual e edição coletiva geram património editorial (e receita comercial), a coleção de vestuário gera receita comercial; tudo converge na OVER IT, valor de marca permanente.">
        <defs>
          <clipPath id="ir-tree-clip">
            <circle cx={ox} cy={oy} r={74} />
          </clipPath>
        </defs>
        {ASSETS.map((a, i) => (
          <path key={`o${a.n}`} className="ir-tree-p" style={v({ '--g': 0, '--i': i })} pathLength={1} d={`M${ox + 78} ${oy} C ${ox + 150} ${oy}, ${ax - 90} ${assetY(i)}, ${ax - 30} ${assetY(i)}`} />
        ))}
        {ASSETS.map((a, i) => (
          <path key={`a${a.n}`} className="ir-tree-p" style={v({ '--g': 1, '--i': i })} pathLength={1} d={`M${ax + 440} ${assetY(i)} C ${px - 60} ${assetY(i)}, ${px - 80} ${outY[a.out]}, ${px - 8} ${outY[a.out]}`} />
        ))}
        {[2, 3].map((i) => (
          <path key={`d${i}`} className="ir-tree-p is-dash" style={v({ '--g': 1, '--i': i })} d={`M${ax + 440} ${assetY(i) + 6} C ${px - 40} ${assetY(i) + 40}, ${px - 90} ${outY.rev}, ${px - 8} ${outY.rev - 4}`} />
        ))}
        {OUTCOMES.map((o, i) => (
          <path key={`s${o.id}`} className="ir-tree-p" style={v({ '--g': 2, '--i': i })} pathLength={1} d={`M${px + 200} ${outY[o.id]} C ${sx - 80} ${outY[o.id]}, ${sx - 120} ${oy}, ${sx - 84} ${oy}`} />
        ))}
        <g className="ir-tree-origin">
          <image href={assetUrl('/images/investors/investors-founder-portrait.jpg')} x={ox - 74} y={oy - 100} width={148} height={200} preserveAspectRatio="xMidYMid slice" clipPath="url(#ir-tree-clip)" />
          <circle cx={ox} cy={oy} r={76} className="ir-tree-ring" />
          <text x={ox} y={oy + 112} textAnchor="middle" className="ir-tree-h">Uma colaboração</text>
          <text x={ox} y={oy + 138} textAnchor="middle" className="ir-tree-s">pessoa · história · criatividade</text>
        </g>
        {ASSETS.map((a, i) => (
          <g key={a.n} className="ir-tree-asset" style={v({ '--i': i })}>
            <circle cx={ax - 12} cy={assetY(i)} r={17} className="ir-tree-badge" />
            <text x={ax - 12} y={assetY(i) + 6} textAnchor="middle" className="ir-tree-bn">{a.n}</text>
            <text x={ax + 16} y={assetY(i) - 6} className="ir-tree-h">{a.t}</text>
            {DESC_LINES[i].map((l, j) => (
              <text key={j} x={ax + 16} y={assetY(i) + 20 + j * 21} className="ir-tree-s">{l}</text>
            ))}
          </g>
        ))}
        {OUTCOMES.map((o) => (
          <g key={o.id} className="ir-tree-out">
            <rect x={px} y={outY[o.id] - 24} width={200} height={48} rx={24} />
            <text x={px + 100} y={outY[o.id] + 7} textAnchor="middle">{o.t}</text>
          </g>
        ))}
        <g className="ir-tree-seal">
          <circle cx={sx} cy={oy} r={84} />
          <text x={sx} y={oy + 2} textAnchor="middle" className="ir-tree-seal-t">OVER IT</text>
          <text x={sx} y={oy + 30} textAnchor="middle" className="ir-tree-seal-s">valor de marca</text>
          <text x={sx} y={oy + 50} textAnchor="middle" className="ir-tree-seal-s">permanente</text>
        </g>
      </svg>
      {/* compact layout (< 900px): same mapping as an editorial list */}
      <div className="ir-tree-list">
        <div className="ir-tree-list-origin">
          <img src={assetUrl('/images/investors/investors-founder-portrait.jpg')} alt="" loading="lazy" />
          <div>
            <p className="ir-tree-list-h">Uma colaboração</p>
            <p>pessoa · história · criatividade</p>
          </div>
        </div>
        {OUTCOMES.map((o) => (
          <div key={o.id} className="ir-tree-list-g">
            <ol>
              {ASSETS.filter((a) => a.out === o.id).map((a) => (
                <li key={a.n}>
                  <span className="ir-tree-list-n">{a.n}</span>
                  <div>
                    <p className="ir-tree-list-h">{a.t}</p>
                    <p>{a.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="ir-tree-list-out">
              → {o.t}
              {o.id === 'ed' ? <span> (e, em tracejado, Receita comercial)</span> : null}
            </p>
          </div>
        ))}
        <p className="ir-tree-list-seal">OVER IT · valor de marca permanente</p>
      </div>
    </div>
  )
}

/* ═══════════ Slide 13 · OVER IT Publishing ═══════════ */

export function Bookshelf() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-shelf" data-testid="shelf">
      {BOOKS.map((b, i) => (
        <div key={b.t} className={`ir-book ir-book-${i + 1}`} style={v({ '--i': i })}>
          <Star />
          <span className="ir-book-t">{b.t}</span>
          {b.sub ? <span className="ir-book-sub">{b.sub}</span> : null}
          <span className="ir-book-brand">OVER IT</span>
        </div>
      ))}
    </div>
  )
}

/* ═══════════ Slide 14 · Matriz criador × produto ═══════════ */

const ICONS = ['✦', '☼', '✱', '◉']
export function CreatorMatrix() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-matrix" data-testid="matrix">
      <div className="ir-scroll-x">
        <table>
          <thead>
            <tr>
              <td />
              {MATRIX_COLS.map((c) => (
                <th key={c} scope="col">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MATRIX_ROWS.map((r, ri) => (
              <tr key={r} className={ri === 1 ? 'is-hi' : ''}>
                <th scope="row">
                  <span className="ir-matrix-ic" aria-hidden="true">{ICONS[ri]}</span>
                  {r}
                </th>
                {MATRIX_COLS.map((c, ci) => (
                  <td key={c} style={v({ '--i': ri + ci })}>
                    <span className="ir-matrix-dot" role="img" aria-label="possível" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="ir-matrix-cap">
        Cada ponto é possível. <em>Ex.: um músico pode lançar um candeeiro em vez de uma t-shirt.</em>
      </p>
    </div>
  )
}
