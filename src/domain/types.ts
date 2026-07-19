/**
 * Domain types for the booking flow.
 * Kept free of any React/UI concern so the same models can back a real API later.
 */

export type ShiftKey = 'morning' | 'afternoon' | 'evening' | 'night'
export type GenderKey = 'male' | 'female'
export type SwimLevelKey = 'beginner' | 'intermediate' | 'advanced'
export type ParentRole = 'mom' | 'dad' | 'guardian'
export type BookingFor = 'child' | 'self'
export type PayMethod = 'card' | 'knet' | 'later'

/** A bookable 2-week window. */
export interface Period {
  id: string
  /** Display name, e.g. "Session 3". */
  label: string
  /** ISO date (yyyy-mm-dd) of the first day, inclusive. */
  startISO: string
  /** ISO date of the last day, inclusive — always startISO + 13 days. */
  endISO: string
  /** Human range, e.g. "Jun 29 – Jul 12". */
  dates: string
  /** False once the start date has passed — such periods are shown but not bookable. */
  isOpen: boolean
}

export interface Shift {
  key: ShiftKey
  label: string
  time: string
  /** Seats available in a given period. Resolved via `getShiftAvailability`. */
  capacity: number
}

/** A shift's remaining seats within one specific period. */
export interface ShiftAvailability {
  shift: Shift
  periodId: string
  spotsLeft: number
  isSoldOut: boolean
  isLow: boolean
}

export interface AgeGroup {
  key: string
  label: string
  range: string
}

export interface SwimLevel {
  key: SwimLevelKey
  label: string
  desc: string
}

/** One enrolled child. `id` is stable across re-renders so form state survives count changes. */
export interface ChildRecord {
  id: string
  name: string
  dob: string
  gender: GenderKey | null
  level: SwimLevelKey | null
  notes: string
}

export interface ParentRecord {
  firstName: string
  surname: string
  phone: string
  email: string
  password: string
  confirmPassword: string
  role: ParentRole | null
  gender: GenderKey | null
}

export interface CardRecord {
  number: string
  exp: string
  cvv: string
  name: string
}

export interface PriceBreakdown {
  memberCount: number
  subtotal: number
  discountRate: number
  discountAmount: number
  deliveryFee: number
  total: number
}

export interface BookingState {
  periodId: string | null
  shift: ShiftKey | null
  bookingFor: BookingFor
  childCount: number
  children: ChildRecord[]
  delivery: boolean
  address: string
  parent: ParentRecord
  card: CardRecord
  payMethod: PayMethod
  bookingRef: string | null
}
