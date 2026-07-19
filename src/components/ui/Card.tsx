import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Card.module.css'
import { cx } from '@/utils/cx'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'sm' | 'md' | 'lg'
  interactive?: boolean
  children: ReactNode
}

export function Card({
  padding = 'md',
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cx(
        styles.card,
        padding === 'sm' && styles.pad_sm,
        padding === 'lg' && styles.pad_lg,
        interactive && styles.interactive,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children }: { children: ReactNode }) {
  return <div className={styles.header}>{children}</div>
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <div className={styles.title}>{children}</div>
}

export function CardDivider() {
  return <hr className={styles.divider} />
}
