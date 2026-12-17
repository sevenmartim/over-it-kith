import { useCallback, useEffect, useState } from 'react'

export const RECENT_SEARCHES_KEY = 'overit:recent-searches'

function read(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

function write(key: string, value: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full / disabled — ignore */
  }
}

/** Recent search terms persisted to localStorage, newest first, de-duplicated case-insensitively. */
export function useRecentSearches(max = 6, key = RECENT_SEARCHES_KEY) {
  const [recent, setRecent] = useState<string[]>(() => (typeof window === 'undefined' ? [] : read(key)))

  // keep tabs in sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) setRecent(read(key))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [key])

  const add = useCallback(
    (term: string) => {
      const t = term.trim().replace(/\s+/g, ' ')
      if (t.length < 2) return
      setRecent((prev) => {
        const next = [t, ...prev.filter((p) => p.toLowerCase() !== t.toLowerCase())].slice(0, max)
        write(key, next)
        return next
      })
    },
    [key, max],
  )

  const remove = useCallback(
    (term: string) => {
      setRecent((prev) => {
        const next = prev.filter((p) => p !== term)
        write(key, next)
        return next
      })
    },
    [key],
  )

  const clear = useCallback(() => {
    write(key, [])
    setRecent([])
  }, [key])

  return { recent, add, remove, clear }
}
