import type { ReactNode } from 'react';
import { Scan } from 'lucide-react';
import type { QrFrameSettings } from '@/features/qr';

export interface QrFrameWrapperProps {
  frame: QrFrameSettings;
  qrBackgroundColor: string;
  children: ReactNode;
}

export function QrFrameWrapper({
  frame,
  qrBackgroundColor,
  children,
}: QrFrameWrapperProps) {
  const labelText = frame.label.trim() || 'SCAN ME';

  if (frame.preset === 'none') {
    return (
      <div
        data-testid="qr-frame"
        data-frame-preset="none"
        className="relative w-full max-w-[288px] rounded-[var(--radius-xl)] p-3 sm:p-3.5 border border-border-subtle shadow-md transition-all duration-200"
        style={{ backgroundColor: qrBackgroundColor }}
      >
        {children}
      </div>
    );
  }

  if (frame.preset === 'scan-me') {
    return (
      <div
        data-testid="qr-frame"
        data-frame-preset="scan-me"
        className="relative w-full max-w-[296px] rounded-[var(--radius-xl)] bg-surface-elevated p-3.5 sm:p-4 border border-border-default shadow-md transition-all duration-200"
      >
        <div
          className="rounded-[var(--radius-md)] overflow-hidden"
          style={{ backgroundColor: qrBackgroundColor }}
        >
          {children}
        </div>
        <div className="mt-3 flex justify-center">
          <span
            data-testid="qr-frame-label"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-brand-500 to-brand-600 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-inverse shadow-xs max-w-full truncate"
          >
            <Scan className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{labelText}</span>
          </span>
        </div>
      </div>
    );
  }

  if (frame.preset === 'scan-to-connect') {
    return (
      <div
        data-testid="qr-frame"
        data-frame-preset="scan-to-connect"
        className="relative w-full max-w-[296px] rounded-[var(--radius-xl)] bg-surface-inverse border-2 border-surface-inverse shadow-lg overflow-hidden transition-all duration-200"
      >
        <div
          className="p-3 sm:p-3.5 rounded-b-[var(--radius-lg)]"
          style={{ backgroundColor: qrBackgroundColor }}
        >
          {children}
        </div>
        <div className="px-4 py-2.5 text-center bg-surface-inverse">
          <span
            data-testid="qr-frame-label"
            className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-inverse truncate"
          >
            {labelText}
          </span>
        </div>
      </div>
    );
  }

  if (frame.preset === 'open-link') {
    return (
      <div
        data-testid="qr-frame"
        data-frame-preset="open-link"
        className="relative w-full max-w-[296px] rounded-[var(--radius-xl)] bg-surface-elevated p-3.5 sm:p-4 border border-brand-200 shadow-md transition-all duration-200"
      >
        <div className="mb-2.5 flex justify-center">
          <span
            data-testid="qr-frame-label"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-brand-700 max-w-full truncate"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-brand-500 shrink-0"
              aria-hidden="true"
            />
            <span className="truncate">{labelText}</span>
          </span>
        </div>
        <div
          className="rounded-[var(--radius-md)] overflow-hidden border border-border-subtle"
          style={{ backgroundColor: qrBackgroundColor }}
        >
          {children}
        </div>
      </div>
    );
  }

  // 'custom' frame preset
  return (
    <div
      data-testid="qr-frame"
      data-frame-preset="custom"
      className="relative w-full max-w-[296px] rounded-[var(--radius-xl)] bg-surface-elevated p-3.5 sm:p-4 border border-border-strong/80 shadow-md transition-all duration-200"
    >
      <div
        className="rounded-[var(--radius-md)] overflow-hidden border border-border-subtle"
        style={{ backgroundColor: qrBackgroundColor }}
      >
        {children}
      </div>
      <div className="mt-3 pt-2.5 border-t border-border-subtle text-center">
        <span
          data-testid="qr-frame-label"
          className="block text-xs font-semibold tracking-[0.04em] text-ink-primary truncate"
        >
          {labelText}
        </span>
      </div>
    </div>
  );
}
