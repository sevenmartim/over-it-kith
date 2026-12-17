import { useId, useState, type FormEvent } from 'react'
import { CheckIcon } from '../../components/Icons'
import type { Release } from './releaseData'
import { EMAIL_RE, lastUsedEmail, useReleaseAlerts } from './releaseAlerts'

export interface NotifyMeFormProps {
  release: Release
  /** `stacked` = full-width input above button; `row` = side by side on md+ */
  layout?: 'stacked' | 'row'
  className?: string
}

/** Email capture for a single drop. Stores the alert locally and shows a confirmation state. */
export default function NotifyMeForm({ release, layout = 'row', className = '' }: NotifyMeFormProps) {
  const { alertFor, subscribe, unsubscribe } = useReleaseAlerts()
  const existing = alertFor(release.id)
  const [email, setEmail] = useState(lastUsedEmail)
  const [error, setError] = useState('')
  const [consent, setConsent] = useState(true)
  const id = useId()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    if (!consent) {
      setError('Please agree to receive the release reminder.')
      return
    }
    setError('')
    subscribe(release.id, email)
  }

  if (existing) {
    return (
      <div className={`border border-black bg-white p-4 md:p-5 animate-fade-in ${className}`} role="status" aria-live="polite">
        <div className="flex items-start gap-3">
          <span className="h-6 w-6 bg-black text-white flex items-center justify-center shrink-0">
            <CheckIcon width={12} height={12} />
          </span>
          <div className="min-w-0">
            <p className="micro">You're on the list</p>
            <p className="text-[13px] text-muted mt-1.5 leading-relaxed break-words">
              We'll email <span className="text-black">{existing.email}</span> 24 hours before and again the moment{' '}
              {release.title} goes live.
            </p>
            <button
              type="button"
              onClick={() => unsubscribe(release.id)}
              className="micro !text-[10px] text-muted mt-3 link-underline hover:text-black"
            >
              Cancel Reminder
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className={className} aria-label={`Notify me about ${release.title}`}>
      <div className={layout === 'row' ? 'flex flex-col sm:flex-row gap-2' : 'flex flex-col gap-2'}>
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (error) setError('')
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`input sm:flex-1 sm:w-auto ${error ? '!border-[#B3261E]' : ''}`}
        />
        <button type="submit" className="btn-black shrink-0">
          Notify Me
        </button>
      </div>
      <label className="mt-3 flex items-start gap-2.5 text-[11px] text-muted leading-snug cursor-pointer select-none">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-[1px] h-3.5 w-3.5 accent-black shrink-0"
        />
        Email me release reminders for this drop. Unsubscribe at any time.
      </label>
      {error ? (
        <p id={`${id}-err`} className="text-[12px] text-[#B3261E] mt-2" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  )
}
