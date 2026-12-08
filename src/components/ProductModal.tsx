import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls, useTexture } from '@react-three/drei'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { Suspense, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { DoubleSide, SRGBColorSpace } from 'three'
import type { Product } from '../data/products'
import { openWhatsApp } from '../lib/whatsapp'

function ProductModel() {
  return (
    <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.25}>
      <group rotation={[0.05, 0.2, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.43, 0.48, 1.2, 32]} />
          <meshStandardMaterial color="#d9b26a" metalness={0.5} roughness={0.26} />
        </mesh>
        <mesh position={[0, 0.68, 0]}>
          <cylinderGeometry args={[0.2, 0.22, 0.18, 24]} />
          <meshStandardMaterial color="#202b24" metalness={0.15} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.82, 0]}>
          <cylinderGeometry args={[0.19, 0.19, 0.15, 24]} />
          <meshStandardMaterial color="#2ee6a8" metalness={0.3} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  )
}

function ProductImageModel({ image }: { image: string }) {
  const texture = useTexture(image)
  texture.colorSpace = SRGBColorSpace
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.18}>
      <mesh>
        <planeGeometry args={[1.45, 2.25]} />
        <meshBasicMaterial map={texture} side={DoubleSide} transparent alphaTest={0.02} />
      </mesh>
    </Float>
  )
}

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
          <Canvas camera={{ position: [0, 0, 3.2], fov: 36 }} dpr={[1, 1.5]}>
            <ambientLight intensity={1.3} />
            <directionalLight position={[3, 4, 5]} intensity={2} color="#fff3d4" />
            <pointLight position={[-2, 1, 2]} intensity={1.4} color="#2ee6a8" />
            {product.image
              ? <Suspense fallback={null}><ProductImageModel image={product.image} /></Suspense>
              : <ProductModel />}
            <OrbitControls enableZoom={false} minPolarAngle={1.1} maxPolarAngle={2.1} />
          </Canvas>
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
