interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const outerRingColor = isLight ? '#ffffff' : '#0B2453';
  const accentColor = isLight ? '#2DD4BF' : '#0E8A8A';
  const titleColor = isLight ? 'text-white' : 'text-[#0B2453]';
  const subColor = isLight ? 'text-teal-300' : 'text-[#0E8A8A]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {/* Exact vector mark from Delhi Advance MRI brand sheet */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Bold outer circle */}
        <circle
          cx="50"
          cy="50"
          r="41"
          stroke={outerRingColor}
          strokeWidth="9.5"
        />
        {/* Left split inner arc */}
        <path
          d="M 41.5 23.2 A 28 28 0 0 0 41.5 76.8"
          stroke={accentColor}
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        {/* Right split inner arc */}
        <path
          d="M 58.5 76.8 A 28 28 0 0 0 58.5 23.2"
          stroke={accentColor}
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        {/* Precision pulse waveform */}
        <path
          d="M 27.5 50 H 35.5 L 40.5 34 L 51.5 66.5 L 58.5 47.5 L 62.5 50 H 72.5"
          stroke={accentColor}
          strokeWidth="4.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Stacked horizontal lockup */}
      <span className="inline-flex flex-col leading-none">
        <span
          className={`font-display text-[15px] sm:text-[16px] font-bold tracking-tight uppercase ${titleColor}`}
        >
          Delhi Advance
        </span>
        <span
          className={`mt-0.5 font-display text-[11px] font-bold tracking-[0.28em] uppercase ${subColor}`}
        >
          MRI
        </span>
      </span>
    </span>
  );
}
