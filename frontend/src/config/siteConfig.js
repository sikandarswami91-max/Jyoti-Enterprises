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
  address: configuredAddress || 'Plot No. 15, Gali No. 2, Faridabad, Faridabad, Haryana-121004, India',
  addressNotice:
    'Manufacturing unit located in Faridabad, Haryana, India.',
  googleMapsUrl:
    configuredMapsUrl ||
    'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d224458.9080588417!2d77.15015993159254!3d28.474413358916415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDIwJzIwLjIiTiA3N8KwMTYnNDYuMSJF!5e0!3m2!1sen!2sin!4v1797009523344!5m2!1sen!2sin',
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
