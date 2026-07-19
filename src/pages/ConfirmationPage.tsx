import { useNavigate } from 'react-router-dom'

import styles from './ConfirmationPage.module.css'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardDivider } from '@/components/ui/Card'
import { useBooking } from '@/context/BookingContext'
import { SWIM_LEVELS } from '@/domain/catalog'
import { PERIOD_LENGTH_DAYS, formatLongDate } from '@/domain/periods'
import { formatKWD } from '@/domain/pricing'
import { ageGroupFromDob } from '@/domain/validation'
import { ROUTES } from '@/config/club'

export function ConfirmationPage() {
  const navigate = useNavigate()
  const { state, price, isAdultBooking, selectedPeriod, selectedShift, reset } = useBooking()

  const members = isAdultBooking
    ? [
        {
          id: 'adult',
          title: 'Adult membership',
          sub: `${state.parent.gender === 'male' ? 'Male' : state.parent.gender === 'female' ? 'Female' : 'Adult'} · 18 +`,
        },
      ]
    : state.children.map((child, i) => {
        const ageGroup = ageGroupFromDob(child.dob)
        const level = SWIM_LEVELS.find((l) => l.key === child.level)

        const parts = [
          child.gender === 'male' ? 'Male' : child.gender === 'female' ? 'Female' : null,
          ageGroup ? `${ageGroup.label} (${ageGroup.range})` : null,
          level?.label ?? null,
        ].filter(Boolean)

        return {
          id: child.id,
          title: child.name.trim() || `Child ${i + 1}`,
          sub: parts.length ? parts.join(' · ') : 'Details on file',
        }
      })

  function startNewBooking() {
    reset()
    navigate(ROUTES.home)
  }

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.check} aria-hidden="true">
          ✓
        </div>

        <h2 className={styles.title}>You're all set! 🌊</h2>
        <p className={styles.lede}>
          Your booking is confirmed. We've sent the details and receipt to{' '}
          {state.parent.email || 'your email'}. See you at the pool!
        </p>

        <div className={styles.ref}>
          <Badge tone="success" dot>
            Booking #{state.bookingRef}
          </Badge>
        </div>
      </div>

      <Card className={styles.card}>
        <div className={styles.cardTitle}>Booking summary</div>

        <div className={styles.rows}>
          <div className={styles.row}>
            <span className={styles.rowKey}>Session</span>
            <span className={styles.rowValue}>
              {selectedPeriod
                ? `${selectedPeriod.label} · ${selectedPeriod.dates}`
                : 'Not selected'}
            </span>
          </div>
          <div className={styles.row}>
            <span className={styles.rowKey}>Dates</span>
            <span className={styles.rowValue}>
              {selectedPeriod
                ? `${formatLongDate(selectedPeriod.startISO)} → ${formatLongDate(
                    selectedPeriod.endISO,
                  )}`
                : '—'}
            </span>
          </div>
          <div className={styles.row}>
            <span className={styles.rowKey}>Length</span>
            <span className={styles.rowValue}>{PERIOD_LENGTH_DAYS} days</span>
          </div>
          <div className={styles.row}>
            <span className={styles.rowKey}>Shift</span>
            <span className={styles.rowValue}>
              {selectedShift
                ? `${selectedShift.label} · ${selectedShift.time}`
                : 'Not selected'}
            </span>
          </div>
        </div>

        <CardDivider />

        <div className={styles.membersLabel}>
          {isAdultBooking
            ? 'Member'
            : `Enrolled ${members.length === 1 ? 'child' : 'children'}`}
        </div>

        <div className={styles.members}>
          {members.map((member, i) => (
            <div key={member.id} className={styles.member}>
              <span className={styles.memberNum} aria-hidden="true">
                {i + 1}
              </span>
              <div className={styles.memberBody}>
                <div className={styles.memberTitle}>{member.title}</div>
                <div className={styles.memberSub}>{member.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {state.delivery && (
          <div className={styles.addon}>
            <span aria-hidden="true">🚌</span> Kid pick-up &amp; drop-off included
            {state.address && ` · ${state.address}`}
          </div>
        )}

        <CardDivider />

        <div className={styles.total}>
          <span style={{ fontWeight: 700 }}>
            {state.payMethod === 'later' ? 'To be paid' : 'Total paid'}
          </span>
          <span className={styles.totalValue}>{formatKWD(price.total)}</span>
        </div>
      </Card>

      <div className={styles.actions}>
        <Button fullWidth size="lg" onClick={startNewBooking}>
          Back to home
        </Button>
      </div>
    </div>
  )
}
