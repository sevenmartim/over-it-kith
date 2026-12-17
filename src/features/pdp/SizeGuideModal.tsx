import { useEffect, useId, useState } from 'react'
import { CloseIcon } from '../../components/Icons'
import { SIZE_CHARTS, formatMeasure, recommendSize, type ChartKind, type SizeChart, type Unit } from './pdpData'
import { useModalBehavior } from './useModalBehavior'

export interface SizeGuideModalProps {
  open: boolean
  onClose: () => void
  /** Chart to open on (usually chartFor(product)) */
  chart: SizeChart
  /** Sizes actually offered for the product; rows outside this list are dimmed */
  availableSizes?: string[]
  /** Currently selected size — highlighted in the table */
  selectedSize?: string | null
  /** Called when the shopper picks a size from the table or fit finder */
  onSelectSize?: (size: string) => void
  productTitle?: string
  /** Initial unit (default 'cm') */
  defaultUnit?: Unit
}

const UNIT_KEY = 'overit.sizeguide.unit'
const TAB_ORDER: ChartKind[] = ['tops', 'bottoms', 'footwear', 'womens-footwear', 'kids']

/** Interactive size guide: chart tabs, cm/in toggle, row selection and a fit finder. */
export default function SizeGuideModal({
  open,
  onClose,
  chart: initialChart,
  availableSizes,
  selectedSize,
  onSelectSize,
  productTitle,
  defaultUnit = 'cm',
}: SizeGuideModalProps) {
  const ref = useModalBehavior<HTMLDivElement>(open, onClose)
  const titleId = useId()
  const [kind, setKind] = useState<ChartKind>(initialChart.kind)
  const [unit, setUnitState] = useState<Unit>(() => {
    try {
      const u = localStorage.getItem(UNIT_KEY)
      return u === 'in' || u === 'cm' ? u : defaultUnit
    } catch {
      return defaultUnit
    }
  })
  const [body, setBody] = useState('')

  useEffect(() => {
    if (open) {
      setKind(initialChart.kind)
      setBody('')
    }
  }, [open, initialChart.kind])

  if (!open) return null

  const chart = SIZE_CHARTS[kind]
  const isProductChart = kind === initialChart.kind
  const setUnit = (u: Unit) => {
    setUnitState(u)
    try {
      localStorage.setItem(UNIT_KEY, u)
    } catch {
      /* ignore */
    }
  }

  const fit = chart.fitColumn
  const fitConvertible = fit ? chart.convertible[fit.index] : false
  const bodyNum = parseFloat(body.replace(',', '.'))
  const bodyCm = fitConvertible && unit === 'in' ? bodyNum * 2.54 : bodyNum
  const recommended = fit && body ? recommendSize(chart, bodyCm) : null
  const midRow = chart.rows[Math.floor(chart.rows.length / 2)]
  const placeholder = fit
    ? formatMeasure(
        typeof midRow.values[fit.index] === 'number' ? Math.round((midRow.values[fit.index] as number) - fit.ease) : midRow.values[fit.index],
        fitConvertible,
        unit,
      )
    : ''
  const canSelect = (size: string) => isProductChart && !!onSelectSize && (!availableSizes || availableSizes.includes(size))

  return (
    <div className="fixed inset-0 z-[90] flex items-end md:items-center justify-center" role="presentation">
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={onClose} aria-hidden="true" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative bg-white w-full md:w-[760px] max-h-[92vh] md:max-h-[86vh] flex flex-col animate-slide-down outline-none"
      >
        <header className="shrink-0 flex items-center justify-between h-14 md:h-16 px-5 md:px-8 border-b border-hair">
          <div className="min-w-0">
            <h2 id={titleId} className="micro !text-[12px] font-semibold">
              Size Guide
            </h2>
            {productTitle ? <p className="text-[11px] text-muted truncate">{productTitle}</p> : null}
          </div>
          <button onClick={onClose} aria-label="Close size guide" className="h-10 w-10 -mr-2 flex items-center justify-center hover:bg-tile">
            <CloseIcon />
          </button>
        </header>

        <div className="overflow-y-auto px-5 md:px-8 pb-8">
          {/* Chart tabs + unit toggle */}
          <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-4 pt-5">
            <div className="no-scrollbar flex gap-5 overflow-x-auto border-b border-hair -mx-5 px-5 md:mx-0 md:px-0 md:border-0" role="tablist" aria-label="Size chart">
              {TAB_ORDER.map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={k === kind}
                  onClick={() => setKind(k)}
                  className={`shrink-0 micro !text-[10px] h-9 border-b-2 transition-colors ${
                    k === kind ? 'border-black text-black' : 'border-transparent text-muted hover:text-black'
                  }`}
                >
                  {SIZE_CHARTS[k].title}
                </button>
              ))}
            </div>
            <div className="flex self-start md:self-auto border border-black" role="radiogroup" aria-label="Units">
              {(['cm', 'in'] as Unit[]).map((u) => (
                <button
                  key={u}
                  role="radio"
                  aria-checked={unit === u}
                  onClick={() => setUnit(u)}
                  className={`micro !text-[10px] h-8 w-12 transition-colors ${unit === u ? 'bg-black text-white' : 'bg-white text-black hover:bg-tile'}`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          <p className="text-[12px] text-muted mt-4">
            Measurements in {unit === 'cm' ? 'centimeters' : 'inches'}.{' '}
            {isProductChart && onSelectSize ? 'Select a row to choose your size.' : null}
          </p>

          {/* Table */}
          <div className="mt-4 overflow-x-auto -mx-5 px-5 md:mx-0 md:px-0">
            <table className="w-full min-w-[300px] text-[12px] border-collapse">
              <thead>
                <tr className="border-b border-black">
                  <th scope="col" className="micro !text-[10px] text-left font-semibold h-10 pr-3">
                    Size
                  </th>
                  {chart.columns.map((c) => (
                    <th key={c} scope="col" className="micro !text-[10px] text-right font-semibold h-10 px-2 md:px-3 last:pr-0">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chart.rows.map((row) => {
                  const selectable = canSelect(row.size)
                  const isSelected = isProductChart && selectedSize === row.size
                  const isRecommended = recommended === row.size
                  const dim = isProductChart && availableSizes && !availableSizes.includes(row.size)
                  return (
                    <tr
                      key={row.size}
                      onClick={selectable ? () => onSelectSize?.(row.size) : undefined}
                      className={`border-b border-hair transition-colors ${selectable ? 'cursor-pointer hover:bg-tile' : ''} ${
                        isSelected ? '!bg-black text-white' : isRecommended ? 'bg-tile' : ''
                      } ${dim ? 'text-neutral-300' : ''}`}
                    >
                      <th scope="row" className="text-left font-semibold h-11 pr-3">
                        {selectable ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              onSelectSize?.(row.size)
                            }}
                            aria-pressed={isSelected}
                            aria-label={`Select size ${row.size}`}
                            className="micro !text-[11px] text-left"
                          >
                            {row.size}
                          </button>
                        ) : (
                          <span className="micro !text-[11px]">{row.size}</span>
                        )}
                        {isRecommended ? (
                          <span className={`ml-2 micro !text-[8px] px-1.5 py-0.5 ${isSelected ? 'bg-white text-black' : 'bg-black text-white'}`}>
                            Your fit
                          </span>
                        ) : null}
                      </th>
                      {row.values.map((v, i) => (
                        <td key={i} className="text-right tabular-nums px-2 md:px-3 last:pr-0">
                          {formatMeasure(v, chart.convertible[i], unit)}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Fit finder */}
          {fit ? (
            <div className="mt-8 bg-tile p-5">
              <p className="micro !text-[10px] font-semibold">Fit Finder</p>
              <div className="mt-3 flex flex-col sm:flex-row sm:items-end gap-3">
                <label className="flex-1">
                  <span className="block text-[12px] text-muted mb-1.5">
                    {fit.label} ({fitConvertible ? unit : 'cm'})
                  </span>
                  <input
                    className="input !h-11 !bg-white"
                    inputMode="decimal"
                    placeholder={`e.g. ${placeholder}`}
                    value={body}
                    onChange={(e) => setBody(e.target.value.replace(/[^\d.,]/g, ''))}
                    aria-describedby={`${titleId}-fit`}
                  />
                </label>
                <button
                  className="btn-black !h-11 !px-6 shrink-0"
                  disabled={!recommended || !canSelect(recommended)}
                  onClick={() => recommended && onSelectSize?.(recommended)}
                >
                  {recommended ? `Select ${recommended}` : 'Select'}
                </button>
              </div>
              <p id={`${titleId}-fit`} className="text-[12px] mt-3 min-h-[18px]" aria-live="polite">
                {!body
                  ? 'Enter your measurement for a size recommendation.'
                  : recommended
                    ? `We recommend size ${recommended}${!isProductChart ? ' in this category' : ''}.`
                    : Number.isFinite(bodyNum)
                      ? 'Outside our size range — contact our stylists for help.'
                      : 'Please enter a number.'}
              </p>
            </div>
          ) : null}

          {/* How to measure */}
          <div className="mt-8">
            <p className="micro !text-[10px] font-semibold mb-3">How to Measure</p>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {chart.howToMeasure.map((m) => (
                <div key={m.label} className="border-t border-hair pt-3">
                  <dt className="micro !text-[10px]">{m.label}</dt>
                  <dd className="text-[12px] text-muted mt-1 leading-relaxed">{m.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}
