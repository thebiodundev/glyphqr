import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Loader2,
  QrCode,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';
import type { QrGenerationStatus, QrTypeDefinition } from '@/features/qr';
import { QR_TYPE_ICONS } from './QrTypeSelector';

export interface QrPreviewPanelProps {
  typeDefinition: QrTypeDefinition;
  payload: string | null;
  summary: string | null;
  isEmpty: boolean;
  hasValidationError: boolean;
  dataUrl: string | null;
  status: QrGenerationStatus;
  generationError: string | null;
  onRegenerate: () => void;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const succeeded = document.execCommand('copy');
    document.body.removeChild(textarea);
    return succeeded;
  } catch {
    return false;
  }
}

export function QrPreviewPanel({
  typeDefinition,
  payload,
  summary,
  isEmpty,
  hasValidationError,
  dataUrl,
  status,
  generationError,
  onRegenerate,
}: QrPreviewPanelProps) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const TypeIcon = QR_TYPE_ICONS[typeDefinition.id];

  useEffect(() => {
    setCopied(false);
    setCopyFailed(false);
  }, [payload]);

  useEffect(() => {
    if (!copied && !copyFailed) return;
    const timer = window.setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [copied, copyFailed]);

  const handleCopy = async () => {
    if (!payload) return;
    const ok = await copyTextToClipboard(payload);
    if (ok) {
      setCopied(true);
      setCopyFailed(false);
    } else {
      setCopyFailed(true);
      setCopied(false);
    }
  };

  const renderStatusBadge = () => {
    if (status === 'error') {
      return (
        <Badge variant="danger" size="sm" dot>
          Error
        </Badge>
      );
    }
    if (status === 'generating') {
      return (
        <Badge variant="brand" size="sm" dot>
          Generating…
        </Badge>
      );
    }
    if (status === 'ready' && dataUrl) {
      return (
        <Badge variant="success" size="sm" dot>
          Ready · ECC-H
        </Badge>
      );
    }
    if (hasValidationError && !isEmpty) {
      return (
        <Badge variant="warning" size="sm" dot>
          Check fields
        </Badge>
      );
    }
    return (
      <Badge variant="neutral" size="sm" dot>
        Awaiting input
      </Badge>
    );
  };

  const canAct = Boolean(payload) && status !== 'generating';

  return (
    <Card
      variant="elevated"
      padding="none"
      className="overflow-hidden border-border-default/80 lg:sticky lg:top-24"
    >
      {/* Top preview header */}
      <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border-subtle bg-surface-canvas/75">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-brand-50 text-brand-600 border border-brand-200/70">
            <TypeIcon className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.07em] text-ink-muted">
              Live Preview
            </p>
            <p className="text-sm font-semibold text-ink-primary truncate">
              {typeDefinition.label}
            </p>
          </div>
        </div>

        <div aria-live="polite">{renderStatusBadge()}</div>
      </div>

      {/* Centerpiece QR artboard */}
      <div className="relative px-6 py-8 sm:px-8 sm:py-10 bg-surface-canvas bg-glyph-grid flex flex-col items-center justify-center min-h-[320px] sm:min-h-[350px]">
        {status === 'error' ? (
          <div
            role="alert"
            className="w-full max-w-[290px] rounded-[var(--radius-xl)] border border-danger-200 bg-surface-elevated p-6 text-center shadow-sm"
          >
            <span className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-danger-50 text-danger-600 border border-danger-200">
              <AlertCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold text-ink-primary">
              Could not generate QR code
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
              {generationError ??
                'Please check your content length or formatting and try again.'}
            </p>
            <div className="mt-4">
              <Button
                variant="secondary"
                size="sm"
                onClick={onRegenerate}
                leftIcon={<RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Try again
              </Button>
            </div>
          </div>
        ) : dataUrl && (status === 'ready' || status === 'generating') ? (
          <div className="relative w-full max-w-[276px] rounded-[var(--radius-xl)] bg-white p-3.5 sm:p-4 border border-border-subtle shadow-md">
            <img
              src={dataUrl}
              alt={`Generated ${typeDefinition.label} QR code`}
              width={512}
              height={512}
              className={
                status === 'generating'
                  ? 'w-full h-auto block rounded-[var(--radius-sm)] opacity-60 transition-opacity duration-150'
                  : 'w-full h-auto block rounded-[var(--radius-sm)] opacity-100 transition-opacity duration-150'
              }
            />
            {status === 'generating' && (
              <div className="absolute inset-0 flex items-center justify-center rounded-[var(--radius-xl)] bg-white/40 backdrop-blur-[1px]">
                <Loader2
                  className="h-6 w-6 animate-spin text-brand-600"
                  aria-hidden="true"
                />
              </div>
            )}
          </div>
        ) : status === 'generating' ? (
          <div className="flex flex-col items-center justify-center text-center py-10">
            <Loader2
              className="h-7 w-7 animate-spin text-brand-600 mb-3"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-ink-primary">
              Generating QR code…
            </p>
          </div>
        ) : (
          <div className="w-full max-w-[280px] rounded-[var(--radius-xl)] border border-dashed border-border-strong/90 bg-surface-elevated/90 p-7 text-center shadow-xs">
            <div className="mx-auto mb-3.5 inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-surface-subtle text-ink-muted border border-border-subtle">
              <QrCode className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-ink-primary">
              {hasValidationError && !isEmpty
                ? 'Almost ready'
                : 'Your QR code will appear here'}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              {hasValidationError && !isEmpty
                ? 'Fix the highlighted input fields to render a valid scannable QR code.'
                : typeDefinition.emptyHint}
            </p>
          </div>
        )}
      </div>

      {/* Content summary, payload & actions */}
      <div className="p-5 border-t border-border-subtle bg-surface-elevated space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-ink-muted">
              Encoded content
            </span>
            {payload && (
              <span className="font-mono text-[11px] text-ink-muted">
                {payload.length} char{payload.length === 1 ? '' : 's'}
              </span>
            )}
          </div>

          {payload ? (
            <div className="rounded-[var(--radius-md)] border border-border-subtle bg-surface-canvas px-3 py-2.5 space-y-1">
              {summary && summary !== payload && (
                <p className="text-xs font-medium text-ink-primary truncate">
                  {summary}
                </p>
              )}
              <p
                data-testid="qr-payload"
                className="font-mono text-xs text-ink-secondary whitespace-pre-wrap break-all line-clamp-3"
              >
                {payload}
              </p>
            </div>
          ) : (
            <div className="rounded-[var(--radius-md)] border border-border-subtle bg-surface-subtle/50 px-3 py-2.5">
              <p className="text-xs text-ink-muted">
                No valid content encoded yet.
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Button
            variant="primary"
            size="md"
            fullWidth
            disabled={!canAct}
            onClick={handleCopy}
            leftIcon={
              copied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )
            }
          >
            {copied
              ? 'Copied'
              : copyFailed
                ? 'Copy failed'
                : 'Copy content'}
          </Button>

          <Button
            variant="secondary"
            size="md"
            fullWidth
            disabled={!canAct}
            onClick={onRegenerate}
            leftIcon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}
          >
            Regenerate
          </Button>
        </div>

        <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2 text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-600 shrink-0" aria-hidden="true" />
            <span>100% browser-local generation</span>
          </span>
          <span className="font-mono">ECC Level H</span>
        </div>
      </div>
    </Card>
  );
}
