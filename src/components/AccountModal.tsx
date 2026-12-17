import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { products } from '../data/products'
import BoxLogo from './BoxLogo'
import { CloseIcon } from './Icons'
import Price from './Price'

export default function AccountModal() {
  const { overlay, closeOverlay, wishlist, toggleWishlist } = useStore()
  const [tab, setTab] = useState<'signin' | 'register' | 'wishlist'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [signedIn, setSignedIn] = useState<string | null>(null)

  if (overlay !== 'account') return null

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setError('Please enter a valid email address.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    if (tab === 'register' && !name.trim()) return setError('Please enter your name.')
    setError('')
    setSignedIn(tab === 'register' ? name.trim() : email.split('@')[0])
  }

  const saved = products.filter((p) => wishlist.includes(p.id))

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-label="Account">
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={closeOverlay} />
      <div className="relative bg-white w-full h-full sm:h-auto sm:max-w-[480px] sm:max-h-[90vh] overflow-y-auto animate-slide-down">
        <div className="flex items-center justify-between h-16 px-6 border-b border-hair">
          <BoxLogo className="!text-[13px]" />
          <button onClick={closeOverlay} aria-label="Close account" className="p-2 -mr-2 hover:opacity-60"><CloseIcon /></button>
        </div>
        <div className="flex border-b border-hair" role="tablist">
          {(['signin', 'register', 'wishlist'] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => { setTab(t); setError('') }} className={`flex-1 h-12 micro border-b-2 -mb-px ${tab === t ? 'border-black' : 'border-transparent text-muted'}`}>
              {t === 'signin' ? 'Sign In' : t === 'register' ? 'Create Account' : `Wishlist (${wishlist.length})`}
            </button>
          ))}
        </div>
        <div className="p-6 md:p-8">
          {tab === 'wishlist' ? (
            saved.length ? (
              <ul className="divide-y divide-hair">
                {saved.map((p) => (
                  <li key={p.id} className="flex gap-4 py-4">
                    <Link to={`/products/${p.slug}`} onClick={closeOverlay} className="w-20 aspect-[4/5] bg-tile shrink-0"><img src={p.images[0]} alt={p.title} className="h-full w-full object-cover" /></Link>
                    <div className="flex-1 text-[13px]">
                      <Link to={`/products/${p.slug}`} onClick={closeOverlay} className="font-medium">{p.title}</Link>
                      <p className="text-muted text-[12px]">{p.color.name}</p>
                      <Price eur={p.price} className="text-[12px]" />
                      <button onClick={() => toggleWishlist(p.id)} className="block micro !text-[10px] text-muted underline mt-2">Remove</button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-10">
                <p className="micro">Your wishlist is empty</p>
                <p className="text-[13px] text-muted mt-2">Tap the heart on any product to save it here.</p>
              </div>
            )
          ) : signedIn ? (
            <div className="text-center py-8">
              <p className="micro text-muted">Welcome</p>
              <p className="text-[22px] font-semibold mt-2 capitalize">{signedIn}</p>
              <p className="text-[13px] text-muted mt-3">You are signed in. Order history and saved addresses will appear here.</p>
              <button className="btn-outline mt-8 w-full" onClick={() => { setSignedIn(null); setPassword('') }}>Sign Out</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <p className="text-[13px] text-muted mb-2">
                {tab === 'signin' ? 'Sign in to access your orders, wishlist and early releases.' : 'Join OVER IT for faster checkout and members-only drops.'}
              </p>
              {tab === 'register' ? <input className="input" placeholder="Full name" aria-label="Full name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /> : null}
              <input className="input" type="email" placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              <input className="input" type="password" placeholder="Password" aria-label="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={tab === 'signin' ? 'current-password' : 'new-password'} />
              {error ? <p className="text-[12px] text-[#B3261E]" role="alert">{error}</p> : null}
              <button className="btn-black w-full">{tab === 'signin' ? 'Sign In' : 'Create Account'}</button>
              {tab === 'signin' ? (
                <button type="button" className="micro !text-[10px] text-muted underline underline-offset-4 block mx-auto" onClick={() => setError('Password reset is unavailable in this demo.')}>Forgot your password?</button>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
