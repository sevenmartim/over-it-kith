import type { DayHours, WeeklyHours, Weekday } from './data'

export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const
const SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const toMinutes = (hhmm: string) => {
  const [hh, mm] = hhmm.split(':').map(Number)
  return hh * 60 + mm
}

/** Current weekday + minutes-since-midnight in the given IANA timezone. */
export function localNow(timezone: string, now: Date = new Date()): { day: Weekday; minutes: number; time: string } {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now)
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
    const day = Math.max(0, SHORT.indexOf(get('weekday'))) as Weekday
    const hh = Number(get('hour')) % 24
    const mm = Number(get('minute'))
    return { day, minutes: hh * 60 + mm, time: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}` }
  } catch {
    const d = now
    return { day: d.getDay() as Weekday, minutes: d.getHours() * 60 + d.getMinutes(), time: d.toTimeString().slice(0, 5) }
  }
}

export interface OpenStatus {
  open: boolean
  /** Short human label, e.g. "Open · Closes 20:00" or "Closed · Opens Mon 10:00". */
  label: string
  today: Weekday
  localTime: string
}

export function openStatus(hours: WeeklyHours, timezone: string, now: Date = new Date()): OpenStatus {
  const { day, minutes, time } = localNow(timezone, now)
  const today = hours[day]
  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { open: true, label: `Open · Closes ${today.close}`, today: day, localTime: time }
  }
  if (today && minutes < toMinutes(today.open)) {
    return { open: false, label: `Closed · Opens ${today.open}`, today: day, localTime: time }
  }
  for (let i = 1; i <= 7; i++) {
    const d = ((day + i) % 7) as Weekday
    const next = hours[d]
    if (next) return { open: false, label: `Closed · Opens ${i === 1 ? 'Tomorrow' : SHORT[d]} ${next.open}`, today: day, localTime: time }
  }
  return { open: false, label: 'Temporarily Closed', today: day, localTime: time }
}

export const formatDay = (d: DayHours) => (d ? `${d.open} – ${d.close}` : 'Closed')

/** Collapses consecutive days with identical hours: "Mon – Thu  10:00 – 20:00". Week starts Monday. */
export function compactHours(hours: WeeklyHours): { days: string; hours: string }[] {
  const order: Weekday[] = [1, 2, 3, 4, 5, 6, 0]
  const out: { from: Weekday; to: Weekday; value: string }[] = []
  for (const d of order) {
    const value = formatDay(hours[d])
    const last = out[out.length - 1]
    if (last && last.value === value) last.to = d
    else out.push({ from: d, to: d, value })
  }
  return out.map((r) => ({ days: r.from === r.to ? SHORT[r.from] : `${SHORT[r.from]} – ${SHORT[r.to]}`, hours: r.value }))
}

export { SHORT as WEEKDAY_SHORT }
