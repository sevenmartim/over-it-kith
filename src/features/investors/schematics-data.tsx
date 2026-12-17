import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import {
  AUDIENCE, CADENCE, EXPANSION, FIVE_YEAR, FUNDS, HUBS, MARGIN_STACK, MILESTONES, MOAT_RINGS, MOAT_STATS, SCENARIOS, SENSITIVITY,
  SERIES_A, TIERS, UNIT_COLLABS, UNIT_LEGEND, UNIT_TABLE, YEAR_SPLIT,
} from './data'
import { useScrollProgress } from './motion'
import { STICKY_TOP } from './schematics-story'
import { Badge, Count, Fold } from './ui'

const v = (o: Record<string, string | number>) => o as CSSProperties

/* ═══════════ Slide 15 · A rede de criadores (proportional, interactive) ═══════════ */

function TierGlyph({ id }: { id: string }) {
  if (id === 'estrelas')
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true" className="ir-glyph is-stars">
        <circle cx="40" cy="40" r="11" className="g-core" />
        {[0, 1, 2, 3, 4, 5, 6].map((k) => {
          const a = (k / 7) * Math.PI * 2
          const r = 24 + (k % 3) * 6
          return <circle key={k} cx={40 + r * Math.cos(a)} cy={40 + r * Math.sin(a)} r="2.6" className="g-sat" />
        })}
      </svg>
    )
  if (id === 'icones')
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true" className="ir-glyph is-rings">
        <circle cx="40" cy="40" r="9" className="g-core" />
        {[17, 25, 33].map((r) => (
          <circle key={r} cx="40" cy="40" r={r} className="g-ring" />
        ))}
      </svg>
    )
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" className="ir-glyph is-dense">
      {Array.from({ length: 65 }, (_, k) => {
        const a = k * 2.39996
        const r = 3.9 * Math.sqrt(k + 0.5)
        return <circle key={k} cx={40 + r * Math.cos(a)} cy={40 + r * Math.sin(a)} r="1.9" className="g-dot" style={v({ '--d': k / 65 })} />
      })}
    </svg>
  )
}

export function CreatorTiers() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const [sel, setSel] = useState(0)
  const t = TIERS[sel]
  return (
    <div ref={ref} className="ir-tiers" data-testid="tiers">
      <div className="ir-tiers-bar" role="group" aria-label="Três níveis da rede de criadores: 104 colaborações">
        {TIERS.map((x, i) => (
          <button key={x.id} type="button" className={`ir-tier ${i === sel ? 'is-on' : ''}`} style={v({ '--w': x.n, '--i': i })} aria-pressed={i === sel} onClick={() => setSel(i)} data-tier={x.id}>
            <span className="ir-tier-v">{x.v}</span>
            <span className="ir-tier-pct">{x.pct}</span>
          </button>
        ))}
      </div>
      <div className="ir-tiers-sum" aria-hidden="true">
        <span>13 + 26 + 65</span>
        <span className="ir-tiers-sum-line" />
        <strong>104</strong>
      </div>
      <div className="ir-tiers-grid">
        {TIERS.map((x, i) => (
          <button key={x.id} type="button" className={`ir-tier-card ${i === sel ? 'is-on' : ''}`} onClick={() => setSel(i)} aria-pressed={i === sel}>
            <TierGlyph id={x.id} />
            <span className="ir-tier-card-n">
              <Count value={x.v} />
            </span>
            <span className="ir-tier-card-name">
              {x.name} · {x.pct}
            </span>
            <span className="ir-tier-card-d">{x.d}</span>
          </button>
        ))}
      </div>
      <div className="ir-tier-detail" aria-live="polite" data-testid="tier-detail">
        <p className="ir-mini">Selecionado · {t.name}</p>
        <p>
          <strong>{t.units}</strong> unidades por parceria <span className="ir-x">×</span> <strong>{t.partners}</strong> <span className="ir-x">→</span> <strong>{t.potential}</strong> de potencial no primeiro ano
        </p>
      </div>
    </div>
  )
}

/* ═══════════ Slide 16 · O efeito cumulativo (illustrative stacked area) ═══════════ */

const SA = { w: 860, h: 440, x0: 70, x1: 820, base: 370 }
function stackedLayers() {
  const xs = Array.from({ length: 61 }, (_, k) => SA.x0 + ((SA.x1 - SA.x0) * k) / 60)
  const starts = [0, 1, 2, 3, 4, 5].map((i) => SA.x0 + i * 125)
  const thick = (i: number, x: number) => {
    if (x < starts[i]) return 0
    const age = (x - starts[i]) / 125
    const later = starts.filter((s, j) => j > i && x >= s).length
    return 30 * (1 - Math.exp(-age * 1.6)) * (1 + 0.3 * later)
  }
  const cum = xs.map(() => 0)
  return [0, 1, 2, 3, 4, 5].map((i) => {
    const lower = cum.slice()
    xs.forEach((x, k) => (cum[k] += thick(i, x)))
    const upper = cum.slice()
    const top = xs.map((x, k) => `${x.toFixed(1)} ${(SA.base - upper[k]).toFixed(1)}`)
    const bot = xs.map((x, k) => `${x.toFixed(1)} ${(SA.base - lower[k]).toFixed(1)}`).reverse()
    return `M${top.join(' L')} L${bot.join(' L')} Z`
  })
}
const LAYERS = stackedLayers()

export function CumulativeChart() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <figure ref={ref} className="ir-cum" data-testid="cumulative">
      <figcaption className="ir-mini">Visualizações acumuladas, por lançamento</figcaption>
      <div className="ir-cum-plot">
        <svg viewBox={`0 0 ${SA.w} ${SA.h}`} role="img" aria-label="Gráfico ilustrativo de áreas empilhadas: seis lançamentos; cada novo lançamento faz crescer as visualizações dos anteriores.">
          <line x1={SA.x0} x2={SA.x1} y1={SA.base} y2={SA.base} className="ir-axis" />
          <g className="ir-cum-layers">
            {LAYERS.map((d, i) => (
              <path key={i} d={d} className={`ir-cum-l ir-c${i + 1}`} style={v({ '--i': i })} />
            ))}
          </g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <text key={i} x={SA.x0 + i * 125} y={SA.base + 30} textAnchor="middle" className="ir-tick">
              {`${i + 1}.º`}
            </text>
          ))}
          <text x={SA.x1} y={SA.base + 58} textAnchor="end" className="ir-tick">Lançamentos ao longo do tempo →</text>
        </svg>
      </div>
      <ul className="ir-legend">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <li key={i}>
            <span className={`ir-sw ir-c${i}`} />
            Lançamento {i}
          </li>
        ))}
      </ul>
    </figure>
  )
}

/* ═══════════ Slide 17 · Audiência própria (bars) ═══════════ */

export function AudienceBars() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-hbars" data-testid="audience">
      {AUDIENCE.map((a, i) => (
        <div key={a.k} className={`ir-hbar ${a.hi ? 'is-hi' : ''}`} style={v({ '--i': i, '--w': a.n / 1040 })}>
          <span className="ir-hbar-k">{a.k}</span>
          <span className="ir-hbar-track">
            <span className="ir-hbar-fill" />
          </span>
          <span className="ir-hbar-v">
            <Count value={a.v} />
          </span>
        </div>
      ))}
    </div>
  )
}

/* ═══════════ Slide 18 · Defensibilidade (concentric rings) ═══════════ */

export function MoatRings() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const R = [70, 130, 190, 250]
  return (
    <div ref={ref} className="ir-moat" data-testid="moat">
      <svg viewBox="0 0 560 560" role="img" aria-label="Anéis concêntricos: Marca no centro, depois Processo, Catálogo e Rede.">
        {R.slice(1).map((r, k) => (
          <path key={r} className={`ir-moat-ring r${k + 1}`} style={v({ '--i': k + 1 })} pathLength={1} d={`M280 ${280 - r} A${r} ${r} 0 1 1 279.9 ${280 - r}`} />
        ))}
        <circle cx="280" cy="280" r="98" className="ir-moat-core" />
        <g transform="translate(280 258) scale(1.9)" className="ir-moat-star">
          {[0, 30, 60, 90, 120, 150].map((a) => (
            <rect key={a} x="-1.1" y="-11" width="2.2" height="22" rx="1.1" transform={`rotate(${a})`} />
          ))}
        </g>
        <text x="280" y="318" textAnchor="middle" className="ir-moat-t is-core">{MOAT_RINGS[0]}</text>
        {MOAT_RINGS.slice(1).map((m, k) => (
          <text key={m} x="280" y={280 - R[k + 1] + 8} textAnchor="middle" className="ir-moat-t" style={v({ '--i': k + 1 })}>
            {m}
          </text>
        ))}
      </svg>
      <ul className="ir-moat-stats">
        {MOAT_STATS.map((s, i) => (
          <li key={s.v} style={v({ '--i': i })}>
            <Count value={s.v} className="ir-moat-v" />
            <span>{s.d}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ═══════════ Slide 19 · 104 colaborações (dot field) ═══════════ */

export function CollabDots() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  let k = 0
  return (
    <div ref={ref} className="ir-dots" data-testid="collab-dots">
      <div className="ir-dots-field" role="img" aria-label="104 colaborações: 65 moda e acessórios, 26 livros de mesa, 13 arte, decoração e design.">
        {YEAR_SPLIT.map((g, gi) =>
          Array.from({ length: g.n }, () => {
            const i = k++
            return <span key={i} className={`ir-dot ir-dot-${gi}`} style={v({ '--d': i / 104 })} />
          }),
        )}
      </div>
      <ul className="ir-dots-legend">
        <li>
          <Count value="2" className="ir-dots-v" /> lançamentos por semana
        </li>
        {YEAR_SPLIT.map((g, gi) => (
          <li key={g.d}>
            <span className={`ir-sw ir-dot-${gi}`} />
            <Count value={g.v} className="ir-dots-v" /> {g.d}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ═══════════ Slide 20 · Economia de uma colaboração (stacked bars) ═══════════ */

export function UnitStacks() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-stacks" data-testid="unit-stacks">
      <ul className="ir-legend">
        {UNIT_LEGEND.map((l, i) => (
          <li key={l}>
            <span className={`ir-sw ir-u${i}`} />
            {l}
          </li>
        ))}
      </ul>
      {UNIT_COLLABS.map((c, ci) => {
        const total = c.segs.reduce((a, s) => a + s[1], 0)
        return (
          <div key={c.t} className="ir-stack" style={v({ '--i': ci })}>
            <div className="ir-stack-head">
              <h4>{c.t}</h4>
              <Count value={c.rev} className="ir-stack-rev" />
            </div>
            <p className="ir-stack-base">{c.base}</p>
            <div className="ir-stack-bar" style={v({ '--len': total / 125000 })}>
              {c.segs.map((s, si) => (
                <span key={si} className={`ir-stack-seg ir-u${si}`} style={v({ '--w': s[1] / total, '--j': si })} />
              ))}
            </div>
            <dl className="ir-stack-vals">
              {c.segs.map((s, si) => (
                <div key={si}>
                  <dt>
                    <span className={`ir-sw ir-u${si}`} />
                    {UNIT_LEGEND[si]}
                  </dt>
                  <dd>{s[0]}</dd>
                </div>
              ))}
            </dl>
          </div>
        )
      })}
    </div>
  )
}

/* ═══════════ Slide 21 · Rutura (vertical bars, selectable) ═══════════ */

export function BreakoutBars() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const order = [2, 1, 0] // deck order: nicho, ícones, estrelas
  const [sel, setSel] = useState(0)
  const t = TIERS[sel]
  return (
    <div ref={ref} className="ir-vbars-wrap" data-testid="breakout">
      <p className="ir-mini">unidades por parceria</p>
      <div className="ir-vbars">
        {order.map((ti, i) => {
          const x = TIERS[ti]
          return (
            <button key={x.id} type="button" className={`ir-vbar ${ti === 0 ? 'is-hi' : ''} ${ti === sel ? 'is-on' : ''}`} style={v({ '--h': x.u / 2000, '--i': i })} onClick={() => setSel(ti)} aria-pressed={ti === sel} data-breakout={x.id}>
              <span className="ir-vbar-v">{x.units}</span>
              <span className="ir-vbar-col" />
              <span className="ir-vbar-k">{x.name}</span>
              <span className="ir-vbar-s">{x.partners}</span>
              <span className="ir-vbar-s">{x.potential}</span>
            </button>
          )
        })}
        <span className="ir-vbars-bracket" aria-hidden="true">
          <span>5×</span>
        </span>
      </div>
      <p className="ir-tier-detail" aria-live="polite">
        <strong>{t.name}</strong> · {t.units} unidades por parceria · {t.partners} · <strong>{t.potential}</strong>
      </p>
    </div>
  )
}

/* ═══════════ Slide 22 · Funil de aquisição ═══════════ */

export function Funnel() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const [rate, setRate] = useState(1)
  return (
    <div ref={ref} className="ir-funnel" data-testid="funnel">
      <ol className="ir-funnel-steps">
        <li style={v({ '--i': 0, '--w': 1 })}>
          <Count value="4,10 M" className="ir-funnel-v" />
          <span>visitas por ano</span>
        </li>
        <li className="ir-funnel-op" style={v({ '--i': 0.5 })}>× 2,5% de conversão</li>
        <li style={v({ '--i': 1, '--w': 0.78 })}>
          <Count value="102.457" className="ir-funnel-v" />
          <span>encomendas por ano</span>
        </li>
        <li className="ir-funnel-op" style={v({ '--i': 1.5 })}>× 1,2 por encomenda</li>
        <li style={v({ '--i': 2, '--w': 0.62 })} className="is-hi">
          <Count value="122.948" className="ir-funnel-v" />
          <span>produtos vendidos</span>
        </li>
      </ol>
      <div className="ir-sens">
        <p className="ir-mini">Visitas necessárias por ano, por taxa de conversão</p>
        <div className="ir-seg" role="group" aria-label="Taxa de conversão">
          {SENSITIVITY.map((s, i) => (
            <button key={s.r} type="button" aria-pressed={i === rate} className={i === rate ? 'is-on' : ''} onClick={() => setRate(i)} data-rate={i}>
              {s.r}
            </button>
          ))}
        </div>
        <div className="ir-sens-bars">
          {SENSITIVITY.map((s, i) => (
            <div key={s.r} className={`ir-sens-row ${i === rate ? 'is-on' : ''}`} style={v({ '--w': s.n / 6.83 })}>
              <span className="ir-sens-k">{s.r}</span>
              <span className="ir-sens-track">
                <span />
              </span>
              <span className="ir-sens-v">{s.v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="ir-retain">
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path d="M52 32a20 20 0 1 1-6-14.3" />
          <path d="M47 8v10h-10" />
        </svg>
        <Count value="≥25%" className="ir-retain-v" />
        <p>de clientes recorrentes: o objetivo de retenção do primeiro ano</p>
      </div>
    </div>
  )
}

/* ═══════════ Slide 23 · Simulador de cenários do primeiro ano ═══════════ */

export function ScenarioSimulator() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const [sel, setSel] = useState(1)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const s = SCENARIOS[sel]
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    let n = sel
    if (d) n = (sel + d + 4) % 4
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = 3
    else return
    e.preventDefault()
    setSel(n)
    tabs.current[n]?.focus()
  }
  const marginN = Number(s.margin.replace(',', '.').replace('%', ''))
  return (
    <div ref={ref} className="ir-sim" data-testid="scenarios">
      <div className="ir-sim-tabs" role="tablist" aria-label="Cenários do primeiro ano" onKeyDown={onKey}>
        {SCENARIOS.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              tabs.current[i] = el
            }}
            role="tab"
            id={`ir-tab-${x.id}`}
            aria-selected={i === sel}
            aria-controls="ir-sim-panel"
            tabIndex={i === sel ? 0 : -1}
            className={i === sel ? 'is-on' : ''}
            onClick={() => setSel(i)}
            data-scenario={x.id}
          >
            {x.name}
            {x.sup ?? ''}
          </button>
        ))}
      </div>
      <div className="ir-sim-panel" role="tabpanel" id="ir-sim-panel" aria-labelledby={`ir-tab-${s.id}`}>
        <div className="ir-sim-kpis">
          <div>
            <p className="ir-mini">Faturação do primeiro ano</p>
            <Count value={s.rev} className="ir-sim-big" duration={700} />
          </div>
          <div>
            <p className="ir-mini">EBITDA</p>
            <Count value={s.ebitda} className="ir-sim-mid" duration={700} />
          </div>
          <div>
            <p className="ir-mini">Margem EBITDA</p>
            <Count value={`(${s.margin})`} className="ir-sim-mid" duration={700} />
          </div>
          <div>
            <p className="ir-mini">Margem de contribuição</p>
            <span className="ir-sim-mid ir-gold">30,4%</span>
          </div>
        </div>
        <div className="ir-sim-chart">
          <div className="ir-sim-bars" aria-hidden="true">
            {SCENARIOS.map((x, i) => (
              <button key={x.id} type="button" tabIndex={-1} className={`ir-sim-bar ${i === sel ? 'is-on' : ''}`} style={v({ '--h': x.revN / 14.95, '--e': x.ebitdaN / x.revN, '--i': i })} onClick={() => setSel(i)}>
                <span className="ir-sim-bar-v">{x.rev}</span>
                <span className="ir-sim-bar-col">
                  <span className="ir-sim-bar-e" />
                </span>
                <span className="ir-sim-bar-k">{x.name}</span>
              </button>
            ))}
          </div>
          <ul className="ir-legend ir-legend--dark">
            <li>
              <span className="ir-sw ir-sw-rev" />
              Faturação
            </li>
            <li>
              <span className="ir-sw ir-sw-ebitda" />
              EBITDA
            </li>
          </ul>
        </div>
        <div className="ir-bridge" style={v({ '--m': marginN / 100 })} data-testid="bridge">
          <p className="ir-mini">Da margem de contribuição ao EBITDA · cenário {s.name}</p>
          <div className="ir-bridge-row">
            <span className="ir-bridge-k">Margem de contribuição</span>
            <span className="ir-bridge-track">
              <span className="ir-bridge-fill is-cm" />
            </span>
            <span className="ir-bridge-v">30,4%</span>
          </div>
          <div className="ir-bridge-row">
            <span className="ir-bridge-k">Margem EBITDA</span>
            <span className="ir-bridge-track">
              <span className="ir-bridge-fill is-eb" />
            </span>
            <span className="ir-bridge-v">{s.margin}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ScenarioTable() {
  return (
    <div className="ir-scroll-x">
      <table className="ir-table">
        <caption>Faturação do primeiro ano, simulação antes de impostos.</caption>
        <thead>
          <tr>
            <th scope="col">Cenário</th>
            <th scope="col">Faturação</th>
            <th scope="col">EBITDA</th>
            <th scope="col">Margem EBITDA</th>
          </tr>
        </thead>
        <tbody>
          {SCENARIOS.map((x) => (
            <tr key={x.id}>
              <th scope="row">
                {x.name}
                {x.sup ?? ''}
              </th>
              <td>{x.rev}</td>
              <td>{x.ebitda}</td>
              <td>({x.margin})</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ═══════════ Slide 24 · Oito Creative Hubs (network) ═══════════ */

export function HubNetwork() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const [sel, setSel] = useState('lisboa')
  const hq = HUBS[0]
  const h = HUBS.find((x) => x.id === sel) ?? hq
  const order = ['londres', 'paris', 'amesterdao', 'berlim', 'nova-iorque', 'miami', 'los-angeles']
  const onKey = (e: KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setSel(id)
    }
  }
  return (
    <div ref={ref} className="ir-hubs" data-testid="hubs">
      <div className="ir-hubs-map">
        <svg viewBox="0 0 1200 640" role="group" aria-label="Oito Creative Hubs geridos a partir de Lisboa">
          <defs>
            <pattern id="ir-dotgrid" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.3" />
            </pattern>
            <radialGradient id="ir-glow">
              <stop offset="0" stopColor="#C8B89E" stopOpacity="0.5" />
              <stop offset="1" stopColor="#C8B89E" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path className="ir-land" d="M40 150 C120 90 300 80 430 130 C470 190 470 260 420 330 C400 420 380 520 330 600 C260 560 200 480 120 440 C60 400 30 300 40 150 Z" />
          <path className="ir-land" d="M700 120 C800 60 1000 70 1160 120 C1180 220 1160 320 1080 380 C980 420 880 470 790 520 C740 480 700 420 710 330 C690 260 680 180 700 120 Z" />
          <text x="250" y="70" textAnchor="middle" className="ir-hubs-region">Estados Unidos · a expansão</text>
          <text x="930" y="60" textAnchor="middle" className="ir-hubs-region">Europa · a base</text>
          <circle cx={hq.x} cy={hq.y} r="120" fill="url(#ir-glow)" className="ir-hubs-glow" />
          {order.map((id, i) => {
            const t = HUBS.find((x) => x.id === id)!
            const mx = (hq.x + t.x) / 2
            const lift = t.region === 'us' ? 190 : 70
            const my = Math.min(hq.y, t.y) - lift
            return <path key={id} className={`ir-arc ${t.region === 'us' ? 'is-us' : ''} ${sel === id ? 'is-on' : ''}`} style={v({ '--i': i })} pathLength={1} d={`M${hq.x} ${hq.y} Q ${mx} ${my} ${t.x} ${t.y}`} />
          })}
          {HUBS.map((t, i) => (
            <g
              key={t.id}
              className={`ir-hub ${t.hq ? 'is-hq' : ''} ${sel === t.id ? 'is-on' : ''}`}
              style={v({ '--i': i })}
              role="button"
              tabIndex={0}
              aria-pressed={sel === t.id}
              aria-label={`${t.name} · ${t.tag}`}
              onClick={() => setSel(t.id)}
              onKeyDown={(e) => onKey(e, t.id)}
              data-hub={t.id}
            >
              <circle cx={t.x} cy={t.y} r="34" className="ir-hub-hit" />
              <circle cx={t.x} cy={t.y} r={t.hq ? 22 : 15} className="ir-hub-ring" />
              <circle cx={t.x} cy={t.y} r={t.hq ? 10 : 7} className="ir-hub-dot" />
              <text x={t.lx} y={t.ly} textAnchor={t.anchor} className="ir-hub-name" data-label>
                {t.name}
              </text>
              <text x={t.lx} y={t.ly + 26} textAnchor={t.anchor} className="ir-hub-tag" data-label>
                {t.tag}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="ir-hubs-side">
        <div className="ir-hub-card" aria-live="polite" data-testid="hub-card">
          <p className="ir-mini">{h.region === 'us' ? 'Estados Unidos · a expansão' : 'Europa · a base'}</p>
          <h3>
            {h.name} <span>· {h.tag}</span>
          </h3>
          {h.s25 ? <p>{h.s25}</p> : null}
          {h.hq ? <p>Lisboa mantém a direção criativa, o produto, a tecnologia e as finanças.</p> : <p>Cada hub pode começar com duas pessoas.</p>}
        </div>
        <div className="ir-hub-lists">
          <div>
            <p className="ir-mini">Europa · a base</p>
            <ul>
              {HUBS.filter((x) => x.region === 'eu').map((x) => (
                <li key={x.id}>
                  <button type="button" className={sel === x.id ? 'is-on' : ''} onClick={() => setSel(x.id)} aria-pressed={sel === x.id}>
                    {x.name} · {x.tag}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="ir-mini">Estados Unidos · a expansão</p>
            <ul>
              {HUBS.filter((x) => x.region === 'us').map((x) => (
                <li key={x.id}>
                  <button type="button" className={sel === x.id ? 'is-on' : ''} onClick={() => setSel(x.id)} aria-pressed={sel === x.id}>
                    {x.name} · {x.tag}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ═══════════ Slide 25 · Construir. Validar. Escalar. ═══════════ */

export function ExpansionSteps() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const us = HUBS.filter((x) => x.region === 'us').sort((a, b) => (a.id === 'nova-iorque' ? -1 : b.id === 'nova-iorque' ? 1 : a.id === 'los-angeles' ? -1 : 1))
  return (
    <div ref={ref} className="ir-exp" data-testid="expansion">
      <ol className="ir-exp-steps">
        {EXPANSION.map((s, i) => (
          <li key={s.n} style={v({ '--i': i })}>
            <span className="ir-exp-n">{s.n}</span>
            <div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
            {i < 2 ? <span className="ir-exp-arrow" aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
      <div className="ir-globes">
        {us.map((x, i) => (
          <div key={x.id} className="ir-globe" style={v({ '--i': i })}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <clipPath id={`ir-gc-${x.id}`}>
                  <circle cx="60" cy="60" r="56" />
                </clipPath>
              </defs>
              <circle cx="60" cy="60" r="56" className="ir-globe-bg" />
              <g clipPath={`url(#ir-gc-${x.id})`} className="ir-globe-grid">
                {Array.from({ length: 13 }, (_, r) =>
                  Array.from({ length: 13 }, (_, c) => {
                    const dx = c * 10 + (r % 2) * 5
                    const keep = Math.sin(r * 1.7 + c * (i + 1.3)) > -0.35
                    return keep ? <circle key={`${r}-${c}`} cx={dx} cy={r * 10} r="1.6" /> : null
                  }),
                )}
              </g>
              <circle cx="60" cy="60" r="16" className="ir-globe-pulse" />
              <circle cx="60" cy="60" r="6" className="ir-globe-dot" />
            </svg>
            <h4>{x.name}</h4>
            <p>{x.s25}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═══════════ Slide 26 · Trajetória de escala (bars + ceiling) ═══════════ */

export function CadenceBars() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-cad" data-testid="cadence">
      <div className="ir-cad-plot">
        <span className="ir-cad-cap">
          <span>Teto: 5 por dia · 1.825 por ano</span>
        </span>
        {CADENCE.map((c, i) => (
          <div key={c.y} className={`ir-cad-b ${c.hi ? 'is-hi' : ''} ${c.cap ? 'is-cap' : ''}`} style={v({ '--h': c.n / 1825, '--i': i })}>
            <span className="ir-cad-v">{c.v}</span>
            <span className="ir-cad-col" />
            <span className="ir-cad-y">{c.y}</span>
            <span className="ir-cad-r">{c.r}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═══════════ Slide 27 · Potencial a cinco anos (scroll-drawn curve) ═══════════ */

const GC = { w: 1000, h: 540, l: 70, r: 950, t: 60, b: 450 }
const gx = (i: number) => GC.l + ((GC.r - GC.l) * i) / 4
const gy = (n: number) => GC.b - ((GC.b - GC.t) * n) / 100
function curvePath() {
  const pts = FIVE_YEAR.map((d, i) => [gx(i), gy(d.n)])
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    const cx = (x1 - x0) * 0.5
    d += ` C ${x0 + cx} ${y0}, ${x1 - cx} ${y1}, ${x1} ${y1}`
  }
  return d
}
const CURVE = curvePath()

export function GrowthCurve() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'sticky', undefined, STICKY_TOP)
  const [tip, setTip] = useState<number | null>(null)
  return (
    <div ref={ref} className="ir-curve" data-testid="growth-curve">
      <div className="ir-curve-stage">
        <div className="ir-wrap ir-curve-inner">
          <div className="ir-curve-copy">
            <p className="ir-kicker">
              <span className="ir-kicker-n">27</span>Potencial financeiro a cinco anos.
            </p>
            <h2 className="ir-display">
              Com produtividade constante por colaboração, <em>a faturação chega aos 95,65&nbsp;M€ no ano 5.</em>
            </h2>
            <div className="ir-curve-16">
              <span className="ir-curve-16-v">16×</span>
              <p>faturação do 5.º ano face ao 1.º, com 16× as colaborações</p>
            </div>
            <Badge>Ilustrativo</Badge>
          </div>
          <figure className="ir-curve-fig">
            <svg viewBox={`0 0 ${GC.w} ${GC.h}`} role="img" aria-label="Faturação ilustrativa: Ano 1 5,98 M€, Ano 2 11,96 M€, Ano 3 23,91 M€, Ano 4 47,83 M€, Ano 5 95,65 M€.">
              <defs>
                <linearGradient id="ir-curve-g" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#C8B89E" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#C8B89E" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 25, 50, 75, 100].map((t) => (
                <line key={t} x1={GC.l} x2={GC.r} y1={gy(t)} y2={gy(t)} className="ir-grid" />
              ))}
              <path className="ir-curve-area" d={`${CURVE} L${GC.r} ${GC.b} L${GC.l} ${GC.b} Z`} fill="url(#ir-curve-g)" />
              <path className="ir-curve-line" d={CURVE} pathLength={1} data-testid="curve-line" />
              {FIVE_YEAR.map((d, i) => {
                const x = gx(i)
                const y = gy(d.n)
                const above = i < 4
                return (
                  <g
                    key={d.y}
                    className={`ir-curve-pt ${tip === i ? 'is-tip' : ''}`}
                    style={v({ '--i': i })}
                    tabIndex={0}
                    role="img"
                    aria-label={`${d.y}: ${d.c}, ${d.v}`}
                    onMouseEnter={() => setTip(i)}
                    onMouseLeave={() => setTip(null)}
                    onFocus={() => setTip(i)}
                    onBlur={() => setTip(null)}
                  >
                    <circle cx={x} cy={y} r="26" className="ir-curve-hit" />
                    <circle cx={x} cy={y} r={i === 4 ? 11 : 8} className="ir-curve-dot" />
                    <text x={i === 4 ? x - 26 : x} y={i === 4 ? y + 2 : above ? y - 24 : y + 40} textAnchor={i === 4 ? 'end' : 'middle'} className="ir-curve-v">
                      {d.v}
                    </text>
                    <text x={x} y={GC.b + 36} textAnchor="middle" className="ir-curve-y">{d.y}</text>
                    <text x={x} y={GC.b + 62} textAnchor="middle" className="ir-curve-c">{d.c}</text>
                    <g className="ir-curve-tip">
                      <rect x={Math.min(x - 90, GC.w - 190)} y={y - 104} width="180" height="56" rx="4" />
                      <text x={Math.min(x, GC.w - 100)} y={y - 82} textAnchor="middle">{`${d.y} · ${d.c}`}</text>
                      <text x={Math.min(x, GC.w - 100)} y={y - 58} textAnchor="middle" className="is-b">{d.v}</text>
                    </g>
                  </g>
                )
              })}
            </svg>
            <figcaption className="ir-note">
              Ilustrativo: produtividade comercial constante por colaboração, incl. coleção própria; efeito de catálogo não modelado separadamente; não validado comercialmente.
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  )
}

/* ═══════════ Slide 28 · Para lá da moda (semicircle rings) ═══════════ */

export function BeyondRings() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const arc = (r: number) => `M${400 - r} 420 A${r} ${r} 0 0 1 ${400 + r} 420`
  return (
    <div ref={ref} className="ir-beyond" data-testid="beyond">
      <svg viewBox="0 0 800 470" role="img" aria-label="Moda no núcleo; Edição · Arte & design no plano; Media · Colecionáveis · Experiências como opções de longo prazo.">
        <path d={`${arc(380)} Z`} className="ir-by-outer" style={v({ '--i': 2 })} />
        <path d={arc(380)} className="ir-by-outer-line" pathLength={1} style={v({ '--i': 2 })} />
        <path d={`${arc(260)} Z`} className="ir-by-mid" style={v({ '--i': 1 })} />
        <path d={`${arc(140)} Z`} className="ir-by-core" style={v({ '--i': 0 })} />
        <line x1="10" x2="790" y1="420" y2="420" className="ir-axis" />
        <text x="400" y="372" textAnchor="middle" className="ir-by-t is-core">Moda</text>
        <g style={v({ '--i': 1 })} className="ir-by-lbl">
          <text x="400" y="212" textAnchor="middle" className="ir-by-t">Edição · Arte &amp; design</text>
          <text x="400" y="244" textAnchor="middle" className="ir-by-s">No plano</text>
        </g>
        <g style={v({ '--i': 2 })} className="ir-by-lbl">
          <text x="400" y="100" textAnchor="middle" className="ir-by-s">Opções de longo prazo</text>
          <text x="400" y="134" textAnchor="middle" className="ir-by-t">Media · Colecionáveis · Experiências</text>
        </g>
      </svg>
      <ul className="ir-by-legend">
        <li>
          <span className="ir-sw" style={{ background: '#121212' }} />
          <span>Moda</span>
        </li>
        <li>
          <span className="ir-sw" style={{ background: 'var(--wine)' }} />
          <span>
            Edição · Arte &amp; design<small>No plano</small>
          </span>
        </li>
        <li>
          <span className="ir-sw" style={{ background: '#e7dfd1' }} />
          <span>
            Media · Colecionáveis · Experiências<small>Opções de longo prazo</small>
          </span>
        </li>
      </ul>
    </div>
  )
}

/* ═══════════ Slide 30 · Estrutura 60/40 ═══════════ */

export function CapBar() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-cap" data-testid="cap-bar">
      <div className="ir-cap-bar">
        <span className="ir-cap-seg is-f">
          <span className="ir-cap-pct">60%</span>
          <span className="ir-cap-k">Fundador</span>
          <span className="ir-cap-amt">Valorização pre-money · 900.000 €</span>
        </span>
        <span className="ir-cap-seg is-s">
          <span className="ir-cap-pct">40%</span>
          <span className="ir-cap-k">Investidores Seed</span>
          <span className="ir-cap-amt">Investimento · 600.000 €</span>
        </span>
      </div>
      <div className="ir-cap-total">
        <span className="ir-mini">Post-money</span>
        <Count value="1,5 M€" className="ir-cap-total-v" />
        <span className="ir-cap-eq">900.000 € + 600.000 € = 1.500.000 €</span>
      </div>
    </div>
  )
}

/* ═══════════ Slide 34 · Anexo A1 · Utilização dos fundos (donut + bars) ═══════════ */

export function FundsDonut() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const [sel, setSel] = useState<number | null>(null)
  const R = 150
  const C = 2 * Math.PI * R
  let acc = 0
  const f = sel === null ? null : FUNDS[sel]
  return (
    <div ref={ref} className="ir-donut" data-testid="donut">
      <div className="ir-donut-fig">
        <svg viewBox="0 0 400 400" role="group" aria-label="Utilização dos fundos: sete rubricas, total 600.000 €">
          <defs>
            <mask id="ir-donut-mask">
              <circle cx="200" cy="200" r={R} className="ir-donut-sweep" pathLength={1} transform="rotate(-90 200 200)" />
            </mask>
          </defs>
          <g mask="url(#ir-donut-mask)">
            {FUNDS.map((x, i) => {
              const len = (x.n / 100) * C
              const off = acc
              acc += len
              return (
                <circle
                  key={x.k}
                  cx="200"
                  cy="200"
                  r={R}
                  className={`ir-donut-s ir-f${i} ${sel === i ? 'is-on' : ''} ${sel !== null && sel !== i ? 'is-dim' : ''}`}
                  strokeDasharray={`${Math.max(0, len - 2.5).toFixed(2)} ${(C - len + 2.5).toFixed(2)}`}
                  strokeDashoffset={(-off).toFixed(2)}
                  transform="rotate(-90 200 200)"
                  role="button"
                  tabIndex={0}
                  aria-label={`${x.k}: ${x.v} · ${x.pct}`}
                  aria-pressed={sel === i}
                  onClick={() => setSel(sel === i ? null : i)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSel(sel === i ? null : i)
                    }
                  }}
                  data-slice={i}
                />
              )
            })}
          </g>
        </svg>
        <div className="ir-donut-c" aria-live="polite">
          {f ? (
            <>
              <span className="ir-donut-c-v">{f.pct}</span>
              <span className="ir-donut-c-a">{f.v}</span>
              <span className="ir-donut-c-k">{f.k}</span>
            </>
          ) : (
            <>
              <span className="ir-mini">Total</span>
              <span className="ir-donut-c-v">600.000 €</span>
            </>
          )}
        </div>
      </div>
      <ol className="ir-donut-legend">
        {FUNDS.map((x, i) => (
          <li key={x.k} style={v({ '--w': x.n / 31.9, '--i': i })}>
            <button type="button" className={`${sel === i ? 'is-on' : ''} ${i < 2 ? 'is-top' : ''}`} onClick={() => setSel(sel === i ? null : i)} aria-pressed={sel === i} data-legend={i}>
              <span className={`ir-sw ir-f${i}`} />
              <span className="ir-donut-k">{x.k}</span>
              <span className="ir-donut-v">
                {x.v} · {x.pct}
              </span>
              <span className="ir-donut-bar">
                <span className={`ir-f${i}`} />
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ═══════════ Slide 35 · Anexo A2 · margem (waterfall) + tabela ═══════════ */

export function MarginWaterfall() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  let acc = 0
  return (
    <div ref={ref} className="ir-wf" data-testid="waterfall">
      <p className="ir-mini">Estrutura de margem consolidada</p>
      {MARGIN_STACK.map((m, i) => {
        const start = acc
        acc += m.n
        return (
          <div key={m.k} className="ir-wf-row" style={v({ '--s': start / 100, '--w': m.n / 100, '--i': i })}>
            <span className="ir-wf-k">{m.k}</span>
            <span className="ir-wf-track">
              <span className="ir-wf-fill" />
            </span>
            <span className="ir-wf-v">{m.v}</span>
          </div>
        )
      })}
      <div className="ir-wf-row is-total" style={v({ '--s': acc / 100, '--w': 30.4 / 100, '--i': 7 })}>
        <span className="ir-wf-k">Margem de contribuição</span>
        <span className="ir-wf-track">
          <span className="ir-wf-fill" />
        </span>
        <span className="ir-wf-v">30,4%</span>
      </div>
    </div>
  )
}

export function UnitTable() {
  return (
    <div className="ir-scroll-x">
      <table className="ir-table ir-table--unit">
        <thead>
          <tr>
            {UNIT_TABLE.head.map((h, i) => (
              <th key={h} scope="col" className={i ? 'is-num' : ''}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {UNIT_TABLE.rows.map((r, ri) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {r.slice(1).map((c, ci) => (
                <td key={ci} className="is-num">
                  {ci === 4 ? (
                    <span className="ir-mbar" style={v({ '--w': UNIT_TABLE.marginN[ri] / 50 })}>
                      <span />
                      {c}
                    </span>
                  ) : (
                    c
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ═══════════ Slide 31 · Marcos do primeiro ano ═══════════ */

export function MilestoneTrack() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-ms" data-testid="milestones">
      <p className="ir-mini">colaborações acumuladas · pré-lançamento: 16+ em preparação</p>
      <div className="ir-ms-plot">
        {MILESTONES.map((m, i) => (
          <div key={m.k} className={`ir-ms-b ${m.pre ? 'is-pre' : ''} ${m.hi ? 'is-hi' : ''}`} style={v({ '--h': m.n / 104, '--i': i })}>
            <span className="ir-ms-v">{m.pre ? m.v : <Count value={m.v} />}</span>
            <span className="ir-ms-col" />
            <span className="ir-ms-k">{m.k}</span>
            <span className="ir-ms-g">{m.goal}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SeriesAChecklist() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  return (
    <div ref={ref} className="ir-checks" data-testid="series-a">
      <p className="ir-mini ir-checks-h">Série A, condicionada ao desempenho</p>
      <ul>
        {SERIES_A.map((s, i) => (
          <li key={s} style={v({ '--i': i })}>
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="14" />
              <path d="M9 16.5 L14 21 L23 11" pathLength={1} />
            </svg>
            {s}
          </li>
        ))}
      </ul>
      <span className="ir-checks-chev" aria-hidden="true" />
      <p className="ir-checks-box">Série A: dimensão e calendário definidos pelos resultados</p>
    </div>
  )
}

export function UnitTableFold() {
  return (
    <Fold summary="Tabela completa · Economia unitária por produto" id="a2-tabela">
      <UnitTable />
    </Fold>
  )
}

