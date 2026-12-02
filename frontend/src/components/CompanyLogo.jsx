import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export default function CompanyLogo({ variant = 'light', className = '' }) {
  const [logoFailed, setLogoFailed] = useState(false);

  const isDarkSurface = variant === 'dark';
  const sizeClass = isDarkSurface ? 'h-16 w-16' : 'h-14 w-14';
  const textClass = isDarkSurface ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl';

  return (
    <span className={`inline-flex items-center gap-3.5 whitespace-nowrap shrink-0 ${className}`}>
      <span
        className={`relative flex ${sizeClass} shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ${
          isDarkSurface ? 'ring-2 ring-white/25' : 'ring-1 ring-slate-200'
        }`}
      >
        {!logoFailed && siteConfig.media.companyLogoUrl ? (
          <img
            src={siteConfig.media.companyLogoUrl}
            alt="JYOTI ENTERPRISES Logo"
            referrerPolicy="no-referrer"
            onError={() => setLogoFailed(true)}
            className="h-full w-full rounded-full object-contain"
          />
        ) : (
          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10"
            aria-hidden="true"
          >
            <circle cx="20" cy="20" r="18" stroke="#0F3D73" strokeWidth="2.5" />
            <circle cx="20" cy="20" r="14" stroke="#EA580C" strokeWidth="1.5" />
          </svg>
        )}
      </span>

      <span
        className={`font-display ${textClass} font-bold tracking-tight whitespace-nowrap shrink-0 ${
          isDarkSurface ? 'text-white' : 'text-charcoal'
        }`}
      >
        JYOTI <span className="text-brand-orange">ENTERPRISES</span>
      </span>
    </span>
  );
}
