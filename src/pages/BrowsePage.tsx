import { useNavigate } from 'react-router-dom'
import { useEffect, useRef } from 'react'

import styles from './BrowsePage.module.css'
import { PeriodSelector } from '@/components/booking/PeriodSelector'
import { ShiftPicker } from '@/components/booking/ShiftPicker'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { PageHeading, SectionLabel } from '@/components/ui/PageHeading'
import { useBooking } from '@/context/BookingContext'
import { PERIOD_LENGTH_DAYS, formatLongDate } from '@/domain/periods'
import { ROUTES } from '@/config/club'

export function BrowsePage() {
  const navigate = useNavigate()
  const {
    state,
    dispatch,
    periods,
    selectedPeriod,
    selectedShift,
    shiftAvailability,
    canProceedToMembership,
  } = useBooking()

  const shiftsRef = useRef<HTMLDivElement>(null)

  // Choosing a period reveals the shifts below; scroll them into view so the
  // parent doesn't think the click did nothing.
  useEffect(() => {
    if (state.periodId && !state.shift) {
      shiftsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [state.periodId, state.shift])

  return (
    <div className={styles.page}>
      <PageHeading
        title="Available sessions"
        subtitle={`Choose a ${PERIOD_LENGTH_DAYS}-day period, then pick the daily shift that fits your family. Every membership runs for exactly ${PERIOD_LENGTH_DAYS} days.`}
      />

      <SectionLabel style={{ margin: '32px 0 12px' }}>
        Step 1 · Select your 2-week period
      </SectionLabel>

      <PeriodSelector
        periods={periods}
        selectedId={state.periodId}
        onSelect={(periodId) => dispatch({ type: 'SELECT_PERIOD', periodId })}
      />

      {selectedPeriod && (
        <Alert tone="info" icon="🗓️" className={styles.alert}>
          <strong>{selectedPeriod.label}</strong> runs {formatLongDate(selectedPeriod.startISO)}{' '}
          through {formatLongDate(selectedPeriod.endISO)} — {PERIOD_LENGTH_DAYS} days of
          swimming.
        </Alert>
      )}

      <div ref={shiftsRef}>
        <div className={styles.labelShift}>
          <SectionLabel>Step 2 · Daily shift</SectionLabel>
          {selectedPeriod && (
            <span className={styles.labelRange}>{selectedPeriod.dates}</span>
          )}
        </div>

        <ShiftPicker
          availability={shiftAvailability}
          selectedShift={state.shift}
          onSelect={(shift) => dispatch({ type: 'SELECT_SHIFT', shift })}
        />
      </div>

      {/* The bar only appears once both choices are made, and is the single way forward. */}
      {canProceedToMembership && selectedPeriod && selectedShift && (
        <div className={styles.bar}>
          <div className={styles.barInner}>
            <div className={styles.barSummary}>
              <div className={styles.barKey}>Your session</div>
              <div className={styles.barValue}>
                {selectedPeriod.label} · {selectedShift.label}
              </div>
              <div className={styles.barMeta}>
                {selectedPeriod.dates} · {selectedShift.time}
              </div>
            </div>

            <Button size="lg" onClick={() => navigate(ROUTES.membership)}>
              Continue →
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
