import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight } from '../../components/Icons'
import { useStore } from '../../context/StoreContext'
import { accountActions, formatDate, useAccount, type AccountState } from './account'
import AddressesView, { formatAddress } from './AddressesView'
import AuthPanel from './AuthPanel'
import LoyaltyView, { TierCard } from './LoyaltyView'
import { loyaltyStatus, pointsFor } from './loyalty'
import OrdersView, { StatusBadge } from './OrdersView'
import { useWishlist } from './wishlist'
import WishlistView from './WishlistView'
import { assetUrl } from '../../utils/assetUrl'

export type AccountView = 'overview' | 'orders' | 'wishlist' | 'addresses' | 'loyalty' | 'profile'

export const ACCOUNT_VIEWS: { id: AccountView; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'orders', label: 'Order History' },
  { id: 'wishlist', label: 'Wishlist' },
  { id: 'addresses', label: 'Addresses' },
  { id: 'loyalty', label: 'Loyalty & Early Access' },
  { id: 'profile', label: 'Account Details' },
]

const isView = (v: string | null): v is AccountView => !!v && ACCOUNT_VIEWS.some((x) => x.id === v)

/** Views available without signing in. */
const GUEST_VIEWS: AccountView[] = ['wishlist', 'loyalty']

export interface AccountPageProps {
  /** View shown when the URL has no `?view=` param. Default `overview`. */
  defaultView?: AccountView
  /**
   * Keep the active view in the `?view=` search param (deep-linkable, e.g.
   * `/account?view=wishlist`). Default true. Set false to keep it in local state.
   */
  syncWithUrl?: boolean
}

function useView(defaultView: AccountView, syncWithUrl: boolean): [AccountView, (v: AccountView) => void] {
  const [params, setParams] = useSearchParams()
  const [local, setLocal] = useState<AccountView>(defaultView)
  const fromUrl = params.get('view')
  const view = syncWithUrl ? (isView(fromUrl) ? fromUrl : defaultView) : local
  const setView = (v: AccountView) => {
    if (!syncWithUrl) return setLocal(v)
    const next = new URLSearchParams(params)
    if (v === defaultView) next.delete('view')
    else next.set('view', v)
    setParams(next)
  }
  return [view, setView]
}

function PageTitle({ eyebrow, title, aside }: { eyebrow: string; title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 md:pb-10 border-b border-hair">
      <div>
        <p className="micro text-muted">{eyebrow}</p>
        <h1 className="text-[28px] md:text-[40px] font-normal leading-[1.05] mt-2">{title}</h1>
      </div>
      {aside}
    </div>
  )
}

function SectionHead({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="micro">{title}</h2>
      {action}
    </div>
  )
}

function TextLink({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} className="micro !text-[10px] text-muted hover:text-black inline-flex items-center gap-1">
      {children}
      <ChevronRight width={12} height={12} />
    </button>
  )
}

/* ——— Overview ——— */

function Overview({ account, go }: { account: AccountState; go: (v: AccountView) => void }) {
  const { customer, orders, addresses } = account
  const wishlist = useWishlist()
  const { formatPrice } = useStore()
  const status = loyaltyStatus(pointsFor(customer, orders))
  const latest = orders[0]
  const def = addresses.find((a) => a.isDefault)
  const open = orders.filter((o) => o.status === 'processing' || o.status === 'shipped').length

  const stats: { label: string; value: string; sub: string; to: AccountView }[] = [
    { label: 'Orders', value: String(orders.length), sub: open ? `${open} in progress` : 'All complete', to: 'orders' },
    { label: 'Wishlist', value: String(wishlist.count), sub: wishlist.count === 1 ? 'Saved item' : 'Saved items', to: 'wishlist' },
    { label: 'Points', value: new Intl.NumberFormat('en-IE').format(status.points), sub: `${status.tier.name} tier`, to: 'loyalty' },
  ]

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-3 gap-2 md:gap-3">
        {stats.map((s) => (
          <button key={s.label} onClick={() => go(s.to)} className="bg-tile p-4 md:p-6 text-left hover:bg-[#EDEDED] transition-colors">
            <p className="micro !text-[9px] md:!text-[10px] text-muted">{s.label}</p>
            <p className="text-[24px] md:text-[34px] font-semibold leading-none mt-3">{s.value}</p>
            <p className="text-[11px] md:text-[12px] text-muted mt-2 truncate">{s.sub}</p>
          </button>
        ))}
      </div>

      <TierCard status={status} />

      <div className="grid md:grid-cols-2 gap-10 md:gap-6">
        <section>
          <SectionHead title="Latest Order" action={orders.length ? <TextLink onClick={() => go('orders')}>View all</TextLink> : null} />
          {latest ? (
            <button onClick={() => go('orders')} className="w-full text-left border border-hair p-5 hover:border-black transition-colors">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] font-medium">{latest.id}</p>
                <StatusBadge status={latest.status} />
              </div>
              <p className="text-[12px] text-muted mt-1">
                {formatDate(latest.placedAt)} · {latest.lines.reduce((n, l) => n + l.qty, 0)} items · {formatPrice(latest.total)}
              </p>
            </button>
          ) : (
            <div className="bg-tile p-5 text-[13px] text-muted">
              You haven't placed any orders yet. <Link to="/collections/new" className="text-black underline underline-offset-4">Shop new arrivals</Link>
            </div>
          )}
        </section>
        <section>
          <SectionHead title="Default Address" action={<TextLink onClick={() => go('addresses')}>Manage</TextLink>} />
          {def ? (
            <address className="not-italic border border-hair p-5 text-[13px] leading-relaxed">
              {formatAddress(def).map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          ) : (
            <div className="bg-tile p-5 text-[13px] text-muted">No saved address yet.</div>
          )}
        </section>
      </div>

      {wishlist.items.length ? (
        <section>
          <SectionHead title="From Your Wishlist" action={<TextLink onClick={() => go('wishlist')}>View all</TextLink>} />
          <div className="grid grid-cols-3 md:grid-cols-5 gap-2 md:gap-3">
            {[...wishlist.items].reverse().slice(0, 5).map(({ product: p }, i) => (
              <Link key={p.id} to={`/products/${p.slug}`} className={`group block ${i >= 3 ? 'hidden md:block' : ''}`}>
                <div className="aspect-[4/5] bg-white overflow-hidden">
                  <img src={assetUrl(p.images[0])} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
                </div>
                <p className="text-[11px] md:text-[12px] mt-2 truncate">{p.title}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}

/* ——— Profile ——— */

function Profile({ account }: { account: AccountState }) {
  const c = account.customer!
  const [first, setFirst] = useState(c.firstName)
  const [last, setLast] = useState(c.lastName)
  const [marketing, setMarketing] = useState(c.marketing)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!saved) return
    const t = setTimeout(() => setSaved(false), 2500)
    return () => clearTimeout(t)
  }, [saved])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!first.trim() || !last.trim()) return setError('Please enter your first and last name.')
    setError('')
    accountActions.updateProfile({ firstName: first.trim(), lastName: last.trim(), marketing })
    setSaved(true)
  }

  return (
    <form onSubmit={submit} noValidate className="max-w-[560px] space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="micro !text-[10px] text-muted block mb-2">First name</span>
          <input className="input" value={first} onChange={(e) => setFirst(e.target.value)} autoComplete="given-name" />
        </label>
        <label className="block">
          <span className="micro !text-[10px] text-muted block mb-2">Last name</span>
          <input className="input" value={last} onChange={(e) => setLast(e.target.value)} autoComplete="family-name" />
        </label>
      </div>
      <label className="block">
        <span className="micro !text-[10px] text-muted block mb-2">Email</span>
        <input className="input !bg-tile text-muted" value={c.email} readOnly aria-readonly="true" />
      </label>
      <label className="flex items-center gap-3 text-[13px] pt-2 cursor-pointer select-none">
        <input type="checkbox" className="h-4 w-4 accent-black" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
        Email me about releases, Early Access and store events
      </label>
      {error ? <p className="text-[12px] text-[#B3261E]" role="alert">{error}</p> : null}
      <div className="flex items-center gap-5 pt-2">
        <button className="btn-black">Save Changes</button>
        <p className="text-[12px] text-muted" role="status" aria-live="polite">{saved ? 'Your details have been saved.' : ''}</p>
      </div>
      <p className="text-[12px] text-muted pt-6 border-t border-hair">Member since {formatDate(c.createdAt, { month: 'long', year: 'numeric' })}</p>
    </form>
  )
}

/* ——— Nav ——— */

function AccountNav({ view, setView, counts, onSignOut }: { view: AccountView; setView: (v: AccountView) => void; counts: Partial<Record<AccountView, number>>; onSignOut: () => void }) {
  return (
    <>
      {/* Mobile: horizontal tabs */}
      <nav aria-label="Account" className="lg:hidden -mx-4 px-4 border-b border-hair no-scrollbar overflow-x-auto">
        <div className="flex gap-6 min-w-max">
          {ACCOUNT_VIEWS.map((v) => (
            <button
              key={v.id}
              onClick={() => setView(v.id)}
              aria-current={view === v.id ? 'page' : undefined}
              className={`micro !text-[10px] h-12 border-b-2 -mb-px whitespace-nowrap ${view === v.id ? 'border-black' : 'border-transparent text-muted'}`}
            >
              {v.id === 'loyalty' ? 'Loyalty' : v.label}
              {counts[v.id] !== undefined ? ` (${counts[v.id]})` : ''}
            </button>
          ))}
        </div>
      </nav>
      {/* Desktop: sidebar */}
      <nav aria-label="Account" className="hidden lg:block sticky top-[120px] self-start">
        <ul className="border-t border-hair">
          {ACCOUNT_VIEWS.map((v) => (
            <li key={v.id} className="border-b border-hair">
              <button
                onClick={() => setView(v.id)}
                aria-current={view === v.id ? 'page' : undefined}
                className={`w-full h-12 flex items-center justify-between micro !text-[10px] transition-colors ${view === v.id ? '' : 'text-muted hover:text-black'}`}
              >
                <span className="flex items-center gap-3">
                  <span className={`h-[5px] w-[5px] ${view === v.id ? 'bg-black' : 'bg-transparent'}`} aria-hidden="true" />
                  {v.label}
                </span>
                {counts[v.id] !== undefined ? <span className="text-muted">{counts[v.id]}</span> : null}
              </button>
            </li>
          ))}
        </ul>
        <button onClick={onSignOut} className="micro !text-[10px] text-muted underline underline-offset-4 hover:text-black mt-6">Log Out</button>
      </nav>
    </>
  )
}

/* ——— Page ——— */

export default function AccountPage({ defaultView = 'overview', syncWithUrl = true }: AccountPageProps) {
  const account = useAccount()
  const wishlist = useWishlist()
  const [view, setView] = useView(defaultView, syncWithUrl)

  useEffect(() => {
    document.title = 'Account — OVER IT'
  }, [])

  const go = (v: AccountView) => {
    setView(v)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /* ——— Signed out ——— */
  if (!account.isSignedIn || !account.customer) {
    const guestView = GUEST_VIEWS.includes(view) ? view : null
    return (
      <div className="mx-auto max-w-[1440px] px-4 md:px-10 pt-8 md:pt-14 pb-20">
        {guestView ? (
          <>
            <PageTitle
              eyebrow="Account"
              title={guestView === 'wishlist' ? `Wishlist (${wishlist.count})` : 'Loyalty & Early Access'}
              aside={<TextLink onClick={() => go(defaultView)}>Sign in</TextLink>}
            />
            {guestView === 'wishlist' ? (
              <p className="text-[13px] text-muted mt-6 mb-8">
                You're browsing as a guest — your wishlist is saved on this device.{' '}
                <button onClick={() => go(defaultView)} className="text-black underline underline-offset-4">Sign in</button> to see orders and rewards.
              </p>
            ) : (
              <div className="mt-8" />
            )}
            {guestView === 'wishlist' ? <WishlistView /> : <LoyaltyView customer={null} orders={[]} onSignIn={() => go(defaultView)} />}
          </>
        ) : (
          <>
            <PageTitle eyebrow="Account" title="Login" />
            <div className="mt-8 md:mt-12 grid lg:grid-cols-[1fr_360px] gap-6">
              <AuthPanel onSuccess={() => window.scrollTo({ top: 0 })} />
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:gap-6">
                <button onClick={() => go('wishlist')} className="bg-tile p-5 md:p-6 text-left hover:bg-[#EDEDED] transition-colors">
                  <p className="micro !text-[10px] text-muted">Wishlist</p>
                  <p className="text-[24px] font-semibold mt-2">{wishlist.count}</p>
                  <p className="text-[12px] text-muted mt-1 inline-flex items-center gap-1">View saved items <ChevronRight width={12} height={12} /></p>
                </button>
                <button onClick={() => go('loyalty')} className="relative overflow-hidden bg-black text-white p-5 md:p-6 text-left group">
                  <img src={assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg')} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="relative block">
                    <span className="micro !text-[10px] text-white/70 block">Loyalty</span>
                    <span className="text-[18px] md:text-[20px] font-semibold mt-2 block leading-tight">Early Access, earned.</span>
                    <span className="text-[12px] text-white/80 mt-1 inline-flex items-center gap-1">See tiers <ChevronRight width={12} height={12} /></span>
                  </span>
                </button>
              </div>
            </div>
            <p className="text-[12px] text-muted mt-6">
              Demo store: accounts are simulated and stored only in this browser. Try <span className="text-black">demo@overit.studio</span> / <span className="text-black">overit2026</span>.
            </p>
          </>
        )}
      </div>
    )
  }

  /* ——— Signed in ——— */
  const c = account.customer
  const status = loyaltyStatus(pointsFor(c, account.orders))
  const current = ACCOUNT_VIEWS.find((v) => v.id === view)!
  const signOut = () => {
    accountActions.signOut()
    setView(defaultView)
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-10 pt-8 md:pt-14 pb-20">
      <PageTitle
        eyebrow="My Account"
        title={<>Welcome back, {c.firstName}.</>}
        aside={
          <div className="flex items-center gap-5">
            <button onClick={() => go('loyalty')} className="micro !text-[10px] border border-black px-3 py-2 hover:bg-black hover:text-white transition-colors">
              {status.tier.name} · {new Intl.NumberFormat('en-IE').format(status.points)} pts
            </button>
            <button onClick={signOut} className="lg:hidden micro !text-[10px] text-muted underline underline-offset-4">Log Out</button>
          </div>
        }
      />
      <div className="grid lg:grid-cols-[220px_1fr] gap-6 lg:gap-16 mt-0 lg:mt-12">
        <AccountNav
          view={view}
          setView={go}
          counts={{ orders: account.orders.length, wishlist: wishlist.count, addresses: account.addresses.length }}
          onSignOut={signOut}
        />
        <div className="min-w-0 pt-4 lg:pt-0">
          <h2 className="text-[20px] md:text-[24px] font-normal mb-6 md:mb-8">{current.label}</h2>
          {view === 'overview' ? <Overview account={account} go={go} /> : null}
          {view === 'orders' ? <OrdersView orders={account.orders} /> : null}
          {view === 'wishlist' ? <WishlistView /> : null}
          {view === 'addresses' ? <AddressesView addresses={account.addresses} /> : null}
          {view === 'loyalty' ? <LoyaltyView customer={c} orders={account.orders} /> : null}
          {view === 'profile' ? <Profile key={c.email} account={account} /> : null}
        </div>
      </div>
    </div>
  )
}
