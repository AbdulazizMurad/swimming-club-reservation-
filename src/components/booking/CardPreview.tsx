import styles from './CardPreview.module.css'
import { WaterTexture } from '@/components/ui/WaterTexture'
import { CLUB_NAME } from '@/config/club'
import type { CardRecord } from '@/domain/types'

/** Live mirror of the card fields — reassures the parent their details landed right. */
export function CardPreview({ card }: { card: CardRecord }) {
  return (
    <div className={styles.card} aria-hidden="true">
      <WaterTexture layers={['lanesSoft']} />

      <div className={styles.top}>
        <div className={styles.chip} />
        <div className={styles.brand}>{CLUB_NAME}</div>
      </div>

      <div className={styles.number}>{card.number || '•••• •••• •••• ••••'}</div>

      <div className={styles.meta}>
        <div>
          <div className={styles.metaKey}>CARDHOLDER</div>
          <div className={`${styles.metaValue} ${styles.holder}`}>
            {card.name.trim() || 'YOUR NAME'}
          </div>
        </div>
        <div>
          <div className={styles.metaKey}>EXPIRES</div>
          <div className={styles.metaValue}>{card.exp || 'MM/YY'}</div>
        </div>
      </div>
    </div>
  )
}
