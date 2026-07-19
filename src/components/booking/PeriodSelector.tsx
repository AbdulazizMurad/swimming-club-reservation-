import styles from './PeriodSelector.module.css'
import { Selectable, SelectableGroup } from '@/components/ui/Selectable'
import { PERIOD_LENGTH_DAYS, daysUntil, formatLongDate } from '@/domain/periods'
import type { Period } from '@/domain/types'

export interface PeriodSelectorProps {
  periods: Period[]
  selectedId: string | null
  onSelect: (periodId: string) => void
}

/**
 * The parent's first and most important choice: which 2-week window.
 *
 * Every card states its full date range and the fixed 14-day length, so the
 * commitment is unambiguous before anything else is picked. Periods that have
 * already started render disabled rather than disappearing — a parent looking
 * for "Session 1" should see why it's gone.
 */
export function PeriodSelector({ periods, selectedId, onSelect }: PeriodSelectorProps) {
  return (
    <SelectableGroup label="Choose a 2-week period" className={styles.grid}>
      {periods.map((period) => {
        const untilStart = daysUntil(period.startISO)
        const opensSoon = period.isOpen && untilStart >= 0 && untilStart <= 7

        return (
          <Selectable
            key={period.id}
            shape="chip"
            selected={period.id === selectedId}
            disabled={!period.isOpen}
            onClick={() => onSelect(period.id)}
            aria-label={`${period.label}, ${PERIOD_LENGTH_DAYS} days from ${formatLongDate(
              period.startISO,
            )} to ${formatLongDate(period.endISO)}${period.isOpen ? '' : ', closed'}`}
          >
            <span className={styles.period}>
              <span className={styles.top}>
                <span className={styles.label}>{period.label}</span>
              </span>
              <span className={styles.dates}>{period.dates}</span>

              {!period.isOpen ? (
                <span className={styles.closed}>Closed — already started</span>
              ) : opensSoon ? (
                <span className={styles.soon}>
                  {untilStart === 0
                    ? 'Starts today'
                    : `Starts in ${untilStart} day${untilStart === 1 ? '' : 's'}`}
                </span>
              ) : (
                <span className={styles.duration}>{PERIOD_LENGTH_DAYS} days</span>
              )}
            </span>
          </Selectable>
        )
      })}
    </SelectableGroup>
  )
}
