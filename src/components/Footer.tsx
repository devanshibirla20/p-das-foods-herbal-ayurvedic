import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <a href="#top" className="brand footer-brand"><img className="brand-logo" src="/images/brand-logo.jpeg" alt="P. Das Foods & Herbal Ayurvedic Sansthan" /><span><strong>P. Das Herbal</strong><small>{t('brandSubline')}</small></span></a>
          <p>{t('footerSince')}<br />{t('footerLegal')}<br />{t('footerTagline')}</p>
          <a className="footer-top" href="#top">{t('eyebrow')} <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {t('footerCopyright')}</span><span>{t('trustBadge')}</span></div>
      </div>
    </footer>
  )
}
