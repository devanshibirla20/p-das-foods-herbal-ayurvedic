import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { About } from './components/About'
import { ConcernGrid } from './components/ConcernGrid'
import { Contact } from './components/Contact'
import { CustomCursor } from './components/CustomCursor'
import { DistributorForm } from './components/DistributorForm'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { PartnerInvitation } from './components/PartnerInvitation'
import { PriceListViewer } from './components/PriceListViewer'
import { ProductCategories } from './components/ProductCategories'
import { ProductGrid } from './components/ProductGrid'
import { ScrollEffects } from './components/ScrollEffects'
import { TrustSection } from './components/TrustSection'
import { TrustStats } from './components/TrustStats'
import type { Product } from './data/products'

const ProductModal = lazy(() => import('./components/ProductModal').then((module) => ({ default: module.ProductModal })))

export default function App() {
  const { i18n } = useTranslation()
  const [category, setCategory] = useState('all')
  const [concern, setConcern] = useState<string | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const closeProduct = useCallback(() => setSelectedProduct(null), [])

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage === 'hi' ? 'hi' : 'en'
    document.title = i18n.t('pageTitle')
  }, [i18n.resolvedLanguage])

  function chooseConcern(id: string) {
    setConcern((current) => current === id ? null : id)
    setCategory('all')
    window.setTimeout(() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  function chooseCategory(id: string) {
    setCategory(id)
    if (id === 'all') setConcern(null)
  }

  return (
    <>
      <ScrollEffects />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <TrustStats />
        <ConcernGrid selected={concern} onSelect={chooseConcern} />
        <ProductGrid category={category} concern={concern} onCategory={chooseCategory} onOpen={setSelectedProduct} />
        <About />
        <ProductCategories />
        <TrustSection />
        <PartnerInvitation />
        <PriceListViewer />
        <DistributorForm />
        <Contact />
      </main>
      <Footer />
      {selectedProduct && (
        <Suspense fallback={null}>
          <ProductModal product={selectedProduct} onClose={closeProduct} />
        </Suspense>
      )}
    </>
  )
}
