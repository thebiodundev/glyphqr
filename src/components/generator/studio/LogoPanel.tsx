import { useId, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { Button } from '@/components/ui';
import {
  formatFileSize,
  LOGO_SIZE_MAX,
  LOGO_SIZE_MIN,
  validateLogoFile,
  type QrLogoSettings,
} from '@/features/qr';
import { cn } from '@/lib/cn';

export interface LogoPanelProps {
  logo: QrLogoSettings;
  onUploadFile: (file: File) => void;
  onUpdateLogo: (patch: Partial<QrLogoSettings>) => void;
  onRemoveLogo: () => void;
}

export function LogoPanel({
  logo,
  onUploadFile,
  onUpdateLogo,
  onRemoveLogo,
}: LogoPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sizeSliderId = useId();
  const whiteBgSwitchId = useId();

  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleCandidateFile = (file: File | undefined) => {
    if (!file) return;
    const validationError = validateLogoFile(file);
    if (validationError) {
      setUploadError(validationError);
      return;
    }
    setUploadError(null);
    onUploadFile(file);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    handleCandidateFile(file);
    // Reset input value so selecting the same file again triggers onChange
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleCandidateFile(event.dataTransfer.files?.[0]);
  };

  const handleRemove = () => {
    setUploadError(null);
    onRemoveLogo();
  };

  const sizePercent = Math.round(logo.size * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.07em] text-ink-muted">
          Center logo
        </span>
        {logo.url && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            leftIcon={<Trash2 className="h-3.5 w-3.5" aria-hidden="true" />}
            className="text-danger-600 hover:text-danger-700 hover:bg-danger-50"
          >
            Remove logo
          </Button>
        )}
      </div>

      {/* Upload dropzone or active logo card */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
        onChange={handleInputChange}
        aria-label="Upload QR center logo"
        className="sr-only"
      />

      {!logo.url ? (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            'rounded-[var(--radius-lg)] border border-dashed p-6 text-center transition-all duration-150',
            isDragging
              ? 'border-brand-500 bg-brand-50/70'
              : 'border-border-strong bg-surface-canvas/70 hover:border-brand-300 hover:bg-surface-canvas'
          )}
        >
          <span className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-surface-elevated border border-border-default text-brand-600 shadow-xs">
            <Upload className="h-4.5 w-4.5" aria-hidden="true" />
          </span>

          <p className="text-sm font-medium text-ink-primary">
            Upload a brand mark or icon
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            PNG, JPG, JPEG, or WebP · Max 2 MB
          </p>

          <div className="mt-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              Choose image
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Uploaded preview card */}
          <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-surface-canvas p-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={cn(
                  'h-12 w-12 shrink-0 rounded-[var(--radius-sm)] border border-border-default p-1.5 flex items-center justify-center overflow-hidden',
                  logo.whiteBackground ? 'bg-white shadow-xs' : 'bg-surface-subtle'
                )}
              >
                <img
                  src={logo.url}
                  alt="Uploaded QR logo preview"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-ink-primary truncate">
                  {logo.fileName ?? 'Uploaded logo'}
                </p>
                <p className="text-xs text-ink-muted">
                  {logo.fileSize !== null
                    ? formatFileSize(logo.fileSize)
                    : 'Local image'}
                </p>
              </div>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              Replace
            </Button>
          </div>

          {/* Logo size slider */}
          <div className="space-y-2 rounded-[var(--radius-md)] border border-border-subtle bg-surface-elevated p-3.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={sizeSliderId}
                className="text-[13px] font-medium text-ink-primary"
              >
                Logo size
              </label>
              <span className="font-mono text-xs font-medium text-brand-700 bg-brand-50 border border-brand-200/70 rounded-full px-2 py-0.5">
                {sizePercent}%
              </span>
            </div>

            <input
              id={sizeSliderId}
              type="range"
              min={Math.round(LOGO_SIZE_MIN * 100)}
              max={Math.round(LOGO_SIZE_MAX * 100)}
              step={1}
              value={sizePercent}
              onChange={(event) =>
                onUpdateLogo({ size: Number(event.target.value) / 100 })
              }
              className="w-full accent-brand-600 cursor-pointer"
            />

            <div className="flex items-center justify-between text-[11px] text-ink-muted">
              <span>Compact ({Math.round(LOGO_SIZE_MIN * 100)}%)</span>
              <span>Recommended: 22–28%</span>
              <span>Max safe ({Math.round(LOGO_SIZE_MAX * 100)}%)</span>
            </div>
          </div>

          {/* White logo background switch */}
          <div className="flex items-center justify-between gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface-canvas px-4 py-3">
            <div className="min-w-0">
              <label
                htmlFor={whiteBgSwitchId}
                className="block text-[13px] font-medium text-ink-primary cursor-pointer"
              >
                White logo background
              </label>
              <p className="text-xs text-ink-muted mt-0.5">
                Adds a clean white backing plate behind transparent logos.
              </p>
            </div>

            <button
              id={whiteBgSwitchId}
              type="button"
              role="switch"
              aria-checked={logo.whiteBackground}
              onClick={() =>
                onUpdateLogo({ whiteBackground: !logo.whiteBackground })
              }
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-150 cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2',
                logo.whiteBackground
                  ? 'bg-brand-600 border-brand-600'
                  : 'bg-surface-muted border-border-default'
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-surface-elevated shadow-xs transition-transform duration-150',
                  logo.whiteBackground ? 'translate-x-5.5' : 'translate-x-0.5'
                )}
              />
            </button>
          </div>
        </div>
      )}

      {uploadError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-danger-200 bg-danger-50 px-3.5 py-2.5 text-xs text-danger-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-medium leading-relaxed">{uploadError}</p>
        </div>
      )}

      {/* Privacy & scannability notice */}
      <div className="rounded-[var(--radius-md)] border border-border-subtle bg-surface-subtle/60 px-3.5 py-2.5 space-y-1.5 text-xs text-ink-secondary">
        <p className="flex items-center gap-2 font-medium text-ink-primary">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-600 shrink-0" aria-hidden="true" />
          <span>Processed 100% locally in your browser</span>
        </p>
        <p className="flex items-start gap-2 text-ink-muted leading-relaxed">
          <AlertTriangle className="h-3.5 w-3.5 text-warning-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Logos and aggressive styling can affect scan reliability. High error
            correction (Level H) is kept enabled automatically.
          </span>
        </p>
      </div>
    </div>
  );
}
