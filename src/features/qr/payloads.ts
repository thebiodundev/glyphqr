import type {
  EmailFormData,
  FieldErrors,
  LocationFormData,
  PhoneFormData,
  QrEvaluationResult,
  QrFormStateMap,
  QrType,
  SmsFormData,
  TextFormData,
  UrlFormData,
  WifiFormData,
} from './types';

// Safe UTF-8 byte ceiling for Version 40 QR code at High (H) error correction
const MAX_QR_BYTE_LENGTH = 1200;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_PATTERN = /^\+?[\d\s().-]+$/;
const SCHEME_PATTERN = /^([a-zA-Z][a-zA-Z\d+\-.]*):\/\//;
const DISALLOWED_PROTOCOL_PATTERN = /^(javascript|data|vbscript|file):/i;
const DECIMAL_NUMBER_PATTERN = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;

function getUtf8ByteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

/**
 * Escapes special characters per the Wi-Fi QR Code specification:
 * backslash (\), semicolon (;), comma (,), colon (:), and double quote (").
 */
export function escapeWifiValue(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1');
}

/**
 * Normalizes a phone number into a clean tel:/SMSTO:-safe dial string.
 */
export function sanitizePhoneNumber(raw: string): string {
  const trimmed = raw.trim();
  const hasLeadingPlus = trimmed.startsWith('+');
  const digitsOnly = trimmed.replace(/\D/g, '');
  return hasLeadingPlus ? `+${digitsOnly}` : digitsOnly;
}

function validatePhoneValue(raw: string): {
  error?: string;
  sanitized: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { error: 'Phone number is required.', sanitized: '' };
  }

  if (!PHONE_ALLOWED_PATTERN.test(trimmed)) {
    return {
      error: 'Use digits and optional +, spaces, hyphens, or parentheses.',
      sanitized: '',
    };
  }

  const sanitized = sanitizePhoneNumber(trimmed);
  const digitCount = sanitized.replace(/\D/g, '').length;

  if (digitCount < 7 || digitCount > 15) {
    return {
      error: 'Enter a valid phone number between 7 and 15 digits.',
      sanitized: '',
    };
  }

  return { sanitized };
}

export function evaluateUrl(data: UrlFormData): QrEvaluationResult<UrlFormData> {
  const raw = data.url.trim();

  if (!raw) {
    return {
      isEmpty: true,
      isValid: false,
      payload: null,
      summary: null,
      errors: { url: 'Website URL is required.' },
    };
  }

  if (/\s/.test(raw)) {
    return {
      isEmpty: false,
      isValid: false,
      payload: null,
      summary: null,
      errors: { url: 'URLs cannot contain spaces.' },
    };
  }

  if (DISALLOWED_PROTOCOL_PATTERN.test(raw)) {
    return {
      isEmpty: false,
      isValid: false,
      payload: null,
      summary: null,
      errors: { url: 'Only http:// and https:// website URLs are supported.' },
    };
  }

  const schemeMatch = raw.match(SCHEME_PATTERN);
  let normalized = raw;
  let autoPrepended = false;

  if (schemeMatch) {
    const protocol = schemeMatch[1].toLowerCase();
    if (protocol !== 'http' && protocol !== 'https') {
      return {
        isEmpty: false,
        isValid: false,
        payload: null,
        summary: null,
        errors: { url: 'Only http:// and https:// website URLs are supported.' },
      };
    }
  } else {
    normalized = `https://${raw}`;
    autoPrepended = true;
  }

  try {
    const parsed = new URL(normalized);
    const hostname = parsed.hostname;
    const isValidHost =
      hostname === 'localhost' ||
      (hostname.includes('.') &&
        !hostname.startsWith('.') &&
        !hostname.endsWith('.') &&
        hostname.split('.').every((part) => part.length > 0) &&
        hostname.split('.').at(-1)!.length >= 2);

    if (!isValidHost) {
      return {
        isEmpty: false,
        isValid: false,
        payload: null,
        summary: null,
        errors: {
          url: 'Enter a valid domain name (for example, glyphqr.dev or https://example.com).',
        },
      };
    }

    if (getUtf8ByteLength(normalized) > MAX_QR_BYTE_LENGTH) {
      return {
        isEmpty: false,
        isValid: false,
        payload: null,
        summary: null,
        errors: {
          url: 'This URL is too long for reliable high-error-correction scanning.',
        },
      };
    }

    return {
      isEmpty: false,
      isValid: true,
      payload: normalized,
      summary: normalized,
      errors: {},
      normalizedHint: autoPrepended ? `Will encode as ${normalized}` : undefined,
    };
  } catch {
    return {
      isEmpty: false,
      isValid: false,
      payload: null,
      summary: null,
      errors: { url: 'Enter a valid website URL (for example, https://example.com).' },
    };
  }
}

export function evaluateText(data: TextFormData): QrEvaluationResult<TextFormData> {
  const value = data.text;
  const trimmed = value.trim();

  if (!trimmed) {
    return {
      isEmpty: true,
      isValid: false,
      payload: null,
      summary: null,
      errors: { text: 'Enter text content to generate a QR code.' },
    };
  }

  if (getUtf8ByteLength(value) > MAX_QR_BYTE_LENGTH) {
    return {
      isEmpty: false,
      isValid: false,
      payload: null,
      summary: null,
      errors: {
        text: `Text exceeds the ${MAX_QR_BYTE_LENGTH}-byte limit for high error correction.`,
      },
    };
  }

  const singleLineSummary = trimmed.replace(/\s+/g, ' ');
  return {
    isEmpty: false,
    isValid: true,
    payload: value,
    summary:
      singleLineSummary.length > 96
        ? `${singleLineSummary.slice(0, 96)}…`
        : singleLineSummary,
    errors: {},
  };
}

export function evaluateWifi(data: WifiFormData): QrEvaluationResult<WifiFormData> {
  const ssid = data.ssid.trim();
  const password = data.password;
  const errors: FieldErrors<WifiFormData> = {};

  const isEmpty = !ssid && !password;

  if (!ssid) {
    errors.ssid = 'Network name (SSID) is required.';
  } else if (getUtf8ByteLength(ssid) > 32) {
    errors.ssid = 'Wi-Fi network names (SSID) can be at most 32 bytes.';
  }

  if (data.security !== 'nopass' && !password) {
    errors.password = 'Password is required for secured Wi-Fi networks.';
  }

  if (Object.keys(errors).length > 0) {
    return {
      isEmpty,
      isValid: false,
      payload: null,
      summary: null,
      errors,
    };
  }

  const escapedSsid = escapeWifiValue(ssid);
  const parts = [`T:${data.security}`, `S:${escapedSsid}`];

  if (data.security !== 'nopass') {
    parts.push(`P:${escapeWifiValue(password)}`);
  }

  if (data.hidden) {
    parts.push('H:true');
  }

  const payload = `WIFI:${parts.join(';')};;`;
  const securityLabel = data.security === 'nopass' ? 'Open' : data.security;
  const hiddenLabel = data.hidden ? ' · Hidden' : '';

  return {
    isEmpty: false,
    isValid: true,
    payload,
    summary: `${ssid} (${securityLabel}${hiddenLabel})`,
    errors: {},
  };
}

export function evaluateEmail(
  data: EmailFormData
): QrEvaluationResult<EmailFormData> {
  const address = data.address.trim();
  const subject = data.subject.trim();
  const body = data.body.trim();

  const isEmpty = !address && !subject && !body;

  if (!address) {
    return {
      isEmpty,
      isValid: false,
      payload: null,
      summary: null,
      errors: { address: 'Email address is required.' },
    };
  }

  if (!EMAIL_PATTERN.test(address)) {
    return {
      isEmpty: false,
      isValid: false,
      payload: null,
      summary: null,
      errors: { address: 'Enter a valid email address (for example, hello@example.com).' },
    };
  }

  const queryParts: string[] = [];
  if (subject) {
    queryParts.push(`subject=${encodeURIComponent(subject)}`);
  }
  if (body) {
    queryParts.push(`body=${encodeURIComponent(body)}`);
  }

  const payload =
    queryParts.length > 0 ? `mailto:${address}?${queryParts.join('&')}` : `mailto:${address}`;

  if (getUtf8ByteLength(payload) > MAX_QR_BYTE_LENGTH) {
    return {
      isEmpty: false,
      isValid: false,
      payload: null,
      summary: null,
      errors: {
        body: 'Email content is too long for high-error-correction QR encoding.',
      },
    };
  }

  return {
    isEmpty: false,
    isValid: true,
    payload,
    summary: subject ? `${address} — ${subject}` : address,
    errors: {},
  };
}

export function evaluatePhone(
  data: PhoneFormData
): QrEvaluationResult<PhoneFormData> {
  const raw = data.phone.trim();
  if (!raw) {
    return {
      isEmpty: true,
      isValid: false,
      payload: null,
      summary: null,
      errors: { phone: 'Phone number is required.' },
    };
  }

  const { error, sanitized } = validatePhoneValue(raw);
  if (error) {
    return {
      isEmpty: false,
      isValid: false,
      payload: null,
      summary: null,
      errors: { phone: error },
    };
  }

  return {
    isEmpty: false,
    isValid: true,
    payload: `tel:${sanitized}`,
    summary: sanitized,
    errors: {},
  };
}

export function evaluateSms(data: SmsFormData): QrEvaluationResult<SmsFormData> {
  const rawPhone = data.phone.trim();
  const message = data.message.trim();
  const isEmpty = !rawPhone && !message;

  if (!rawPhone) {
    return {
      isEmpty,
      isValid: false,
      payload: null,
      summary: null,
      errors: { phone: 'Recipient phone number is required.' },
    };
  }

  const { error, sanitized } = validatePhoneValue(rawPhone);
  if (error) {
    return {
      isEmpty: false,
      isValid: false,
      payload: null,
      summary: null,
      errors: { phone: error },
    };
  }

  const payload = `SMSTO:${sanitized}:${message}`;

  if (getUtf8ByteLength(payload) > MAX_QR_BYTE_LENGTH) {
    return {
      isEmpty: false,
      isValid: false,
      payload: null,
      summary: null,
      errors: {
        message: 'SMS message is too long for high-error-correction QR encoding.',
      },
    };
  }

  return {
    isEmpty: false,
    isValid: true,
    payload,
    summary: message ? `${sanitized} — "${message}"` : sanitized,
    errors: {},
  };
}

export function evaluateLocation(
  data: LocationFormData
): QrEvaluationResult<LocationFormData> {
  const rawLat = data.latitude.trim();
  const rawLng = data.longitude.trim();
  const errors: FieldErrors<LocationFormData> = {};
  const isEmpty = !rawLat && !rawLng;

  let parsedLat: number | null = null;
  let parsedLng: number | null = null;

  if (!rawLat) {
    errors.latitude = 'Latitude is required.';
  } else if (!DECIMAL_NUMBER_PATTERN.test(rawLat)) {
    errors.latitude = 'Enter a valid decimal number (e.g. 37.7749).';
  } else {
    const value = Number(rawLat);
    if (!Number.isFinite(value) || value < -90 || value > 90) {
      errors.latitude = 'Latitude must be between -90 and 90.';
    } else {
      parsedLat = value;
    }
  }

  if (!rawLng) {
    errors.longitude = 'Longitude is required.';
  } else if (!DECIMAL_NUMBER_PATTERN.test(rawLng)) {
    errors.longitude = 'Enter a valid decimal number (e.g. -122.4194).';
  } else {
    const value = Number(rawLng);
    if (!Number.isFinite(value) || value < -180 || value > 180) {
      errors.longitude = 'Longitude must be between -180 and 180.';
    } else {
      parsedLng = value;
    }
  }

  if (Object.keys(errors).length > 0 || parsedLat === null || parsedLng === null) {
    return {
      isEmpty,
      isValid: false,
      payload: null,
      summary: null,
      errors,
    };
  }

  const payload = `geo:${parsedLat},${parsedLng}`;
  return {
    isEmpty: false,
    isValid: true,
    payload,
    summary: `${parsedLat}, ${parsedLng}`,
    errors: {},
  };
}

export function evaluateQrForm<T extends QrType>(
  type: T,
  formState: QrFormStateMap
): QrEvaluationResult<QrFormStateMap[T]> {
  switch (type) {
    case 'url':
      return evaluateUrl(formState.url) as QrEvaluationResult<QrFormStateMap[T]>;
    case 'text':
      return evaluateText(formState.text) as QrEvaluationResult<QrFormStateMap[T]>;
    case 'wifi':
      return evaluateWifi(formState.wifi) as QrEvaluationResult<QrFormStateMap[T]>;
    case 'email':
      return evaluateEmail(formState.email) as QrEvaluationResult<QrFormStateMap[T]>;
    case 'phone':
      return evaluatePhone(formState.phone) as QrEvaluationResult<QrFormStateMap[T]>;
    case 'sms':
      return evaluateSms(formState.sms) as QrEvaluationResult<QrFormStateMap[T]>;
    case 'location':
      return evaluateLocation(
        formState.location
      ) as QrEvaluationResult<QrFormStateMap[T]>;
  }
}
