import { useEffect, useState } from 'react'

export interface CountdownParts {
  /** Milliseconds remaining (0 once complete) */
  remaining: number
  days: number
  hours: number
  minutes: number
  seconds: number
  done: boolean
}

export function splitMs(ms: number): CountdownParts {
  const remaining = Math.max(0, ms)
  const s = Math.floor(remaining / 1000)
  return {
    remaining,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: remaining <= 0,
  }
}

/** Ticks once per second until `target` is reached. */
export function useCountdown(target: string | number | Date): CountdownParts {
  const t = new Date(target).getTime()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    setNow(Date.now())
    if (Date.now() >= t) return
    const id = window.setInterval(() => {
      const n = Date.now()
      setNow(n)
      if (n >= t) window.clearInterval(id)
    }, 1000)
    return () => window.clearInterval(id)
  }, [t])

  return splitMs(t - now)
}

/** Current timestamp, refreshed on an interval (default 30s). */
export function useNow(intervalMs = 30_000): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}
