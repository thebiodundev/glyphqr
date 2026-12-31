import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui';
import {
  CORNER_DOT_OPTIONS,
  CORNER_SQUARE_OPTIONS,
  DEFAULT_CORNERS,
  type QrColorSettings,
  type QrCornerDotStyle,
  type QrCornerSettings,
  type QrCornerSquareStyle,
} from '@/features/qr';
import { cn } from '@/lib/cn';
import { ColorField } from './ColorField';

export interface CornersPanelProps {
  corners: QrCornerSettings;
  colors: QrColorSettings;
  onChangeCorners: (next: QrCornerSettings) => void;
  onChangeColors: (next: QrColorSettings) => void;
  onResetCorners: () => void;
}

function CornerSquareGlyph({ style }: { style: QrCornerSquareStyle }) {
  const rx =
    style === 'square'
      ? 0.5
      : style === 'rounded'
        ? 4
        : style === 'extra-rounded'
          ? 8
          : 14;

  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="24"
        height="24"
        rx={rx}
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
      />
    </svg>
  );
}

function CornerDotGlyph({ style }: { style: QrCornerDotStyle }) {
  const rx =
    style === 'square'
      ? 0.5
      : style === 'rounded'
        ? 3
        : style === 'extra-rounded'
          ? 5.5
          : 9;

  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="24"
        height="24"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
      <rect x="9" y="9" width="14" height="14" rx={rx} fill="currentColor" />
    </svg>
  );
}

export function CornersPanel({
  corners,
  colors,
  onChangeCorners,
  onChangeColors,
  onResetCorners,
}: CornersPanelProps) {
  const isDefault =
    corners.squareStyle === DEFAULT_CORNERS.squareStyle &&
    corners.dotStyle === DEFAULT_CORNERS.dotStyle &&
    colors.cornerSquare.toUpperCase() === colors.foreground.toUpperCase() &&
    colors.cornerDot.toUpperCase() === colors.foreground.toUpperCase();

  return (
    <div className="space-y-5">
      {/* Outer corner square shape */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.07em] text-ink-muted">
            Corner square shape
          </span>
          <Button
            variant="ghost"
            size="sm"
            disabled={isDefault}
            onClick={onResetCorners}
            leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Reset corners
          </Button>
        </div>

        <div
          role="radiogroup"
          aria-label="Corner square shape"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
        >
          {CORNER_SQUARE_OPTIONS.map((option) => {
            const selected = corners.squareStyle === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() =>
                  onChangeCorners({ ...corners, squareStyle: option.id })
                }
                className={cn(
                  'flex flex-col items-center gap-1.5 rounded-[var(--radius-md)] border p-3 text-center transition-all duration-150 cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2',
                  selected
                    ? 'border-brand-400 bg-brand-50/75 text-brand-700 shadow-xs ring-1 ring-brand-500/15'
                    : 'border-border-subtle bg-surface-canvas/70 text-ink-secondary hover:border-border-strong hover:bg-surface-elevated hover:text-ink-primary'
                )}
              >
                <CornerSquareGlyph style={option.id} />
                <span className="text-xs font-medium text-ink-primary">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Inner corner dot shape */}
      <div className="space-y-2.5">
        <span className="block text-xs font-semibold uppercase tracking-[0.07em] text-ink-muted">
          Corner dot shape
        </span>

        <div
          role="radiogroup"
          aria-label="Corner dot shape"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
        >
          {CORNER_DOT_OPTIONS.map((option) => {
            const selected = corners.dotStyle === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() =>
                  onChangeCorners({ ...corners, dotStyle: option.id })
                }
                className={cn(
                  'flex flex-col items-center gap-1.5 rounded-[var(--radius-md)] border p-3 text-center transition-all duration-150 cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2',
                  selected
                    ? 'border-brand-400 bg-brand-50/75 text-brand-700 shadow-xs ring-1 ring-brand-500/15'
                    : 'border-border-subtle bg-surface-canvas/70 text-ink-secondary hover:border-border-strong hover:bg-surface-elevated hover:text-ink-primary'
                )}
              >
                <CornerDotGlyph style={option.id} />
                <span className="text-xs font-medium text-ink-primary">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Corner color overrides */}
      <div className="pt-4 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <ColorField
          label="Corner square color"
          value={colors.cornerSquare}
          onChange={(cornerSquare) =>
            onChangeColors({ ...colors, cornerSquare })
          }
        />
        <ColorField
          label="Corner dot color"
          value={colors.cornerDot}
          onChange={(cornerDot) => onChangeColors({ ...colors, cornerDot })}
        />
      </div>
    </div>
  );
}
