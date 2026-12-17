import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

type Politeness = 'polite' | 'assertive'
type Announce = (message: string, politeness?: Politeness) => void

const AnnounceContext = createContext<Announce>(() => {})

/**
 * Mount once near the root. Provides `useAnnounce()` for status messages
 * ("Added to bag", "24 results", "Size M selected") — WCAG 4.1.3.
 */
export default function LiveRegionProvider({ children }: { children: ReactNode }) {
  const [polite, setPolite] = useState('')
  const [assertive, setAssertive] = useState('')
  const timer = useRef<number | undefined>(undefined)

  const announce = useCallback<Announce>((message, politeness = 'polite') => {
    const set = politeness === 'assertive' ? setAssertive : setPolite
    // Clear first so repeating the same message is re-announced.
    set('')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => set(message), 60)
  }, [])

  return (
    <AnnounceContext.Provider value={announce}>
      {children}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {polite}
      </div>
      <div className="sr-only" role="alert" aria-live="assertive" aria-atomic="true">
        {assertive}
      </div>
    </AnnounceContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAnnounce(): Announce {
  return useContext(AnnounceContext)
}
