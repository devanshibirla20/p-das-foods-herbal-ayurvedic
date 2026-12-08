import { Mail, MapPin, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal } from './Reveal'

export function Contact() {
  const { t } = useTranslation()
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2>{t('contactTitle')}</h2>
          <p>{t('contactSub')}</p>
        </Reveal>
        <div className="contact-grid">
          <div className="contact-card">
            <Phone size={19} />
            <span className="contact-phone-numbers">
              <a href="tel:+919837403213">{t('contactPhone')}</a>
              <a href="tel:+919045757228">{t('contactPhoneSecondary')}</a>
            </span>
          </div>
          <a className="contact-card" href="mailto:p.dasherbal@gmail.com"><Mail size={19} /><span>{t('contactEmail')}</span></a>
          <div className="contact-card"><MapPin size={19} /><span>{t('contactAddress')}</span></div>
        </div>
      </div>
    </section>
  )
}
