import { Link } from 'react-router-dom'
import BoxLogo from '../../components/BoxLogo'
import { CheckIcon } from '../../components/Icons'
import { accountActions, formatDate, type Customer, type Order } from './account'
import { drops, loyaltyStatus, pointsFor, tierRank, tiers, type LoyaltyStatus } from './loyalty'
import { assetUrl } from '../../utils/assetUrl'

const nf = new Intl.NumberFormat('en-IE')

export function TierCard({ status, name }: { status: LoyaltyStatus; name?: string }) {
  const { tier, next, points, progress, toNext } = status
  return (
    <div className="bg-black text-white p-6 md:p-10 relative overflow-hidden">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="micro !text-[10px] text-white/60">{name ? `${name} — ` : ''}Current Tier</p>
          <p className="text-[28px] md:text-[40px] font-semibold leading-none mt-3 tracking-tight">{tier.name}</p>
          <p className="text-[13px] text-white/70 mt-3">{tier.summary}</p>
        </div>
        <BoxLogo tone="light" height={34} />
      </div>
      <div className="mt-10 md:mt-14">
        <div className="flex items-end justify-between gap-4 mb-3">
          <p>
            <span className="text-[28px] md:text-[34px] font-semibold leading-none">{nf.format(points)}</span>
            <span className="micro !text-[10px] text-white/60 ml-2">Points</span>
          </p>
          <p className="micro !text-[10px] text-white/60 text-right">{next ? `${nf.format(toNext)} to ${next.name}` : 'Highest tier reached'}</p>
        </div>
        <div className="h-[3px] bg-white/20" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label={next ? `Progress to ${next.name}` : 'Tier progress'}>
          <div className="h-full bg-white transition-[width] duration-700" style={{ width: `${progress * 100}%` }} />
        </div>
        <div className="flex justify-between mt-2 micro !text-[9px] text-white/50">
          <span>{tier.name}</span>
          {next ? <span>{next.name}</span> : null}
        </div>
      </div>
    </div>
  )
}

export interface LoyaltyViewProps {
  customer: Customer | null
  orders: Order[]
  /** Signed-out CTA handler. Defaults to a link to `/account`. */
  onSignIn?: () => void
}

export default function LoyaltyView({ customer, orders, onSignIn }: LoyaltyViewProps) {
  const signIn = (cls: string, label: string) =>
    onSignIn ? <button onClick={onSignIn} className={cls}>{label}</button> : <Link to="/account" className={cls}>{label}</Link>
  const status = loyaltyStatus(pointsFor(customer, orders))
  const rank = customer ? tierRank(status.tier.id) : -1

  return (
    <div className="space-y-14">
      {customer ? (
        <TierCard status={status} name={customer.firstName} />
      ) : (
        <div className="grid md:grid-cols-2 bg-tile">
          <div className="aspect-[4/3] md:aspect-auto bg-tile">
            <img src={assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg')} alt="The OVER IT crew on a studio sofa" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="p-6 md:p-12 flex flex-col justify-center">
            <p className="micro text-muted">OVER IT Loyalty</p>
            <h2 className="text-[26px] md:text-[34px] font-normal leading-tight mt-3">Early Access, earned.</h2>
            <p className="text-[13px] text-muted mt-3 max-w-[380px]">Every euro spent earns a point. Climb four tiers for early entry to releases, complimentary shipping and invitations you won't find anywhere else.</p>
            {signIn('btn-black mt-8 self-start', 'Sign In or Join')}
          </div>
        </div>
      )}

      <section aria-labelledby="tiers-title">
        <div className="flex items-baseline justify-between mb-5">
          <h2 id="tiers-title" className="micro">Tiers & Benefits</h2>
          <p className="micro !text-[10px] text-muted">€1 = 1 point</p>
        </div>
        <ol className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {tiers.map((t, i) => {
            const current = i === rank
            const reached = i <= rank
            return (
              <li key={t.id} className={`p-5 md:p-6 flex flex-col ${current ? 'border border-black bg-white' : 'bg-tile border border-transparent'}`}>
                <div className="flex items-center justify-between">
                  <p className="micro !text-[10px] text-muted">{t.min ? `${nf.format(t.min)}+ pts` : 'Join'}</p>
                  {current ? <span className="micro !text-[9px] bg-black text-white px-2 py-1">You</span> : reached ? <CheckIcon width={14} height={14} aria-label="Unlocked" /> : null}
                </div>
                <p className="text-[18px] font-semibold mt-3">{t.name}</p>
                <ul className="mt-4 space-y-2 text-[12px] leading-snug text-neutral-700">
                  {t.benefits.map((b) => (
                    <li key={b} className="flex gap-2"><span aria-hidden="true" className="mt-[7px] h-px w-2.5 bg-current shrink-0" />{b}</li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="drops-title">
        <div className="mb-5">
          <h2 id="drops-title" className="micro">Early Access Calendar</h2>
          <p className="text-[13px] text-muted mt-2">Register for upcoming releases. Registered members receive a private link before the public launch.</p>
        </div>
        <ul className="divide-y divide-hair border-y border-hair">
          {drops.map((d) => {
            const req = tierRank(d.minTier)
            const unlocked = !!customer && rank >= req
            const registered = !!customer?.earlyAccess.includes(d.id)
            const reqTier = tiers[req]
            return (
              <li key={d.id} className="flex gap-4 md:gap-6 py-5 items-center">
                <Link to={`/products/${d.product.slug}`} className="w-20 md:w-24 aspect-[4/5] bg-white shrink-0">
                  <img src={assetUrl(d.product.images[0])} alt={d.product.title} className="h-full w-full object-cover" loading="lazy" />
                </Link>
                <div className="flex-1 min-w-0 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-6">
                  <div>
                    <p className="micro !text-[9px] text-muted">{formatDate(d.releaseAt, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    <p className="text-[14px] font-medium mt-1">{d.title}</p>
                    <p className="text-[12px] text-muted mt-0.5">
                      {d.earlyHours}h early access · {reqTier.name}+ members
                    </p>
                  </div>
                  <div className="mt-3 md:mt-0">
                    {!customer ? (
                      signIn('btn-outline !h-10 !px-5', 'Sign In')
                    ) : unlocked ? (
                      <button
                        onClick={() => accountActions.toggleEarlyAccess(d.id)}
                        aria-pressed={registered}
                        className={`${registered ? 'btn-black' : 'btn-outline'} !h-10 !px-5 gap-2 min-w-[150px]`}
                      >
                        {registered ? <><CheckIcon width={14} height={14} /> Registered</> : 'Register'}
                      </button>
                    ) : (
                      <span className="btn !h-10 !px-5 border-hair text-muted cursor-default min-w-[150px]">Unlock at {reqTier.name}</span>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="earn-title" className="grid md:grid-cols-3 gap-3">
        <h2 id="earn-title" className="sr-only">How to earn</h2>
        {[
          ['Shop', 'Earn 1 point for every €1 spent online or in store. Returned orders are deducted.'],
          ['Join', `Receive welcome points the moment you create an account.`],
          ['Climb', 'Tiers are based on lifetime points and never expire while your account is active.'],
        ].map(([t, c]) => (
          <div key={t} className="bg-tile p-6">
            <p className="micro">{t}</p>
            <p className="text-[13px] text-muted mt-2 leading-relaxed">{c}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
