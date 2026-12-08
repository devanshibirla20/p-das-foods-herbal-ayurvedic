const BUSINESS_NUMBER = '919837403213'

export function whatsappUrl(message: string) {
  return `https://wa.me/${BUSINESS_NUMBER}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp(message: string) {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
}
