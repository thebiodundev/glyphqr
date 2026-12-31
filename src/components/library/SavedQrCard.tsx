import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  CopyPlus,
  Download,
  ExternalLink,
  Loader2,
  Pencil,
  QrCode,
  Trash2,
  X,
} from 'lucide-react';
import { QR_TYPE_ICONS, QrFrameWrapper } from '@/components/generator';
import { Badge, Button, Card, getButtonClasses, Input } from '@/components/ui';
import {
  formatShortDate,
  generateQrExportBlob,
  MAX_SAVED_QR_NAME_LENGTH,
  QR_TYPE_MAP,
  sanitizeExportFilename,
  triggerBlobDownload,
  type QrExportFormat,
  type SavedQrRecord,
} from '@/features/qr';

export interface SavedQrCardProps {
  record: SavedQrRecord;
  onRename: (id: string, nextName: string) => Promise<void>;
  onDuplicate: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const QUICK_EXPORT_FORMATS: Array<{
  format: QrExportFormat;
  label: string;
}> = [
  { format: 'png', label: 'PNG' },
  { format: 'svg', label: 'SVG' },
  { format: 'jpeg', label: 'JPEG' },
];

export function SavedQrCard({
  record,
  onRename,
  onDuplicate,
  onDelete,
}: SavedQrCardProps) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameDraft, setRenameDraft] = useState(record.name);
  const [renameError, setRenameError] = useState<string | null>(null);
  const [isSavingRename, setIsSavingRename] = useState(false);

  const [showDownloadPicker, setShowDownloadPicker] = useState(false);
  const [downloadingFormat, setDownloadingFormat] =
    useState<QrExportFormat | null>(null);
  const [downloadFeedback, setDownloadFeedback] = useState<{
    kind: 'success' | 'error';
    message: string;
  } | null>(null);

  const [isDuplicating, setIsDuplicating] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const cancelDeleteRef = useRef<HTMLButtonElement>(null);

  const typeDef = QR_TYPE_MAP[record.type];
  const TypeIcon = QR_TYPE_ICONS[record.type];

  const wasUpdated = record.updatedAt !== record.createdAt;
  const dateLabel = wasUpdated
    ? `Updated ${formatShortDate(record.updatedAt)}`
    : `Saved ${formatShortDate(record.createdAt)}`;

  useEffect(() => {
    setRenameDraft(record.name);
  }, [record.name]);

  useEffect(() => {
    if (!downloadFeedback || downloadFeedback.kind !== 'success') return;
    const timer = window.setTimeout(() => setDownloadFeedback(null), 3500);
    return () => window.clearTimeout(timer);
  }, [downloadFeedback]);

  useEffect(() => {
    if (!confirmingDelete) return;
    cancelDeleteRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isDeleting) {
        setConfirmingDelete(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [confirmingDelete, isDeleting]);

  const handleRenameSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = renameDraft.trim();
    if (!trimmed) {
      setRenameError('Name cannot be empty.');
      return;
    }

    setIsSavingRename(true);
    setRenameError(null);

    try {
      await onRename(record.id, trimmed);
      setIsRenaming(false);
    } catch (err) {
      setRenameError(
        err instanceof Error ? err.message : 'Unable to rename QR code.'
      );
    } finally {
      setIsSavingRename(false);
    }
  };

  const handleQuickDownload = async (format: QrExportFormat) => {
    if (downloadingFormat) return;

    setDownloadingFormat(format);
    setDownloadFeedback(null);

    try {
      const fileNameBase = sanitizeExportFilename(
        record.name,
        `glyphqr-${record.type}`
      );
      const result = await generateQrExportBlob({
        payload: record.payload,
        customization: record.customization,
        format,
        quality: 'high',
        fileNameBase,
      });

      triggerBlobDownload(result.blob, result.fileName);

      setDownloadFeedback({
        kind: 'success',
        message: `Downloaded ${result.fileName}`,
      });
      setShowDownloadPicker(false);
    } catch (err) {
      setDownloadFeedback({
        kind: 'error',
        message:
          err instanceof Error ? err.message : 'Failed to export QR code.',
      });
    } finally {
      setDownloadingFormat(null);
    }
  };

  const handleDuplicate = async () => {
    if (isDuplicating) return;
    setIsDuplicating(true);
    setActionError(null);
    try {
      await onDuplicate(record.id);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Could not duplicate QR code.'
      );
    } finally {
      setIsDuplicating(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    setActionError(null);
    try {
      await onDelete(record.id);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Could not delete QR code.'
      );
      setIsDeleting(false);
    }
  };

  return (
    <Card
      data-testid="saved-qr-card"
      data-qr-id={record.id}
      variant="default"
      padding="none"
      className="flex flex-col overflow-hidden transition-all duration-200 hover:border-border-strong hover:shadow-md"
    >
      {/* Thumbnail stage */}
      <div className="relative px-5 py-6 bg-surface-canvas bg-glyph-grid border-b border-border-subtle flex items-center justify-center min-h-[210px]">
        {record.thumbnailDataUrl ? (
          <div className="w-full max-w-[164px]">
            <QrFrameWrapper
              frame={record.customization.frame}
              qrBackgroundColor={record.customization.colors.background}
            >
              <img
                src={record.thumbnailDataUrl}
                alt={`Preview of ${record.name}`}
                className="w-full h-auto block rounded-[4px]"
                loading="lazy"
              />
            </QrFrameWrapper>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-ink-muted py-6">
            <QrCode className="h-10 w-10 mb-2" aria-hidden="true" />
            <span className="text-xs">Preview available in Studio</span>
          </div>
        )}

        <div className="absolute top-3 left-3">
          <Badge
            variant="outline"
            size="sm"
            icon={<TypeIcon className="h-3 w-3 text-brand-600" aria-hidden="true" />}
          >
            {typeDef.shortLabel}
          </Badge>
        </div>

        {record.customization.logo.url && (
          <div className="absolute top-3 right-3">
            <Badge variant="brand" size="sm">
              Logo
            </Badge>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {isRenaming ? (
            <form onSubmit={handleRenameSubmit} className="space-y-2">
              <Input
                aria-label="Rename saved QR code"
                inputSize="sm"
                maxLength={MAX_SAVED_QR_NAME_LENGTH}
                value={renameDraft}
                onChange={(event) => {
                  setRenameDraft(event.target.value);
                  setRenameError(null);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    setIsRenaming(false);
                    setRenameDraft(record.name);
                    setRenameError(null);
                  }
                }}
                error={renameError ?? undefined}
                autoFocus
              />
              <div className="flex items-center gap-1.5">
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  isLoading={isSavingRename}
                  leftIcon={<Check className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  Save
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={isSavingRename}
                  onClick={() => {
                    setIsRenaming(false);
                    setRenameDraft(record.name);
                    setRenameError(null);
                  }}
                  leftIcon={<X className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <h3
              data-testid="saved-qr-name"
              className="text-[15px] font-semibold tracking-[-0.015em] text-ink-primary truncate"
              title={record.name}
            >
              {record.name}
            </h3>
          )}

          <p
            className="text-xs leading-relaxed text-ink-secondary line-clamp-2 break-all"
            title={record.payload}
          >
            {record.summary}
          </p>

          <p className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted pt-0.5">
            <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{dateLabel}</span>
          </p>
        </div>

        {/* Inline quick download format picker */}
        {showDownloadPicker && (
          <div className="rounded-[var(--radius-md)] border border-border-default bg-surface-canvas p-2.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                Quick export
              </span>
              <button
                type="button"
                onClick={() => setShowDownloadPicker(false)}
                aria-label="Close download options"
                className="text-ink-muted hover:text-ink-primary cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {QUICK_EXPORT_FORMATS.map((item) => {
                const isLoading = downloadingFormat === item.format;
                return (
                  <button
                    key={item.format}
                    type="button"
                    disabled={Boolean(downloadingFormat)}
                    onClick={() => handleQuickDownload(item.format)}
                    className="inline-flex items-center justify-center gap-1 h-8 rounded-[var(--radius-sm)] border border-border-default bg-surface-elevated text-xs font-semibold text-ink-primary hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {isLoading ? (
                      <Loader2
                        className="h-3 w-3 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Download className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Download or action feedback */}
        {downloadFeedback && (
          <div
            role={downloadFeedback.kind === 'error' ? 'alert' : 'status'}
            data-testid="card-download-feedback"
            className={
              downloadFeedback.kind === 'success'
                ? 'flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-success-200 bg-success-50 px-2.5 py-1.5 text-[11px] text-success-700'
                : 'flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-danger-200 bg-danger-50 px-2.5 py-1.5 text-[11px] text-danger-700'
            }
          >
            {downloadFeedback.kind === 'success' ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span className="truncate">{downloadFeedback.message}</span>
          </div>
        )}

        {actionError && (
          <div
            role="alert"
            className="flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-danger-200 bg-danger-50 px-2.5 py-1.5 text-[11px] text-danger-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{actionError}</span>
          </div>
        )}

        {/* Explicit delete confirmation */}
        {confirmingDelete ? (
          <div
            role="alertdialog"
            aria-label={`Confirm deletion of ${record.name}`}
            data-testid="delete-confirmation"
            onKeyDown={(event) => {
              if (event.key === 'Escape' && !isDeleting) {
                setConfirmingDelete(false);
              }
            }}
            className="rounded-[var(--radius-md)] border border-danger-200 bg-danger-50/90 p-3 space-y-2.5"
          >
            <p className="text-xs font-medium text-danger-700">
              Delete &ldquo;{record.name}&rdquo;? This cannot be undone.
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="danger"
                size="sm"
                isLoading={isDeleting}
                onClick={handleConfirmDelete}
              >
                Confirm delete
              </Button>
              <Button
                ref={cancelDeleteRef}
                variant="secondary"
                size="sm"
                disabled={isDeleting}
                onClick={() => setConfirmingDelete(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="pt-3 border-t border-border-subtle space-y-2">
            {/* Primary actions: Open/Edit + Download */}
            <div className="grid grid-cols-2 gap-2">
              <Link
                to={`/generate?edit=${encodeURIComponent(record.id)}`}
                className={getButtonClasses({
                  variant: 'primary',
                  size: 'sm',
                  fullWidth: true,
                })}
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Open / Edit</span>
              </Link>

              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => setShowDownloadPicker((prev) => !prev)}
                aria-expanded={showDownloadPicker}
                leftIcon={<Download className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Download
              </Button>
            </div>

            {/* Secondary actions: Duplicate, Rename, Delete */}
            <div className="grid grid-cols-3 gap-1">
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                isLoading={isDuplicating}
                onClick={handleDuplicate}
                leftIcon={<CopyPlus className="h-3.5 w-3.5" aria-hidden="true" />}
                className="px-1.5 text-[11px] sm:text-xs gap-1"
              >
                Duplicate
              </Button>

              <Button
                variant="ghost"
                size="sm"
                fullWidth
                onClick={() => {
                  setIsRenaming(true);
                  setRenameDraft(record.name);
                  setRenameError(null);
                }}
                leftIcon={<Pencil className="h-3.5 w-3.5" aria-hidden="true" />}
                className="px-1.5 text-[11px] sm:text-xs gap-1"
              >
                Rename
              </Button>

              <Button
                variant="ghost"
                size="sm"
                fullWidth
                onClick={() => setConfirmingDelete(true)}
                leftIcon={<Trash2 className="h-3.5 w-3.5" aria-hidden="true" />}
                className="px-1.5 text-[11px] sm:text-xs gap-1 text-danger-600 hover:text-danger-700 hover:bg-danger-50"
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
