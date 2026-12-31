import { MapPin } from 'lucide-react';
import { Input } from '@/components/ui';
import type { FieldErrors, LocationFormData } from '@/features/qr';

export interface LocationFormProps {
  data: LocationFormData;
  errors: FieldErrors<LocationFormData>;
  touched: Partial<Record<keyof LocationFormData, boolean>>;
  onChange: (next: LocationFormData) => void;
  onBlur: (field: keyof LocationFormData) => void;
}

export function LocationForm({
  data,
  errors,
  touched,
  onChange,
  onBlur,
}: LocationFormProps) {
  const showLatError = Boolean(
    (touched.latitude || data.latitude.trim()) && errors.latitude
  );
  const showLngError = Boolean(
    (touched.longitude || data.longitude.trim()) && errors.longitude
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Latitude"
          type="text"
          inputMode="decimal"
          placeholder="37.7749"
          value={data.latitude}
          onChange={(event) =>
            onChange({ ...data, latitude: event.target.value })
          }
          onBlur={() => onBlur('latitude')}
          leftIcon={<MapPin className="h-4 w-4" aria-hidden="true" />}
          error={showLatError ? errors.latitude : undefined}
          hint="Range: -90 to 90"
          required
        />

        <Input
          label="Longitude"
          type="text"
          inputMode="decimal"
          placeholder="-122.4194"
          value={data.longitude}
          onChange={(event) =>
            onChange({ ...data, longitude: event.target.value })
          }
          onBlur={() => onBlur('longitude')}
          leftIcon={<MapPin className="h-4 w-4" aria-hidden="true" />}
          error={showLngError ? errors.longitude : undefined}
          hint="Range: -180 to 180"
          required
        />
      </div>

      <p className="text-xs leading-relaxed text-ink-muted">
        Uses decimal degrees to build a universal <code className="text-ink-secondary">geo:lat,lng</code> map payload.
      </p>
    </div>
  );
}
