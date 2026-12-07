import { motion } from 'framer-motion';
import { getWhatsAppUrl } from '../config/siteConfig';

export default function FloatingWhatsApp() {
  const href = getWhatsAppUrl();

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Chat with JYOTI ENTERPRISES on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white transition-colors hover:bg-[#1fb857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1fb857]"
    >
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <path d="M16.004 3.2C8.948 3.2 3.2 8.948 3.2 16.004c0 2.26.592 4.466 1.716 6.412L3.09 29.08l6.828-1.79a12.74 12.74 0 0 0 6.086 1.546h.006c7.054 0 12.8-5.748 12.8-12.804C28.81 8.948 23.06 3.2 16.004 3.2Zm7.46 18.18c-.312.88-1.824 1.682-2.53 1.786-.648.096-1.466.136-2.366-.15-.546-.174-1.246-.404-2.144-.792-3.77-1.628-6.232-5.418-6.42-5.67-.188-.25-1.534-2.042-1.534-3.896 0-1.854.97-2.766 1.314-3.142.344-.376.752-.47 1.002-.47.25 0 .5.002.718.012.23.012.54-.088.844.644.312.752 1.064 2.6 1.158 2.788.094.188.156.408.032.658-.126.25-.188.408-.376.626-.188.22-.396.49-.564.658-.188.188-.384.392-.164.768.22.376.976 1.61 2.094 2.608 1.438 1.282 2.65 1.68 3.026 1.868.376.188.596.156.814-.094.22-.25.94-1.096 1.19-1.472.25-.376.5-.314.844-.188.344.126 2.192 1.034 2.568 1.222.376.188.626.282.72.438.094.156.094.908-.218 1.788Z" />
      </svg>
    </motion.a>
  );
}
