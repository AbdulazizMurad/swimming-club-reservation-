import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Selectable.module.css'
import { cx } from '@/utils/cx'

export type SelectableShape = 'chip' | 'card' | 'pill' | 'panel'

export interface SelectableProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  shape?: SelectableShape
  selected: boolean
  /** Renders as a radio when the options are mutually exclusive (the usual case). */
  role?: 'radio' | 'checkbox' | 'button'
  children: ReactNode
}

/**
 * One selectable surface for the whole app — session chips, shift cards, gender
 * pills, payment rows. Adding a new pickable thing means choosing a shape, not
 * writing another style function.
 */
export function Selectable({
  shape = 'card',
  selected,
  role = 'radio',
  className,
  children,
  disabled,
  ...rest
}: SelectableProps) {
  const ariaProps =
    role === 'radio'
      ? { role: 'radio' as const, 'aria-checked': selected }
      : role === 'checkbox'
        ? { role: 'checkbox' as const, 'aria-checked': selected }
        : { 'aria-pressed': selected }

  return (
    <button
      type="button"
      disabled={disabled}
      className={cx(styles.base, styles[shape], selected && styles.selected, className)}
      {...ariaProps}
      {...rest}
    >
      {children}
    </button>
  )
}

/** Wrapper that gives a group of Selectables the correct radiogroup semantics. */
export function SelectableGroup({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: ReactNode
}) {
  return (
    <div role="radiogroup" aria-label={label} className={className}>
      {children}
    </div>
  )
}
