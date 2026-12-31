import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileCode2,
  FileImage,
  Info,
} from 'lucide-react';
import { Badge, Button, Card, Input } from '@/components/ui';
import {
  buildDefaultFilename,
  EXPORT_FORMAT_OPTIONS,
  EXPORT_QUALITY_OPTIONS,
  formatFileSize,
  generateQrExportBlob,
  getExportDimensions,
  getExportFormatOption,
  getExportQualityOption,
  sanitizeExportFilename,
  triggerBlobDownload,
  type QrCustomizationState,
  type QrExportFormat,
  type QrExportQualityPresetId,
  type QrGenerationStatus,
  type QrTypeDefinition,
} from '@/features/qr';
import { cn } from '@/lib/cn';

export interface ExportPanelProps {
  typeDefinition: QrTypeDefinition;
  payload: string | null;
  summary: string | null;
  previewDataUrl: string | null;
  generationStatus: QrGenerationStatus;
  customization: QrCustomizationState;
}

export function ExportPanel({
  typeDefinition,
  payload,
  summary,
  previewDataUrl,
  generationStatus,
  customization,
}: ExportPanelProps) {
  const [format, setFormat] = useState<QrExportFormat>('png');
  const [quality, setQuality] = useState<QrExportQualityPresetId>('high');
  const [customFilename, setCustomFilename] = useState('');
  const [isFilenameEdited, setIsFilenameEdited] = useState(false);

  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState<{
    fileName: string;
    sizeBytes: number;
  } | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const defaultFilename = useMemo(
    () => buildDefaultFilename(typeDefinition.id, payload, summary),
    [typeDefinition.id, payload, summary]
  );

  const activeFilenameBase = isFilenameEdited ? customFilename : defaultFilename;
  const formatOption = getExportFormatOption(format);
  const qualityOption = getExportQualityOption(quality);
  const dimensions = getExportDimensions(
    format,
    quality,
    customization.frame.preset
  );

  const sanitizedBase = sanitizeExportFilename(
    activeFilenameBase,
    defaultFilename
  );
  const finalFileName = `${sanitizedBase}${formatOption.extension}`;

  // Clear transient status banners when content or export format changes
  useEffect(() => {
    setExportSuccess(null);
    setExportError(null);
  }, [payload, format, quality, customization.frame.preset]);

  useEffect(() => {
    if (!exportSuccess) return;
    const timer = window.setTimeout(() => setExportSuccess(null), 5000);
    return () => window.clearTimeout(timer);
  }, [exportSuccess]);

  const canDownload =
    Boolean(payload) &&
    generationStatus !== 'generating' &&
    generationStatus !== 'error' &&
    !isExporting;

  const handleFilenameChange = (value: string) => {
    setCustomFilename(value);
    setIsFilenameEdited(value.trim().length > 0);
  };

  const handleDownload = async () => {
    if (!payload || isExporting) return;

    setIsExporting(true);
    setExportError(null);
    setExportSuccess(null);

    try {
      const result = await generateQrExportBlob({
        payload,
        customization,
        format,
        quality,
        fileNameBase: sanitizedBase,
      });

      triggerBlobDownload(result.blob, result.fileName);

      setExportSuccess({
        fileName: result.fileName,
        sizeBytes: result.sizeBytes,
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Export failed unexpectedly. Please try again.';
      setExportError(message);
    } finally {
      setIsExporting(false);
    }
  };

  const isRaster = format !== 'svg';

  return (
    <Card
      variant="elevated"
      padding="none"
      className="overflow-hidden border-border-default/80"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border-subtle bg-surface-canvas/75">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-brand-50 text-brand-600 border border-brand-200/70">
            <Download className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.07em] text-ink-muted">
              Export Studio
            </p>
            <p className="text-sm font-semibold text-ink-primary truncate">
              Download QR Code
            </p>
          </div>
        </div>

        <Badge variant={isRaster ? 'neutral' : 'brand'} size="sm">
          {formatOption.kind} · {formatOption.label}
        </Badge>
      </div>

      <div className="p-5 space-y-5 bg-surface-elevated">
        {/* Format selector */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold uppercase tracking-[0.07em] text-ink-muted">
            Export format
          </span>
          <div
            role="radiogroup"
            aria-label="Export file format"
            className="grid grid-cols-3 gap-2"
          >
            {EXPORT_FORMAT_OPTIONS.map((option) => {
              const selected = option.id === format;
              const Icon = option.id === 'svg' ? FileCode2 : FileImage;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setFormat(option.id)}
                  className={cn(
                    'flex flex-col items-center gap-1 rounded-[var(--radius-md)] border px-2.5 py-2.5 text-center transition-all duration-150 cursor-pointer',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2',
                    selected
                      ? 'border-brand-400 bg-brand-50/80 text-brand-800 shadow-xs ring-1 ring-brand-500/15'
                      : 'border-border-subtle bg-surface-canvas/70 text-ink-secondary hover:border-border-strong hover:bg-surface-elevated hover:text-ink-primary'
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon
                      className={cn(
                        'h-3.5 w-3.5 shrink-0',
                        selected ? 'text-brand-600' : 'text-ink-muted'
                      )}
                      aria-hidden="true"
                    />
                    <span className="text-[13px] font-semibold">
                      {option.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-ink-muted">
                    {option.kind}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quality / Resolution selector (Raster only) */}
        {isRaster ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.07em] text-ink-muted">
                Resolution preset
              </span>
              <span className="font-mono text-[11px] text-ink-muted">
                {qualityOption.shortLabel}
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Export resolution quality"
              className="grid grid-cols-3 gap-2"
            >
              {EXPORT_QUALITY_OPTIONS.map((option) => {
                const selected = option.id === quality;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setQuality(option.id)}
                    className={cn(
                      'flex flex-col items-center gap-0.5 rounded-[var(--radius-md)] border px-2 py-2 text-center transition-all duration-150 cursor-pointer',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2',
                      selected
                        ? 'border-brand-400 bg-brand-50/80 text-brand-800 shadow-xs'
                        : 'border-border-subtle bg-surface-canvas/70 text-ink-secondary hover:border-border-strong hover:bg-surface-elevated hover:text-ink-primary'
                    )}
                  >
                    <span className="text-xs font-semibold leading-tight">
                      {option.label === 'High Resolution'
                        ? 'High Res'
                        : option.label === 'Print Quality'
                          ? 'Print'
                          : option.label}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {option.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-ink-muted">{qualityOption.description}</p>
          </div>
        ) : (
          <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-brand-200/70 bg-brand-50/50 px-3.5 py-2.5 text-xs text-ink-secondary">
            <Info
              className="h-4 w-4 shrink-0 text-brand-600 mt-0.5"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              SVG exports as resolution-independent vector markup ideal for
              Figma, Illustrator, and large-format print.
              {customization.logo.url
                ? ' Your uploaded logo is embedded as self-contained image data inside the SVG.'
                : ''}
            </p>
          </div>
        )}

        {format === 'jpeg' && (
          <div className="flex items-start gap-2 rounded-[var(--radius-md)] border border-border-subtle bg-surface-subtle/60 px-3 py-2 text-xs text-ink-muted">
            <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              JPEG does not support transparency and uses a solid background
              fill at 95% quality.
            </span>
          </div>
        )}

        {/* Filename editor */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-medium text-ink-primary">
              Filename
            </span>
            {isFilenameEdited && (
              <button
                type="button"
                onClick={() => {
                  setCustomFilename('');
                  setIsFilenameEdited(false);
                }}
                className="text-[11px] font-medium text-brand-600 hover:text-brand-700 cursor-pointer"
              >
                Use default
              </button>
            )}
          </div>
          <Input
            aria-label="Export filename"
            placeholder={defaultFilename}
            value={activeFilenameBase}
            onChange={(event) => handleFilenameChange(event.target.value)}
            rightElement={
              <span className="rounded-[var(--radius-xs)] bg-surface-subtle border border-border-subtle px-1.5 py-0.5 font-mono text-[11px] font-medium text-ink-secondary">
                {formatOption.extension}
              </span>
            }
          />
        </div>

        {/* Export configuration summary & miniature preview */}
        <div
          data-testid="export-summary"
          className="rounded-[var(--radius-md)] border border-border-subtle bg-surface-canvas p-3.5 flex items-center gap-3.5"
        >
          <div
            className="h-14 w-14 shrink-0 rounded-[var(--radius-sm)] border border-border-default p-1.5 flex items-center justify-center overflow-hidden shadow-xs"
            style={{ backgroundColor: customization.colors.background }}
          >
            {previewDataUrl ? (
              <img
                src={previewDataUrl}
                alt="Export configuration miniature preview"
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="font-mono text-[10px] text-ink-muted">QR</span>
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-1 text-xs">
            <p
              data-testid="export-filename-preview"
              className="font-mono font-medium text-ink-primary truncate"
              title={finalFileName}
            >
              {finalFileName}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-ink-muted">
              <span>
                Format:{' '}
                <strong className="font-medium text-ink-secondary">
                  {formatOption.label} ({formatOption.kind})
                </strong>
              </span>
              <span>
                Output:{' '}
                <strong className="font-medium text-ink-secondary">
                  {dimensions.label}
                </strong>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {customization.frame.preset !== 'none' && (
                <Badge variant="brand" size="sm">
                  Frame included
                </Badge>
              )}
              {customization.logo.url && (
                <Badge variant="neutral" size="sm">
                  Logo embedded
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Primary Download button */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!canDownload}
          isLoading={isExporting}
          onClick={handleDownload}
          leftIcon={<Download className="h-4.5 w-4.5" aria-hidden="true" />}
        >
          {isExporting
            ? `Exporting ${formatOption.label}…`
            : `Download ${formatOption.label}`}
        </Button>

        {/* Success / Error feedback */}
        {exportSuccess && (
          <div
            role="status"
            data-testid="export-success"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-success-200 bg-success-50 px-3.5 py-2.5 text-xs text-success-700"
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0 mt-0.5 text-success-600"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              Downloaded{' '}
              <span className="font-mono font-medium">
                {exportSuccess.fileName}
              </span>{' '}
              ({formatFileSize(exportSuccess.sizeBytes)}) locally.
            </p>
          </div>
        )}

        {exportError && (
          <div
            role="alert"
            data-testid="export-error"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-danger-200 bg-danger-50 px-3.5 py-2.5 text-xs text-danger-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-medium leading-relaxed">{exportError}</p>
          </div>
        )}
      </div>
    </Card>
  );
}
