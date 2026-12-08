import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { concerns } from '../data/concerns'
import { Reveal } from './Reveal'

export function ConcernGrid({ selected, onSelect }: { selected: string | null; onSelect: (id: string) => void }) {
  const { t } = useTranslation()
  return (
    <section className="section" id="concerns">
      <div className="container">
        <Reveal className="section-heading">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2>{t('concernTitle')}</h2>
          <p>{t('concernIntro')}</p>
        </Reveal>
        <div className="concern-grid">
          {concerns.map((concern, index) => (
            <Reveal key={concern.id} className={`reveal-delay-${index % 4}`}>
              <button
                type="button"
                className={`concern-card ${selected === concern.id ? 'selected' : ''}`}
                aria-pressed={selected === concern.id}
                onClick={() => onSelect(concern.id)}
              >
                <span className="concern-icon" aria-hidden="true">{concern.icon}</span>
                <span>{t(concern.title)}</span>
                <ArrowUpRight className="concern-arrow" size={16} aria-hidden="true" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
