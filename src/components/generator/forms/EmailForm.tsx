import { Mail } from 'lucide-react';
import { Input, Textarea } from '@/components/ui';
import type { EmailFormData, FieldErrors } from '@/features/qr';

export interface EmailFormProps {
  data: EmailFormData;
  errors: FieldErrors<EmailFormData>;
  touched: Partial<Record<keyof EmailFormData, boolean>>;
  onChange: (next: EmailFormData) => void;
  onBlur: (field: keyof EmailFormData) => void;
}

export function EmailForm({
  data,
  errors,
  touched,
  onChange,
  onBlur,
}: EmailFormProps) {
  const showAddressError = Boolean(
    (touched.address || data.address.trim()) && errors.address
  );
  const showBodyError = Boolean((touched.body || data.body.trim()) && errors.body);

  return (
    <div className="space-y-4">
      <Input
        label="Recipient email address"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="hello@example.com"
        value={data.address}
        onChange={(event) =>
          onChange({ ...data, address: event.target.value })
        }
        onBlur={() => onBlur('address')}
        leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
        error={showAddressError ? errors.address : undefined}
        required
      />

      <Input
        label="Subject (optional)"
        placeholder="Inquiry from QR code"
        value={data.subject}
        onChange={(event) =>
          onChange({ ...data, subject: event.target.value })
        }
        onBlur={() => onBlur('subject')}
      />

      <Textarea
        label="Message (optional)"
        rows={4}
        placeholder="Hi there, I scanned your QR code and wanted to connect..."
        value={data.body}
        onChange={(event) => onChange({ ...data, body: event.target.value })}
        onBlur={() => onBlur('body')}
        error={showBodyError ? errors.body : undefined}
        hint="Subject and message are URL-encoded into a standard mailto: link."
      />
    </div>
  );
}
