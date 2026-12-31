import type { KeyboardEvent } from 'react';
import {
  FileText,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Wifi,
  type LucideIcon,
} from 'lucide-react';
import { QR_TYPES, type QrType } from '@/features/qr';
import { cn } from '@/lib/cn';

export const QR_TYPE_ICONS: Record<QrType, LucideIcon> = {
  url: Globe,
  text: FileText,
  wifi: Wifi,
  email: Mail,
  phone: Phone,
  sms: MessageSquare,
  location: MapPin,
};

export interface QrTypeSelectorProps {
  value: QrType;
  onChange: (type: QrType) => void;
}

export function QrTypeSelector({ value, onChange }: QrTypeSelectorProps) {
  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % QR_TYPES.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + QR_TYPES.length) % QR_TYPES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = QR_TYPES.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextType = QR_TYPES[nextIndex];
      onChange(nextType.id);
      const nextElement = document.getElementById(`qr-tab-${nextType.id}`);
      nextElement?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label="QR code content type"
      className="grid grid-cols-2 sm:grid-cols-4 gap-2"
    >
      {QR_TYPES.map((type, index) => {
        const Icon = QR_TYPE_ICONS[type.id];
        const isActive = type.id === value;

        return (
          <button
            key={type.id}
            id={`qr-tab-${type.id}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`qr-panel-${type.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(type.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              'group relative flex items-center gap-2.5 min-h-[44px] px-3 py-2.5 rounded-[var(--radius-md)] border text-left cursor-pointer select-none',
              'transition-all duration-150 ease-[var(--ease-snappy)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated',
              isActive
                ? 'border-brand-300 bg-brand-50/90 text-brand-800 shadow-xs ring-1 ring-brand-500/15'
                : 'border-border-subtle bg-surface-canvas/70 text-ink-secondary hover:border-border-strong hover:bg-surface-elevated hover:text-ink-primary'
            )}
          >
            <span
              className={cn(
                'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border transition-colors duration-150',
                isActive
                  ? 'bg-brand-600 text-ink-inverse border-brand-600 shadow-xs'
                  : 'bg-surface-elevated text-ink-muted border-border-subtle group-hover:text-ink-primary group-hover:border-border-default'
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>

            <span className="text-[13px] font-medium leading-tight truncate">
              {type.shortLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
