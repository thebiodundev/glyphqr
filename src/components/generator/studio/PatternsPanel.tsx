import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui';
import {
  DEFAULT_PATTERN,
  DOT_STYLE_OPTIONS,
  type QrDotStyle,
  type QrPatternSettings,
} from '@/features/qr';
import { cn } from '@/lib/cn';

export interface PatternsPanelProps {
  pattern: QrPatternSettings;
  onChange: (next: QrPatternSettings) => void;
  onReset: () => void;
}

function DotPatternGlyph({ style }: { style: QrDotStyle }) {
  switch (style) {
    case 'square':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" fill="currentColor" />
          <rect x="14" y="3" width="8" height="8" fill="currentColor" />
          <rect x="25" y="14" width="8" height="8" fill="currentColor" />
          <rect x="3" y="14" width="8" height="8" fill="currentColor" />
          <rect x="14" y="14" width="8" height="8" fill="currentColor" />
          <rect x="14" y="25" width="8" height="8" fill="currentColor" />
          <rect x="25" y="25" width="8" height="8" fill="currentColor" />
        </svg>
      );
    case 'dots':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <circle cx="7" cy="7" r="4" fill="currentColor" />
          <circle cx="18" cy="7" r="4" fill="currentColor" />
          <circle cx="29" cy="18" r="4" fill="currentColor" />
          <circle cx="7" cy="18" r="4" fill="currentColor" />
          <circle cx="18" cy="18" r="4" fill="currentColor" />
          <circle cx="18" cy="29" r="4" fill="currentColor" />
          <circle cx="29" cy="29" r="4" fill="currentColor" />
        </svg>
      );
    case 'rounded':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect x="3" y="3" width="19" height="8" rx="3" fill="currentColor" />
          <rect x="3" y="14" width="19" height="8" rx="3" fill="currentColor" />
          <rect x="25" y="14" width="8" height="19" rx="3" fill="currentColor" />
          <rect x="14" y="25" width="8" height="8" rx="3" fill="currentColor" />
        </svg>
      );
    case 'extra-rounded':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect x="3" y="3" width="19" height="8" rx="4" fill="currentColor" />
          <rect x="3" y="14" width="19" height="8" rx="4" fill="currentColor" />
          <rect x="25" y="14" width="8" height="19" rx="4" fill="currentColor" />
          <circle cx="18" cy="29" r="4" fill="currentColor" />
        </svg>
      );
    case 'classy':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <path d="M3 7a4 4 0 0 1 4-4h15v8H3V7Z" fill="currentColor" />
          <path d="M3 14h19v8H7a4 4 0 0 1-4-4v-4Z" fill="currentColor" />
          <path d="M25 14h8v15a4 4 0 0 1-4 4h-4V14Z" fill="currentColor" />
          <path d="M14 25h8v8h-4a4 4 0 0 1-4-4v-4Z" fill="currentColor" />
        </svg>
      );
    case 'classy-rounded':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <path d="M3 7a4 4 0 0 1 4-4h11a4 4 0 0 1 4 4v4H3V7Z" fill="currentColor" />
          <path d="M3 14h19v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4Z" fill="currentColor" />
          <path d="M25 18a4 4 0 0 1 4-4h4v15a4 4 0 0 1-4 4h-4V18Z" fill="currentColor" />
          <rect x="14" y="25" width="8" height="8" rx="3.5" fill="currentColor" />
        </svg>
      );
  }
}

export function PatternsPanel({
  pattern,
  onChange,
  onReset,
}: PatternsPanelProps) {
  const isDefault = pattern.dotStyle === DEFAULT_PATTERN.dotStyle;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.07em] text-ink-muted">
          Module dot pattern
        </span>
        <Button
          variant="ghost"
          size="sm"
          disabled={isDefault}
          onClick={onReset}
          leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          Reset patterns
        </Button>
      </div>

      <div
        role="radiogroup"
        aria-label="QR dot pattern style"
        className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
      >
        {DOT_STYLE_OPTIONS.map((option) => {
          const isSelected = pattern.dotStyle === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange({ dotStyle: option.id })}
              className={cn(
                'flex flex-col items-center gap-2 rounded-[var(--radius-md)] border p-3.5 text-center transition-all duration-150 cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2',
                isSelected
                  ? 'border-brand-400 bg-brand-50/75 text-brand-700 shadow-xs ring-1 ring-brand-500/15'
                  : 'border-border-subtle bg-surface-canvas/70 text-ink-secondary hover:border-border-strong hover:bg-surface-elevated hover:text-ink-primary'
              )}
            >
              <span
                className={cn(
                  'inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border bg-surface-elevated transition-colors',
                  isSelected
                    ? 'border-brand-200 text-brand-600'
                    : 'border-border-subtle text-ink-primary'
                )}
              >
                <DotPatternGlyph style={option.id} />
              </span>
              <div>
                <p className="text-[13px] font-medium text-ink-primary leading-tight">
                  {option.label}
                </p>
                <p className="text-[11px] text-ink-muted mt-0.5">
                  {option.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
