import { useTranslation } from 'react-i18next'
import { Reveal } from './Reveal'

export function PartnerInvitation() {
  const { t } = useTranslation()
  return (
    <section className="section partner-invitation-section">
      <div className="container">
        <Reveal className="section-heading">
          <h2>{t('partnersTitle')}</h2>
          <p>{t('partnersIntro')}</p>
        </Reveal>
      </div>
    </section>
  )
}
