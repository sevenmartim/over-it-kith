import { useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from 'react'
import { accountActions, DEMO_EMAIL, DEMO_PASSWORD, WELCOME_POINTS } from './account'

export interface AuthPanelProps {
  /** Called after a successful sign in / registration. */
  onSuccess?: () => void
}

function Field({ label, ...props }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <input className="input" placeholder={label} aria-label={label} {...props} />
    </label>
  )
}

function SignInForm({ onSuccess }: AuthPanelProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const res = accountActions.signIn(email, password)
    if (!res.ok) return setError(res.error)
    setError('')
    onSuccess?.()
  }

  const demo = () => {
    setEmail(DEMO_EMAIL)
    setPassword(DEMO_PASSWORD)
    if (accountActions.signInDemo().ok) onSuccess?.()
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4" aria-labelledby="acct-login-title">
      <h2 id="acct-login-title" className="micro">Login</h2>
      <p className="text-[13px] text-muted">Sign in to view your orders, wishlist and Early Access status.</p>
      <Field label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Field label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error ? <p className="text-[12px] text-[#B3261E]" role="alert">{error}</p> : null}
      {notice ? <p className="text-[12px] text-muted" role="status">{notice}</p> : null}
      <button className="btn-black w-full">Sign In</button>
      <div className="flex items-center justify-between gap-4 pt-1">
        <button type="button" className="micro !text-[10px] text-muted underline underline-offset-4 hover:text-black" onClick={() => setNotice('Password reset is unavailable in this demo.')}>
          Forgot your password?
        </button>
        <button type="button" className="micro !text-[10px] underline underline-offset-4 hover:opacity-60" onClick={demo}>
          Use demo account
        </button>
      </div>
    </form>
  )
}

function RegisterForm({ onSuccess }: AuthPanelProps) {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', marketing: true })
  const [error, setError] = useState('')
  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const res = accountActions.register(form)
    if (!res.ok) return setError(res.error)
    setError('')
    onSuccess?.()
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4" aria-labelledby="acct-register-title">
      <h2 id="acct-register-title" className="micro">New Customer</h2>
      <p className="text-[13px] text-muted">
        Create an account for faster checkout and members-only releases. New members receive {WELCOME_POINTS} welcome points.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <Field label="First name" autoComplete="given-name" value={form.firstName} onChange={set('firstName')} />
        <Field label="Last name" autoComplete="family-name" value={form.lastName} onChange={set('lastName')} />
      </div>
      <Field label="Email" type="email" autoComplete="email" value={form.email} onChange={set('email')} />
      <Field label="Password (min. 6 characters)" type="password" autoComplete="new-password" value={form.password} onChange={set('password')} />
      <label className="flex items-start gap-3 text-[12px] text-muted cursor-pointer select-none">
        <input type="checkbox" checked={form.marketing} onChange={set('marketing')} className="mt-0.5 h-4 w-4 accent-black" />
        Sign me up for release news, Early Access invitations and store events.
      </label>
      {error ? <p className="text-[12px] text-[#B3261E]" role="alert">{error}</p> : null}
      <button className="btn-outline w-full">Create Account</button>
    </form>
  )
}

/** Kith-style two-column Login / New Customer panel. */
export default function AuthPanel({ onSuccess }: AuthPanelProps) {
  return (
    <div className="grid md:grid-cols-2 border border-hair">
      <div className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-hair">
        <SignInForm onSuccess={onSuccess} />
      </div>
      <div className="p-6 md:p-10">
        <RegisterForm onSuccess={onSuccess} />
      </div>
    </div>
  )
}
