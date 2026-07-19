import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import styles from './FlowLayout.module.css'
import { Logo } from './Logo'
import { StepIndicator } from './StepIndicator'
import { useBooking } from '@/context/BookingContext'

/**
 * Chrome shared by every step of the booking flow. The step indicator derives its
 * unlocked range from booking state, so the guard logic lives in exactly one place.
 */
export function FlowLayout() {
  const { state, canProceedToMembership } = useBooking()
  const { pathname } = useLocation()

  // Each step should start at the top, not wherever the previous one was scrolled.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  // Step 1 is always reachable; later steps unlock as prerequisites are met.
  let maxUnlockedStep = 1
  if (canProceedToMembership) maxUnlockedStep = 2
  if (canProceedToMembership && state.childCount >= 1) maxUnlockedStep = 3
  if (state.bookingRef) maxUnlockedStep = 4

  return (
    <div>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <Logo tone="dark" size="sm" />
          <StepIndicator maxUnlockedStep={maxUnlockedStep} />
        </div>
      </div>

      <main className={styles.main} key={pathname}>
        <Outlet />
      </main>
    </div>
  )
}
