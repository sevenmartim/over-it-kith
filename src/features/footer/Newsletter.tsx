import { useState, type FormEvent } from 'react'

export interface NewsletterProps {
  title?: string
  copy?: string
  /** Called with the validated email after a successful sign-up. */
  onSubscribe?: (email: string) => void
  className?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const STORAGE_KEY = 'overit.newsletter.v1'

/** Newsletter sign-up with inline validation and a confirmation state. */
export default function Newsletter({
  title = 'Join the OVER IT List',
  copy = 'Be first to know about new releases, collaborations and store events.',
  onSubscribe,
  className = '',
}: NewsletterProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle')
  const [submitted, setSubmitted] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const value = email.trim()
    if (!EMAIL_RE.test(value)) {
      setStatus('error')
      return
    }
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as string[]
      if (!list.includes(value)) localStorage.setItem(STORAGE_KEY, JSON.stringify([...list, value]))
    } catch {
      /* ignore storage errors */
    }
    setSubmitted(value)
    setStatus('done')
    onSubscribe?.(value)
  }

  return (
    <div className={className}>
      <h2 className="micro font-semibold mb-3">{title}</h2>
      <p className="text-[13px] leading-relaxed text-muted mb-5 max-w-[380px]">{copy}</p>
      {status === 'done' ? (
        <div className="border border-black px-4 py-4 max-w-[420px] animate-fade-in" role="status" aria-live="polite">
          <p className="micro font-semibold flex items-center gap-2">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="m4 12 5 5L20 6" /></svg>
            You&rsquo;re on the list
          </p>
          <p className="text-[12px] text-muted mt-2 break-all">
            Confirmation sent to <span className="text-black">{submitted}</span>.
          </p>
          <button
            type="button"
            onClick={() => { setEmail(''); setStatus('idle') }}
            className="micro text-muted hover:text-black underline underline-offset-4 mt-3"
          >
            Use another email
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="flex max-w-[420px]">
          <label htmlFor="kith-footer-email" className="sr-only">Email address</label>
          <input
            id="kith-footer-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle') }}
            placeholder="Email address"
            aria-invalid={status === 'error'}
            aria-describedby={status === 'error' ? 'kith-footer-email-error' : undefined}
            className={`input flex-1 min-w-0 ${status === 'error' ? '!border-[#B3261E]' : ''}`}
          />
          <button type="submit" className="btn-black !px-6 shrink-0">Subscribe</button>
        </form>
      )}
      {status === 'error' ? (
        <p id="kith-footer-email-error" className="text-[12px] text-[#B3261E] mt-2" role="alert">Please enter a valid email address.</p>
      ) : null}
      <p className="text-[11px] text-muted mt-4 max-w-[420px]">
        By subscribing you agree to our Privacy Policy. Unsubscribe at any time.
      </p>
    </div>
  )
}
