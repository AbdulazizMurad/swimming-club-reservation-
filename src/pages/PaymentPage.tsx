import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

import styles from './PaymentPage.module.css'
import { CardPreview } from '@/components/booking/CardPreview'
import { PaymentMethodPicker } from '@/components/booking/PaymentMethodPicker'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { TextField } from '@/components/ui/Field'
import { PageHeading } from '@/components/ui/PageHeading'
import { useBooking } from '@/context/BookingContext'
import { formatKWD } from '@/domain/pricing'
import { hasErrors, validateCard } from '@/domain/validation'
import { ROUTES } from '@/config/club'

/** Groups digits into 4s for display: 4242424242424242 → "4242 4242 4242 4242". */
function formatCardNumber(raw: string): string {
  return raw
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim()
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

function generateBookingRef(): string {
  return `MPC-${Math.floor(1000 + Math.random() * 9000)}`
}

export function PaymentPage() {
  const navigate = useNavigate()
  const { state, dispatch, price } = useBooking()
  const [submitted, setSubmitted] = useState(false)

  const isCard = state.payMethod === 'card'
  const cardErrors = isCard ? validateCard(state.card) : {}
  const isValid = !isCard || !hasErrors(cardErrors)

  const payLabel =
    state.payMethod === 'later'
      ? 'Reserve & pay at club'
      : state.payMethod === 'knet'
        ? `Pay with KNET — ${formatKWD(price.total)}`
        : `Pay ${formatKWD(price.total)}`

  function handlePay() {
    setSubmitted(true)
    if (!isValid) return

    dispatch({ type: 'CONFIRM_BOOKING', ref: generateBookingRef() })
    navigate(ROUTES.confirmation)
  }

  const show = (key: string | undefined) => (submitted ? key : undefined)

  return (
    <div className={styles.page}>
      <PageHeading
        title="Payment"
        subtitle="Choose how you'd like to pay. This is a demo — no real charge is made."
      />

      <div className={styles.methods}>
        <PaymentMethodPicker
          value={state.payMethod}
          onChange={(method) => dispatch({ type: 'SET_PAY_METHOD', method })}
        />
      </div>

      {isCard && (
        <>
          <CardPreview card={state.card} />

          <Card className={styles.fields}>
            <TextField
              label="Card number"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="0000 0000 0000 0000"
              value={state.card.number}
              error={show(cardErrors.number)}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_CARD',
                  patch: { number: formatCardNumber(e.target.value) },
                })
              }
            />

            <div className={styles.grid2}>
              <TextField
                label="Expiry (MM/YY)"
                inputMode="numeric"
                autoComplete="cc-exp"
                placeholder="MM/YY"
                value={state.card.exp}
                error={show(cardErrors.exp)}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_CARD',
                    patch: { exp: formatExpiry(e.target.value) },
                  })
                }
              />
              <TextField
                label="CVV"
                type="password"
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="123"
                value={state.card.cvv}
                error={show(cardErrors.cvv)}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_CARD',
                    patch: { cvv: e.target.value.replace(/\D/g, '').slice(0, 4) },
                  })
                }
              />
            </div>

            <div className={styles.stack}>
              <TextField
                label="Name on card"
                autoComplete="cc-name"
                placeholder="Full name"
                value={state.card.name}
                error={show(cardErrors.name)}
                onChange={(e) =>
                  dispatch({ type: 'UPDATE_CARD', patch: { name: e.target.value } })
                }
              />
            </div>
          </Card>
        </>
      )}

      {state.payMethod === 'knet' && (
        <Card className={styles.knet}>
          <div className={styles.knetMark}>KNET</div>
          <p className={styles.knetText}>
            You'll be redirected to the secure KNET gateway to complete payment with your
            Kuwaiti debit card.
          </p>
        </Card>
      )}

      {state.payMethod === 'later' && (
        <Card className={styles.later}>
          <span className={styles.laterIcon} aria-hidden="true">
            🏊
          </span>
          <div>
            <div className={styles.laterTitle}>Pay at the club reception</div>
            <p className={styles.laterText}>
              Your spot is reserved. Please settle the full amount at reception before your
              first session, otherwise the booking is released.
            </p>
          </div>
        </Card>
      )}

      {submitted && !isValid && (
        <Alert tone="warning" icon="⚠️" className={styles.alert}>
          Check the card details above before continuing.
        </Alert>
      )}

      <div className={styles.total}>
        <span className={styles.totalLabel}>Total</span>
        <span className={styles.totalValue}>{formatKWD(price.total)}</span>
      </div>

      <div className={styles.cta}>
        <Button fullWidth size="lg" onClick={handlePay}>
          {payLabel}
        </Button>
      </div>

      <p className={styles.secure}>
        <span aria-hidden="true">🔒</span> Secured &amp; encrypted payment
      </p>
    </div>
  )
}
