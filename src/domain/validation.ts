import { AGE_GROUPS, TOTS_GROUP } from './catalog'
import { parseISO, toISO } from './periods'
import type { AgeGroup, BookingState, ChildRecord, ParentRecord } from './types'

export type Errors<T> = Partial<Record<keyof T, string>>

/** Age in whole years on a given reference date. */
export function ageFromDob(dob: string, on: Date = new Date()): number | null {
  if (!dob) return null
  const birth = parseISO(dob)
  if (Number.isNaN(birth.getTime())) return null

  let age = on.getFullYear() - birth.getFullYear()
  const monthDelta = on.getMonth() - birth.getMonth()
  if (monthDelta < 0 || (monthDelta === 0 && on.getDate() < birth.getDate())) age--
  return age
}

export function ageGroupFromDob(dob: string, on: Date = new Date()): AgeGroup | null {
  const age = ageFromDob(dob, on)
  if (age === null || age < 0) return null
  if (age < 6) return TOTS_GROUP
  if (age <= 8) return AGE_GROUPS[0]
  if (age <= 12) return AGE_GROUPS[1]
  if (age <= 17) return AGE_GROUPS[2]
  return AGE_GROUPS[3]
}

/** Oldest DOB accepted for a child enrollment (18 years ago today). */
export function minChildDob(today: Date = new Date()): string {
  const d = new Date(today)
  d.setFullYear(d.getFullYear() - 18)
  return toISO(d)
}

export function maxChildDob(today: Date = new Date()): string {
  return toISO(today)
}

// --- Step 1: session selection -------------------------------------------------

export function validateSelection(state: BookingState): string | null {
  if (!state.periodId) return 'Choose a 2-week period to continue.'
  if (!state.shift) return 'Choose a daily shift to continue.'
  return null
}

// --- Step 2: membership --------------------------------------------------------

export function validateMembership(state: BookingState): string | null {
  if (state.bookingFor === 'child' && state.childCount < 1) {
    return 'Add at least one child to continue.'
  }
  if (state.delivery && !state.address.trim()) {
    return 'Enter a pick-up address for the transport add-on.'
  }
  return null
}

// --- Step 3: account -----------------------------------------------------------

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
/** Kuwaiti mobile numbers are 8 digits; allow an optional +965 country code. */
const PHONE_RE = /^(965)?[0-9]{8}$/

export function validateParent(
  parent: ParentRecord,
  opts: { requireRole: boolean; requireGender: boolean },
): Errors<ParentRecord> {
  const errors: Errors<ParentRecord> = {}

  if (!parent.firstName.trim()) errors.firstName = 'First name is required.'
  if (!parent.surname.trim()) errors.surname = 'Surname is required.'

  const phoneDigits = parent.phone.replace(/\D/g, '')
  if (!phoneDigits) errors.phone = 'Phone number is required.'
  else if (!PHONE_RE.test(phoneDigits)) errors.phone = 'Enter a valid 8-digit Kuwaiti number.'

  if (!parent.email.trim()) errors.email = 'Email is required.'
  else if (!EMAIL_RE.test(parent.email.trim())) errors.email = 'Enter a valid email address.'

  if (!parent.password) errors.password = 'Password is required.'
  else if (parent.password.length < 8) errors.password = 'Use at least 8 characters.'

  if (parent.password !== parent.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  if (opts.requireRole && !parent.role) errors.role = 'Select your relationship to the child.'
  if (opts.requireGender && !parent.gender) errors.gender = 'Select a gender.'

  return errors
}

export function validateChild(child: ChildRecord): Errors<ChildRecord> {
  const errors: Errors<ChildRecord> = {}

  if (!child.name.trim()) errors.name = "Child's name is required."

  if (!child.dob) {
    errors.dob = 'Date of birth is required.'
  } else {
    const age = ageFromDob(child.dob)
    if (age === null) errors.dob = 'Enter a valid date.'
    else if (age < 0) errors.dob = 'Date of birth cannot be in the future.'
    else if (age >= 18) errors.dob = 'Swimmers 18+ need an adult membership.'
  }

  if (!child.gender) errors.gender = 'Select a gender.'
  if (!child.level) errors.level = 'Select a swimming experience level.'

  return errors
}

export function hasErrors(errors: Record<string, unknown>): boolean {
  return Object.keys(errors).length > 0
}

// --- Step 4: payment -----------------------------------------------------------

/** Luhn check — catches mistyped card numbers before submit. */
export function isValidCardNumber(raw: string): boolean {
  const digits = raw.replace(/\D/g, '')
  if (digits.length < 13 || digits.length > 19) return false

  let sum = 0
  let double = false
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = Number(digits[i])
    if (double) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
    double = !double
  }
  return sum % 10 === 0
}

export function isValidExpiry(exp: string, today: Date = new Date()): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(exp)
  if (!match) return false

  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  if (month < 1 || month > 12) return false

  // Valid through the last day of the stated month.
  const expiresAt = new Date(year, month, 0, 23, 59, 59)
  return expiresAt >= today
}

export function validateCard(card: BookingState['card']): Errors<BookingState['card']> {
  const errors: Errors<BookingState['card']> = {}

  if (!card.number.trim()) errors.number = 'Card number is required.'
  else if (!isValidCardNumber(card.number)) errors.number = 'Check the card number.'

  if (!card.exp.trim()) errors.exp = 'Expiry is required.'
  else if (!isValidExpiry(card.exp)) errors.exp = 'Card is expired or the date is invalid.'

  if (!card.cvv.trim()) errors.cvv = 'CVV is required.'
  else if (card.cvv.length < 3) errors.cvv = 'CVV must be 3 or 4 digits.'

  if (!card.name.trim()) errors.name = 'Name on card is required.'

  return errors
}
