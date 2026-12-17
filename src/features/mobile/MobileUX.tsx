import { useEffect } from 'react'
import './mobile.css'

export interface MobileUXProps {
  /** Root class that scopes every rule in mobile.css. Default 'oi-mobile'. */
  rootClass?: string
}

/**
 * Activates the responsive fixes in mobile.css by adding a scope class to <html>.
 * Render once (e.g. at the top of the Layout). Renders nothing.
 */
export default function MobileUX({ rootClass = 'oi-mobile' }: MobileUXProps) {
  useEffect(() => {
    const html = document.documentElement
    html.classList.add(rootClass)
    return () => html.classList.remove(rootClass)
  }, [rootClass])
  return null
}
