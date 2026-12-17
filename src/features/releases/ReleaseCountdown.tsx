import { useEffect, useRef } from 'react'
import { useCountdown } from './useCountdown'

export interface ReleaseCountdownProps {
  /** Release moment — ISO string, epoch ms or Date */
  target: string | number | Date
  /**
   * - `block`: large boxed digits (hero / featured drop)
   * - `inline`: compact digits with unit labels (cards, rows)
   * - `text`: single line, e.g. "02D 14H 05M 09S"
   */
  variant?: 'block' | 'inline' | 'text'
  /** Colour scheme — use `light` on dark/photographic backgrounds */
  tone?: 'dark' | 'light'
  /** Label shown above the digits (block variant only) */
  label?: string
  /** Text rendered once the countdown reaches zero */
  doneLabel?: string
  /** Fired once when the countdown reaches zero */
  onComplete?: () => void
  className?: string
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function ReleaseCountdown({
  target,
  variant = 'inline',
  tone = 'dark',
  label = 'Releasing In',
  doneLabel = 'Available Now',
  onComplete,
  className = '',
}: ReleaseCountdownProps) {
  const { days, hours, minutes, seconds, done } = useCountdown(target)
  const fired = useRef(false)

  useEffect(() => {
    if (done && !fired.current) {
      fired.current = true
      onComplete?.()
    }
  }, [done, onComplete])

  const units: [string, string][] = [
    [pad(days), 'Days'],
    [pad(hours), 'Hrs'],
    [pad(minutes), 'Min'],
    [pad(seconds), 'Sec'],
  ]
  const a11y = done ? doneLabel : `${days} days, ${hours} hours, ${minutes} minutes remaining`
  const muted = tone === 'light' ? 'text-white/70' : 'text-muted'
  const ink = tone === 'light' ? 'text-white' : 'text-black'

  if (variant === 'text') {
    return (
      <span className={`micro tabular-nums ${ink} ${className}`} aria-label={a11y} role="timer">
        {done ? doneLabel : `${pad(days)}D ${pad(hours)}H ${pad(minutes)}M ${pad(seconds)}S`}
      </span>
    )
  }

  if (done) {
    return (
      <div className={className} role="timer" aria-label={a11y}>
        {variant === 'block' ? <p className={`micro ${muted} mb-3`}>{label}</p> : null}
        <p className={`micro inline-flex items-center gap-2 ${ink}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${tone === 'light' ? 'bg-white' : 'bg-black'} animate-pulse`} />
          {doneLabel}
        </p>
      </div>
    )
  }

  if (variant === 'block') {
    const box = tone === 'light' ? 'border-white/40 bg-black/20 backdrop-blur-sm' : 'border-hair bg-white'
    return (
      <div className={className} role="timer" aria-label={a11y}>
        <p className={`micro ${muted} mb-3`}>{label}</p>
        <div className="grid grid-cols-4 gap-1.5 md:gap-2 max-w-[360px]" aria-hidden="true">
          {units.map(([v, u]) => (
            <div key={u} className={`border ${box} flex flex-col items-center justify-center py-3 md:py-4`}>
              <span className={`text-[26px] md:text-[34px] leading-none font-semibold tabular-nums tracking-[-0.02em] ${ink}`}>{v}</span>
              <span className={`micro !text-[9px] mt-2 ${muted}`}>{u}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`flex items-end gap-3 md:gap-4 ${className}`} role="timer" aria-label={a11y}>
      {units.map(([v, u]) => (
        <div key={u} className="flex flex-col" aria-hidden="true">
          <span className={`text-[17px] md:text-[19px] leading-none font-semibold tabular-nums ${ink}`}>{v}</span>
          <span className={`micro !text-[9px] mt-1 ${muted}`}>{u}</span>
        </div>
      ))}
    </div>
  )
}
