import { useState } from 'react';

export default function ProductVisual({
  src,
  alt,
  className = '',
  imgClassName = '',
  showOverlay = false,
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
    >
      {!imageFailed && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className={`max-h-full max-w-full object-contain ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6 text-center text-xs font-medium text-slate-500">
          {alt}
        </div>
      )}

      {showOverlay && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-blue/15 via-transparent to-brand-orange/10"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
