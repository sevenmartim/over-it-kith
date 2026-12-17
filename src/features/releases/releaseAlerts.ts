// "Notify Me" alerts, persisted to localStorage. No backend — a subscription is a
// local record { releaseId, email, createdAt }. A window event keeps every mounted
// component (cards, hero, "My Alerts" panel) in sync, including across tabs.

import { useCallback, useEffect, useState } from 'react'

export interface ReleaseAlert {
  releaseId: string
  email: string
  createdAt: string
}

export const ALERTS_KEY = 'overit.release-alerts.v1'
const EMAIL_KEY = 'overit.release-alerts.email.v1'
const EVENT = 'overit:release-alerts'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function read(): ReleaseAlert[] {
  try {
    const raw = localStorage.getItem(ALERTS_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? (parsed as ReleaseAlert[]) : []
  } catch {
    return []
  }
}

function write(alerts: ReleaseAlert[]) {
  try {
    localStorage.setItem(ALERTS_KEY, JSON.stringify(alerts))
  } catch {
    /* storage unavailable — keep in-memory only */
  }
  window.dispatchEvent(new Event(EVENT))
}

export function lastUsedEmail(): string {
  try {
    return localStorage.getItem(EMAIL_KEY) ?? ''
  } catch {
    return ''
  }
}

export function useReleaseAlerts() {
  const [alerts, setAlerts] = useState<ReleaseAlert[]>(read)

  useEffect(() => {
    const sync = () => setAlerts(read())
    const onStorage = (e: StorageEvent) => {
      if (e.key === ALERTS_KEY) sync()
    }
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const subscribe = useCallback((releaseId: string, email: string) => {
    const clean = email.trim().toLowerCase()
    const next = read().filter((a) => a.releaseId !== releaseId)
    next.push({ releaseId, email: clean, createdAt: new Date().toISOString() })
    write(next)
    try {
      localStorage.setItem(EMAIL_KEY, clean)
    } catch {
      /* ignore */
    }
  }, [])

  const unsubscribe = useCallback((releaseId: string) => {
    write(read().filter((a) => a.releaseId !== releaseId))
  }, [])

  const alertFor = useCallback((releaseId: string) => alerts.find((a) => a.releaseId === releaseId), [alerts])

  return { alerts, subscribe, unsubscribe, alertFor }
}
