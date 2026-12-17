import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CloseIcon } from '../../components/Icons'
import Price from '../../components/Price'
import ReleaseCountdown from './ReleaseCountdown'
import NotifyMeForm from './NotifyMeForm'
import {
  fmt,
  releaseProducts,
  releases as defaultReleases,
  releaseStatus,
  type Release,
  type ReleaseCategory,
} from './releaseData'
import { useReleaseAlerts } from './releaseAlerts'
import { useNow } from './useCountdown'
import { assetUrl } from '../../utils/assetUrl'

export interface ReleasesPageProps {
  /** Override the drop list (defaults to the built-in calendar) */
  releases?: Release[]
  /** Freeze "now" (epoch ms) — useful for previews/tests. Defaults to the live clock. */
  now?: number
}

type Tab = 'upcoming' | 'archive'
type Filter = 'All' | ReleaseCategory

const byDateAsc = (a: Release, b: Release) => +new Date(a.date) - +new Date(b.date)

export default function ReleasesPage({ releases = defaultReleases, now: fixedNow }: ReleasesPageProps) {
  const clock = useNow(30_000)
  const [bump, setBump] = useState(0)
  const now = fixedNow ?? Math.max(clock, bump)
  const refresh = useCallback(() => setBump(Date.now()), [])

  const [tab, setTab] = useState<Tab>('upcoming')
  const [filter, setFilter] = useState<Filter>('All')
  const { alerts } = useReleaseAlerts()

  useEffect(() => {
    document.title = 'Release Calendar — OVER IT'
  }, [])

  const upcoming = useMemo(
    () => releases.filter((r) => releaseStatus(r, now) !== 'past').sort(byDateAsc),
    [releases, now],
  )
  const past = useMemo(
    () => releases.filter((r) => releaseStatus(r, now) === 'past').sort((a, b) => byDateAsc(b, a)),
    [releases, now],
  )
  const featured = upcoming.find((r) => releaseStatus(r, now) === 'upcoming') ?? upcoming[0]

  const list = tab === 'upcoming' ? upcoming : past
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(list.map((r) => r.category)))] as Filter[],
    [list],
  )
  const activeFilter = categories.includes(filter) ? filter : 'All'
  const visible = activeFilter === 'All' ? list : list.filter((r) => r.category === activeFilter)

  const groups = useMemo(() => {
    const m = new Map<string, Release[]>()
    for (const r of visible) {
      const k = fmt.monthYear(r.date)
      m.set(k, [...(m.get(k) ?? []), r])
    }
    return Array.from(m.entries())
  }, [visible])

  const activeAlerts = alerts
    .map((a) => ({ alert: a, release: releases.find((r) => r.id === a.releaseId) }))
    .filter((x): x is { alert: typeof x.alert; release: Release } => Boolean(x.release))

  const switchTab = (t: Tab) => {
    setTab(t)
    setFilter('All')
  }

  return (
    <div className="pb-20 md:pb-28">
      {/* Page header */}
      <header className="mx-auto max-w-[1440px] px-5 md:px-10 pt-8 md:pt-12 pb-8 md:pb-10">
        <nav aria-label="Breadcrumb" className="text-[11px] text-muted mb-5">
          <Link to="/" className="hover:text-black">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-black">Release Calendar</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div className="max-w-[620px]">
            <h1 className="text-[28px] md:text-[38px] font-normal leading-tight">Release Calendar</h1>
            <p className="text-[13px] md:text-[14px] text-muted mt-3 leading-relaxed">
              Limited capsules, collaborations and numbered runs from OVER IT. Every drop releases at 11:00 Lisbon time
              online and in store. Set a reminder and we'll email you before it goes live.
            </p>
          </div>
          {activeAlerts.length ? (
            <a href="#my-alerts" className="micro self-start md:self-auto inline-flex items-center gap-2 border border-black h-10 px-4 hover:bg-black hover:text-white transition-colors">
              My Alerts <span className="tabular-nums">({activeAlerts.length})</span>
            </a>
          ) : null}
        </div>
      </header>

      {featured ? <FeaturedDrop release={featured} now={now} onComplete={refresh} /> : null}

      {/* Tabs + filters */}
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur border-y border-hair mt-12 md:mt-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between">
          <div role="tablist" aria-label="Releases" className="flex gap-6 md:gap-8">
            {([
              ['upcoming', 'Upcoming', upcoming.length],
              ['archive', 'Past Drops', past.length],
            ] as const).map(([id, label, n]) => (
              <button
                key={id}
                role="tab"
                id={`tab-${id}`}
                aria-selected={tab === id}
                aria-controls={`panel-${id}`}
                onClick={() => switchTab(id)}
                className={`micro h-12 md:h-14 border-b-2 -mb-px transition-colors ${tab === id ? 'border-black text-black' : 'border-transparent text-muted hover:text-black'}`}
              >
                {label} <span className="tabular-nums">({n})</span>
              </button>
            ))}
          </div>
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-2.5 md:py-0 -mx-5 px-5 md:mx-0 md:px-0" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={activeFilter === c}
                onClick={() => setFilter(c)}
                className={`micro !text-[10px] h-8 px-3.5 border shrink-0 transition-colors ${activeFilter === c ? 'bg-black text-white border-black' : 'border-hair hover:border-black'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section
        id={`panel-${tab}`}
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        className="mx-auto max-w-[1440px] px-5 md:px-10 pt-8 md:pt-12"
      >
        {visible.length === 0 ? (
          <div className="bg-tile py-20 text-center">
            <p className="micro">{tab === 'upcoming' ? 'No upcoming drops' : 'No past drops'}</p>
            <p className="text-[13px] text-muted mt-2">Check back soon — new capsules are announced every month.</p>
          </div>
        ) : tab === 'upcoming' ? (
          <div className="space-y-12 md:space-y-16">
            {groups.map(([month, items]) => (
              <div key={month}>
                <h2 className="micro font-semibold pb-3 border-b border-black">{month}</h2>
                <ul>
                  {items.map((r) => (
                    <UpcomingRow key={r.id} release={r} now={now} onComplete={refresh} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-2.5 md:gap-x-4 gap-y-10 md:gap-y-14">
            {visible.map((r) => (
              <ArchiveTile key={r.id} release={r} />
            ))}
          </ul>
        )}
      </section>

      {activeAlerts.length ? <MyAlerts items={activeAlerts} now={now} /> : null}

      <HowItWorks />
    </div>
  )
}

/* ——————————————————————————————— Featured ——————————————————————————————— */

function FeaturedDrop({ release, now, onComplete }: { release: Release; now: number; onComplete: () => void }) {
  const items = releaseProducts(release)
  const live = releaseStatus(release, now) === 'live'
  const details: [string, string][] = [
    ['Date', `${fmt.weekday(release.date)}, ${fmt.full(release.date)}`],
    ['Time', `${fmt.time(release.date)} Lisbon`],
    ['Method', release.method],
    ['Where', release.location],
    ['Pieces', release.edition ? `${release.pieces} styles · ${release.edition} units each` : `${release.pieces} styles`],
  ]

  return (
    <section aria-labelledby="featured-drop" className="mx-auto max-w-[1440px] px-5 md:px-10">
      <div className="grid md:grid-cols-2 gap-6 md:gap-12 lg:gap-16 items-start">
        <div className="relative aspect-[4/5] bg-white overflow-hidden">
          <img
            src={assetUrl(release.image)}
            alt={release.title}
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
          />
          <span className="absolute top-4 left-4 micro !text-[10px] bg-white px-2.5 py-1.5">
            {live ? 'Available Now' : 'Next Drop'}
          </span>
        </div>

        <div className="md:sticky md:top-[120px] md:py-4">
          <p className="micro text-muted">{release.eyebrow}</p>
          <h2 id="featured-drop" className="text-[24px] md:text-[34px] font-normal leading-tight mt-2">
            {release.title}
          </h2>
          <p className="text-[13px] md:text-[14px] text-neutral-700 leading-relaxed mt-4 max-w-[520px]">{release.description}</p>

          <div className="mt-8">
            {live ? (
              <div>
                <ReleaseCountdown target={release.date} variant="block" />
                <Link to={release.shopTo} className="btn-black mt-6 w-full sm:w-auto">Shop the Drop</Link>
              </div>
            ) : (
              <ReleaseCountdown target={release.date} variant="block" onComplete={onComplete} />
            )}
          </div>

          <dl className="mt-8 border-t border-hair">
            {details.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-3 border-b border-hair text-[13px]">
                <dt className="micro !text-[10px] text-muted pt-0.5">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>

          {!live ? (
            <div className="mt-8">
              <p className="micro mb-3">Get Notified</p>
              <NotifyMeForm release={release} />
            </div>
          ) : null}

          {items.length ? (
            <div className="mt-10">
              <p className="micro mb-3">In This Drop</p>
              <ul className="grid grid-cols-3 gap-2">
                {items.slice(0, 3).map((p) => (
                  <li key={p.id}>
                    <Link to={`/products/${p.slug}`} className="group block">
                      <div className="aspect-[4/5] bg-white overflow-hidden">
                        <img src={assetUrl(p.images[0])} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      </div>
                      <p className="text-[11px] md:text-[12px] font-medium mt-2 leading-snug line-clamp-1">{p.title}</p>
                      <Price eur={p.price} className="block text-[11px] md:text-[12px] text-muted mt-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

/* ——————————————————————————————— Upcoming row ——————————————————————————————— */

function UpcomingRow({ release, now, onComplete }: { release: Release; now: number; onComplete: () => void }) {
  const [open, setOpen] = useState(false)
  const { alertFor } = useReleaseAlerts()
  const subscribed = Boolean(alertFor(release.id))
  const live = releaseStatus(release, now) === 'live'
  const items = releaseProducts(release)
  const from = items.length ? Math.min(...items.map((p) => p.price)) : null

  return (
    <li className="border-b border-hair py-6 md:py-8">
      <div className="grid grid-cols-[64px_1fr] md:grid-cols-[96px_200px_1fr_auto] gap-x-4 md:gap-x-8 gap-y-4 items-start">
        {/* Date block */}
        <div className="text-center border border-hair py-2.5 md:py-4">
          <p className="micro !text-[10px] text-muted">{fmt.month(release.date)}</p>
          <p className="text-[24px] md:text-[34px] font-semibold leading-none mt-1 tabular-nums">{fmt.day(release.date)}</p>
          <p className="micro !text-[9px] text-muted mt-1.5">{fmt.weekday(release.date)}</p>
        </div>

        {/* Image — beside info on mobile, own column on desktop */}
        <div className="hidden md:block aspect-[4/5] bg-white overflow-hidden">
          <img src={assetUrl(release.image)} alt={release.title} loading="lazy" className="h-full w-full object-cover" />
        </div>

        {/* Info */}
        <div className="min-w-0">
          <div className="flex gap-3 md:block">
            <div className="md:hidden w-[84px] shrink-0 aspect-[4/5] bg-white overflow-hidden">
              <img src={assetUrl(release.image)} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="micro !text-[10px] text-muted">{release.eyebrow}</p>
              <h3 className="text-[15px] md:text-[20px] font-normal leading-snug mt-1">{release.title}</h3>
              <p className="text-[12px] text-muted mt-1">
                {fmt.time(release.date)} Lisbon · {release.method}
                {from != null ? <> · From <Price eur={from} /></> : null}
              </p>
            </div>
          </div>
          <p className="hidden md:block text-[13px] text-neutral-700 leading-relaxed mt-3 max-w-[560px]">{release.description}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <span className="micro !text-[9px] bg-tile px-2 py-1">{release.category}</span>
            {release.edition ? <span className="micro !text-[9px] bg-tile px-2 py-1">Limited · {release.edition} Units</span> : null}
            {release.method === 'Raffle' ? <span className="micro !text-[9px] bg-black text-white px-2 py-1">Raffle</span> : null}
          </div>
        </div>

        {/* Countdown + actions */}
        <div className="col-span-2 md:col-span-1 md:w-[260px] flex flex-col gap-4 md:items-end">
          <ReleaseCountdown target={release.date} variant="inline" onComplete={live ? undefined : onComplete} />
          {live ? (
            <Link to={release.shopTo} className="btn-black w-full md:w-auto">Shop Now</Link>
          ) : (
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className={`${subscribed ? 'btn-black' : 'btn-outline'} w-full md:w-auto`}
            >
              {subscribed ? 'Reminder Set ✓' : open ? 'Close' : 'Notify Me'}
            </button>
          )}
        </div>
      </div>

      {open && !live ? (
        <div className="mt-5 md:ml-[328px] md:max-w-[560px] animate-slide-down">
          <NotifyMeForm release={release} />
        </div>
      ) : null}
    </li>
  )
}

/* ——————————————————————————————— Archive ——————————————————————————————— */

function ArchiveTile({ release }: { release: Release }) {
  const items = releaseProducts(release)
  const thumbs = items.slice(0, 3)
  return (
    <li className="group">
      <Link to={release.shopTo} className="block">
        <div className="relative aspect-[4/5] bg-white overflow-hidden">
          <img
            src={assetUrl(release.image)}
            alt={release.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover grayscale-[35%] transition-[transform,filter] duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
          />
          <span className="absolute top-3 left-3 micro !text-[9px] bg-white px-2 py-1">
            {release.edition ? 'Sold Out' : 'Released'}
          </span>
          {thumbs.length ? (
            <div className="absolute bottom-0 inset-x-0 hidden md:flex gap-1.5 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              {thumbs.map((p) => (
                <div key={p.id} className="w-14 aspect-[4/5] bg-white overflow-hidden border border-white">
                  <img src={assetUrl(p.images[0])} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <p className="micro !text-[10px] text-muted mt-3">Released {fmt.full(release.date)}</p>
        <h3 className="text-[13px] md:text-[14px] font-normal leading-snug mt-1">{release.title}</h3>
        <p className="text-[11px] md:text-[12px] text-muted mt-0.5">
          {release.pieces} {release.pieces === 1 ? 'style' : 'styles'}
          {release.edition ? ` · ${release.edition} units` : ''} · {release.method}
        </p>
        <span className="micro !text-[10px] inline-block mt-2.5 link-underline">Shop Related</span>
      </Link>
    </li>
  )
}

/* ——————————————————————————————— My Alerts ——————————————————————————————— */

function MyAlerts({ items, now }: { items: { alert: { email: string }; release: Release }[]; now: number }) {
  const { unsubscribe } = useReleaseAlerts()
  return (
    <section id="my-alerts" aria-labelledby="my-alerts-title" className="mx-auto max-w-[1440px] px-5 md:px-10 mt-16 md:mt-24 scroll-mt-[150px]">
      <div className="bg-tile p-5 md:p-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="my-alerts-title" className="micro font-semibold">My Release Alerts</h2>
          <p className="text-[12px] text-muted">{items.length} active</p>
        </div>
        <ul className="mt-5 divide-y divide-hair border-y border-hair bg-white">
          {items.map(({ alert, release }) => {
            const status = releaseStatus(release, now)
            return (
              <li key={release.id} className="flex items-center gap-3 md:gap-5 p-3 md:p-4">
                <div className="w-12 md:w-14 aspect-[4/5] bg-white overflow-hidden shrink-0">
                  <img src={assetUrl(release.image)} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium truncate">{release.title}</p>
                  <p className="text-[11px] text-muted truncate">
                    {fmt.full(release.date)} · {alert.email}
                  </p>
                </div>
                <div className="hidden sm:block">
                  {status === 'upcoming' ? (
                    <ReleaseCountdown target={release.date} variant="text" />
                  ) : (
                    <span className="micro !text-[10px] text-muted">{status === 'live' ? 'Available Now' : 'Released'}</span>
                  )}
                </div>
                <button
                  onClick={() => unsubscribe(release.id)}
                  aria-label={`Remove alert for ${release.title}`}
                  className="h-8 w-8 flex items-center justify-center hover:bg-tile shrink-0"
                >
                  <CloseIcon width={14} height={14} />
                </button>
              </li>
            )
          })}
        </ul>
        <p className="text-[11px] text-muted mt-3">Alerts are saved on this device.</p>
      </div>
    </section>
  )
}

/* ——————————————————————————————— How it works ——————————————————————————————— */

function HowItWorks() {
  const steps = [
    ['01', 'Set a Reminder', 'Tap Notify Me on any upcoming drop. We email you 24 hours before and again the moment it goes live.'],
    ['02', 'Release Time', 'Drops go live at 11:00 Lisbon time on overit.com and in our Lisbon and Porto stores simultaneously.'],
    ['03', 'Fair Access', 'Limited releases are one per customer, per style. Raffle entries close 24 hours after the draw opens.'],
  ]
  return (
    <section aria-labelledby="how-releases-work" className="mx-auto max-w-[1440px] px-5 md:px-10 mt-16 md:mt-24">
      <h2 id="how-releases-work" className="micro font-semibold pb-3 border-b border-black">How Releases Work</h2>
      <ol className="grid md:grid-cols-3 gap-8 md:gap-10 mt-8">
        {steps.map(([n, t, d]) => (
          <li key={n}>
            <p className="text-[12px] text-muted tabular-nums">{n}</p>
            <p className="micro mt-2">{t}</p>
            <p className="text-[13px] text-neutral-700 leading-relaxed mt-2">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
