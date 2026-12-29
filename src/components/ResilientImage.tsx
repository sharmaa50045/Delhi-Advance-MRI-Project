import { useState } from 'react';
import { ScanLine } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 via-teal-50/60 to-slate-200/80 text-slate-600 p-6 text-center ${className}`}
      >
        <ScanLine className="w-8 h-8 text-teal-700" strokeWidth={1.5} />
        <span className="text-sm font-medium text-slate-700 max-w-xs">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="eager"
    />
  );
}
