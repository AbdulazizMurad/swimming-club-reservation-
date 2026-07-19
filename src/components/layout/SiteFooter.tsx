import styles from './SiteFooter.module.css'
import { WaterTexture } from '@/components/ui/WaterTexture'
import { CLUB_LOCATION, CLUB_NAME, CLUB_SEASON } from '@/config/club'

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <WaterTexture layers={['lanesSoft', 'caustics', 'glow']} />
      <div className={styles.name}>{CLUB_NAME}</div>
      <div className={styles.meta}>
        {CLUB_SEASON} · {CLUB_LOCATION}
      </div>
    </footer>
  )
}
