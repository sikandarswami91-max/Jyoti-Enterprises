const configuredAddress = import.meta.env.VITE_COMPANY_ADDRESS?.trim();
const configuredMapsUrl = import.meta.env.VITE_GOOGLE_MAPS_URL?.trim();

export const siteConfig = {
  companyName: 'JYOTI ENTERPRISES',
  tagline: 'Your Trusted Partner in Industrial Job Work & Precision Tool Room Solutions.',
  apiBaseUrl: (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, ''),
  phones: [
    { label: '+91 85109 61994', raw: '8510961994', href: 'tel:+918510961994' },
    { label: '+91 87964 72362', raw: '8796472362', href: 'tel:+918796472362' },
  ],
  whatsappNumber: '918510961994',
  gstin: '06FMMPA5723B1ZF',
  state: 'Haryana',
  country: 'India',
  // Kept configurable so an unconfirmed unit street address is never published prematurely
  address: configuredAddress || null,
  addressNotice:
    'Manufacturing unit located in Haryana, India. Confirmed facility street address is shared upon quotation and order confirmation.',
  googleMapsUrl: configuredMapsUrl || null,
  media: {
    companyLogoUrl: '/assets/logo.jpeg',
    companyFullLogoUrl: '/assets/logo.jpeg',
    heroProductImage: '/assets/products/ci-ring-bore.png',
  },
};
