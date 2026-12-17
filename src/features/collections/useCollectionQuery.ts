import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  EMPTY_FILTERS,
  filtersFromParams,
  sortFromParams,
  writeParams,
  type CollectionFilters,
  type FacetKey,
  type SortId,
} from './filtering'

export interface CollectionQuery {
  filters: CollectionFilters
  sort: SortId
  setFilters: (f: CollectionFilters) => void
  toggle: (key: FacetKey, value: string) => void
  clear: () => void
  setSort: (s: SortId) => void
}

/**
 * Filter + sort state. With `syncUrl` the URL search params are the single source of truth
 * (`?category=tees,hoodies&size=M&color=Black&price=u100&availability=in-stock&sort=newest`),
 * so filtered views are shareable and survive reloads / back navigation.
 */
export function useCollectionQuery(syncUrl: boolean, resetKey: string): CollectionQuery {
  const [params, setParams] = useSearchParams()
  const [local, setLocal] = useState<{ filters: CollectionFilters; sort: SortId }>({ filters: EMPTY_FILTERS, sort: 'featured' })

  // Local mode: reset when the collection changes.
  useEffect(() => {
    if (!syncUrl) setLocal({ filters: EMPTY_FILTERS, sort: 'featured' })
  }, [resetKey, syncUrl])

  const paramKey = params.toString()
  // Router navigations commit inside a transition, so the hook's `params` (and the `prev`
  // passed to functional setParams) can lag behind back-to-back interactions. Track the
  // most recently written params ourselves and sync from the router when it changes.
  const latest = useRef(params)
  const seenKey = useRef(paramKey)
  if (seenKey.current !== paramKey) {
    seenKey.current = paramKey
    latest.current = params
  }
  const filters = useMemo(
    () => (syncUrl ? filtersFromParams(new URLSearchParams(paramKey)) : local.filters),
    [syncUrl, paramKey, local.filters],
  )
  const sort = syncUrl ? sortFromParams(params) : local.sort

  type State = { filters: CollectionFilters; sort: SortId }
  // Updates are functional against the *latest* state (URL or local) so rapid
  // successive interactions never overwrite each other with a stale closure.
  const update = useCallback(
    (fn: (cur: State) => State) => {
      if (syncUrl) {
        const prev = latest.current
        const next = fn({ filters: filtersFromParams(prev), sort: sortFromParams(prev) })
        const written = writeParams(prev, next.filters, next.sort)
        latest.current = written
        seenKey.current = written.toString()
        setParams(written, { replace: true, preventScrollReset: true })
      } else setLocal(fn)
    },
    [syncUrl, setParams],
  )

  return {
    filters,
    sort,
    setFilters: (f) => update((cur) => ({ ...cur, filters: f })),
    setSort: (s) => update((cur) => ({ ...cur, sort: s })),
    clear: () => update((cur) => ({ ...cur, filters: EMPTY_FILTERS })),
    toggle: (key, value) =>
      update((cur) => {
        const list = cur.filters[key] as string[]
        const next = list.includes(value) ? list.filter((x) => x !== value) : [...list, value]
        return { ...cur, filters: { ...cur.filters, [key]: next } }
      }),
  }
}
