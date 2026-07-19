import type { CSSProperties, ReactNode } from 'react'
import styles from './PageHeading.module.css'
import { cx } from '@/utils/cx'

export function PageHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
}: {
  eyebrow?: string
  title: string
  subtitle?: ReactNode
  centered?: boolean
}) {
  return (
    <div className={cx(centered && styles.centered)}>
      {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
      <h2 className={cx(styles.title, !eyebrow && styles.titleNoEyebrow)}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  )
}

export function SectionLabel({
  children,
  style,
}: {
  children: ReactNode
  style?: CSSProperties
}) {
  return (
    <div className={styles.sectionLabel} style={style}>
      {children}
    </div>
  )
}
