import { useTranslation } from 'react-i18next'

export function Marquee() {
  const { t } = useTranslation()
  return (
    <div className="marquee" aria-label={t('marqueeText')}>
      <p className="visually-hidden">{t('marqueeText')}</p>
      <div className="marquee-track" aria-hidden="true">
        <span>{t('marqueeText')}</span><span>{t('marqueeText')}</span>
      </div>
    </div>
  )
}
