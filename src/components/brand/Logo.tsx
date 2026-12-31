import { cn } from '@/lib/cn';

export interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const markSizeClasses: Record<NonNullable<LogoProps['size']>, string> = {
  sm: 'h-6 w-6',
  md: 'h-7 w-7',
  lg: 'h-9 w-9',
};

const wordmarkSizeClasses: Record<NonNullable<LogoProps['size']>, string> = {
  sm: 'text-[15px]',
  md: 'text-base',
  lg: 'text-xl',
};

export function Logo({
  size = 'md',
  showWordmark = true,
  className,
}: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className={cn(
          markSizeClasses[size],
          'shrink-0 rounded-[8px] shadow-[0_1px_2px_rgb(79_70_229/0.3),0_4px_10px_-2px_rgb(79_70_229/0.25)]'
        )}
      >
        <defs>
          <linearGradient
            id="glyphqr-logo-gradient"
            x1="0"
            y1="0"
            x2="32"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="8" fill="url(#glyphqr-logo-gradient)" />
        <rect
          x="6.5"
          y="6.5"
          width="7"
          height="7"
          rx="1.75"
          stroke="white"
          strokeWidth="2"
        />
        <rect
          x="18.5"
          y="6.5"
          width="7"
          height="7"
          rx="1.75"
          stroke="white"
          strokeWidth="2"
        />
        <rect
          x="6.5"
          y="18.5"
          width="7"
          height="7"
          rx="1.75"
          stroke="white"
          strokeWidth="2"
        />
        <rect x="18" y="18" width="3.5" height="3.5" rx="1" fill="white" />
        <rect x="22.5" y="22.5" width="3.5" height="3.5" rx="1" fill="white" />
        <rect
          x="22.5"
          y="18"
          width="3.5"
          height="3.5"
          rx="1"
          fill="white"
          fillOpacity="0.55"
        />
        <rect
          x="18"
          y="22.5"
          width="3.5"
          height="3.5"
          rx="1"
          fill="white"
          fillOpacity="0.55"
        />
      </svg>

      {showWordmark && (
        <span
          className={cn(
            'font-semibold tracking-[-0.025em] text-ink-primary',
            wordmarkSizeClasses[size]
          )}
        >
          Glyph<span className="text-brand-600">QR</span>
        </span>
      )}
    </span>
  );
}
