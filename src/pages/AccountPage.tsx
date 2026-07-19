import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

import styles from './AccountPage.module.css'
import { ChildForm } from '@/components/booking/ChildForm'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SelectField, TextField } from '@/components/ui/Field'
import { PageHeading } from '@/components/ui/PageHeading'
import { Selectable, SelectableGroup } from '@/components/ui/Selectable'
import { useBooking } from '@/context/BookingContext'
import { GENDERS, PARENT_ROLES } from '@/domain/catalog'
import { formatKWD } from '@/domain/pricing'
import { hasErrors, validateChild, validateParent } from '@/domain/validation'
import type { ChildRecord, GenderKey, ParentRole } from '@/domain/types'
import { ROUTES } from '@/config/club'

export function AccountPage() {
  const navigate = useNavigate()
  const { state, dispatch, price, isAdultBooking } = useBooking()
  const [submitted, setSubmitted] = useState(false)

  const isGuardian = state.parent.role === 'guardian'

  const parentErrors = validateParent(state.parent, {
    requireRole: !isAdultBooking,
    requireGender: isAdultBooking || isGuardian,
  })

  const childErrors: Record<string, ReturnType<typeof validateChild>> = {}
  if (!isAdultBooking) {
    for (const child of state.children) childErrors[child.id] = validateChild(child)
  }

  const isValid =
    !hasErrors(parentErrors) &&
    Object.values(childErrors).every((errs) => !hasErrors(errs))

  function handleContinue() {
    setSubmitted(true)
    if (isValid) {
      navigate(ROUTES.payment)
      return
    }
    // Send focus to the first thing that needs fixing.
    document
      .querySelector('[aria-invalid="true"], [role="alert"]')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const show = (key: string | undefined) => (submitted ? key : undefined)

  function updateChild(id: string, patch: Partial<ChildRecord>) {
    dispatch({ type: 'UPDATE_CHILD', id, patch })
  }

  return (
    <div className={styles.page}>
      <PageHeading
        title="Create your account"
        subtitle="A parent account holds your children's enrollments and reservations."
      />

      <Card className={styles.card}>
        <h4 className={styles.sectionTitle}>Adult</h4>

        {!isAdultBooking && (
          <div className={styles.roleField}>
            <SelectField
              label="I am the child's…"
              value={state.parent.role ?? ''}
              error={show(parentErrors.role)}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_PARENT',
                  patch: { role: (e.target.value || null) as ParentRole | null },
                })
              }
            >
              <option value="">Select relationship…</option>
              {PARENT_ROLES.map((role) => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </SelectField>
          </div>
        )}

        {(isAdultBooking || isGuardian) && (
          <>
            <div className={styles.groupLabel}>
              {isAdultBooking ? 'Your gender' : 'Guardian gender'}
            </div>
            <SelectableGroup label="Adult gender" className={styles.pills}>
              {GENDERS.map((g) => (
                <Selectable
                  key={g.key}
                  shape="pill"
                  selected={state.parent.gender === g.key}
                  onClick={() =>
                    dispatch({
                      type: 'UPDATE_PARENT',
                      patch: { gender: g.key as GenderKey },
                    })
                  }
                >
                  {g.label}
                </Selectable>
              ))}
            </SelectableGroup>
            {show(parentErrors.gender) && (
              <p className={styles.fieldError} role="alert">
                {parentErrors.gender}
              </p>
            )}
          </>
        )}

        <div className={styles.grid2}>
          <TextField
            label="First name"
            placeholder="First name"
            autoComplete="given-name"
            value={state.parent.firstName}
            error={show(parentErrors.firstName)}
            onChange={(e) =>
              dispatch({ type: 'UPDATE_PARENT', patch: { firstName: e.target.value } })
            }
          />
          <TextField
            label="Surname"
            placeholder="Surname"
            autoComplete="family-name"
            value={state.parent.surname}
            error={show(parentErrors.surname)}
            onChange={(e) =>
              dispatch({ type: 'UPDATE_PARENT', patch: { surname: e.target.value } })
            }
          />
          <TextField
            label="Phone number"
            type="tel"
            inputMode="numeric"
            placeholder="+965 0000 0000"
            autoComplete="tel"
            value={state.parent.phone}
            error={show(parentErrors.phone)}
            hint={!submitted ? '8-digit Kuwaiti mobile' : undefined}
            onChange={(e) =>
              dispatch({
                type: 'UPDATE_PARENT',
                // Keep only digits so the validator sees a clean value.
                patch: { phone: e.target.value.replace(/[^\d]/g, '').slice(0, 11) },
              })
            }
          />
          <TextField
            label="Email"
            type="email"
            placeholder="you@email.com"
            autoComplete="email"
            value={state.parent.email}
            error={show(parentErrors.email)}
            onChange={(e) =>
              dispatch({ type: 'UPDATE_PARENT', patch: { email: e.target.value } })
            }
          />
          <TextField
            label="Password"
            type="password"
            placeholder="Create a password"
            autoComplete="new-password"
            value={state.parent.password}
            error={show(parentErrors.password)}
            hint={!submitted ? 'At least 8 characters' : undefined}
            onChange={(e) =>
              dispatch({ type: 'UPDATE_PARENT', patch: { password: e.target.value } })
            }
          />
          <TextField
            label="Confirm password"
            type="password"
            placeholder="Re-enter password"
            autoComplete="new-password"
            value={state.parent.confirmPassword}
            error={show(parentErrors.confirmPassword)}
            onChange={(e) =>
              dispatch({
                type: 'UPDATE_PARENT',
                patch: { confirmPassword: e.target.value },
              })
            }
          />
        </div>
      </Card>

      {!isAdultBooking && (
        <>
          <div className={styles.childrenHeader}>
            <h4 className={styles.sectionTitle}>Enroll your children</h4>
            <span className={styles.childrenMeta}>
              {state.childCount} {state.childCount === 1 ? 'child' : 'children'} · from
              membership
            </span>
          </div>

          {state.children.map((child, index) => (
            <ChildForm
              key={child.id}
              child={child}
              index={index}
              errors={submitted ? childErrors[child.id] : {}}
              onChange={(patch) => updateChild(child.id, patch)}
            />
          ))}
        </>
      )}

      {submitted && !isValid && (
        <Alert tone="warning" icon="⚠️" className={styles.alert}>
          Some details still need attention. Check the highlighted fields above.
        </Alert>
      )}

      <div className={styles.cta}>
        <Button fullWidth size="lg" onClick={handleContinue}>
          Continue to payment — {formatKWD(price.total)}
        </Button>
      </div>

      <p className={styles.disclaimer}>
        By continuing you agree to the club's safety policy.
      </p>
    </div>
  )
}
