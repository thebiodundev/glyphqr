import { Check, RotateCcw } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import {
  COLOR_PRESETS,
  colorsEqual,
  DEFAULT_COLORS,
  getContrastRatio,
  type QrColorSettings,
} from '@/features/qr';
import { cn } from '@/lib/cn';
import { ColorField } from './ColorField';

export interface ColorsPanelProps {
  colors: QrColorSettings;
  onChange: (next: QrColorSettings) => void;
  onReset: () => void;
}

export function ColorsPanel({ colors, onChange, onReset }: ColorsPanelProps) {
  const isDefault = colorsEqual(colors, DEFAULT_COLORS);
  const contrastRatio = getContrastRatio(colors.foreground, colors.background);
  const contrastBadgeVariant =
    contrastRatio >= 7
      ? 'success'
      : contrastRatio >= 4.5
        ? 'brand'
        : 'warning';
  const contrastLabel =
    contrastRatio >= 7
      ? 'Excellent'
      : contrastRatio >= 4.5
        ? 'Good'
        : 'Low contrast';

  return (
    <div className="space-y-5">
      {/* Curated color presets */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.07em] text-ink-muted">
            Color presets
          </span>
          <Badge variant={contrastBadgeVariant} size="sm" dot>
            {contrastRatio.toFixed(1)}:1 · {contrastLabel}
          </Badge>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {COLOR_PRESETS.map((preset) => {
            const isSelected = colorsEqual(colors, preset.colors);
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChange({ ...preset.colors })}
                className={cn(
                  'group relative flex flex-col gap-2 rounded-[var(--radius-md)] border p-2.5 text-left transition-all duration-150 cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2',
                  isSelected
                    ? 'border-brand-400 bg-brand-50/70 shadow-xs ring-1 ring-brand-500/15'
                    : 'border-border-subtle bg-surface-canvas/70 hover:border-border-strong hover:bg-surface-elevated'
                )}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex items-center -space-x-1">
                    <span
                      className="h-4.5 w-4.5 rounded-full border border-black/10 shadow-xs"
                      style={{ backgroundColor: preset.colors.foreground }}
                      aria-hidden="true"
                    />
                    <span
                      className="h-4.5 w-4.5 rounded-full border border-black/10 shadow-xs"
                      style={{ backgroundColor: preset.colors.cornerDot }}
                      aria-hidden="true"
                    />
                    <span
                      className="h-4.5 w-4.5 rounded-full border border-black/15 shadow-xs"
                      style={{ backgroundColor: preset.colors.background }}
                      aria-hidden="true"
                    />
                  </div>
                  {isSelected && (
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-ink-inverse">
                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  )}
                </div>

                <span className="text-xs font-medium text-ink-primary leading-tight truncate">
                  {preset.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Individual color controls */}
      <div className="pt-4 border-t border-border-subtle space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.07em] text-ink-muted">
            Custom palette
          </span>
          <Button
            variant="ghost"
            size="sm"
            disabled={isDefault}
            onClick={onReset}
            leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Reset colors
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <ColorField
            label="Foreground color"
            value={colors.foreground}
            onChange={(foreground) => onChange({ ...colors, foreground })}
          />
          <ColorField
            label="Background color"
            value={colors.background}
            onChange={(background) => onChange({ ...colors, background })}
          />
          <ColorField
            label="Corner square color"
            value={colors.cornerSquare}
            onChange={(cornerSquare) => onChange({ ...colors, cornerSquare })}
          />
          <ColorField
            label="Corner dot color"
            value={colors.cornerDot}
            onChange={(cornerDot) => onChange({ ...colors, cornerDot })}
          />
        </div>
      </div>
    </div>
  );
}
