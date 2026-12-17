import { useState, type CSSProperties, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

export interface PageTransitionProps {
  children: ReactNode
  /** `fade-up` (default, 8px lift + fade) or plain `fade`. */
  variant?: 'fade-up' | 'fade'
  /** Duration in ms. Default 420. */
  duration?: number
  /** Show the 2px black progress hairline at the top on navigation. Default true. */
  progressBar?: boolean
  /**
   * What triggers a transition. Defaults to `location.pathname` (query-string / hash
   * changes such as collection filters do NOT re-animate).
   */
  transitionKey?: string
  className?: string
  style?: CSSProperties
}

/**
 * Route-level enter transition. Wrap the router <Outlet /> with it:
 *   <main><PageTransition><Outlet /></PageTransition></main>
 * The wrapper is re-keyed on pathname, so each page mounts fresh and fades in.
 * No exit animation (keeps navigation instant, Kith-style). Reduced motion: no animation.
 */
export default function PageTransition({
  children,
  variant = 'fade-up',
  duration = 420,
  progressBar = true,
  transitionKey,
  className = '',
  style,
}: PageTransitionProps) {
  const { pathname } = useLocation()
  const key = transitionKey ?? pathname
  // Don't flash the progress bar / animate on the very first paint.
  const [initialKey] = useState(key)
  const navigated = key !== initialKey

  return (
    <>
      {progressBar && navigated ? <span key={`bar:${key}`} className="oi-route-bar" aria-hidden="true" /> : null}
      <div
        key={key}
        data-variant={variant}
        className={`${navigated ? 'oi-page' : ''} ${className}`.trim() || undefined}
        style={{ ['--oi-page-dur' as string]: `${duration}ms`, ...style }}
      >
        {children}
      </div>
    </>
  )
}
