import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import type { Product } from '../data/products'
import { openWhatsApp } from '../lib/whatsapp'

export function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { t, i18n } = useTranslation()
  const closeRef = useRef<HTMLButtonElement>(null)
  const modalRef = useRef<HTMLElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!product) return
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const focusable = modalRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled)')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [onClose, product])

  if (!product) return null
  const language = i18n.resolvedLanguage === 'hi' ? 'hi' : 'en'
  return (
    <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <motion.section ref={modalRef} className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.22 }}>
        <button ref={closeRef} type="button" className="modal-close icon-button" onClick={onClose} aria-label={t('menuClose')}><X size={20} /></button>
        <div className={`modal-product-art ${product.tone}`} aria-label={t('modalLabel')}>
          {product.image
            ? <img className="modal-product-image" src={product.image} alt={product.name[language]} decoding="async" />
            : <span className="bottle-shape modal-bottle" aria-hidden="true"><i /><b>PD</b></span>}
        </div>
        <div className="modal-content">
          <span className={`access-badge ${product.accessLevel}`}>{t('accessVerify')}</span>
          <h2 id="modal-title">{product.name[language]}</h2>
          <p>{product.details[language]}</p>
          <p className="modal-disclaimer">{t('modalDisclaimer')}</p>
          <div className="modal-actions">
            <button type="button" className="button button-gold" onClick={() => openWhatsApp(t('productWhatsappMessage', { product: product.name[language] }))}>{t('askWhatsapp')}</button>
            <a className="button button-outline" href="tel:+919837403213">{t('call')}</a>
          </div>
        </div>
      </motion.section>
    </motion.div>
  )
}
