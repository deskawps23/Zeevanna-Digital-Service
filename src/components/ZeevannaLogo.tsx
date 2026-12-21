import { useId } from 'react';

export type ZeevannaLogoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ZeevannaLogoVariant = 'mark' | 'wordmark' | 'stacked';
export type ZeevannaLogoMode = 'alternating' | 'static' | 'z' | 'v';

interface ZeevannaLogoProps {
  size?: ZeevannaLogoSize;
  variant?: ZeevannaLogoVariant;
  mode?: ZeevannaLogoMode;
  showSubtitle?: boolean;
  className?: string;
}

const SIZE_MAP: Record<ZeevannaLogoSize, { px: number; text: string; sub: string; gap: string }> = {
  xs: { px: 28, text: 'text-base', sub: 'text-[10px]', gap: 'gap-2' },
  sm: { px: 36, text: 'text-lg sm:text-xl', sub: 'text-[10px]', gap: 'gap-2.5' },
  md: { px: 44, text: 'text-xl', sub: 'text-xs', gap: 'gap-3' },
  lg: { px: 72, text: 'text-2xl', sub: 'text-xs', gap: 'gap-3.5' },
  xl: { px: 96, text: 'text-3xl', sub: 'text-sm', gap: 'gap-4' },
};

const PATH_Z = 'M17 17H47V23.2L26.5 40.8H47V47H17V40.8L37.5 23.2H17Z';
const PATH_V = 'M16 17H23.6L32 37.8L40.4 17H48L35.6 47H28.4Z';

/**
 * Logo SVG resmi Zeevanna Digital & Service dengan pergantian halus huruf Z ↔ V.
 * - Mendukung tema [data-theme="night"] dan [data-theme="day"].
 * - Menghormati prefers-reduced-motion (otomatis menampilkan monogram statis Z + V).
 */
export function ZeevannaLogo({
  size = 'sm',
  variant = 'wordmark',
  mode = 'alternating',
  showSubtitle = false,
  className = '',
}: ZeevannaLogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradId = `zvn-seal-bg-${uid}`;
  const spec = SIZE_MAP[size];

  const markSvg = (
    <svg
      width={spec.px}
      height={spec.px}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`zvn-logo-svg shrink-0 ${
        mode === 'alternating' ? 'zvn-logo-animated' : `zvn-logo-mode-${mode}`
      }`}
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--zvn-logo-bg-start)" />
          <stop offset="100%" stopColor="var(--zvn-logo-bg-end)" />
        </linearGradient>
      </defs>

      {/* Bingkai segel burgundy */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill={`url(#${gradId})`}
        stroke="var(--zvn-logo-border)"
        strokeWidth="2"
      />
      <rect
        x="6.5"
        y="6.5"
        width="51"
        height="51"
        rx="12"
        stroke="var(--zvn-logo-inner)"
        strokeWidth="1"
      />

      {/* Aksen sudut diagonal halus */}
      <circle cx="12" cy="12" r="1.4" fill="var(--zvn-logo-accent)" opacity="0.85" />
      <circle cx="52" cy="52" r="1.4" fill="var(--zvn-logo-accent)" opacity="0.85" />

      {/* Huruf Z (animasi bergantian / mode Z) */}
      {(mode === 'alternating' || mode === 'z') && (
        <g className="zvn-logo-letter-z">
          <path d={PATH_Z} fill="var(--zvn-logo-z)" />
        </g>
      )}

      {/* Huruf V (animasi bergantian / mode V) */}
      {(mode === 'alternating' || mode === 'v') && (
        <g className="zvn-logo-letter-v">
          <path d={PATH_V} fill="var(--zvn-logo-v)" />
        </g>
      )}

      {/* Monogram statis Z + V (tampil saat mode="static" atau prefers-reduced-motion) */}
      <g className="zvn-logo-static-pair">
        <path
          d={PATH_Z}
          fill="var(--zvn-logo-z)"
          transform="translate(1 1) scale(0.64)"
        />
        <path
          d={PATH_V}
          fill="var(--zvn-logo-v)"
          transform="translate(21 20) scale(0.64)"
        />
      </g>
    </svg>
  );

  if (variant === 'mark') {
    return (
      <span
        role="img"
        aria-label="Logo Zeevanna Digital & Service (Z V)"
        className={`inline-flex items-center justify-center ${className}`}
      >
        {markSvg}
      </span>
    );
  }

  if (variant === 'stacked') {
    return (
      <span
        className={`inline-flex flex-col items-center text-center ${spec.gap} ${className}`}
      >
        {markSvg}
        <span className="flex flex-col leading-tight">
          <span
            className={`font-display ${spec.text} font-bold tracking-tight text-[#f6e7cb]`}
          >
            Zeevanna
          </span>
          {showSubtitle && (
            <span className={`${spec.sub} font-medium tracking-wide text-[#f48fb1] mt-0.5`}>
              Digital &amp; Service
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center ${spec.gap} ${className}`}>
      {markSvg}
      <span className="flex flex-col items-start leading-none text-left">
        <span
          className={`font-display ${spec.text} font-bold tracking-tight text-[#f6e7cb] transition-colors group-hover:text-[#f48fb1]`}
        >
          Zeevanna
        </span>
        {showSubtitle && (
          <span className={`${spec.sub} font-medium tracking-wide text-[#f48fb1] mt-1`}>
            Digital &amp; Service
          </span>
        )}
      </span>
    </span>
  );
}
