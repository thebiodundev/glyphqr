import { useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Lock, Sparkles } from 'lucide-react';
import { brand } from '@/design-system';
import { cn } from '@/lib/cn';

interface StylePreset {
  id: string;
  label: string;
  fg: string;
  eyeOuter: string;
  eyeInner: string;
  accentBg: string;
  badgeBg: string;
}

const stylePresets: StylePreset[] = [
  {
    id: 'indigo',
    label: 'Indigo',
    fg: '#1E1B4B',
    eyeOuter: '#4F46E5',
    eyeInner: '#6366F1',
    accentBg: 'from-brand-500/15 via-brand-400/8 to-accent-violet/15',
    badgeBg: '#4F46E5',
  },
  {
    id: 'obsidian',
    label: 'Obsidian',
    fg: '#0F1014',
    eyeOuter: '#0F1014',
    eyeInner: '#4F46E5',
    accentBg: 'from-ink-primary/8 via-brand-500/6 to-ink-primary/8',
    badgeBg: '#0F1014',
  },
  {
    id: 'violet',
    label: 'Violet',
    fg: '#2E1065',
    eyeOuter: '#7C3AED',
    eyeInner: '#6366F1',
    accentBg: 'from-accent-violet/15 via-brand-500/10 to-brand-400/15',
    badgeBg: '#7C3AED',
  },
];

function isFinderZone(row: number, col: number, size: number): boolean {
  const topLeft = row < 7 && col < 7;
  const topRight = row < 7 && col >= size - 7;
  const bottomLeft = row >= size - 7 && col < 7;
  return topLeft || topRight || bottomLeft;
}

function isCenterLogoZone(row: number, col: number, size: number): boolean {
  const center = (size - 1) / 2;
  const halfSpan = 3.5;
  return Math.abs(row - center) <= halfSpan && Math.abs(col - center) <= halfSpan;
}

export function HeroQrPreview() {
  const [activePresetId, setActivePresetId] = useState<string>(stylePresets[0].id);

  const activePreset =
    stylePresets.find((preset) => preset.id === activePresetId) ?? stylePresets[0];

  const qrMatrix = useMemo(() => {
    const qr = QRCode.create(brand.githubUrl, {
      errorCorrectionLevel: 'H',
    });
    const size = qr.modules.size;
    const cells: Array<{ row: number; col: number }> = [];

    for (let row = 0; row < size; row += 1) {
      for (let col = 0; col < size; col += 1) {
        if (
          qr.modules.get(row, col) &&
          !isFinderZone(row, col, size) &&
          !isCenterLogoZone(row, col, size)
        ) {
          cells.push({ row, col });
        }
      }
    }

    return { size, cells };
  }, []);

  const quietZone = 2;
  const viewBoxSize = qrMatrix.size + quietZone * 2;
  const finderOrigins = [
    { x: quietZone, y: quietZone },
    { x: quietZone + qrMatrix.size - 7, y: quietZone },
    { x: quietZone, y: quietZone + qrMatrix.size - 7 },
  ];

  const centerOffset = quietZone + (qrMatrix.size - 7) / 2;

  return (
    <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
      {/* Subtle ambient glow behind preview frame */}
      <div
        className={cn(
          'pointer-events-none absolute -inset-4 rounded-[var(--radius-2xl)] bg-gradient-to-tr blur-2xl opacity-75 transition-all duration-500',
          activePreset.accentBg
        )}
        aria-hidden="true"
      />

      {/* Main studio preview frame */}
      <div className="relative rounded-[var(--radius-xl)] border border-border-default/80 bg-surface-elevated shadow-lg overflow-hidden">
        {/* Window top bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border-subtle bg-surface-canvas/85">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong/70" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong/70" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong/70" aria-hidden="true" />
            <span className="ml-2 font-mono text-[11px] font-medium text-ink-muted">
              glyphqr · preview
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-success-200 bg-success-50 px-2.5 py-0.5 text-[11px] font-medium text-success-700">
            <span className="h-1.5 w-1.5 rounded-full bg-success-600" aria-hidden="true" />
            Scannable · ECC-H
          </span>
        </div>

        {/* Dotted studio canvas */}
        <div className="relative px-6 py-8 sm:px-8 sm:py-10 bg-surface-canvas bg-glyph-grid flex flex-col items-center justify-center">
          {/* Elevated QR artboard */}
          <div className="relative w-full max-w-[268px] rounded-[var(--radius-xl)] bg-surface-elevated p-4 sm:p-5 border border-border-subtle shadow-md transition-transform duration-300 ease-[var(--ease-snappy)] hover:-translate-y-0.5">
            <svg
              viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
              className="w-full h-auto block"
              role="img"
              aria-label={`Scannable GlyphQR preview code linking to ${brand.githubUrl}`}
            >
              <rect
                x={0}
                y={0}
                width={viewBoxSize}
                height={viewBoxSize}
                rx={1.5}
                fill="#FFFFFF"
              />

              {/* Three geometric finder patterns */}
              {finderOrigins.map((origin, index) => (
                <g key={index}>
                  <rect
                    x={origin.x + 0.5}
                    y={origin.y + 0.5}
                    width={6}
                    height={6}
                    rx={1.5}
                    fill="none"
                    stroke={activePreset.eyeOuter}
                    strokeWidth={1}
                  />
                  <rect
                    x={origin.x + 2}
                    y={origin.y + 2}
                    width={3}
                    height={3}
                    rx={0.8}
                    fill={activePreset.eyeInner}
                  />
                </g>
              ))}

              {/* Real data modules */}
              {qrMatrix.cells.map((cell) => (
                <rect
                  key={`${cell.row}-${cell.col}`}
                  x={quietZone + cell.col + 0.08}
                  y={quietZone + cell.row + 0.08}
                  width={0.84}
                  height={0.84}
                  rx={0.26}
                  fill={activePreset.fg}
                />
              ))}

              {/* Center brand badge inside ECC-H safe zone */}
              <g>
                <rect
                  x={centerOffset - 0.5}
                  y={centerOffset - 0.5}
                  width={8}
                  height={8}
                  rx={2}
                  fill="#FFFFFF"
                />
                <rect
                  x={centerOffset + 0.5}
                  y={centerOffset + 0.5}
                  width={6}
                  height={6}
                  rx={1.5}
                  fill={activePreset.badgeBg}
                />
                <rect
                  x={centerOffset + 1.85}
                  y={centerOffset + 1.85}
                  width={1.45}
                  height={1.45}
                  rx={0.35}
                  fill="#FFFFFF"
                />
                <rect
                  x={centerOffset + 3.7}
                  y={centerOffset + 1.85}
                  width={1.45}
                  height={1.45}
                  rx={0.35}
                  fill="#FFFFFF"
                  fillOpacity={0.65}
                />
                <rect
                  x={centerOffset + 1.85}
                  y={centerOffset + 3.7}
                  width={1.45}
                  height={1.45}
                  rx={0.35}
                  fill="#FFFFFF"
                  fillOpacity={0.65}
                />
                <rect
                  x={centerOffset + 3.7}
                  y={centerOffset + 3.7}
                  width={1.45}
                  height={1.45}
                  rx={0.35}
                  fill="#FFFFFF"
                />
              </g>
            </svg>
          </div>

          {/* Subtle encoded payload bar */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated/95 px-3 py-1 shadow-xs">
            <Lock className="h-3 w-3 text-success-600 shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] text-ink-secondary truncate max-w-[230px] sm:max-w-none">
              github.com/thebiodundev/glyphqr
            </span>
          </div>
        </div>

        {/* Bottom inspector bar */}
        <div className="px-4 py-3.5 border-t border-border-subtle bg-surface-elevated flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-ink-muted mr-0.5">
              Style
            </span>
            <div className="inline-flex items-center gap-1.5" role="group" aria-label="Preview color presets">
              {stylePresets.map((preset) => {
                const isSelected = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setActivePresetId(preset.id)}
                    aria-pressed={isSelected}
                    aria-label={`${preset.label} preview theme`}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border transition-all duration-150 cursor-pointer',
                      isSelected
                        ? 'border-brand-300 bg-brand-50 text-brand-700 shadow-xs'
                        : 'border-border-subtle bg-surface-canvas text-ink-secondary hover:border-border-strong hover:text-ink-primary'
                    )}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: preset.badgeBg }}
                      aria-hidden="true"
                    />
                    <span>{preset.label}</span>
                    {isSelected && (
                      <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
            <Sparkles className="h-3 w-3 text-brand-500" aria-hidden="true" />
            <span>SVG · PNG</span>
          </div>
        </div>
      </div>
    </div>
  );
}
