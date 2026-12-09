import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitch } from './LanguageSwitch'

const links = [
  ['#about', 'navAbout'],
  ['#products', 'navProducts'],
  ['#trust', 'navTrust'],
  ['#price-list', 'navPrice'],
  ['#contact', 'navContact'],
]

export function Header() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={t('eyebrow')}>
            <img className="brand-logo" src="/images/brand-logo.jpeg" alt="P. Das Foods & Herbal Ayurvedic Sansthan" />
            <span><strong>P. Das Herbal</strong><small>{t('brandLocation')}</small></span>
          </a>
          <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label={t('navLabel')}>
            {links.map(([href, key]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>{t(key)}</a>
            ))}
          </nav>
          <div className="header-actions">
            <LanguageSwitch />
            <a className="button button-small button-outline header-cta" href="#enquiry">{t('enquire')}</a>
            <button className="icon-button mobile-menu" type="button" aria-label={t(open ? 'menuClose' : 'menuOpen')} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
