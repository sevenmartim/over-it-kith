import { useEffect, useState } from 'react'

/** Returns the current Date, refreshed every `intervalMs` (default 60s) so "Open now" badges stay live. */
export function useNow(intervalMs = 60_000): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}
