import { useTranslation } from 'react-i18next'
import { categories } from '../data/categories'
import { products, type Product } from '../data/products'
import { ProductCard } from './ProductCard'
import { Reveal } from './Reveal'

type Props = {
  category: string
  concern: string | null
  onCategory: (id: string) => void
  onOpen: (product: Product) => void
}

export function ProductGrid({ category, concern, onCategory, onOpen }: Props) {
  const { t } = useTranslation()
  const visible = products.filter((product) =>
    (category === 'all' || product.category === category)
    && (!concern || product.concernIds.includes(concern)),
  )
  return (
    <section className="section products-section" id="products">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2>{t('productsTitle')}</h2>
          <p>{t('productsIntro')}</p>
        </Reveal>
        <div className="filter-row" role="group" aria-label={t('productsTitle')}>
          {categories.map((item) => (
            <button className={category === item.id ? 'filter-chip active' : 'filter-chip'} key={item.id} type="button" aria-pressed={category === item.id} onClick={() => onCategory(item.id)}>
              {t(item.label)}
            </button>
          ))}
          {concern && <button className="filter-chip clear-filter" type="button" onClick={() => onCategory('all')}>{t('categoryAll')} ×</button>}
        </div>
        <div className="product-grid">
          {visible.map((product) => (
            <Reveal key={product.id}><ProductCard product={product} onOpen={onOpen} /></Reveal>
          ))}
          {visible.length === 0 && <p className="empty-products">{t('productsEmpty')}</p>}
        </div>
        <p className="medical-note">{t('modalDisclaimer')}</p>
      </div>
    </section>
  )
}
