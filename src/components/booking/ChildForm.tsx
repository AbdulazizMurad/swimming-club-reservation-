import styles from './ChildForm.module.css'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { TextField, TextareaField } from '@/components/ui/Field'
import { Selectable, SelectableGroup } from '@/components/ui/Selectable'
import { GENDERS, SWIM_LEVELS } from '@/domain/catalog'
import { ageGroupFromDob, maxChildDob, minChildDob } from '@/domain/validation'
import type { ChildRecord } from '@/domain/types'
import type { Errors } from '@/domain/validation'

export interface ChildFormProps {
  child: ChildRecord
  index: number
  errors: Errors<ChildRecord>
  onChange: (patch: Partial<ChildRecord>) => void
}

/**
 * One child's enrollment details. Rendered once per child, so raising the child
 * count never means touching this component.
 */
export function ChildForm({ child, index, errors, onChange }: ChildFormProps) {
  const ageGroup = ageGroupFromDob(child.dob)
  const heading = child.name.trim() || `Child ${index + 1}`

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <span className={styles.index} aria-hidden="true">
          {index + 1}
        </span>
        <h4 className={styles.name}>{heading}</h4>
      </div>

      <div className={styles.groupLabel} id={`gender-label-${child.id}`}>
        Gender
      </div>
      <SelectableGroup label={`Gender for ${heading}`} className={styles.pills}>
        {GENDERS.map((g) => (
          <Selectable
            key={g.key}
            shape="pill"
            selected={child.gender === g.key}
            onClick={() => onChange({ gender: g.key })}
          >
            {g.label}
          </Selectable>
        ))}
      </SelectableGroup>
      {errors.gender && <p className={styles.fieldError} role="alert">{errors.gender}</p>}

      <div className={styles.grid2}>
        <TextField
          label="Date of birth"
          type="date"
          value={child.dob}
          min={minChildDob()}
          max={maxChildDob()}
          error={errors.dob}
          onChange={(e) => onChange({ dob: e.target.value })}
        />
        <TextField
          label="Child's name"
          placeholder="Child's name"
          value={child.name}
          error={errors.name}
          onChange={(e) => onChange({ name: e.target.value })}
        />
      </div>

      {/* The age group is derived, not asked for — one less thing for the parent to get wrong. */}
      {ageGroup && child.gender && (
        <div className={styles.assigned}>
          <span className={styles.assignedKey}>Assigned group</span>
          <Badge tone="neutral">
            {child.gender === 'male' ? 'Male' : 'Female'} · {ageGroup.label} ({ageGroup.range})
          </Badge>
        </div>
      )}

      <div className={styles.groupLabel}>Swimming experience</div>
      <SelectableGroup label={`Swimming experience for ${heading}`} className={styles.levels}>
        {SWIM_LEVELS.map((level) => (
          <Selectable
            key={level.key}
            shape="card"
            selected={child.level === level.key}
            onClick={() => onChange({ level: level.key })}
            aria-label={`${level.label} — ${level.desc}`}
          >
            <span className={styles.levelLabel}>{level.label}</span>
            <span className={styles.levelDesc}>{level.desc}</span>
          </Selectable>
        ))}
      </SelectableGroup>
      {errors.level && <p className={styles.fieldError} role="alert">{errors.level}</p>}

      <div className={styles.notes}>
        <TextareaField
          label="Special needs or health conditions"
          optional
          placeholder="Allergies, medical notes, accessibility needs…"
          value={child.notes}
          onChange={(e) => onChange({ notes: e.target.value })}
        />
      </div>
    </Card>
  )
}
