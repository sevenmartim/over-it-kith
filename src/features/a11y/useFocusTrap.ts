import { useEffect, useRef, type RefObject } from 'react'

export const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'audio[controls]',
  'video[controls]',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

/** Visible, tabbable descendants of `root`, in DOM order. */
export function getFocusable(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter((el) => {
    if (el.hasAttribute('inert') || el.closest('[inert]') || el.getAttribute('aria-hidden') === 'true') return false
    // offsetParent is null for display:none (but also for position:fixed) — use client rects instead.
    return el.getClientRects().length > 0
  })
}

export interface FocusTrapOptions {
  /** Called when Escape is pressed inside the trap. */
  onEscape?: () => void
  /** Element to focus on activation. Defaults to the first focusable child, else the container itself. */
  initialFocus?: RefObject<HTMLElement | null>
  /** Return focus to the element that was focused before activation (default true). */
  restoreFocus?: boolean
  /** Lock <body> scroll while active (default false — StoreContext already does this for overlays). */
  lockScroll?: boolean
}

/**
 * Traps Tab / Shift+Tab inside the returned ref while `active` is true.
 * Handles Escape, initial focus, focus restoration and (optionally) scroll lock.
 *
 *   const ref = useFocusTrap<HTMLDivElement>(open, { onEscape: close })
 *   <div ref={ref} role="dialog" aria-modal="true" tabIndex={-1}>…</div>
 */
export default function useFocusTrap<T extends HTMLElement = HTMLElement>(
  active: boolean,
  { onEscape, initialFocus, restoreFocus = true, lockScroll = false }: FocusTrapOptions = {},
): RefObject<T | null> {
  const ref = useRef<T | null>(null)
  // Keep latest callback without re-running the effect (which would steal focus again).
  const escRef = useRef(onEscape)
  escRef.current = onEscape

  useEffect(() => {
    if (!active) return
    const container = ref.current
    if (!container) return
    const previous = document.activeElement as HTMLElement | null

    const focusInitial = () => {
      if (container.contains(document.activeElement)) return
      const target = initialFocus?.current ?? getFocusable(container)[0] ?? container
      if (target === container && !container.hasAttribute('tabindex')) container.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
    // Defer one frame so entry animations / portals have mounted.
    const raf = requestAnimationFrame(focusInitial)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && escRef.current) {
        e.stopPropagation()
        escRef.current()
        return
      }
      if (e.key !== 'Tab') return
      const items = getFocusable(container)
      if (items.length === 0) {
        e.preventDefault()
        container.focus()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement
      if (e.shiftKey && (current === first || current === container || !container.contains(current))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (current === last || !container.contains(current))) {
        e.preventDefault()
        first.focus()
      }
    }
    // Pull focus back if it escapes (e.g. a click on the scrim or a programmatic focus elsewhere).
    const onFocusIn = (e: FocusEvent) => {
      if (!container.contains(e.target as Node)) {
        const items = getFocusable(container)
        ;(items[0] ?? container).focus({ preventScroll: true })
      }
    }

    document.addEventListener('keydown', onKeyDown, true)
    document.addEventListener('focusin', onFocusIn)
    const prevOverflow = document.body.style.overflow
    if (lockScroll) document.body.style.overflow = 'hidden'

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKeyDown, true)
      document.removeEventListener('focusin', onFocusIn)
      if (lockScroll) document.body.style.overflow = prevOverflow
      if (restoreFocus && previous && typeof previous.focus === 'function' && document.contains(previous)) {
        previous.focus({ preventScroll: true })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  return ref
}
