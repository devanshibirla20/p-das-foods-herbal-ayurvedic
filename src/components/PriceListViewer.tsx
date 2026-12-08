import { ArrowDownToLine, ArrowUpRight, FileText } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PriceListDocument } from './PriceListDocument'
import { Reveal } from './Reveal'

// CHANGE: Replace this price-list file when a new approved edition is supplied.
const pdfPath = `${import.meta.env.BASE_URL}assets/price-list.pdf`

export function PriceListViewer() {
  const { t } = useTranslation()
  return (
    <section className="section price-section" id="price-list">
      <div className="container price-grid">
        <Reveal className="price-copy">
          <p className="eyebrow">{t('navPrice')}</p>
          <h2>{t('priceTitle')}</h2>
          <p>{t('priceIntro')}</p>
          <div className="price-actions">
            <a className="button button-glow" href={pdfPath} target="_blank" rel="noreferrer">{t('priceOpen')} <ArrowUpRight size={17} /></a>
            <a className="button button-outline" href={pdfPath} download>{t('priceDownload')} <ArrowDownToLine size={16} /></a>
          </div>
          <p className="restricted-note"><FileText size={17} aria-hidden="true" />{t('priceNote')}</p>
        </Reveal>
        <Reveal className="pdf-preview" aria-hidden="true">
          <div className="pdf-page">
            <div className="pdf-page-top"><span className="pdf-logo">P.D.</span><span>{t('tradeCatalogue')}</span></div>
            <div className="pdf-leaf" />
            <strong>{t('pdfMockTitle')}</strong>
            <i /><i /><i /><i />
            <div className="pdf-caption">{t('pdfMockText')}</div>
          </div>
          <span className="pdf-orbit orbit-a" />
          <span className="pdf-orbit orbit-b" />
        </Reveal>
      </div>
      <div className="container pdf-reader-wrap">
        <PriceListDocument />
      </div>
    </section>
  )
}
