import { ClipboardCheck, FlaskConical, Leaf, Stethoscope } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal } from './Reveal'

const cards = [
  { icon: ClipboardCheck, title: 'trustLicenseTitle', body: 'trustLicenseText' },
  { icon: FlaskConical, title: 'trustTestingTitle', body: 'trustTestingText' },
  { icon: Leaf, title: 'trustIngredientsTitle', body: 'trustIngredientsText' },
  { icon: Stethoscope, title: 'trustGuidanceTitle', body: 'trustGuidanceText' },
]

export function TrustSection() {
  const { t } = useTranslation()
  return (
    <section className="section trust-section" id="trust">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">{t('trustBadge')}</p>
          <h2>{t('trustTitle')}</h2>
          <p>{t('trustIntro')}</p>
        </Reveal>
        <div className="trust-grid">
          {cards.map(({ icon: Icon, title, body }, index) => (
            <Reveal className={`trust-card reveal-delay-${index}`} key={title}>
              <span className="trust-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{t(title)}</h3>
              <p>{t(body)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
