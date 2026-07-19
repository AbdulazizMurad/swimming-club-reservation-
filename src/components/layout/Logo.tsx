import { Link } from 'react-router-dom'
import styles from './Logo.module.css'
import { cx } from '@/utils/cx'
import { CLUB_NAME } from '@/config/club'

export function Logo({
  tone = 'light',
  size = 'md',
}: {
  /** `light` = white mark for dark backgrounds; `dark` = gradient mark for light ones. */
  tone?: 'light' | 'dark'
  size?: 'sm' | 'md'
}) {
  const [first, ...rest] = CLUB_NAME.split(' ')

  return (
    <Link
      to="/"
      className={cx(styles.logo, size === 'sm' && styles.sm)}
      aria-label={`${CLUB_NAME} — home`}
    >
      <span
        className={cx(styles.mark, tone === 'light' ? styles.markLight : styles.markDark)}
        aria-hidden="true"
      >
        <span className={styles.inner} />
      </span>
      <span className={styles.wordmark} style={{ color: tone === 'light' ? '#fff' : 'var(--c-text)' }}>
        {first}
        <span className={styles.wordmarkSuffix}> {rest.join(' ')}</span>
      </span>
    </Link>
  )
}
