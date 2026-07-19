import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'

import { buildPeriods } from '@/domain/periods'
import { SHIFTS, getShiftAvailability } from '@/domain/catalog'
import { calculatePrice } from '@/domain/pricing'
import type {
  BookingState,
  Period,
  PriceBreakdown,
  Shift,
  ShiftAvailability,
} from '@/domain/types'
import { validateSelection } from '@/domain/validation'

import {
  bookingReducer,
  createChild,
  initialBookingState,
  type BookingAction,
} from './bookingReducer'

const STORAGE_KEY = 'mpc.booking.v1'

interface BookingContextValue {
  state: BookingState
  dispatch: React.Dispatch<BookingAction>

  /** All published 2-week periods. */
  periods: Period[]
  /** The period the parent has chosen, if any. */
  selectedPeriod: Period | null
  selectedShift: Shift | null
  /** Availability for every shift within the selected period. */
  shiftAvailability: ShiftAvailability[]

  price: PriceBreakdown
  isAdultBooking: boolean
  /** Null when the parent has a valid period + shift; otherwise the reason why not. */
  selectionError: string | null
  canProceedToMembership: boolean

  reset: () => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

function loadPersisted(): BookingState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialBookingState
    const parsed = JSON.parse(raw) as Partial<BookingState>

    // Merge over defaults so a stored state from an older shape can't break the app.
    return {
      ...initialBookingState,
      ...parsed,
      parent: { ...initialBookingState.parent, ...parsed.parent },
      // Card details are deliberately never restored from storage.
      card: initialBookingState.card,
      children:
        parsed.children && parsed.children.length ? parsed.children : [createChild()],
    }
  } catch {
    return initialBookingState
  }
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, undefined, loadPersisted)

  // Persist progress so a refresh mid-booking doesn't lose the parent's work.
  useEffect(() => {
    try {
      const { card: _card, ...persistable } = state
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable))
    } catch {
      // Storage unavailable (private mode / quota) — booking still works in-memory.
    }
  }, [state])

  const periods = useMemo(() => buildPeriods(), [])

  const selectedPeriod = useMemo(
    () => periods.find((p) => p.id === state.periodId) ?? null,
    [periods, state.periodId],
  )

  const selectedShift = useMemo(
    () => SHIFTS.find((s) => s.key === state.shift) ?? null,
    [state.shift],
  )

  const shiftAvailability = useMemo(() => {
    if (!state.periodId) return []
    return SHIFTS.map((shift) => getShiftAvailability(shift, state.periodId!))
  }, [state.periodId])

  const isAdultBooking = state.bookingFor === 'self'

  const price = useMemo(
    () =>
      calculatePrice({
        isAdultBooking,
        childCount: state.childCount,
        delivery: state.delivery,
      }),
    [isAdultBooking, state.childCount, state.delivery],
  )

  const selectionError = useMemo(() => validateSelection(state), [state])

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* no-op */
    }
    dispatch({ type: 'RESET' })
  }, [])

  const value = useMemo<BookingContextValue>(
    () => ({
      state,
      dispatch,
      periods,
      selectedPeriod,
      selectedShift,
      shiftAvailability,
      price,
      isAdultBooking,
      selectionError,
      canProceedToMembership: selectionError === null,
      reset,
    }),
    [
      state,
      periods,
      selectedPeriod,
      selectedShift,
      shiftAvailability,
      price,
      isAdultBooking,
      selectionError,
      reset,
    ],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>')
  return ctx
}
