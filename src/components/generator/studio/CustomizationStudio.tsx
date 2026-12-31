import { useState, type KeyboardEvent } from 'react';
import {
  Frame,
  Grid2x2,
  Image,
  Palette,
  RotateCcw,
  Scan,
  SlidersHorizontal,
  type LucideIcon,
} from 'lucide-react';
import { Button, Card } from '@/components/ui';
import {
  colorsEqual,
  DEFAULT_COLORS,
  DEFAULT_CORNERS,
  DEFAULT_FRAME,
  DEFAULT_PATTERN,
  type QrColorSettings,
  type QrCornerSettings,
  type QrCustomizationState,
  type QrFrameSettings,
  type QrLogoSettings,
  type QrPatternSettings,
} from '@/features/qr';
import { cn } from '@/lib/cn';
import { ColorsPanel } from './ColorsPanel';
import { CornersPanel } from './CornersPanel';
import { FramesPanel } from './FramesPanel';
import { LogoPanel } from './LogoPanel';
import { PatternsPanel } from './PatternsPanel';

export type StudioTabId = 'colors' | 'patterns' | 'corners' | 'logo' | 'frames';

interface StudioTab {
  id: StudioTabId;
  label: string;
  icon: LucideIcon;
}

const STUDIO_TABS: readonly StudioTab[] = [
  { id: 'colors', label: 'Colors', icon: Palette },
  { id: 'patterns', label: 'Patterns', icon: Grid2x2 },
  { id: 'corners', label: 'Corners', icon: Scan },
  { id: 'logo', label: 'Logo', icon: Image },
  { id: 'frames', label: 'Frames', icon: Frame },
] as const;

export interface CustomizationStudioProps {
  customization: QrCustomizationState;
  onChangeColors: (next: QrColorSettings) => void;
  onResetColors: () => void;
  onChangePattern: (next: QrPatternSettings) => void;
  onResetPattern: () => void;
  onChangeCorners: (next: QrCornerSettings) => void;
  onResetCorners: () => void;
  onUploadLogo: (file: File) => void;
  onUpdateLogo: (patch: Partial<QrLogoSettings>) => void;
  onRemoveLogo: () => void;
  onChangeFrame: (next: QrFrameSettings) => void;
  onResetFrame: () => void;
  onResetAll: () => void;
}

export function CustomizationStudio({
  customization,
  onChangeColors,
  onResetColors,
  onChangePattern,
  onResetPattern,
  onChangeCorners,
  onResetCorners,
  onUploadLogo,
  onUpdateLogo,
  onRemoveLogo,
  onChangeFrame,
  onResetFrame,
  onResetAll,
}: CustomizationStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTabId>('colors');

  const isColorsCustomized = !colorsEqual(customization.colors, DEFAULT_COLORS);
  const isPatternCustomized =
    customization.pattern.dotStyle !== DEFAULT_PATTERN.dotStyle;
  const isCornersCustomized =
    customization.corners.squareStyle !== DEFAULT_CORNERS.squareStyle ||
    customization.corners.dotStyle !== DEFAULT_CORNERS.dotStyle;
  const isLogoCustomized = Boolean(customization.logo.url);
  const isFrameCustomized =
    customization.frame.preset !== DEFAULT_FRAME.preset;

  const hasAnyCustomization =
    isColorsCustomized ||
    isPatternCustomized ||
    isCornersCustomized ||
    isLogoCustomized ||
    isFrameCustomized;

  const customizedMap: Record<StudioTabId, boolean> = {
    colors: isColorsCustomized,
    patterns: isPatternCustomized,
    corners: isCornersCustomized,
    logo: isLogoCustomized,
    frames: isFrameCustomized,
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % STUDIO_TABS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + STUDIO_TABS.length) % STUDIO_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = STUDIO_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = STUDIO_TABS[nextIndex];
      setActiveTab(nextTab.id);
      document.getElementById(`studio-tab-${nextTab.id}`)?.focus();
    }
  };

  return (
    <Card variant="default" padding="md">
      {/* Studio header */}
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-subtle">
        <div className="flex items-start gap-3 min-w-0">
          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-brand-50 text-brand-600 border border-brand-200/70">
            <SlidersHorizontal className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-semibold tracking-[-0.015em] text-ink-primary">
              3. Customize design
            </h2>
            <p className="mt-0.5 text-[13px] text-ink-secondary">
              Style colors, dot patterns, finder eyes, center logos, and frames
              in real time.
            </p>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          disabled={!hasAnyCustomization}
          onClick={onResetAll}
          leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          Reset all
        </Button>
      </div>

      {/* Studio 5-section navigation tabs */}
      <div
        role="tablist"
        aria-label="QR design customization sections"
        className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-1.5 rounded-[var(--radius-md)] bg-surface-subtle/80 p-1 border border-border-subtle"
      >
        {STUDIO_TABS.map((tab, index) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const isModified = customizedMap[tab.id];

          return (
            <button
              key={tab.id}
              id={`studio-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`studio-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={cn(
                'relative flex items-center justify-center gap-1.5 min-h-[38px] px-2.5 py-2 rounded-[var(--radius-sm)] text-[13px] font-medium transition-all duration-150 cursor-pointer select-none',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40',
                isActive
                  ? 'bg-surface-elevated text-ink-primary shadow-xs border border-border-subtle'
                  : 'text-ink-secondary hover:text-ink-primary border border-transparent'
              )}
            >
              <Icon
                className={cn(
                  'h-3.5 w-3.5 shrink-0',
                  isActive ? 'text-brand-600' : 'text-ink-muted'
                )}
                aria-hidden="true"
              />
              <span>{tab.label}</span>
              {isModified && (
                <span
                  className="h-1.5 w-1.5 rounded-full bg-brand-500 shrink-0"
                  aria-label={`${tab.label} customized`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Studio panel */}
      <div
        id={`studio-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`studio-tab-${activeTab}`}
        className="mt-5"
      >
        {activeTab === 'colors' && (
          <ColorsPanel
            colors={customization.colors}
            onChange={onChangeColors}
            onReset={onResetColors}
          />
        )}
        {activeTab === 'patterns' && (
          <PatternsPanel
            pattern={customization.pattern}
            onChange={onChangePattern}
            onReset={onResetPattern}
          />
        )}
        {activeTab === 'corners' && (
          <CornersPanel
            corners={customization.corners}
            colors={customization.colors}
            onChangeCorners={onChangeCorners}
            onChangeColors={onChangeColors}
            onResetCorners={onResetCorners}
          />
        )}
        {activeTab === 'logo' && (
          <LogoPanel
            logo={customization.logo}
            onUploadFile={onUploadLogo}
            onUpdateLogo={onUpdateLogo}
            onRemoveLogo={onRemoveLogo}
          />
        )}
        {activeTab === 'frames' && (
          <FramesPanel
            frame={customization.frame}
            onChange={onChangeFrame}
            onReset={onResetFrame}
          />
        )}
      </div>
    </Card>
  );
}
