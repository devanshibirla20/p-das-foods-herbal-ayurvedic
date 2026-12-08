import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal } from './Reveal'

export function Hero() {
  const { t } = useTranslation()
  return (
    <section className="hero-section" id="top">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="hero-grid">
        <Reveal className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" />{t('heroOverline')}</p>
          <h1>{t('heroTitle')}</h1>
          <p className="hero-lead">{t('heroText')}</p>
          <div className="hero-actions">
            <a href="#products" className="button button-gold">{t('heroCta')} <ArrowDown size={16} /></a>
            <a href="#contact" className="text-link">{t('heroSecondary')} <ArrowUpRight size={16} /></a>
          </div>
          <p className="hero-verify">{t('heroSince')} <span>·</span> {t('heroNote')}</p>
        </Reveal>
        <Reveal className="hero-art">
          <div className="hero-art-glow" />
          <div className="hero-plant" aria-hidden="true">
            <span className="stem stem-main" />
            <span className="leaf leaf-one" />
            <span className="leaf leaf-two" />
            <span className="leaf leaf-three" />
            <span className="leaf leaf-four" />
            <span className="leaf leaf-five" />
          </div>
          <div className="hero-seal"><span>PD</span><small>{t('heroSeal')}</small></div>
          <p className="hero-art-caption">{t('heroArtCaption')}</p>
        </Reveal>
      </div>
    </section>
  )
}
