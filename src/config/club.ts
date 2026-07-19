/** Club-wide branding and copy. Rebranding is a single-file edit. */

export const CLUB_NAME = "Murad's Pool Club"
export const CLUB_LOCATION = 'Salmiya, Kuwait'
export const CLUB_SEASON = 'Summer 2026'
export const CLUB_CURRENCY = 'KWD'

export const ROUTES = {
  home: '/',
  signIn: '/sign-in',
  browse: '/book/sessions',
  membership: '/book/membership',
  account: '/book/account',
  payment: '/book/payment',
  confirmation: '/book/confirmation',
} as const

/** The ordered steps of the booking flow, used by the step indicator and guards. */
export const BOOKING_STEPS = [
  { n: 1, label: 'Sessions', path: ROUTES.browse },
  { n: 2, label: 'Membership', path: ROUTES.membership },
  { n: 3, label: 'Account', path: ROUTES.account },
  { n: 4, label: 'Payment', path: ROUTES.payment },
] as const
