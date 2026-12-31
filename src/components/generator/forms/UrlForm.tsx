import { Globe } from 'lucide-react';
import { Input } from '@/components/ui';
import type { FieldErrors, UrlFormData } from '@/features/qr';

export interface UrlFormProps {
  data: UrlFormData;
  errors: FieldErrors<UrlFormData>;
  touched: Partial<Record<keyof UrlFormData, boolean>>;
  normalizedHint?: string;
  onChange: (next: UrlFormData) => void;
  onBlur: (field: keyof UrlFormData) => void;
}

export function UrlForm({
  data,
  errors,
  touched,
  normalizedHint,
  onChange,
  onBlur,
}: UrlFormProps) {
  const showError = Boolean((touched.url || data.url.trim()) && errors.url);

  return (
    <div className="space-y-4">
      <Input
        label="Website URL"
        type="url"
        inputMode="url"
        autoComplete="url"
        placeholder="https://example.com or glyphqr.dev"
        value={data.url}
        onChange={(event) => onChange({ url: event.target.value })}
        onBlur={() => onBlur('url')}
        leftIcon={<Globe className="h-4 w-4" aria-hidden="true" />}
        error={showError ? errors.url : undefined}
        hint={
          normalizedHint ??
          'We automatically prepend https:// when you enter a bare domain.'
        }
        required
      />
    </div>
  );
}
