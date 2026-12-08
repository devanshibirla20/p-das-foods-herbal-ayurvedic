import { useTranslation } from 'react-i18next'
import { Reveal } from './Reveal'

export function About() {
  const { t } = useTranslation()
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <Reveal className="about-copy">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2>{t('aboutTitle')}</h2>
          <p className="about-legal-name">{t('aboutCompanyName')}</p>
          <p>{t('aboutText')}</p>
          <p>{t('aboutRangeText')}</p>
          <p>{t('aboutApproachText')}</p>
          <blockquote>{t('aboutQuote')}</blockquote>
        </Reveal>
        <Reveal className="about-card">
          <div className="about-card-top"><span className="seal-icon">PD</span><span>{t('trustBadge')}</span></div>
          <div className="about-card-lines" aria-hidden="true"><i /><i /><i /><i /></div>
          <p>{t('trustLicenseText')}</p>
        </Reveal>
      </div>
      <div className="container about-principles">
        <Reveal className="about-principle">
          <h3>{t('visionTitle')}</h3>
          <p>{t('visionText')}</p>
        </Reveal>
        <Reveal className="about-principle">
          <h3>{t('missionTitle')}</h3>
          <ul>
            <li>{t('missionItem1')}</li>
            <li>{t('missionItem2')}</li>
            <li>{t('missionItem3')}</li>
            <li>{t('missionItem4')}</li>
          </ul>
        </Reveal>
        <Reveal className="about-principle">
          <h3>{t('valuesTitle')}</h3>
          <p className="about-values">{t('valuesText')}</p>
        </Reveal>
      </div>
    </section>
  )
}
