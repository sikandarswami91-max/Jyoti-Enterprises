const configuredApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');
const configuredAddress = import.meta.env.VITE_COMPANY_ADDRESS?.trim();
const configuredMapsUrl = import.meta.env.VITE_GOOGLE_MAPS_URL?.trim();

if (import.meta.env.PROD && !configuredApiUrl) {
  console.warn(
    'VITE_API_URL is not configured. Set VITE_API_URL in your deployment environment variables.'
  );
}

export const siteConfig = {
  companyName: 'JYOTI ENTERPRISES',
  tagline: 'Your Trusted Partner in Industrial Job Work & Precision Tool Room Solutions.',
  apiBaseUrl: configuredApiUrl || 'http://localhost:5000',
  email: 'cp94150@gmail.com',
  phones: [
    { label: '+91 85109 61994', raw: '8510961994', href: 'tel:+918510961994' },
    { label: '+91 87964 72362', raw: '8796472362', href: 'tel:+918796472362' },
  ],
  whatsappNumber: '918595023360',
  whatsappDisplay: '8595023360',
  whatsappDefaultMessage:
    'Hello Jyoti Enterprises, I would like to enquire about your industrial products and services.',
  gstin: '06FMMPA5723B1ZF',
  state: 'Haryana',
  country: 'India',
  // Kept configurable so an unconfirmed unit street address is never published prematurely
  address: configuredAddress || null,
  addressNotice:
    'Manufacturing unit located in Haryana, India. Confirmed facility street address is shared upon quotation and order confirmation.',
  googleMapsUrl: configuredMapsUrl || null,
  media: {
    companyLogoUrl: '/assets/logo.png',
    companyFullLogoUrl: '/assets/logo.png',
    heroProductImage: '/assets/products/ci-ring-bore.png',
  },
};

export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(customMessage || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
