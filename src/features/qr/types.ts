export type QrType =
  | 'url'
  | 'text'
  | 'wifi'
  | 'email'
  | 'phone'
  | 'sms'
  | 'location';

export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';

export interface UrlFormData {
  url: string;
}

export interface TextFormData {
  text: string;
}

export interface WifiFormData {
  ssid: string;
  password: string;
  security: WifiSecurity;
  hidden: boolean;
}

export interface EmailFormData {
  address: string;
  subject: string;
  body: string;
}

export interface PhoneFormData {
  phone: string;
}

export interface SmsFormData {
  phone: string;
  message: string;
}

export interface LocationFormData {
  latitude: string;
  longitude: string;
}

export interface QrFormStateMap {
  url: UrlFormData;
  text: TextFormData;
  wifi: WifiFormData;
  email: EmailFormData;
  phone: PhoneFormData;
  sms: SmsFormData;
  location: LocationFormData;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export interface QrEvaluationResult<T> {
  isEmpty: boolean;
  isValid: boolean;
  payload: string | null;
  summary: string | null;
  errors: FieldErrors<T>;
  normalizedHint?: string;
}

export interface QrTypeDefinition {
  id: QrType;
  label: string;
  shortLabel: string;
  description: string;
  emptyHint: string;
}
