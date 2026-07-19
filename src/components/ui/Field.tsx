import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import styles from './Field.module.css'
import { cx } from '@/utils/cx'

interface FieldShellProps {
  label: string
  error?: string
  hint?: string
  optional?: boolean
  required?: boolean
  /** Receives the generated id + aria wiring for the control. */
  children: (props: {
    id: string
    className: string
    'aria-invalid': boolean
    'aria-describedby': string | undefined
  }) => ReactNode
}

/**
 * Owns the label / error / aria-describedby wiring so no form field in the app
 * has to repeat it. Inputs below are thin wrappers over this.
 */
export function Field({
  label,
  error,
  hint,
  optional,
  required,
  children,
}: FieldShellProps) {
  const id = useId()
  const messageId = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
        {required && <span className={styles.required}> *</span>}
      </label>

      {children({
        id,
        className: cx(styles.control, error && styles.invalid),
        'aria-invalid': Boolean(error),
        'aria-describedby': messageId,
      })}

      {error ? (
        <p id={messageId} className={styles.error} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={messageId} className={styles.hint}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}

type BaseProps = { label: string; error?: string; hint?: string; optional?: boolean; required?: boolean }

export function TextField({
  label,
  error,
  hint,
  optional,
  required,
  ...rest
}: BaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>) {
  return (
    <Field label={label} error={error} hint={hint} optional={optional} required={required}>
      {(fieldProps) => <input {...fieldProps} {...rest} />}
    </Field>
  )
}

export function SelectField({
  label,
  error,
  hint,
  optional,
  required,
  children,
  ...rest
}: BaseProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'>) {
  return (
    <Field label={label} error={error} hint={hint} optional={optional} required={required}>
      {({ className, ...fieldProps }) => (
        <select className={cx(className, styles.select)} {...fieldProps} {...rest}>
          {children}
        </select>
      )}
    </Field>
  )
}

export function TextareaField({
  label,
  error,
  hint,
  optional,
  required,
  ...rest
}: BaseProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'>) {
  return (
    <Field label={label} error={error} hint={hint} optional={optional} required={required}>
      {({ className, ...fieldProps }) => (
        <textarea className={cx(className, styles.textarea)} {...fieldProps} {...rest} />
      )}
    </Field>
  )
}
