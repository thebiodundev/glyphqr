import { Textarea } from '@/components/ui';
import type { FieldErrors, TextFormData } from '@/features/qr';

export interface TextFormProps {
  data: TextFormData;
  errors: FieldErrors<TextFormData>;
  touched: Partial<Record<keyof TextFormData, boolean>>;
  onChange: (next: TextFormData) => void;
  onBlur: (field: keyof TextFormData) => void;
}

export function TextForm({
  data,
  errors,
  touched,
  onChange,
  onBlur,
}: TextFormProps) {
  const showError = Boolean((touched.text || data.text.length > 0) && errors.text);
  const charCount = data.text.length;

  return (
    <div className="space-y-4">
      <Textarea
        label="Text content"
        rows={5}
        placeholder="Write plain text, instructions, event details, or multiline notes..."
        value={data.text}
        onChange={(event) => onChange({ text: event.target.value })}
        onBlur={() => onBlur('text')}
        error={showError ? errors.text : undefined}
        hint={
          charCount > 0
            ? `${charCount} character${charCount === 1 ? '' : 's'} · Multiline text supported.`
            : 'Supports multiple lines and UTF-8 characters.'
        }
        required
      />
    </div>
  );
}
