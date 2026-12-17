import { useId, useState, type FormEvent } from 'react'

function Toggle({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: string }) {
  const id = useId()
  return (
    <label className="nw-toggle" htmlFor={id}>
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="nw-toggle__track" aria-hidden="true" />
      <span className="nw-toggle__label">{children}</span>
    </label>
  )
}

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [news, setNews] = useState(true)
  const [partners, setPartners] = useState(true)
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !news) return setState('error')
    setState('done')
  }

  return (
    <section className="nw-newsletter" aria-labelledby="nw-newsletter-title">
      <h2 className="nw-title nw-title--center" id="nw-newsletter-title">
        Subscribe to the NOWNESS newsletter
      </h2>
      <p className="nw-newsletter__sub">Be the first to hear about our latest releases</p>
      {state === 'done' ? (
        <p className="nw-newsletter__done" role="status">
          Thank you — you’re on the list. Look out for the next release in your inbox.
        </p>
      ) : (
        <form className="nw-newsletter__form" onSubmit={submit} noValidate>
          <label className="nw-sr" htmlFor="nw-email">Email</label>
          <input
            id="nw-email"
            className="nw-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (state === 'error') setState('idle')
            }}
            aria-invalid={state === 'error'}
            aria-describedby={state === 'error' ? 'nw-email-err' : undefined}
          />
          <Toggle checked={news} onChange={setNews}>I would like to receive the newsletter</Toggle>
          <Toggle checked={partners} onChange={setPartners}>I would like to receive emails from selected NOWNESS × OVER IT partners</Toggle>
          {state === 'error' ? (
            <p className="nw-newsletter__err" id="nw-email-err" role="alert">
              {news ? 'Please enter a valid email address.' : 'Please opt in to the newsletter to subscribe.'}
            </p>
          ) : null}
          <button type="submit" className="nw-btn-outline">Subscribe</button>
        </form>
      )}
    </section>
  )
}
