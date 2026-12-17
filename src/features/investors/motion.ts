import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'

/*
 * Shared scroll engine for /investors.
 * One passive scroll + resize listener and one rAF tick for the whole page. Every subscriber is
 * measured (reads) first, then written (CSS custom property --p + optional callback) so a frame
 * never interleaves layout reads and style writes. Subscribers outside the viewport (± margin)
 * are parked via IntersectionObserver and cost nothing.
 */

export type ProgressMode =
  /** tall section with a sticky stage: 0 when its top hits the viewport top, 1 when its bottom hits the viewport bottom */
  | 'sticky'
  /** element entering: 0 when its top is at 95% of the viewport, 1 when it reaches 45% */
  | 'enter'
  /** element passing through: 0 when its top enters, 1 when its bottom leaves */
  | 'through'
  /** a vertical spine: fraction of the element above the reading line (55% of the viewport) */
  | 'line'
  /** element leaving: 0 while its top is at the offset, 1 when its bottom reaches the offset */
  | 'exit'

interface Sub {
  el: HTMLElement
  mode: ProgressMode
  offset: number
  varName: string
  cb?: (p: number) => void
  last: number
  active: boolean
  parkAfterTick: boolean
}

const subs = new Set<Sub>()
let raf = 0
let io: IntersectionObserver | null = null
let listening = false

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

function compute(s: Sub, r: DOMRect, vh: number): number {
  if (s.mode === 'sticky') {
    const top = r.top - s.offset
    const span = r.height - (vh - s.offset)
    return span <= 0 ? (top <= 0 ? 1 : 0) : clamp(-top / span)
  }
  if (s.mode === 'enter') return clamp((vh * 0.95 - r.top) / (vh * 0.5))
  if (s.mode === 'line') return clamp((vh * 0.55 - r.top) / Math.max(1, r.height))
  if (s.mode === 'exit') return clamp((s.offset - r.top) / Math.max(1, r.height))
  return clamp((vh - r.top) / (vh + r.height))
}

function tick() {
  raf = 0
  const vh = window.innerHeight
  const reads: Array<[Sub, number]> = []
  subs.forEach((s) => {
    if (!s.active) return
    reads.push([s, compute(s, s.el.getBoundingClientRect(), vh)])
  })
  for (const [s, p] of reads) {
    if (s.parkAfterTick) {
      s.active = false
      s.parkAfterTick = false
    }
    if (Math.abs(p - s.last) < 0.0005) continue
    s.last = p
    s.el.style.setProperty(s.varName, p.toFixed(4))
    s.cb?.(p)
  }
}

export function scheduleScrollTick() {
  if (!raf) raf = requestAnimationFrame(tick)
}

function ensureListening() {
  if (listening) return
  listening = true
  window.addEventListener('scroll', scheduleScrollTick, { passive: true })
  window.addEventListener('resize', scheduleScrollTick, { passive: true })
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        subs.forEach((s) => {
          if (s.el !== e.target) return
          if (e.isIntersecting) {
            s.active = true
            s.parkAfterTick = false
          } else if (s.active) s.parkAfterTick = true // one last measurement snaps it to 0 / 1
        })
      }
      scheduleScrollTick()
    },
    { rootMargin: '25% 0px 25% 0px' },
  )
}

function stopListeningIfIdle() {
  if (subs.size || !listening) return
  listening = false
  window.removeEventListener('scroll', scheduleScrollTick)
  window.removeEventListener('resize', scheduleScrollTick)
  io?.disconnect()
  io = null
}

/* ——— reduced motion ——— */

const RM_QUERY = '(prefers-reduced-motion: reduce)'
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia(RM_QUERY).matches || document.documentElement.classList.contains('oi-reduce-motion')
}

export function useReducedMotion(): boolean {
  const [rm, setRm] = useState(prefersReducedMotion)
  useEffect(() => {
    const mq = window.matchMedia(RM_QUERY)
    const on = () => setRm(prefersReducedMotion())
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return rm
}

/**
 * Writes scroll progress (0..1) into `--p` on the element and calls `onProgress` (optional).
 * Reduced motion: progress is pinned to 1 (final state), nothing is subscribed — unless `always`
 * is set (scroll-scrubbed scenes such as the flywheel keep tracking scroll; only their decorative
 * animation is dropped in CSS).
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  mode: ProgressMode = 'enter',
  onProgress?: (p: number) => void,
  offset = 0,
  varName = '--p',
  always = false,
) {
  const cbRef = useRef(onProgress)
  cbRef.current = onProgress
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (!always && prefersReducedMotion()) {
      el.style.setProperty(varName, mode === 'exit' ? '0' : '1')
      cbRef.current?.(mode === 'exit' ? 0 : 1)
      return
    }
    el.style.setProperty(varName, '0')
    ensureListening()
    const sub: Sub = { el, mode, offset, varName, last: -1, active: true, parkAfterTick: false, cb: (p) => cbRef.current?.(p) }
    subs.add(sub)
    io?.observe(el)
    scheduleScrollTick()
    return () => {
      io?.unobserve(el)
      subs.delete(sub)
      stopListeningIfIdle()
    }
  }, [ref, mode, offset, varName, always])
}

/** Fires once when the element first enters the viewport (true immediately under reduced motion). */
export function useInViewOnce<T extends Element>(ref: RefObject<T | null>, rootMargin = '0px 0px -10% 0px'): boolean {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const ob = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting || e.boundingClientRect.bottom < 0)) {
          setSeen(true)
          ob.disconnect()
        }
      },
      { rootMargin },
    )
    ob.observe(el)
    return () => ob.disconnect()
  }, [ref, rootMargin, seen])
  return seen
}

/**
 * Page-level reveal system: every [data-reveal] under `root` fades/rises in once it intersects.
 * Revealing element i also reveals every earlier element, so fast jumps (anchor links) never
 * leave content stuck invisible above the viewport.
 */
export function useRevealSystem(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const host = root.current
    if (!host) return
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return
    host.classList.add('ir-js')
    const els = Array.from(host.querySelectorAll<HTMLElement>('[data-reveal]'))
    const index = new Map(els.map((e, i) => [e, i]))
    let upTo = -1
    const ob = new IntersectionObserver(
      (entries) => {
        let max = upTo
        for (const e of entries) {
          const i = index.get(e.target as HTMLElement)
          if (i !== undefined && (e.isIntersecting || e.boundingClientRect.bottom < 0)) max = Math.max(max, i)
        }
        for (let j = upTo + 1; j <= max; j++) {
          els[j].classList.add('is-in')
          ob.unobserve(els[j])
        }
        upTo = max
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((e) => ob.observe(e))
    return () => {
      ob.disconnect()
      host.classList.remove('ir-js')
    }
  }, [root])
}
