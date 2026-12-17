import { useSyncExternalStore } from 'react'

/**
 * Tiny localStorage-backed external store. Every hook that subscribes to the
 * same key re-renders on change (same tab via listeners, other tabs via the
 * `storage` event), so no provider is strictly required.
 */
export interface PersistentStore<T> {
  get: () => T
  set: (next: T | ((prev: T) => T)) => void
  subscribe: (listener: () => void) => () => void
}

export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function createPersistentStore<T>(key: string, fallback: T, sanitize: (raw: unknown) => T = (r) => r as T): PersistentStore<T> {
  const listeners = new Set<() => void>()
  let cache: T | undefined

  const load = (): T => {
    try {
      return sanitize(readJSON<unknown>(key, fallback))
    } catch {
      return fallback
    }
  }

  const get = () => {
    if (cache === undefined) cache = typeof window === 'undefined' ? fallback : load()
    return cache
  }

  const emit = () => listeners.forEach((l) => l())

  const set: PersistentStore<T>['set'] = (next) => {
    const value = typeof next === 'function' ? (next as (p: T) => T)(get()) : next
    cache = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* quota / private mode — keep in memory */
    }
    emit()
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key !== key) return
    cache = load()
    emit()
  }

  const subscribe = (listener: () => void) => {
    if (listeners.size === 0 && typeof window !== 'undefined') window.addEventListener('storage', onStorage)
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0 && typeof window !== 'undefined') window.removeEventListener('storage', onStorage)
    }
  }

  return { get, set, subscribe }
}

export function usePersistentStore<T>(store: PersistentStore<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.get)
}
