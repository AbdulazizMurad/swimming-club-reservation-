import styles from './WaterTexture.module.css'
import { cx } from '@/utils/cx'

export type TextureLayer = 'lanes' | 'lanesSoft' | 'caustics' | 'vignette' | 'glow'

/**
 * The pool-water decoration used on the hero, footer, and dark panels.
 * Purely presentational — always aria-hidden.
 */
export function WaterTexture({ layers }: { layers: TextureLayer[] }) {
  return (
    <>
      {layers.map((layer) => (
        <div key={layer} className={cx(styles.layer, styles[layer])} aria-hidden="true" />
      ))}
    </>
  )
}
