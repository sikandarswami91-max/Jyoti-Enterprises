const configuredApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');
const configuredAddress = import.meta.env.VITE_COMPANY_ADDRESS?.trim();
const configuredMapsUrl = import.meta.env.VITE_GOOGLE_MAPS_URL?.trim();

if (import.meta.env.PROD && !configuredApiUrl) {
  console.error(
    'VITE_API_URL is not configured in production. Set VITE_API_URL=https://jyoti-enterprises.onrender.com in your deployment environment variables.'
  );
}

export const siteConfig = {
  companyName: 'JYOTI ENTERPRISES',
  tagline: 'Your Trusted Partner in Industrial Job Work & Precision Tool Room Solutions.',
  apiBaseUrl:
    configuredApiUrl ||
    (import.meta.env.DEV ? 'http://localhost:5000' : 'https://jyoti-enterprises.onrender.com'),
  email: 'jyotienterprises0010@gmail.com',
  phones: [
    { label: '+91 85950 23360', raw: '8595023360', href: 'tel:+918595023360' },
    { label: '+91 87964 72362', raw: '8796472362', href: 'tel:+918796472362' },
  ],
  whatsappNumber: '918595023360',
  whatsappDisplay: '8595023360',
  whatsappDefaultMessage:
    'Hello Jyoti Enterprises, I would like to enquire about your industrial products and services.',
  gstin: '06FMMPA5723B1ZF',
  state: 'Haryana',
  country: 'India',
  address: configuredAddress || 'Plot No. 15, Gali No. 2, Faridabad, Faridabad, Haryana-121004, India',
  addressNotice:
    'Manufacturing unit located in Faridabad, Haryana, India.',
  googleMapsUrl:
    configuredMapsUrl ||
    'https://maps.google.com/maps?q=28.3389301%2C77.2794771&z=17&hl=en',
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
