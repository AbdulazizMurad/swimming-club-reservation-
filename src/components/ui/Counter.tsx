import styles from './Counter.module.css'

export interface CounterProps {
  value: number
  min?: number
  max?: number
  label: string
  /** Accessible description, e.g. "Number of children". */
  ariaLabel: string
  onChange: (next: number) => void
}

export function Counter({
  value,
  min = 1,
  max = 99,
  label,
  ariaLabel,
  onChange,
}: CounterProps) {
  return (
    <div
      className={styles.counter}
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        className={styles.button}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease ${ariaLabel.toLowerCase()}`}
      >
        −
      </button>

      <div className={styles.readout}>
        <div className={styles.value} aria-live="polite">
          {value}
        </div>
        <div className={styles.label}>{label}</div>
      </div>

      <button
        type="button"
        className={styles.button}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase ${ariaLabel.toLowerCase()}`}
      >
        +
      </button>
    </div>
  )
}
