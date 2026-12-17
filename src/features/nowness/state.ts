import { useCallback, useEffect, useState } from 'react'

const EVENT = 'nw:storage'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

/** localStorage-backed state, kept in sync across every component (and tab) that uses the same key. */
export function useLocalState<T>(key: string, fallback: T): [T, (next: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => read(key, fallback))

  useEffect(() => {
    const sync = (e: Event) => {
      if (e instanceof StorageEvent && e.key !== key) return
      if (e instanceof CustomEvent && e.detail !== key) return
      setValue(read(key, fallback))
    }
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = read(key, fallback)
      const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
      try {
        localStorage.setItem(key, JSON.stringify(resolved))
      } catch {
        /* storage full / disabled — keep in-memory state */
      }
      setValue(resolved)
      window.dispatchEvent(new CustomEvent(EVENT, { detail: key }))
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  )

  return [value, update]
}

function useSlugList(key: string) {
  const [list, setList] = useLocalState<string[]>(key, [])
  const has = useCallback((slug: string) => list.includes(slug), [list])
  const toggle = useCallback(
    (slug: string) => setList((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug])),
    [setList],
  )
  const clear = useCallback(() => setList([]), [setList])
  return { list, has, toggle, clear }
}

export const useQueue = () => useSlugList('nw:queue')
export const useMyPlaylist = () => useSlugList('nw:playlist')

export function useRatings() {
  const [ratings, setRatings] = useLocalState<Record<string, number>>('nw:ratings', {})
  const rate = useCallback(
    (slug: string, value: number) => setRatings((prev) => ({ ...prev, [slug]: prev[slug] === value ? 0 : value })),
    [setRatings],
  )
  return { ratings, rate }
}

/**
 * Sets document.title: "OVER IT — Watch" (landing), "OVER IT — Watch — {section}" (index pages),
 * or "OVER IT — {title}" for a single film (`film: true`).
 */
export function useDocTitle(title?: string, opts?: { film?: boolean }) {
  const film = !!opts?.film
  useEffect(() => {
    document.title = !title ? 'OVER IT — Watch' : film ? `OVER IT — ${title}` : `OVER IT — Watch — ${title}`
  }, [title, film])
}
