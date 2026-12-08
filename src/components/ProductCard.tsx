import { ArrowUpRight } from 'lucide-react'
import type { PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { Product } from '../data/products'

export function ProductCard({ product, onOpen }: { product: Product; onOpen: (product: Product) => void }) {
  const { t, i18n } = useTranslation()
  const language = i18n.resolvedLanguage === 'hi' ? 'hi' : 'en'
  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--tilt-x', `${-y * 5}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${x * 6}deg`)
  }
  const resetTilt = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <article className="product-card" onPointerMove={tilt} onPointerLeave={resetTilt}>
      <button className={`product-visual ${product.tone}`} type="button" onClick={() => onOpen(product)} aria-label={`${t('modalLabel')}: ${product.name[language]}`}>
        <span className="product-glow" />
        {product.image
          ? <img className="product-cutout" src={product.image} alt="" loading="lazy" />
          : <span className="bottle-shape" aria-hidden="true"><i /><b>PD</b></span>}
        {!product.image && <span className="visual-caption">{product.category === 'classical' ? t('categoryClassical') : 'PD'}</span>}
        <ArrowUpRight className="visual-arrow" size={18} aria-hidden="true" />
      </button>
      <div className="product-meta">
        <div>
          <span className={`access-badge ${product.accessLevel}`}>{t(`access${product.accessLevel === 'verify' ? 'Verify' : product.accessLevel === 'practitioner' ? 'Practitioner' : 'Consumer'}`)}</span>
          <h3>{product.name[language]}</h3>
          <p>{t('detailsPending')}</p>
        </div>
        <span className="ask-rate">{t('askRate')}</span>
      </div>
      <button className="product-open" type="button" onClick={() => onOpen(product)}>{t('modalLabel')} <ArrowUpRight size={15} /></button>
    </article>
  )
}
