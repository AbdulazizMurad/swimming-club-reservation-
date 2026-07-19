import { DELIVERY_FEE, DISCOUNT_TIERS, PRICE_PER_MEMBER } from './catalog'
import type { PriceBreakdown } from './types'

/** Highest tier the child count qualifies for. */
export function discountRateFor(childCount: number): number {
  return DISCOUNT_TIERS.reduce(
    (rate, tier) => (childCount >= tier.minChildren ? tier.rate : rate),
    0,
  )
}

export interface PriceInput {
  isAdultBooking: boolean
  childCount: number
  delivery: boolean
}

export function calculatePrice({
  isAdultBooking,
  childCount,
  delivery,
}: PriceInput): PriceBreakdown {
  // An adult books a single membership for themselves — no volume discount, no transport.
  const memberCount = isAdultBooking ? 1 : Math.max(1, childCount)
  const discountRate = isAdultBooking ? 0 : discountRateFor(memberCount)

  const subtotal = memberCount * PRICE_PER_MEMBER
  const discountAmount = subtotal * discountRate
  const deliveryFee = !isAdultBooking && delivery ? DELIVERY_FEE : 0

  return {
    memberCount,
    subtotal,
    discountRate,
    discountAmount,
    deliveryFee,
    total: subtotal - discountAmount + deliveryFee,
  }
}

/** KWD is a 3-decimal currency (1 dinar = 1000 fils). */
export function formatKWD(amount: number): string {
  return `${amount.toFixed(3)} KWD`
}
