import type { ReactNode } from 'react'
import styles from './Badge.module.css'
import { cx } from '@/utils/cx'

export type BadgeTone = 'neutral' | 'danger' | 'success' | 'muted'

export function Badge({
  tone = 'neutral',
  dot = false,
  className,
  children,
}: {
  tone?: BadgeTone
  dot?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <span className={cx(styles.badge, styles[tone], className)}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  )
}
