import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { formulationCategories } from '../data/formulationCategories'
import { Reveal } from './Reveal'

export function ProductCategories() {
  const { t, i18n } = useTranslation()
  const language = i18n.resolvedLanguage === 'hi' ? 'hi' : 'en'
  return (
    <section className="section categories-section">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2>{t('categoriesTitle')}</h2>
          <p>{t('categoriesText')}</p>
        </Reveal>
        <div className="category-list">
          {formulationCategories.map((item, index) => (
            <Reveal key={item.en} className={`reveal-delay-${index % 4}`}>
              <span className="category-pill">{item[language]}<ArrowUpRight size={13} aria-hidden="true" /></span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
