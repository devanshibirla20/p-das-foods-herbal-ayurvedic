import { useTranslation } from 'react-i18next'

export function LanguageSwitch() {
  const { i18n } = useTranslation()
  const hindi = i18n.resolvedLanguage === 'hi'
  return (
    <button
      className="language-switch"
      type="button"
      aria-label={hindi ? 'Switch language to English' : 'भाषा हिंदी में बदलें'}
      onClick={() => void i18n.changeLanguage(hindi ? 'en' : 'hi')}
    >
      {hindi ? 'EN' : 'हि'}
    </button>
  )
}
