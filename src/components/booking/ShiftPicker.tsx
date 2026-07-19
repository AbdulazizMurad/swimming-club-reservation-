import styles from './ShiftPicker.module.css'
import { Badge } from '@/components/ui/Badge'
import { Selectable, SelectableGroup } from '@/components/ui/Selectable'
import { cx } from '@/utils/cx'
import type { ShiftAvailability, ShiftKey } from '@/domain/types'

export interface ShiftPickerProps {
  availability: ShiftAvailability[]
  selectedShift: ShiftKey | null
  onSelect: (shift: ShiftKey) => void
}

function spotsLabel(a: ShiftAvailability): string {
  if (a.isSoldOut) return 'Full'
  return a.isLow ? `${a.spotsLeft} left` : `${a.spotsLeft} spots`
}

/**
 * Daily shifts for the chosen period. Availability is period-specific, so this
 * re-renders whenever the parent switches sessions — a shift that's full in one
 * period may be open in the next.
 */
export function ShiftPicker({ availability, selectedShift, onSelect }: ShiftPickerProps) {
  if (availability.length === 0) {
    return (
      <p className={styles.empty}>
        Choose a 2-week period above to see the daily shifts available in it.
      </p>
    )
  }

  return (
    <SelectableGroup label="Choose a daily shift" className={styles.grid}>
      {availability.map((a) => {
        const isSelected = a.shift.key === selectedShift

        return (
          <Selectable
            key={a.shift.key}
            shape="card"
            className={styles.shift}
            selected={isSelected}
            disabled={a.isSoldOut}
            onClick={() => onSelect(a.shift.key)}
            aria-label={`${a.shift.label} shift, ${a.shift.time}, ${spotsLabel(a)}`}
          >
            <span className={styles.top}>
              <span>
                <span className={styles.name}>{a.shift.label}</span>
                <span className={styles.time}>{a.shift.time}</span>
              </span>
              <Badge tone={a.isSoldOut ? 'muted' : a.isLow ? 'danger' : 'neutral'}>
                {spotsLabel(a)}
              </Badge>
            </span>

            <span className={styles.footer}>
              <span className={styles.meta}>All age groups · M / F</span>
              {!a.isSoldOut && (
                <span className={cx(styles.action, isSelected && styles.actionSelected)}>
                  {isSelected ? 'Selected' : 'Select →'}
                </span>
              )}
            </span>
          </Selectable>
        )
      })}
    </SelectableGroup>
  )
}
