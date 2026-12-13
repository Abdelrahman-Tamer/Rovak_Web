import type { Locale } from '../data/content';

interface BrandMarkProps {
  locale?: Locale;
  compact?: boolean;
  inverted?: boolean;
  subtitle?: string;
}

export function BrandMark({
  locale = 'en',
  compact = false,
  inverted = false,
  subtitle,
}: BrandMarkProps) {
  const isAr = locale === 'ar';

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 18 : 20}
        height={compact ? 18 : 20}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M8.8 3.5H12.2L8.4 20.5H5L8.8 3.5Z" fill="#FF4D1C" />
        <path d="M15.6 3.5H19L15.2 20.5H11.8L15.6 3.5Z" fill="#FF4D1C" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold ${
            isAr ? 'tracking-normal' : 'tracking-tight'
          } ${compact ? 'text-[17px]' : 'text-[20px]'} ${
            inverted
              ? 'text-[#F5F2EB]'
              : 'text-[#11100F] dark:text-[#F5F2EB]'
          }`}
        >
          {isAr ? 'روفاك' : 'Rovak'}
        </span>
        {subtitle && (
          <span
            className={`mt-0.5 font-medium ${
              isAr
                ? 'text-[10px] tracking-normal'
                : 'text-[9px] tracking-[0.14em] uppercase'
            } ${
              inverted
                ? 'text-[#A8A29E]'
                : 'text-[#57534E] dark:text-[#A8A29E]'
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
