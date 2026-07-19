import { useLocation, useNavigate } from 'react-router-dom'
import styles from './StepIndicator.module.css'
import { cx } from '@/utils/cx'
import { BOOKING_STEPS } from '@/config/club'

export interface StepIndicatorProps {
  /**
   * Highest step the parent has unlocked. Later steps render disabled so nobody
   * can jump to payment without choosing a session first.
   */
  maxUnlockedStep: number
}

export function StepIndicator({ maxUnlockedStep }: StepIndicatorProps) {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const currentStep =
    BOOKING_STEPS.find((s) => pathname.startsWith(s.path))?.n ?? BOOKING_STEPS.length + 1

  return (
    <nav className={styles.steps} aria-label="Booking progress">
      {BOOKING_STEPS.map((step) => {
        const isActive = step.n === currentStep
        const isDone = step.n < currentStep
        const isUnlocked = step.n <= maxUnlockedStep

        return (
          <button
            key={step.n}
            type="button"
            className={styles.step}
            disabled={!isUnlocked}
            aria-current={isActive ? 'step' : undefined}
            onClick={() => isUnlocked && navigate(step.path)}
            title={isUnlocked ? `Go to ${step.label}` : 'Complete the earlier steps first'}
          >
            <span
              className={cx(
                styles.dot,
                isActive && styles.dotActive,
                isDone && styles.dotDone,
              )}
            >
              {isDone ? '✓' : step.n}
            </span>
            <span className={cx(styles.label, isActive && styles.labelActive)}>
              {step.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
