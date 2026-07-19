import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useBooking } from '@/context/BookingContext'
import { ROUTES } from '@/config/club'

/**
 * Gate for every step after session selection.
 *
 * Deep-linking to /book/payment with no period chosen would otherwise produce a
 * booking with no session attached — the one failure this app cannot ship with.
 * Anyone without a valid period + shift is sent back to step 1.
 */
export function RequireSelection() {
  const { canProceedToMembership } = useBooking()
  const location = useLocation()

  if (!canProceedToMembership) {
    return <Navigate to={ROUTES.browse} state={{ from: location.pathname }} replace />
  }

  return <Outlet />
}

/** The confirmation page additionally needs a completed booking. */
export function RequireBooking() {
  const { state } = useBooking()

  if (!state.bookingRef) {
    return <Navigate to={ROUTES.browse} replace />
  }

  return <Outlet />
}
