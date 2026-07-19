import { useNavigate } from 'react-router-dom'
import { useCallback } from 'react'

import styles from './HomePage.module.css'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { PageHeading } from '@/components/ui/PageHeading'
import { WaterTexture } from '@/components/ui/WaterTexture'
import { FEATURES, HOW_IT_WORKS, SHIFTS } from '@/domain/catalog'
import { PERIOD_LENGTH_DAYS } from '@/domain/periods'
import { CLUB_SEASON, ROUTES } from '@/config/club'

export function HomePage() {
  const navigate = useNavigate()

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <div>
      <section className={styles.hero}>
        <WaterTexture layers={['lanes', 'caustics', 'vignette']} />
        <SiteHeader onJumpTo={scrollTo} />

        <div className={styles.heroContent}>
          <div className={styles.heroInner}>
            <div className={styles.pill}>
              <span className={styles.pillDot} aria-hidden="true" />
              {CLUB_SEASON} season now open
            </div>

            <h1 className={styles.title}>
              Your best summer
              <br />
              starts in the water.
            </h1>

            <p className={styles.lede}>
              Olympic-grade pools, certified coaches, and simple {PERIOD_LENGTH_DAYS}-day
              memberships. Pick a session, choose a shift, and enroll your children in
              minutes.
            </p>

            <div className={styles.actions}>
              <Button variant="onDark" size="lg" onClick={() => navigate(ROUTES.browse)}>
                Reserve a spot
              </Button>
            </div>

            <div className={styles.stats}>
              <div>
                <div className={styles.statValue}>{SHIFTS.length}</div>
                <div className={styles.statLabel}>daily shifts</div>
              </div>
              <div className={styles.statDivider} aria-hidden="true" />
              <div>
                <div className={styles.statValue}>☀️ 28°C</div>
                <div className={styles.statLabel}>heated pools</div>
              </div>
              <div className={styles.statDivider} aria-hidden="true" />
              <div>
                <div className={styles.statValue}>{PERIOD_LENGTH_DAYS} days</div>
                <div className={styles.statLabel}>per session</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="facility" className={styles.section}>
        <PageHeading
          eyebrow="The facility"
          title="Built for safe, joyful swimming"
          centered
        />

        <div className={styles.featureGrid}>
          {FEATURES.map((feature) => (
            <Card key={feature.title} padding="sm">
              <div className={styles.featureIcon} aria-hidden="true">
                {feature.emoji}
              </div>
              <h4 className={styles.featureTitle}>{feature.title}</h4>
              <p className={styles.featureDesc}>{feature.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className={styles.howSection}>
        <div className={styles.howPanel}>
          <WaterTexture layers={['lanesSoft']} />

          <div className={styles.howHeader}>
            <div>
              <h2 className={styles.howTitle}>Enroll in three simple steps</h2>
              <p className={styles.howSub}>
                No paperwork. No calls. Everything from your phone.
              </p>
            </div>
            <Button variant="onDark" onClick={() => navigate(ROUTES.browse)}>
              Start now
            </Button>
          </div>

          <div className={styles.stepGrid}>
            {HOW_IT_WORKS.map((step) => (
              <div key={step.n} className={styles.step}>
                <div className={styles.stepNum}>{step.n}</div>
                <h4 className={styles.stepTitle}>{step.title}</h4>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
