import { useEffect, useId, useState } from 'react';
import { isValidHexColor, normalizeHexColor } from '@/features/qr';
import { cn } from '@/lib/cn';

export interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}

export function ColorField({ label, value, onChange }: ColorFieldProps) {
  const inputId = useId();
  const pickerId = `${inputId}-picker`;
  const [draft, setDraft] = useState(value.toUpperCase());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDraft(value.toUpperCase());
    setError(null);
  }, [value]);

  const handleTextChange = (raw: string) => {
    const cleaned = raw.replace(/[^#0-9A-Fa-f]/g, '').slice(0, 7);
    setDraft(cleaned);

    const normalized = normalizeHexColor(cleaned);
    if (normalized && isValidHexColor(normalized)) {
      setError(null);
      onChange(normalized);
    } else if (cleaned.length > 0) {
      setError('Use a valid 6-digit hex (e.g. #4F46E5).');
    } else {
      setError('Hex color is required.');
    }
  };

  const handleBlur = () => {
    const normalized = normalizeHexColor(draft);
    if (normalized) {
      setDraft(normalized);
      setError(null);
      onChange(normalized);
    } else {
      // Revert invalid draft to last valid committed color so preview stays intact
      setDraft(value.toUpperCase());
      setError(null);
    }
  };

  const handlePickerChange = (next: string) => {
    const upper = next.toUpperCase();
    setDraft(upper);
    setError(null);
    onChange(upper);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className="text-[13px] font-medium text-ink-primary tracking-[-0.005em]"
      >
        {label}
      </label>

      <div
        className={cn(
          'flex items-center gap-2 h-10 rounded-[var(--radius-md)] border bg-surface-elevated px-2 shadow-xs transition-all duration-150',
          error
            ? 'border-danger-600/70 focus-within:border-danger-600 focus-within:ring-4 focus-within:ring-danger-600/12'
            : 'border-border-default hover:border-border-strong focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/12'
        )}
      >
        <label
          htmlFor={pickerId}
          className="relative h-6 w-6 shrink-0 rounded-[6px] border border-black/15 shadow-xs overflow-hidden cursor-pointer"
          style={{ backgroundColor: value }}
          title={`Pick ${label.toLowerCase()}`}
        >
          <input
            id={pickerId}
            type="color"
            value={value}
            onChange={(event) => handlePickerChange(event.target.value)}
            aria-label={`${label} color picker`}
            className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
          />
        </label>

        <input
          id={inputId}
          type="text"
          value={draft}
          onChange={(event) => handleTextChange(event.target.value)}
          onBlur={handleBlur}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={Boolean(error) || undefined}
          className="w-full min-w-0 bg-transparent font-mono text-xs font-medium text-ink-primary uppercase focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-[11px] font-medium text-danger-600 leading-snug">
          {error}
        </p>
      )}
    </div>
  );
}
