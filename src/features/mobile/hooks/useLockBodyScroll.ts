import { useLayoutEffect } from 'react'

/**
 * Ref-counted body scroll lock. Multiple consumers (sheets, drawers) can lock
 * concurrently; styles are restored only when the last lock releases.
 * Compensates for the desktop scrollbar width to avoid layout shift and uses
 * overscroll-behavior to stop iOS/Android scroll chaining.
 */
let locks = 0
let saved: { overflow: string; paddingRight: string; overscroll: string } | null = null

function lock() {
  if (locks++ > 0) return
  const { body, documentElement: html } = document
  saved = { overflow: body.style.overflow, paddingRight: body.style.paddingRight, overscroll: html.style.overscrollBehavior }
  const scrollbar = window.innerWidth - html.clientWidth
  body.style.overflow = 'hidden'
  html.style.overscrollBehavior = 'none'
  if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
}

function unlock() {
  if (locks === 0 || --locks > 0 || !saved) return
  document.body.style.overflow = saved.overflow
  document.body.style.paddingRight = saved.paddingRight
  document.documentElement.style.overscrollBehavior = saved.overscroll
  saved = null
}

export function useLockBodyScroll(active = true): void {
  useLayoutEffect(() => {
    if (!active || typeof document === 'undefined') return
    lock()
    return unlock
  }, [active])
}

export default useLockBodyScroll
