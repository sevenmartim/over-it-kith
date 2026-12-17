import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { assetUrl } from '../../utils/assetUrl'

export type ToastTone = 'default' | 'success' | 'error'

export interface ToastAction {
  label: string
  /** Internal route (rendered as <Link>). */
  to?: string
  onClick?: () => void
}

export interface ToastOptions {
  /** Short uppercase micro label, e.g. "Added to wishlist". */
  title: string
  /** Optional secondary line (product name, explanation). */
  message?: string
  tone?: ToastTone
  /** Thumbnail (must be an existing /images/... path). Rendered 48×60 on #FFFFFF. */
  image?: string
  imageAlt?: string
  action?: ToastAction
  /** Auto-dismiss after ms. Default 4000. `0` keeps it until dismissed. */
  duration?: number
  /** Supply an id to replace/update an existing toast instead of stacking. */
  id?: string
}

export interface ToastItem extends Required<Pick<ToastOptions, 'title' | 'tone' | 'duration' | 'id'>>, Omit<ToastOptions, 'title' | 'tone' | 'duration' | 'id'> {
  /** Bumps on replace so the timer restarts. */
  rev: number
  leaving?: boolean
}

export interface ToastApi {
  /** Show a toast. Returns its id. */
  toast: (opts: ToastOptions | string) => string
  success: (title: string, opts?: Omit<ToastOptions, 'title' | 'tone'>) => string
  error: (title: string, opts?: Omit<ToastOptions, 'title' | 'tone'>) => string
  dismiss: (id: string) => void
  clear: () => void
}

const ToastContext = createContext<ToastApi | null>(null)

let seq = 0
const nextId = () => `oi-toast-${++seq}`

export interface ToastProviderProps {
  children: ReactNode
  /** Max toasts visible at once (oldest drop first). Default 3. */
  max?: number
  /** Desktop placement. Mobile is always bottom, full-width. Default `bottom-right`. */
  position?: 'bottom-right' | 'top-right' | 'bottom-center'
}

/**
 * Discreet, Kith-style notifications: white panel, 1px #E5E5E5 hairline, black ink,
 * uppercase micro title, optional thumbnail + text action, thin countdown hairline.
 * Pauses on hover/focus, Esc dismisses the newest, polite live region (errors assertive).
 */
export default function ToastProvider({ children, max = 3, position = 'bottom-right' }: ToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([])

  const remove = useCallback((id: string) => setItems((list) => list.filter((t) => t.id !== id)), [])
  const dismiss = useCallback((id: string) => setItems((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t))), [])

  const toast = useCallback(
    (input: ToastOptions | string) => {
      const opts: ToastOptions = typeof input === 'string' ? { title: input } : input
      const id = opts.id ?? nextId()
      setItems((list) => {
        const existing = list.find((t) => t.id === id)
        const item: ToastItem = { tone: 'default', duration: 4000, ...opts, id, rev: (existing?.rev ?? 0) + 1 }
        if (existing) return list.map((t) => (t.id === id ? item : t))
        const next = [...list, item]
        const active = next.filter((t) => !t.leaving)
        if (active.length > max) {
          const drop = new Set(active.slice(0, active.length - max).map((t) => t.id))
          return next.filter((t) => !drop.has(t.id))
        }
        return next
      })
      return id
    },
    [max],
  )

  const api = useMemo<ToastApi>(
    () => ({
      toast,
      success: (title, o) => toast({ ...o, title, tone: 'success' }),
      error: (title, o) => toast({ ...o, title, tone: 'error' }),
      dismiss,
      clear: () => setItems([]),
    }),
    [toast, dismiss],
  )

  useEffect(() => {
    if (!items.length) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const last = [...items].reverse().find((t) => !t.leaving)
      if (last) dismiss(last.id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [items, dismiss])

  const polite = items.filter((t) => t.tone !== 'error')
  const assertive = items.filter((t) => t.tone === 'error')

  return (
    <ToastContext.Provider value={api}>
      {children}
      <section aria-label="Notifications" className="oi-toast-region" data-position={position}>
        <div role="status" aria-live="polite" className="flex flex-col gap-2">
          {polite.map((t) => (
            <ToastView key={t.id} item={t} onDismiss={dismiss} onRemoved={remove} />
          ))}
        </div>
        <div role="alert" aria-live="assertive" className="flex flex-col gap-2">
          {assertive.map((t) => (
            <ToastView key={t.id} item={t} onDismiss={dismiss} onRemoved={remove} />
          ))}
        </div>
      </section>
    </ToastContext.Provider>
  )
}

function ToastView({ item, onDismiss, onRemoved }: { item: ToastItem; onDismiss: (id: string) => void; onRemoved: (id: string) => void }) {
  const { id, title, message, tone, image, imageAlt, action, duration, leaving, rev } = item
  const [paused, setPaused] = useState(false)
  const remaining = useRef(duration)
  const startedAt = useRef(0)

  // reset on replace
  useEffect(() => {
    remaining.current = duration
  }, [rev, duration])

  useEffect(() => {
    if (!duration || leaving || paused) return
    startedAt.current = Date.now()
    const t = window.setTimeout(() => onDismiss(id), remaining.current)
    return () => {
      window.clearTimeout(t)
      remaining.current = Math.max(0, remaining.current - (Date.now() - startedAt.current))
    }
  }, [id, duration, leaving, paused, rev, onDismiss])

  // Remove after exit animation (or immediately when animations are disabled).
  useEffect(() => {
    if (!leaving) return
    const t = window.setTimeout(() => onRemoved(id), 240)
    return () => window.clearTimeout(t)
  }, [leaving, id, onRemoved])

  const ink = tone === 'error' ? 'text-[#B3261E]' : 'text-ink'

  return (
    <div
      className={`oi-toast ${leaving ? 'is-leaving' : ''} bg-white border border-hair shadow-[0_8px_24px_rgba(0,0,0,0.06)]`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-start gap-3 p-3 md:p-4">
        {image ? <img src={assetUrl(image)} alt={imageAlt ?? ''} className="h-[60px] w-12 shrink-0 object-cover bg-white" /> : null}
        <div className="min-w-0 flex-1">
          <p className={`micro flex items-center gap-2 ${ink}`}>
            {tone === 'success' ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" /></svg>
            ) : tone === 'error' ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v6M12 16.5v.01" /></svg>
            ) : null}
            <span className="truncate">{title}</span>
          </p>
          {message ? <p className="text-[12px] leading-snug text-muted mt-1 line-clamp-2">{message}</p> : null}
          {action ? (
            action.to ? (
              <Link to={action.to} onClick={() => { action.onClick?.(); onDismiss(id) }} className="micro !text-[10px] inline-block mt-2 oi-underline">
                {action.label}
              </Link>
            ) : (
              <button type="button" onClick={() => { action.onClick?.(); onDismiss(id) }} className="micro !text-[10px] inline-block mt-2 oi-underline">
                {action.label}
              </button>
            )
          ) : null}
        </div>
        <button type="button" onClick={() => onDismiss(id)} aria-label="Dismiss notification" className="-m-1.5 p-1.5 text-muted hover:text-ink transition-colors">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
      </div>
      {duration > 0 ? (
        <div key={rev} className={`oi-toast-progress ${ink}`} style={{ animationDuration: `${duration}ms`, animationPlayState: paused ? 'paused' : 'running' }} />
      ) : null}
    </div>
  )
}

const noop: ToastApi = {
  toast: () => '',
  success: () => '',
  error: () => '',
  dismiss: () => {},
  clear: () => {},
}

/** Access the toast API. Outside a <ToastProvider> it returns a no-op (and warns in dev). */
export function useToast(): ToastApi {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    if (import.meta.env.DEV) console.warn('[motion] useToast() called outside <ToastProvider>; toasts are disabled.')
    return noop
  }
  return ctx
}
