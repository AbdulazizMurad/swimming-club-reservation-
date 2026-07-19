# Murad's Pool Club — Reservation Frontend

React + TypeScript + Vite. Parents pick a **2-week period**, choose a daily shift,
enroll their children, and pay.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Architecture

The app is layered so UI, business rules, and state stay independent.

```
src/
├── config/club.ts        Branding, routes, step definitions
├── domain/               Pure business logic — no React
│   ├── types.ts          Domain models
│   ├── periods.ts        2-week period generation & date maths
│   ├── catalog.ts        Shifts, pricing constants, availability
│   ├── pricing.ts        Subtotal / discount / total
│   └── validation.ts     Field rules, age groups, Luhn card check
├── context/              Booking state (useReducer + localStorage)
├── components/
│   ├── ui/               Generic primitives (Button, Card, Field, Selectable…)
│   ├── layout/           Headers, footer, step indicator, flow chrome
│   └── booking/          Domain widgets (PeriodSelector, ShiftPicker…)
├── pages/                One file per screen
├── routes/               Guards
└── styles/tokens.css     Every color, font, radius, shadow
```

**Why this shape:**

- `domain/` is plain TypeScript. When a real API arrives, these functions become
  the client for it — no component changes.
- `Selectable` is one component with four shapes (`chip`, `card`, `pill`, `panel`).
  It replaced the prototype's three near-identical style functions. New pickable
  things pick a shape; nobody writes new styling.
- `Field` owns label + error + `aria-describedby` wiring, so no form field repeats it.
- All styling flows from `tokens.css`. Rebranding = editing one file.

## The 2-week rule

`PERIOD_LENGTH_DAYS = 14` in `domain/periods.ts` is the single source of truth.
Periods are **generated** from `SEASON_START`, not hardcoded — so date ranges,
labels, and the "closed" state stay consistent automatically.

Three layers protect the booking:

1. `PeriodSelector` disables periods that already started.
2. `RequireSelection` redirects any deep-link past step 1 without a period + shift.
3. `StepIndicator` disables steps the parent hasn't unlocked.

## Configuring for a new season

| What | Where |
|---|---|
| Season start date | `SEASON_START` in `domain/periods.ts` |
| Number of periods | `PERIODS_PUBLISHED` in `domain/periods.ts` |
| Price / delivery fee | `PRICE_PER_MEMBER`, `DELIVERY_FEE` in `domain/catalog.ts` |
| Shifts & capacity | `SHIFTS` in `domain/catalog.ts` |
| Discount tiers | `DISCOUNT_TIERS` in `domain/catalog.ts` |
| Colors & fonts | `styles/tokens.css` |

## Not yet built (needs a backend)

- Real auth — sign-in currently just enters the flow
- Real payment processing — `PaymentPage` simulates it
- Live seat inventory — `getShiftAvailability` uses a deterministic stand-in
