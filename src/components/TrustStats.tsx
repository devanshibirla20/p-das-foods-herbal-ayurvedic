import { BadgeCheck, FlaskConical, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal } from './Reveal'

const items = [
  { icon: ShieldCheck, label: 'licenseLabel', value: 'licenseValue' },
  { icon: BadgeCheck, label: 'gmpLabel', value: 'gmpValue' },
  { icon: FlaskConical, label: 'labLabel', value: 'labValue' },
]

export function TrustStats() {
  const { t } = useTranslation()
  return (
    <section className="trust-strip" aria-label={t('qualityStripTitle')}>
      <div className="container">
        <p className="strip-heading">{t('qualityStripTitle')}</p>
        <div className="strip-items">
          {items.map(({ icon: Icon, label, value }) => (
            <Reveal className="strip-item" key={label}>
              <Icon size={19} aria-hidden="true" />
              <span><small>{t(label)}</small><strong>{t(value)}</strong></span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
