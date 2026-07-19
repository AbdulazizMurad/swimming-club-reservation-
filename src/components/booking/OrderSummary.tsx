import type { ReactNode } from 'react'
import styles from './OrderSummary.module.css'
import { Card, CardDivider, CardTitle } from '@/components/ui/Card'
import { cx } from '@/utils/cx'
import { formatKWD } from '@/domain/pricing'
import { PERIOD_LENGTH_DAYS } from '@/domain/periods'
import type { Period, PriceBreakdown, Shift } from '@/domain/types'
import { CLUB_CURRENCY } from '@/config/club'

export interface OrderSummaryProps {
  price: PriceBreakdown
  period: Period | null
  shift: Shift | null
  isAdultBooking: boolean
  delivery: boolean
  /** Slot for the step's primary action (e.g. "Create account"). */
  action?: ReactNode
  /** Hides the sticky positioning where the summary sits inline. */
  sticky?: boolean
}

/**
 * The running total, shown on every step from membership onward. Restating the
 * chosen period and shift here keeps the commitment visible while the parent
 * fills in details further down the flow.
 */
export function OrderSummary({
  price,
  period,
  shift,
  isAdultBooking,
  delivery,
  action,
  sticky = true,
}: OrderSummaryProps) {
  const memberLabel = isAdultBooking
    ? 'Adult membership × 1'
    : `Membership × ${price.memberCount}`

  return (
    <div className={cx(sticky && styles.rail)}>
      <Card>
        <CardTitle>Order summary</CardTitle>

        <div className={styles.selection}>
          <div className={styles.selectionRow}>
            <span className={styles.selectionKey}>Period</span>
            <span className={styles.selectionValue}>
              {period ? `${period.label} · ${period.dates}` : 'Not selected'}
            </span>
          </div>
          <div className={styles.selectionRow}>
            <span className={styles.selectionKey}>Shift</span>
            <span className={styles.selectionValue}>
              {shift ? `${shift.label} · ${shift.time}` : 'Not selected'}
            </span>
          </div>
          <div className={styles.selectionRow}>
            <span className={styles.selectionKey}>Length</span>
            <span className={styles.selectionValue}>{PERIOD_LENGTH_DAYS} days</span>
          </div>
        </div>

        <div className={styles.lines}>
          <div className={styles.line}>
            <span className={styles.lineKey}>{memberLabel}</span>
            <span className={styles.lineValue}>{formatKWD(price.subtotal)}</span>
          </div>

          <div
            className={cx(
              styles.line,
              price.discountRate > 0 ? styles.discount : styles.discountMuted,
            )}
          >
            <span>
              {price.discountRate > 0
                ? `Discount (${Math.round(price.discountRate * 100)}%)`
                : 'Discount'}
            </span>
            <span className={styles.lineValue}>
              {price.discountRate > 0 ? `− ${formatKWD(price.discountAmount)}` : '—'}
            </span>
          </div>

          {!isAdultBooking && (
            <div className={styles.line}>
              <span className={styles.lineKey}>Kid pick-up &amp; drop-off</span>
              <span className={styles.lineValue}>
                {delivery ? formatKWD(price.deliveryFee) : '—'}
              </span>
            </div>
          )}
        </div>

        <CardDivider />

        <div className={styles.total}>
          <span className={styles.totalLabel}>Total</span>
          <span className={styles.totalValue}>{formatKWD(price.total)}</span>
        </div>

        {action && <div className={styles.cta}>{action}</div>}

        <p className={styles.note}>Prices in Kuwaiti Dinar ({CLUB_CURRENCY})</p>
      </Card>
    </div>
  )
}
