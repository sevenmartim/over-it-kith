import { useMemo } from 'react'
import type { StoreLocation } from './data'
import { EUROPE_DOTS, WORLD_DOTS, type DotGrid } from './mapDots'

export type MapView = 'world' | 'europe'

export interface StoreMapProps {
  stores: StoreLocation[]
  activeSlug?: string | null
  onSelect?: (slug: string) => void
  view: MapView
  onViewChange?: (view: MapView) => void
  className?: string
}

const CELL = 10

function project(grid: DotGrid, lat: number, lng: number) {
  const cols = grid.rows[0].length
  const rows = grid.rows.length
  const x = ((lng - grid.lon0) / grid.step) * CELL + CELL / 2
  const y = ((grid.lat0 - lat) / grid.step) * CELL + CELL / 2
  return { left: (x / (cols * CELL)) * 100, top: (y / (rows * CELL)) * 100 }
}

function dotsPath(grid: DotGrid) {
  const size = CELL * 0.34
  const off = (CELL - size) / 2
  let d = ''
  grid.rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '1') d += `M${c * CELL + off} ${r * CELL + off}h${size}v${size}h-${size}z`
    }
  })
  return d
}

/**
 * Dot-matrix "map-style" store locator. Pure SVG land mask (Natural Earth 110m) with
 * HTML pin overlay so labels stay crisp at any width.
 */
export default function StoreMap({ stores, activeSlug, onSelect, view, onViewChange, className = '' }: StoreMapProps) {
  const grid = view === 'world' ? WORLD_DOTS : EUROPE_DOTS
  const path = useMemo(() => dotsPath(grid), [grid])
  const w = grid.rows[0].length * CELL
  const h = grid.rows.length * CELL

  const europe = stores.filter((s) => s.region === 'europe')
  const visible = view === 'world' ? stores : europe
  const europeCenter = useMemo(() => {
    if (!europe.length) return null
    const lat = europe.reduce((a, s) => a + s.coords.lat, 0) / europe.length
    const lng = europe.reduce((a, s) => a + s.coords.lng, 0) / europe.length
    return project(WORLD_DOTS, lat, lng)
  }, [europe])

  // Draw the active pin last so it sits on top.
  const ordered = [...visible].sort((a, b) => Number(a.slug === activeSlug) - Number(b.slug === activeSlug))

  return (
    <div className={`relative bg-tile ${className}`}>
      <div className="relative md:absolute mx-3 mt-3 md:m-0 md:left-5 md:top-5 z-20 inline-flex border border-black bg-white" role="group" aria-label="Map view">
        {(['world', 'europe'] as MapView[]).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => onViewChange?.(v)}
            className={`micro h-8 px-3 md:px-4 transition-colors ${view === v ? 'bg-black text-white' : 'bg-white text-black hover:bg-tile'}`}
          >
            {v === 'world' ? 'World' : 'Europe'}
          </button>
        ))}
      </div>

      <div className="relative mx-auto" style={{ maxWidth: view === 'europe' ? 640 : undefined }}>
        <svg viewBox={`0 0 ${w} ${h}`} className="block w-full h-auto" role="img" aria-label={view === 'world' ? 'World map of OVER IT flagships' : 'Map of OVER IT flagships in Europe'}>
          <path d={path} fill="#B5B5B5" />
        </svg>

        {/* Europe cluster shortcut in world view */}
        {view === 'world' && europeCenter && europe.length > 1 ? (
          <button
            type="button"
            onClick={() => onViewChange?.('europe')}
            className="absolute z-10 hidden md:block -translate-y-1/2 -translate-x-full micro whitespace-nowrap bg-white border border-black px-2 py-1 text-[10px] hover:bg-black hover:text-white transition-colors"
            style={{ left: `calc(${europeCenter.left}% - 22px)`, top: `${europeCenter.top}%` }}
          >
            Europe · {europe.length}
          </button>
        ) : null}

        {ordered.map((s) => {
          const pos = project(grid, s.coords.lat, s.coords.lng)
          const active = s.slug === activeSlug
          const showLabel = active || view === 'europe' || s.region !== 'europe'
          return (
            <button
              key={s.slug}
              type="button"
              onClick={() => onSelect?.(s.slug)}
              aria-label={`${s.name}, ${s.neighborhood}`}
              aria-current={active ? 'true' : undefined}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 ${active ? 'z-30' : 'z-10'}`}
              style={{ left: `${pos.left}%`, top: `${pos.top}%` }}
            >
              <span className="relative flex items-center justify-center">
                {active ? <span className="absolute h-6 w-6 md:h-8 md:w-8 border border-black animate-ping opacity-30" aria-hidden /> : null}
                <span
                  className={`block transition-all ${
                    active ? 'h-3.5 w-3.5 md:h-4 md:w-4 bg-black ring-2 ring-white' : 'h-2.5 w-2.5 md:h-3 md:w-3 bg-black ring-2 ring-white group-hover:scale-125'
                  } ${s.status === 'coming-soon' ? '!bg-white border border-black' : ''}`}
                />
              </span>
              {showLabel ? (
                <span
                  className={`absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap micro text-[9px] md:text-[10px] px-1.5 py-0.5 transition-colors ${
                    active ? 'bg-black text-white' : 'bg-white/90 text-black group-hover:bg-black group-hover:text-white'
                  }`}
                >
                  {s.city}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}
