import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export default function CompanyLogo({ variant = 'light', className = '' }) {
  const [logoFailed, setLogoFailed] = useState(false);

  const isDarkSurface = variant === 'dark';
  const sizeClass = isDarkSurface ? 'h-16 w-16' : 'h-12 w-12 sm:h-14 sm:w-14';
  const textClass = isDarkSurface ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl';

  return (
    <span className={`inline-flex items-center gap-3 sm:gap-3.5 whitespace-nowrap shrink-0 ${className}`}>
      <span
        className={`relative flex ${sizeClass} shrink-0 items-center justify-center overflow-hidden rounded-full ${
          isDarkSurface ? 'shadow-md ring-1 ring-white/20' : 'shadow-xs'
        }`}
      >
        {!logoFailed && siteConfig.media.companyLogoUrl ? (
          <img
            src={siteConfig.media.companyLogoUrl}
            alt="JYOTI ENTERPRISES Logo"
            referrerPolicy="no-referrer"
            onError={() => setLogoFailed(true)}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            aria-hidden="true"
          >
            <circle cx="20" cy="20" r="19" fill="#FFFFFF" stroke="#0F3D73" strokeWidth="2" />
            <circle cx="20" cy="20" r="16" stroke="#EA580C" strokeWidth="1.5" />
            <text
              x="20"
              y="24"
              textAnchor="middle"
              fill="#0F3D73"
              fontSize="13"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              JE
            </text>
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
