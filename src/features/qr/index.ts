export { createInitialFormState, QR_TYPE_MAP, QR_TYPES } from './config';
export {
  escapeWifiValue,
  evaluateEmail,
  evaluateLocation,
  evaluatePhone,
  evaluateQrForm,
  evaluateSms,
  evaluateText,
  evaluateUrl,
  evaluateWifi,
  sanitizePhoneNumber,
} from './payloads';
export { useQrGenerator } from './useQrGenerator';
export type { QrGenerationStatus, UseQrGeneratorResult } from './useQrGenerator';
export type {
  EmailFormData,
  FieldErrors,
  LocationFormData,
  PhoneFormData,
  QrEvaluationResult,
  QrFormStateMap,
  QrType,
  QrTypeDefinition,
  SmsFormData,
  TextFormData,
  UrlFormData,
  WifiFormData,
  WifiSecurity,
} from './types';
