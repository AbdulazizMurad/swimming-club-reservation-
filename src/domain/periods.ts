import type { Period } from './types'

/** Every membership window is exactly 14 days. This is the core business rule. */
export const PERIOD_LENGTH_DAYS = 14

/** How many consecutive 2-week windows the club publishes at a time. */
export const PERIODS_PUBLISHED = 6

/** Season anchor — the first period of the season starts on this date. */
export const SEASON_START = '2026-06-01'

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

/** Parse a yyyy-mm-dd string as a *local* date (avoids the UTC off-by-one of `new Date(iso)`). */
export function parseISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function toISO(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

/** "Jun 29 – Jul 12" */
export function formatRange(startISO: string, endISO: string): string {
  const s = parseISO(startISO)
  const e = parseISO(endISO)
  return `${MONTHS[s.getMonth()]} ${s.getDate()} – ${MONTHS[e.getMonth()]} ${e.getDate()}`
}

/** "Monday, 29 June 2026" */
export function formatLongDate(iso: string): string {
  return parseISO(iso).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Build the season's back-to-back 2-week periods.
 *
 * Generated rather than hardcoded so the club can roll into a new season by moving
 * SEASON_START, and so `isOpen` stays truthful as real dates pass.
 */
export function buildPeriods(
  seasonStart: string = SEASON_START,
  count: number = PERIODS_PUBLISHED,
  today: Date = new Date(),
): Period[] {
  const start = parseISO(seasonStart)
  const todayISO = toISO(today)

  return Array.from({ length: count }, (_, i) => {
    const periodStart = addDays(start, i * PERIOD_LENGTH_DAYS)
    const periodEnd = addDays(periodStart, PERIOD_LENGTH_DAYS - 1)
    const startISO = toISO(periodStart)
    const endISO = toISO(periodEnd)

    return {
      id: `p${i + 1}`,
      label: `Session ${i + 1}`,
      startISO,
      endISO,
      dates: formatRange(startISO, endISO),
      // A period stays bookable until the day it begins.
      isOpen: startISO >= todayISO,
    }
  })
}

/** Days remaining until a period opens; negative once it has started. */
export function daysUntil(iso: string, today: Date = new Date()): number {
  const target = parseISO(iso).getTime()
  const now = parseISO(toISO(today)).getTime()
  return Math.round((target - now) / 86_400_000)
}
