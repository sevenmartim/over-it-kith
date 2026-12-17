import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

export interface NewsletterProps {
  title?: string
  /** Kept for API compatibility; the Kith footer shows no intro copy. */
  copy?: string
  /** Called with the validated email after a successful sign-up. */
  onSubscribe?: (email: string) => void
  /** "TEXT WITH US" link target. */
  textHref?: string
  termsHref?: string
  privacyHref?: string
  className?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const STORAGE_KEY = 'overit.newsletter.v1'

const HEADING = 'font-sans text-[10px] leading-[15px] font-bold uppercase tracking-[0.05em] text-[#333]'
const SMALL = 'text-[10px] leading-[15px] font-medium uppercase tracking-[0.06em] text-[#333]'

/** Kith "JOIN OUR LIST": TEXT WITH US link, EMAIL label, 42px input + attached #333 SUBMIT, legal line. */
export default function Newsletter({
  title = 'Join Our List',
  onSubscribe,
  textHref = '/pages/contact',
  termsHref = '/pages/terms',
  privacyHref = '/pages/privacy',
  className = '',
}: NewsletterProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle')
  const [submitted, setSubmitted] = useState('')
  const inputId = useId()
  const errorId = useId()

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
      <h2 className={HEADING}>{title}</h2>
      <Link to={textHref} className={`${SMALL} inline-block mt-[18px] underline underline-offset-2`}>
        Text With Us
      </Link>

      {status === 'done' ? (
        <div className="mt-[18px] max-w-[254px] animate-fade-in" role="status" aria-live="polite">
          <p className={SMALL}>You&rsquo;re on the list</p>
          <p className="text-[10px] leading-[15px] mt-1 break-all">
            Confirmation sent to {submitted}.{' '}
            <button type="button" onClick={() => { setEmail(''); setStatus('idle') }} className="underline underline-offset-2">
              Use another email
            </button>
          </p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-[18px]">
          <label htmlFor={inputId} className={`${SMALL} block mb-[6px]`}>
            Email
          </label>
          <div className="flex w-full max-w-[254px]">
            <input
              id={inputId}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle') }}
              placeholder="Email Address"
              aria-invalid={status === 'error'}
              aria-describedby={status === 'error' ? errorId : undefined}
              className={`flex-1 min-w-0 h-[42px] bg-white border border-[#333] border-r-0 pl-4 pr-2 text-[12px] font-light text-[#333] placeholder:text-[#757575] rounded-none outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#333] ${
                status === 'error' ? '!border-[#B3261E]' : ''
              }`}
            />
            <button type="submit" className="shrink-0 h-[42px] px-[10px] bg-[#333] text-white text-[12px] font-normal uppercase tracking-[2px] hover:bg-black transition-colors">
              Submit
            </button>
          </div>
        </form>
      )}
      {status === 'error' ? (
        <p id={errorId} className="text-[10px] leading-[15px] text-[#B3261E] mt-1.5" role="alert">
          Please enter a valid email address.
        </p>
      ) : null}
      <p className="text-[10px] leading-[15px] font-light text-[#333] mt-[18px] max-w-[254px]">
        By signing up you agree to the{' '}
        <Link to={termsHref} className="underline underline-offset-2">terms and conditions</Link>,{' '}
        <Link to={privacyHref} className="underline underline-offset-2">privacy policy</Link>, and{' '}
        <Link to={privacyHref} className="underline underline-offset-2">cookie policy</Link>.
      </p>
    </div>
  )
}
