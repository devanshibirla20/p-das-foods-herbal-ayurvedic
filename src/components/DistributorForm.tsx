import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { openWhatsApp } from '../lib/whatsapp'
import { Reveal } from './Reveal'

export function DistributorForm() {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const phoneInput = form.elements.namedItem('phone')
    if (!(phoneInput instanceof HTMLInputElement)) return
    const digits = phoneInput.value.replace(/\D/g, '').length
    phoneInput.setCustomValidity(digits < 10 || digits > 15 ? t('formRequired') : '')
    if (!form.reportValidity()) return
    const values = new FormData(form)
    const body = [
      `${t('waName')}: ${values.get('name')}`,
      `${t('waPhone')}: ${values.get('phone')}`,
      `${t('waCity')}: ${values.get('city')}`,
      `${t('waRole')}: ${values.get('role')}`,
      `${t('waMessage')}: ${values.get('message')}`,
    ].join('\n')
    openWhatsApp(`${t('waEnquiryTitle')}\n${body}`)
    setSubmitted(true)
    form.reset()
  }

  return (
    <section className="section enquiry-section" id="enquiry">
      <div className="container enquiry-grid">
        <Reveal className="enquiry-copy">
          <p className="eyebrow">{t('enquire')}</p>
          <h2>{t('distributorTitle')}</h2>
          <p>{t('distributorIntro')}</p>
          <p className="shipping-note">{t('shippingNote')}</p>
          <a className="text-link" href="#contact">{t('heroSecondary')} <Send size={15} /></a>
        </Reveal>
        <Reveal className="form-panel">
          <form onSubmit={submit}>
            <div className="form-row">
              <label>{t('formName')}<input name="name" autoComplete="name" required /></label>
              <label>{t('formPhone')}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={18} onInput={(event) => event.currentTarget.setCustomValidity('')} required /></label>
            </div>
            <div className="form-row">
              <label>{t('formCity')}<input name="city" autoComplete="address-level2" required /></label>
              <label>{t('formRole')}
                <select name="role" defaultValue="" required>
                  <option value="" disabled>{t('formRole')}</option>
                  <option>{t('rolePractitioner')}</option>
                  <option>{t('roleDistributor')}</option>
                  <option>{t('roleRetailer')}</option>
                  <option>{t('roleCompany')}</option>
                </select>
              </label>
            </div>
            <label>{t('formMessage')}<textarea name="message" rows={3} required /></label>
            <button type="submit" className="button button-gold form-submit">{t('formSubmit')} <Send size={16} /></button>
            {submitted && <p className="form-success" role="status">{t('formSuccess')}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
