import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

import styles from './MembershipPage.module.css'
import { OrderSummary } from '@/components/booking/OrderSummary'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Counter } from '@/components/ui/Counter'
import { TextField } from '@/components/ui/Field'
import { PageHeading } from '@/components/ui/PageHeading'
import { Selectable, SelectableGroup } from '@/components/ui/Selectable'
import { cx } from '@/utils/cx'
import { useBooking } from '@/context/BookingContext'
import { DELIVERY_FEE, DISCOUNT_TIERS, MAX_CHILDREN, PRICE_PER_MEMBER } from '@/domain/catalog'
import { PERIOD_LENGTH_DAYS } from '@/domain/periods'
import { formatKWD } from '@/domain/pricing'
import { validateMembership } from '@/domain/validation'
import { ROUTES } from '@/config/club'

const AUDIENCES = [
  { key: 'child' as const, label: 'For my children' },
  { key: 'self' as const, label: 'For myself (adult)' },
]

export function MembershipPage() {
  const navigate = useNavigate()
  const { state, dispatch, price, isAdultBooking, selectedPeriod, selectedShift } =
    useBooking()

  const [submitted, setSubmitted] = useState(false)
  const error = validateMembership(state)

  function handleContinue() {
    setSubmitted(true)
    if (!error) navigate(ROUTES.account)
  }

  return (
    <div className={styles.page}>
      <div>
        <PageHeading
          title="Membership"
          subtitle={
            isAdultBooking
              ? `A single adult membership for the ${PERIOD_LENGTH_DAYS}-day session.`
              : `One flat price per child for the ${PERIOD_LENGTH_DAYS}-day session. Enroll more kids and save.`
          }
        />

        <div className={styles.groupLabel}>Who is this membership for?</div>
        <SelectableGroup label="Who is this membership for?" className={styles.audience}>
          {AUDIENCES.map((a) => (
            <Selectable
              key={a.key}
              shape="pill"
              selected={state.bookingFor === a.key}
              onClick={() => dispatch({ type: 'SET_BOOKING_FOR', bookingFor: a.key })}
            >
              {a.label}
            </Selectable>
          ))}
        </SelectableGroup>

        {isAdultBooking ? (
          <Card className={styles.card}>
            <CardHeader>
              <div>
                <CardTitle>Adult Season Membership</CardTitle>
                <div className={styles.perMember}>
                  {PERIOD_LENGTH_DAYS}-day access · chosen shift · adult lane
                </div>
              </div>
              <div className={styles.deliveryPrice} style={{ fontSize: 24 }}>
                {formatKWD(PRICE_PER_MEMBER)}
              </div>
            </CardHeader>
          </Card>
        ) : (
          <>
            <Card className={styles.card}>
              <CardHeader>
                <div>
                  <CardTitle>Season Membership</CardTitle>
                  <div className={styles.perMember}>
                    {PERIOD_LENGTH_DAYS}-day access · chosen shift ·{' '}
                    {formatKWD(PRICE_PER_MEMBER)} / child
                  </div>
                </div>

                <Counter
                  value={state.childCount}
                  min={1}
                  max={MAX_CHILDREN}
                  label="CHILDREN"
                  ariaLabel="Number of children"
                  onChange={(count) => dispatch({ type: 'SET_CHILD_COUNT', count })}
                />
              </CardHeader>

              <SelectableGroup label="Number of children" className={styles.tiers}>
                {DISCOUNT_TIERS.map((tier) => {
                  const isOn =
                    tier.minChildren === 3
                      ? state.childCount >= 3
                      : state.childCount === tier.minChildren

                  return (
                    <Selectable
                      key={tier.minChildren}
                      shape="card"
                      className={styles.tier}
                      selected={isOn}
                      onClick={() =>
                        dispatch({ type: 'SET_CHILD_COUNT', count: tier.minChildren })
                      }
                      aria-label={`${tier.label} — ${Math.round(tier.rate * 100)}% discount`}
                    >
                      <span className={styles.tierLabel}>{tier.label}</span>
                      <span className={cx(styles.tierPct, isOn && styles.tierPctOn)}>
                        {Math.round(tier.rate * 100)}%
                      </span>
                      <span className={styles.tierNote}>discount</span>
                    </Selectable>
                  )
                })}
              </SelectableGroup>
            </Card>

            <Selectable
              shape="panel"
              role="checkbox"
              className={styles.delivery}
              selected={state.delivery}
              onClick={() => dispatch({ type: 'TOGGLE_DELIVERY' })}
              aria-label={`Add kid pick-up and drop-off transport for ${formatKWD(DELIVERY_FEE)}`}
            >
              <span className={styles.deliveryLeft}>
                <span
                  className={cx(styles.check, state.delivery && styles.checkOn)}
                  aria-hidden="true"
                >
                  {state.delivery ? '✓' : ''}
                </span>
                <span>
                  <span className={styles.deliveryTitle}>Kid pick-up &amp; drop-off</span>
                  <span className={styles.deliveryDesc}>
                    Door-to-club transport, both ways
                  </span>
                </span>
              </span>
              <span className={styles.deliveryPrice}>+{formatKWD(DELIVERY_FEE)}</span>
            </Selectable>

            {state.delivery && (
              <Card className={styles.addressCard} padding="sm">
                <TextField
                  label="Pick-up address"
                  required
                  placeholder="Block, street, house no., area — e.g. Block 4, St 12, House 8, Salmiya"
                  value={state.address}
                  error={
                    submitted && !state.address.trim()
                      ? 'A pick-up address is required for transport.'
                      : undefined
                  }
                  onChange={(e) =>
                    dispatch({ type: 'SET_ADDRESS', address: e.target.value })
                  }
                />
              </Card>
            )}
          </>
        )}

        {submitted && error && (
          <Alert tone="warning" icon="⚠️" className={styles.error}>
            {error}
          </Alert>
        )}
      </div>

      <div className={styles.rail}>
        <OrderSummary
          price={price}
          period={selectedPeriod}
          shift={selectedShift}
          isAdultBooking={isAdultBooking}
          delivery={state.delivery}
          action={
            <Button fullWidth size="lg" onClick={handleContinue}>
              Create account
            </Button>
          }
        />
      </div>
    </div>
  )
}
