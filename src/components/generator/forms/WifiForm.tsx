import { useId, useState } from 'react';
import { Eye, EyeOff, Lock, Wifi } from 'lucide-react';
import { Input } from '@/components/ui';
import type { FieldErrors, WifiFormData, WifiSecurity } from '@/features/qr';
import { cn } from '@/lib/cn';

const securityOptions: Array<{ value: WifiSecurity; label: string }> = [
  { value: 'WPA', label: 'WPA / WPA2' },
  { value: 'WEP', label: 'WEP' },
  { value: 'nopass', label: 'None' },
];

export interface WifiFormProps {
  data: WifiFormData;
  errors: FieldErrors<WifiFormData>;
  touched: Partial<Record<keyof WifiFormData, boolean>>;
  onChange: (next: WifiFormData) => void;
  onBlur: (field: keyof WifiFormData) => void;
}

export function WifiForm({
  data,
  errors,
  touched,
  onChange,
  onBlur,
}: WifiFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const hiddenSwitchId = useId();
  const isOpenNetwork = data.security === 'nopass';

  const showSsidError = Boolean((touched.ssid || data.ssid.trim()) && errors.ssid);
  const showPasswordError = Boolean(
    !isOpenNetwork && (touched.password || data.password.length > 0) && errors.password
  );

  const handleSecurityChange = (security: WifiSecurity) => {
    onChange({
      ...data,
      security,
      password: security === 'nopass' ? '' : data.password,
    });
  };

  return (
    <div className="space-y-5">
      <Input
        label="Network name (SSID)"
        placeholder="Studio Guest Wi-Fi"
        autoComplete="off"
        value={data.ssid}
        onChange={(event) => onChange({ ...data, ssid: event.target.value })}
        onBlur={() => onBlur('ssid')}
        leftIcon={<Wifi className="h-4 w-4" aria-hidden="true" />}
        error={showSsidError ? errors.ssid : undefined}
        hint="Special characters like ; , : &quot; and \\ are escaped automatically."
        required
      />

      <div className="space-y-2">
        <span className="block text-[13px] font-medium text-ink-primary tracking-[-0.005em]">
          Security type
        </span>
        <div
          role="radiogroup"
          aria-label="Wi-Fi security type"
          className="grid grid-cols-3 gap-2"
        >
          {securityOptions.map((option) => {
            const selected = data.security === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => handleSecurityChange(option.value)}
                className={cn(
                  'h-10 px-3 rounded-[var(--radius-md)] border text-[13px] font-medium transition-all duration-150 cursor-pointer',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2',
                  selected
                    ? 'border-brand-300 bg-brand-50 text-brand-700 shadow-xs'
                    : 'border-border-default bg-surface-elevated text-ink-secondary hover:border-border-strong hover:text-ink-primary'
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <Input
        label="Password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="new-password"
        placeholder={isOpenNetwork ? 'Not required for open networks' : 'Enter network password'}
        value={data.password}
        disabled={isOpenNetwork}
        onChange={(event) => onChange({ ...data, password: event.target.value })}
        onBlur={() => onBlur('password')}
        leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
        rightElement={
          !isOpenNetwork ? (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-xs)] text-ink-muted hover:text-ink-primary hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          ) : undefined
        }
        error={showPasswordError ? errors.password : undefined}
        hint={
          isOpenNetwork
            ? 'Open networks do not require a password.'
            : 'Processed locally in your browser and never transmitted.'
        }
        required={!isOpenNetwork}
      />

      <div className="flex items-center justify-between gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface-canvas px-4 py-3">
        <div className="min-w-0">
          <label
            htmlFor={hiddenSwitchId}
            className="block text-[13px] font-medium text-ink-primary cursor-pointer"
          >
            Hidden network
          </label>
          <p className="text-xs text-ink-muted mt-0.5">
            Enable if this SSID is not broadcast publicly.
          </p>
        </div>

        <button
          id={hiddenSwitchId}
          type="button"
          role="switch"
          aria-checked={data.hidden}
          onClick={() => onChange({ ...data, hidden: !data.hidden })}
          className={cn(
            'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-150 cursor-pointer',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2',
            data.hidden
              ? 'bg-brand-600 border-brand-600'
              : 'bg-surface-muted border-border-default'
          )}
        >
          <span
            className={cn(
              'inline-block h-4.5 w-4.5 rounded-full bg-surface-elevated shadow-xs transition-transform duration-150',
              data.hidden ? 'translate-x-5.5' : 'translate-x-0.5'
            )}
          />
        </button>
      </div>
    </div>
  );
}
