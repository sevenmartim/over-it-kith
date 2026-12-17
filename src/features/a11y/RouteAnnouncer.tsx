import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

export interface RouteAnnouncerProps {
  /** id of the <main> landmark to receive focus after navigation. Default "main". */
  mainId?: string
  /** Move focus to <main> on route change (default true). Skipped for hash-only changes. */
  focusMain?: boolean
  /** What counts as a new page. Defaults to the pathname (e.g. pass a key that ignores PDP colourway swaps). */
  routeKey?: string
}

/**
 * SPA navigation does not announce new pages. This reads document.title after
 * each pathname change (Seo sets it) into a polite live region and moves focus
 * to <main>, so keyboard and screen reader users start at the new content.
 * Must render inside <BrowserRouter>.
 */
export default function RouteAnnouncer({ mainId = 'main', focusMain = true, routeKey }: RouteAnnouncerProps) {
  const { pathname: currentPath } = useLocation()
  const pathname = routeKey ?? currentPath
  const [message, setMessage] = useState('')
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    // Wait a tick so the new page's <Seo> has updated document.title.
    const t = window.setTimeout(() => {
      const h1 = document.querySelector('main h1')?.textContent?.trim()
      setMessage(document.title || h1 || 'Page loaded')
      if (focusMain) {
        const main = document.getElementById(mainId)
        if (main) {
          if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1')
          main.focus({ preventScroll: true })
        }
      }
    }, 120)
    return () => window.clearTimeout(t)
  }, [pathname, mainId, focusMain])

  return (
    <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  )
}
