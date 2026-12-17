import { useCallback, useEffect, useRef, useState } from 'react'
import type { Product } from '../../data/products'
import type { AddToCartHandler, QuickAddStatus } from './types'

/** Manages adding → added → idle feedback for a single card. */
export function useQuickAdd(onAdd: AddToCartHandler, feedbackMs = 1800) {
  const [status, setStatus] = useState<QuickAddStatus>('idle')
  const [activeSize, setActiveSize] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const reset = useCallback(() => {
    window.clearTimeout(timer.current)
    setStatus('idle')
    setActiveSize(null)
  }, [])

  const add = useCallback(
    async (product: Product, size: string) => {
      window.clearTimeout(timer.current)
      setActiveSize(size)
      setStatus('adding')
      try {
        await onAdd(product, size)
        setStatus('added')
      } catch {
        setStatus('error')
      }
      timer.current = window.setTimeout(() => {
        setStatus('idle')
        setActiveSize(null)
      }, feedbackMs)
    },
    [onAdd, feedbackMs],
  )

  return { status, activeSize, add, reset }
}
