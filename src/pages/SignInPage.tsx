import { useNavigate } from 'react-router-dom'
import { useState, type FormEvent } from 'react'

import styles from './SignInPage.module.css'
import { Logo } from '@/components/layout/Logo'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/Field'
import { ROUTES } from '@/config/club'

export function SignInPage() {
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    // No auth backend yet — a valid-looking sign-in drops the parent into the flow.
    if (identifier.trim() && password) navigate(ROUTES.browse)
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <Logo tone="dark" size="sm" />
      </div>

      <div className={styles.body}>
        <form className={styles.card} onSubmit={handleSubmit}>
          <h2 className={styles.title}>Welcome back</h2>
          <p className={styles.subtitle}>
            Sign in with the details you registered to manage your bookings.
          </p>

          <div className={styles.fields}>
            <TextField
              label="Email or phone number"
              placeholder="you@email.com"
              autoComplete="username"
              value={identifier}
              error={
                submitted && !identifier.trim() ? 'Enter your email or phone.' : undefined
              }
              onChange={(e) => setIdentifier(e.target.value)}
            />
            <TextField
              label="Password"
              type="password"
              placeholder="Your password"
              autoComplete="current-password"
              value={password}
              error={submitted && !password ? 'Enter your password.' : undefined}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className={styles.forgot}>
            <button type="button" className={styles.forgotLink}>
              Forgot password?
            </button>
          </div>

          <div className={styles.cta}>
            <Button type="submit" fullWidth size="lg">
              Sign in
            </Button>
          </div>

          <p className={styles.footer}>
            New to the club?{' '}
            <button
              type="button"
              className={styles.link}
              onClick={() => navigate(ROUTES.browse)}
            >
              Create an account
            </button>
          </p>
        </form>
      </div>
    </div>
  )
}
