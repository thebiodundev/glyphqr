import { Phone } from 'lucide-react';
import { Input } from '@/components/ui';
import type { FieldErrors, PhoneFormData } from '@/features/qr';

export interface PhoneFormProps {
  data: PhoneFormData;
  errors: FieldErrors<PhoneFormData>;
  touched: Partial<Record<keyof PhoneFormData, boolean>>;
  onChange: (next: PhoneFormData) => void;
  onBlur: (field: keyof PhoneFormData) => void;
}

export function PhoneForm({
  data,
  errors,
  touched,
  onChange,
  onBlur,
}: PhoneFormProps) {
  const showError = Boolean((touched.phone || data.phone.trim()) && errors.phone);

  return (
    <div className="space-y-4">
      <Input
        label="Phone number"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+1 (415) 555-0199"
        value={data.phone}
        onChange={(event) => onChange({ phone: event.target.value })}
        onBlur={() => onBlur('phone')}
        leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
        error={showError ? errors.phone : undefined}
        hint="Include a country code (e.g. +1) for reliable international dialing."
        required
      />
    </div>
  );
}
