import { Navigate, Route, Routes } from 'react-router-dom'

import { FlowLayout } from '@/components/layout/FlowLayout'
import { BookingProvider } from '@/context/BookingContext'
import { RequireBooking, RequireSelection } from '@/routes/RequireSelection'

import { AccountPage } from '@/pages/AccountPage'
import { BrowsePage } from '@/pages/BrowsePage'
import { ConfirmationPage } from '@/pages/ConfirmationPage'
import { HomePage } from '@/pages/HomePage'
import { MembershipPage } from '@/pages/MembershipPage'
import { PaymentPage } from '@/pages/PaymentPage'
import { SignInPage } from '@/pages/SignInPage'

import { ROUTES } from '@/config/club'

export function App() {
  return (
    <BookingProvider>
      <Routes>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.signIn} element={<SignInPage />} />

        {/* Every booking step shares the flow chrome + step indicator. */}
        <Route element={<FlowLayout />}>
          <Route path={ROUTES.browse} element={<BrowsePage />} />

          <Route element={<RequireSelection />}>
            <Route path={ROUTES.membership} element={<MembershipPage />} />
            <Route path={ROUTES.account} element={<AccountPage />} />
            <Route path={ROUTES.payment} element={<PaymentPage />} />
          </Route>

          <Route element={<RequireBooking />}>
            <Route path={ROUTES.confirmation} element={<ConfirmationPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
      </Routes>
    </BookingProvider>
  )
}
