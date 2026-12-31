import { Phone } from 'lucide-react';
import { Input, Textarea } from '@/components/ui';
import type { FieldErrors, SmsFormData } from '@/features/qr';

export interface SmsFormProps {
  data: SmsFormData;
  errors: FieldErrors<SmsFormData>;
  touched: Partial<Record<keyof SmsFormData, boolean>>;
  onChange: (next: SmsFormData) => void;
  onBlur: (field: keyof SmsFormData) => void;
}

export function SmsForm({
  data,
  errors,
  touched,
  onChange,
  onBlur,
}: SmsFormProps) {
  const showPhoneError = Boolean(
    (touched.phone || data.phone.trim()) && errors.phone
  );
  const showMessageError = Boolean(
    (touched.message || data.message.trim()) && errors.message
  );

  return (
    <div className="space-y-4">
      <Input
        label="Recipient phone number"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+1 (415) 555-0199"
        value={data.phone}
        onChange={(event) => onChange({ ...data, phone: event.target.value })}
        onBlur={() => onBlur('phone')}
        leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
        error={showPhoneError ? errors.phone : undefined}
        required
      />

      <Textarea
        label="Message (optional)"
        rows={4}
        placeholder="Hello! Reaching out from your QR code."
        value={data.message}
        onChange={(event) =>
          onChange({ ...data, message: event.target.value })
        }
        onBlur={() => onBlur('message')}
        error={showMessageError ? errors.message : undefined}
        hint="Formatted using the standard SMSTO: QR payload for iOS and Android."
      />
    </div>
  );
}
