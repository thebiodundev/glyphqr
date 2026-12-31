import { RotateCcw } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import {
  DEFAULT_FRAME,
  FRAME_PRESETS,
  MAX_FRAME_LABEL_LENGTH,
  type QrFramePresetId,
  type QrFrameSettings,
} from '@/features/qr';
import { cn } from '@/lib/cn';

export interface FramesPanelProps {
  frame: QrFrameSettings;
  onChange: (next: QrFrameSettings) => void;
  onReset: () => void;
}

function FramePreviewThumbnail({ preset }: { preset: QrFramePresetId }) {
  if (preset === 'none') {
    return (
      <div className="h-11 w-11 rounded-[6px] border border-border-default bg-surface-elevated p-2 flex items-center justify-center">
        <div className="h-6 w-6 rounded-[2px] border-2 border-ink-primary/70" />
      </div>
    );
  }

  if (preset === 'open-link') {
    return (
      <div className="h-11 w-11 rounded-[6px] border border-brand-300 bg-surface-elevated p-1 flex flex-col items-center justify-between">
        <span className="h-2 w-7 rounded-full bg-brand-600" />
        <div className="h-5.5 w-5.5 rounded-[2px] border-2 border-ink-primary/70" />
      </div>
    );
  }

  if (preset === 'scan-to-connect') {
    return (
      <div className="h-11 w-11 rounded-[6px] border-2 border-ink-primary bg-surface-elevated overflow-hidden flex flex-col items-center justify-between">
        <div className="mt-1.5 h-5 w-5 rounded-[2px] border-2 border-ink-primary/70" />
        <span className="h-2.5 w-full bg-ink-primary" />
      </div>
    );
  }

  return (
    <div className="h-11 w-11 rounded-[6px] border border-border-default bg-surface-elevated p-1 flex flex-col items-center justify-between">
      <div className="h-5.5 w-5.5 rounded-[2px] border-2 border-ink-primary/70" />
      <span
        className={cn(
          'h-2.5 w-8 rounded-full',
          preset === 'scan-me' ? 'bg-brand-600' : 'bg-ink-primary/80'
        )}
      />
    </div>
  );
}

export function FramesPanel({ frame, onChange, onReset }: FramesPanelProps) {
  const isDefault =
    frame.preset === DEFAULT_FRAME.preset && frame.label === DEFAULT_FRAME.label;

  const handleSelectPreset = (presetId: QrFramePresetId) => {
    const preset = FRAME_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;

    onChange({
      preset: presetId,
      label:
        presetId === 'none'
          ? frame.label
          : presetId === 'custom' && frame.label.trim()
            ? frame.label
            : preset.defaultLabel,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.07em] text-ink-muted">
          Frame style
        </span>
        <Button
          variant="ghost"
          size="sm"
          disabled={isDefault}
          onClick={onReset}
          leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          Reset frame
        </Button>
      </div>

      <div
        role="radiogroup"
        aria-label="QR frame preset"
        className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
      >
        {FRAME_PRESETS.map((preset) => {
          const selected = frame.preset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => handleSelectPreset(preset.id)}
              className={cn(
                'flex flex-col items-center gap-2 rounded-[var(--radius-md)] border p-3 text-center transition-all duration-150 cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2',
                selected
                  ? 'border-brand-400 bg-brand-50/75 shadow-xs ring-1 ring-brand-500/15'
                  : 'border-border-subtle bg-surface-canvas/70 hover:border-border-strong hover:bg-surface-elevated'
              )}
            >
              <FramePreviewThumbnail preset={preset.id} />
              <div>
                <p className="text-[13px] font-medium text-ink-primary leading-tight">
                  {preset.name}
                </p>
                <p className="text-[11px] text-ink-muted mt-0.5">
                  {preset.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {frame.preset !== 'none' && (
        <div className="pt-3 border-t border-border-subtle">
          <Input
            label="Frame label"
            value={frame.label}
            maxLength={MAX_FRAME_LABEL_LENGTH}
            placeholder="SCAN ME"
            onChange={(event) =>
              onChange({
                ...frame,
                label: event.target.value,
              })
            }
            hint={`${frame.label.length}/${MAX_FRAME_LABEL_LENGTH} characters · Positioned cleanly outside the QR quiet zone.`}
          />
        </div>
      )}
    </div>
  );
}
