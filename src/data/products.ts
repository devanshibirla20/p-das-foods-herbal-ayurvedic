export type AccessLevel = 'consumer' | 'practitioner' | 'verify'

export type Product = {
  id: string
  name: { en: string; hi: string }
  category: string
  concernIds: string[]
  image?: string
  accessLevel: AccessLevel
  details: { en: string; hi: string }
  tone: string
}

// CHANGE: Replace sample names, classifications, labels, rates and concern mappings with the approved product list.
const productImage = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`

export const products: Product[] = [
  { id: 'levofit', name: { en: 'Levofit Syrup', hi: 'लिवोफिट सीरप' }, category: 'patent', concernIds: ['digestive'], image: productImage('product-levofit.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'amber' },
  { id: 'gastro-fit', name: { en: 'Gastro Fit Tablet', hi: 'गैस्ट्रो फिट टेबलेट' }, category: 'patent', concernIds: ['digestive'], image: productImage('product-gastro-fit.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'sage' },
  { id: 'kasim', name: { en: 'Kasim Cough Syrup', hi: 'कासिम कफ सीरप' }, category: 'patent', concernIds: ['seasonal'], accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'rose' },
  { id: 'feverfit', name: { en: 'Feverfit Syrup', hi: 'फीवरफिट सीरप' }, category: 'patent', concernIds: ['seasonal'], image: productImage('product-feverfit.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'blue' },
  { id: 'uterovin', name: { en: 'Uterovin Syrup', hi: 'यूटेरोविन सीरप' }, category: 'patent', concernIds: ['personal'], image: productImage('product-uterovin.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'plum' },
  { id: 'manjishthadi', name: { en: 'Manjishthadi Churna Tablet', hi: 'मंजिष्ठादि चूर्ण टेबलेट' }, category: 'classical', concernIds: ['skin'], image: productImage('product-manjishthadi.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'copper' },
  { id: 'babchi', name: { en: 'Babchi Tablet', hi: 'बावची टेबलेट' }, category: 'patent', concernIds: ['skin'], image: productImage('product-babchi.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'sage' },
  { id: 'neem-giloy', name: { en: 'Neem Giloy Tablet', hi: 'नीम गिलोय टेबलेट' }, category: 'patent', concernIds: ['daily'], image: productImage('product-neem-giloy.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'green' },
  { id: 'rhumofit', name: { en: 'Rhumofit Tail', hi: 'रूमोफिट तेल' }, category: 'patent', concernIds: ['personal'], image: productImage('product-rhumofit.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'gold' },
  { id: 'pyrofit', name: { en: 'Pyrofit Manjan', hi: 'पायरोफिट मंजन' }, category: 'patent', concernIds: ['oral'], image: productImage('product-pyrofit.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'blue' },
  { id: 'dhatuposhtik', name: { en: 'Dhatuposhtik Churna', hi: 'धातुपौष्टिक चूर्ण' }, category: 'classical', concernIds: ['daily'], image: productImage('product-dhatuposhtik.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'amber' },
  { id: 'madhuratan', name: { en: 'Madhuratan Powder', hi: 'मधुरत्न पाउडर' }, category: 'patent', concernIds: ['daily'], image: productImage('product-madhuratan.webp'), accessLevel: 'verify', details: { en: 'Product details are available on request.', hi: 'उत्पाद विवरण अनुरोध पर उपलब्ध हैं।' }, tone: 'plum' },
]
