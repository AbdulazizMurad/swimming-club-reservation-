import { MAX_CHILDREN } from '@/domain/catalog'
import type { BookingState, ChildRecord } from '@/domain/types'

let childSeq = 0
export function createChild(): ChildRecord {
  childSeq += 1
  return {
    id: `child-${childSeq}-${Math.random().toString(36).slice(2, 7)}`,
    name: '',
    dob: '',
    gender: null,
    level: null,
    notes: '',
  }
}

export const initialBookingState: BookingState = {
  periodId: null,
  shift: null,
  bookingFor: 'child',
  childCount: 1,
  children: [createChild()],
  delivery: false,
  address: '',
  parent: {
    firstName: '',
    surname: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: null,
    gender: null,
  },
  card: { number: '', exp: '', cvv: '', name: '' },
  payMethod: 'card',
  bookingRef: null,
}

export type BookingAction =
  | { type: 'SELECT_PERIOD'; periodId: string }
  | { type: 'SELECT_SHIFT'; shift: BookingState['shift'] }
  | { type: 'SELECT_SESSION'; periodId: string; shift: BookingState['shift'] }
  | { type: 'SET_BOOKING_FOR'; bookingFor: BookingState['bookingFor'] }
  | { type: 'SET_CHILD_COUNT'; count: number }
  | { type: 'UPDATE_CHILD'; id: string; patch: Partial<ChildRecord> }
  | { type: 'TOGGLE_DELIVERY' }
  | { type: 'SET_ADDRESS'; address: string }
  | { type: 'UPDATE_PARENT'; patch: Partial<BookingState['parent']> }
  | { type: 'UPDATE_CARD'; patch: Partial<BookingState['card']> }
  | { type: 'SET_PAY_METHOD'; method: BookingState['payMethod'] }
  | { type: 'CONFIRM_BOOKING'; ref: string }
  | { type: 'RESET' }

/**
 * Grow or shrink the children array to `count`, preserving the data already
 * entered for the children that remain.
 */
function resizeChildren(children: ChildRecord[], count: number): ChildRecord[] {
  if (count === children.length) return children
  if (count < children.length) return children.slice(0, count)
  return [
    ...children,
    ...Array.from({ length: count - children.length }, () => createChild()),
  ]
}

export function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'SELECT_PERIOD':
      // Changing the period invalidates the shift — availability differs per period.
      return { ...state, periodId: action.periodId, shift: null }

    case 'SELECT_SHIFT':
      return { ...state, shift: action.shift }

    case 'SELECT_SESSION':
      return { ...state, periodId: action.periodId, shift: action.shift }

    case 'SET_BOOKING_FOR':
      return { ...state, bookingFor: action.bookingFor }

    case 'SET_CHILD_COUNT': {
      const count = Math.min(MAX_CHILDREN, Math.max(1, action.count))
      return { ...state, childCount: count, children: resizeChildren(state.children, count) }
    }

    case 'UPDATE_CHILD':
      return {
        ...state,
        children: state.children.map((c) =>
          c.id === action.id ? { ...c, ...action.patch } : c,
        ),
      }

    case 'TOGGLE_DELIVERY': {
      const delivery = !state.delivery
      // Clear a stale address when transport is switched off.
      return { ...state, delivery, address: delivery ? state.address : '' }
    }

    case 'SET_ADDRESS':
      return { ...state, address: action.address }

    case 'UPDATE_PARENT':
      return { ...state, parent: { ...state.parent, ...action.patch } }

    case 'UPDATE_CARD':
      return { ...state, card: { ...state.card, ...action.patch } }

    case 'SET_PAY_METHOD':
      return { ...state, payMethod: action.method }

    case 'CONFIRM_BOOKING':
      return { ...state, bookingRef: action.ref }

    case 'RESET':
      return { ...initialBookingState, children: [createChild()] }

    default:
      return state
  }
}
