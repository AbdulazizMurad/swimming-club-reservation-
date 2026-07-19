import { useNavigate } from 'react-router-dom'
import styles from './SiteHeader.module.css'
import { Logo } from './Logo'
import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/config/club'

export function SiteHeader({ onJumpTo }: { onJumpTo?: (id: string) => void }) {
  const navigate = useNavigate()

  return (
    <header className={styles.header}>
      <Logo tone="light" />

      <nav className={styles.nav} aria-label="Main">
        <div className={styles.links}>
          <button className={styles.link} onClick={() => navigate(ROUTES.browse)}>
            Sessions
          </button>
          <button className={styles.link} onClick={() => navigate(ROUTES.browse)}>
            Membership
          </button>
          <button className={styles.link} onClick={() => onJumpTo?.('facility')}>
            Facility
          </button>
        </div>

        <Button variant="outlineLight" size="sm" onClick={() => navigate(ROUTES.signIn)}>
          Sign in
        </Button>
      </nav>
    </header>
  )
}
