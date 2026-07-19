import type { ReactNode } from 'react'
import styles from './Alert.module.css'
import { cx } from '@/utils/cx'

export function Alert({
  tone = 'info',
  icon,
  className,
  children,
}: {
  tone?: 'info' | 'warning'
  icon?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cx(styles.alert, styles[tone], className)}
      role={tone === 'warning' ? 'alert' : 'status'}
    >
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <div>{children}</div>
    </div>
  )
}
