import type { AgeGroup, Shift, ShiftAvailability, SwimLevel } from './types'

/** KWD per member for one 2-week session. */
export const PRICE_PER_MEMBER = 45

/** Flat KWD fee for door-to-club transport, both ways. */
export const DELIVERY_FEE = 25

/** Max children on a single parent account. */
export const MAX_CHILDREN = 6

export const SHIFTS: Shift[] = [
  { key: 'morning', label: 'Morning', time: '8:00 – 12:00', capacity: 24 },
  { key: 'afternoon', label: 'Afternoon', time: '12:00 – 16:00', capacity: 12 },
  { key: 'evening', label: 'Evening', time: '16:00 – 20:00', capacity: 6 },
  { key: 'night', label: 'Night', time: '20:00 – 22:00', capacity: 18 },
]

export const AGE_GROUPS: AgeGroup[] = [
  { key: 'kids', label: 'Kids', range: '6 – 8' },
  { key: 'youth', label: 'Youth', range: '9 – 12' },
  { key: 'teens', label: 'Teenagers', range: '13 – 17' },
  { key: 'adults', label: 'Adults', range: '18 +' },
]

export const TOTS_GROUP: AgeGroup = {
  key: 'tots',
  label: 'Little swimmers',
  range: 'under 6',
}

export const SWIM_LEVELS: SwimLevel[] = [
  { key: 'beginner', label: 'Beginner', desc: 'New to water' },
  { key: 'intermediate', label: 'Intermediate', desc: 'Can swim basics' },
  { key: 'advanced', label: 'Advanced', desc: 'Confident swimmer' },
]

export const GENDERS = [
  { key: 'male' as const, label: 'Male' },
  { key: 'female' as const, label: 'Female' },
]

export const PARENT_ROLES = [
  { value: 'mom' as const, label: 'Mom' },
  { value: 'dad' as const, label: 'Dad' },
  { value: 'guardian' as const, label: 'Guardian' },
]

/** Volume discount tiers — first matching tier from the bottom wins. */
export const DISCOUNT_TIERS = [
  { minChildren: 1, rate: 0, label: '1 child' },
  { minChildren: 2, rate: 0.1, label: '2 children' },
  { minChildren: 3, rate: 0.15, label: '3+ children' },
]

export const FEATURES = [
  {
    emoji: '🏊',
    title: 'Olympic pools',
    desc: '50m heated competition lanes plus a shallow training pool.',
  },
  {
    emoji: '🏅',
    title: 'Certified coaches',
    desc: 'Licensed lifeguards and swim instructors on every shift.',
  },
  {
    emoji: '🛟',
    title: 'Kid-safe zones',
    desc: 'Fenced toddler splash area with dedicated supervision.',
  },
  {
    emoji: '🚿',
    title: 'Clean facilities',
    desc: 'Family changing rooms, lockers, and a healthy café.',
  },
]

export const HOW_IT_WORKS = [
  { n: '01', title: 'Browse sessions', desc: 'Pick a 2-week period and a daily shift.' },
  { n: '02', title: 'Pick membership', desc: 'Add your children and any extras you need.' },
  {
    n: '03',
    title: 'Create account',
    desc: "Enter each swimmer's details and you're ready to swim.",
  },
]

export const PAY_METHODS = [
  {
    key: 'card' as const,
    label: 'Credit / debit card',
    desc: 'Visa or Mastercard',
    tag: 'VISA · MC',
  },
  { key: 'knet' as const, label: 'KNET', desc: 'Kuwaiti debit gateway', tag: 'KNET' },
  {
    key: 'later' as const,
    label: 'Pay later at the club',
    desc: 'Settle at reception before your first session',
    tag: '',
  },
]

/**
 * Seats left for a shift within a specific period.
 *
 * Availability is per (period, shift) — the prototype had one global number, which
 * would have let a parent book a full session. The deterministic offset below stands
 * in for a real inventory API without needing a backend yet.
 */
export function getShiftAvailability(shift: Shift, periodId: string): ShiftAvailability {
  const periodIndex = Number(periodId.replace('p', '')) || 1
  const seed = (periodIndex * 7 + shift.key.length * 3) % 11
  const spotsLeft = Math.max(0, shift.capacity - seed)

  return {
    shift,
    periodId,
    spotsLeft,
    isSoldOut: spotsLeft === 0,
    isLow: spotsLeft > 0 && spotsLeft <= 6,
  }
}
