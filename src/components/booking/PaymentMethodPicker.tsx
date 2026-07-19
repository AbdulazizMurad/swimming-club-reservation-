import styles from './PaymentMethodPicker.module.css'
import { Selectable, SelectableGroup } from '@/components/ui/Selectable'
import { cx } from '@/utils/cx'
import { PAY_METHODS } from '@/domain/catalog'
import type { PayMethod } from '@/domain/types'

export function PaymentMethodPicker({
  value,
  onChange,
}: {
  value: PayMethod
  onChange: (method: PayMethod) => void
}) {
  return (
    <SelectableGroup label="Payment method" className={styles.list}>
      {PAY_METHODS.map((method) => {
        const isOn = value === method.key

        return (
          <Selectable
            key={method.key}
            shape="panel"
            selected={isOn}
            onClick={() => onChange(method.key)}
            aria-label={`${method.label} — ${method.desc}`}
          >
            <span className={cx(styles.radio, isOn && styles.radioOn)} aria-hidden="true">
              <span className={cx(styles.dot, isOn && styles.dotOn)} />
            </span>

            <span className={styles.body}>
              <span className={styles.label}>{method.label}</span>
              <span className={styles.desc}>{method.desc}</span>
            </span>

            {method.tag && <span className={styles.tag}>{method.tag}</span>}
          </Selectable>
        )
      })}
    </SelectableGroup>
  )
}
