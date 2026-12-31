import { createInitialFormState, QR_TYPE_MAP } from './config';
import {
  CORNER_DOT_OPTIONS,
  CORNER_SQUARE_OPTIONS,
  DEFAULT_COLORS,
  DEFAULT_CORNERS,
  DEFAULT_FRAME,
  DEFAULT_LOGO,
  DEFAULT_PATTERN,
  DOT_STYLE_OPTIONS,
  FRAME_PRESETS,
  LOGO_SIZE_MAX,
  LOGO_SIZE_MIN,
  MAX_FRAME_LABEL_LENGTH,
  normalizeHexColor,
  type QrCornerDotStyle,
  type QrCornerSquareStyle,
  type QrCustomizationState,
  type QrDotStyle,
  type QrFramePresetId,
} from './customization';
import type { QrFormStateMap, QrType, WifiSecurity } from './types';

export const SAVED_QR_DB_NAME = 'glyphqr-library-db';
export const SAVED_QR_DB_VERSION = 1;
export const SAVED_QR_STORE_NAME = 'saved_qr_codes';
export const MAX_SAVED_QR_NAME_LENGTH = 80;

export type LibrarySortOption = 'newest' | 'oldest' | 'updated' | 'name';

export interface SavedQrRecord<T extends QrType = QrType> {
  id: string;
  schemaVersion: 1;
  name: string;
  type: T;
  formData: QrFormStateMap[T];
  payload: string;
  summary: string;
  customization: QrCustomizationState;
  thumbnailDataUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SaveQrInput<T extends QrType = QrType> {
  name: string;
  type: T;
  formData: QrFormStateMap[T];
  payload: string;
  summary: string;
  customization: QrCustomizationState;
  thumbnailDataUrl: string | null;
}

export interface ListSavedQrResult {
  items: SavedQrRecord[];
  skippedCorruptedCount: number;
}

const VALID_QR_TYPES = new Set<string>(Object.keys(QR_TYPE_MAP));
const VALID_DOT_STYLES = new Set<string>(DOT_STYLE_OPTIONS.map((o) => o.id));
const VALID_CORNER_SQUARES = new Set<string>(
  CORNER_SQUARE_OPTIONS.map((o) => o.id)
);
const VALID_CORNER_DOTS = new Set<string>(
  CORNER_DOT_OPTIONS.map((o) => o.id)
);
const VALID_FRAME_PRESETS = new Set<string>(FRAME_PRESETS.map((o) => o.id));
const VALID_WIFI_SECURITIES = new Set<WifiSecurity>(['WPA', 'WEP', 'nopass']);

function generateUniqueId(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }
  return `qr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function isIndexedDbAvailable(): boolean {
  try {
    return (
      typeof window !== 'undefined' &&
      'indexedDB' in window &&
      window.indexedDB !== null
    );
  } catch {
    return false;
  }
}

export function formatStorageError(err: unknown): string {
  if (err instanceof DOMException) {
    if (err.name === 'QuotaExceededError' || err.code === 22) {
      return 'Browser storage quota is full. Delete older saved QR codes or use a smaller logo image.';
    }
    if (err.name === 'SecurityError' || err.name === 'InvalidStateError') {
      return 'Local browser storage is unavailable in this browsing mode. Saved QR codes require IndexedDB access.';
    }
  }
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return 'Could not access local browser storage. Please try again.';
}

async function persistLogoUrl(url: string | null): Promise<string | null> {
  if (!url) return null;
  if (url.startsWith('data:')) return url;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Could not read the uploaded logo for local saving.');
  }
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to serialize logo image for local storage.'));
      }
    };
    reader.onerror = () =>
      reject(new Error('Failed to serialize logo image for local storage.'));
    reader.readAsDataURL(blob);
  });
}

/**
 * Downscales a high-resolution preview PNG data URL to a compact 256x256
 * thumbnail before storing in IndexedDB, keeping library storage lean
 * while staying crisp on retina displays.
 */
async function compressThumbnailDataUrl(
  dataUrl: string | null
): Promise<string | null> {
  if (!dataUrl || !dataUrl.startsWith('data:image/')) return null;

  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => {
      try {
        const targetSize = 256;
        if (img.naturalWidth <= targetSize && img.naturalHeight <= targetSize) {
          resolve(dataUrl);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = targetSize;
        canvas.height = targetSize;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, targetSize, targetSize);
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

async function prepareCustomizationForStorage(
  customization: QrCustomizationState
): Promise<QrCustomizationState> {
  const persistentLogoUrl = await persistLogoUrl(customization.logo.url);

  return {
    colors: { ...customization.colors },
    pattern: { ...customization.pattern },
    corners: { ...customization.corners },
    logo: {
      ...customization.logo,
      url: persistentLogoUrl,
    },
    frame: {
      ...customization.frame,
      label: customization.frame.label.slice(0, MAX_FRAME_LABEL_LENGTH),
    },
  };
}

function openLibraryDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!isIndexedDbAvailable()) {
      reject(
        new Error(
          'Local browser storage (IndexedDB) is unavailable in this environment.'
        )
      );
      return;
    }

    let request: IDBOpenDBRequest;
    try {
      request = window.indexedDB.open(SAVED_QR_DB_NAME, SAVED_QR_DB_VERSION);
    } catch (err) {
      reject(new Error(formatStorageError(err)));
      return;
    }

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(SAVED_QR_STORE_NAME)) {
        const store = db.createObjectStore(SAVED_QR_STORE_NAME, {
          keyPath: 'id',
        });
        store.createIndex('createdAt', 'createdAt', { unique: false });
        store.createIndex('updatedAt', 'updatedAt', { unique: false });
        store.createIndex('type', 'type', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(new Error(formatStorageError(request.error)));
    request.onblocked = () =>
      reject(
        new Error(
          'Local library storage is temporarily blocked by another open tab.'
        )
      );
  });
}

function isRecordObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function sanitizeIsoTimestamp(value: unknown, fallback: string): string {
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    if (!Number.isNaN(parsed)) {
      return new Date(parsed).toISOString();
    }
  }
  return fallback;
}

function sanitizeFormData<T extends QrType>(
  type: T,
  rawForm: unknown,
  payload: string
): QrFormStateMap[T] {
  const defaults = createInitialFormState();
  const obj = isRecordObject(rawForm) ? rawForm : {};

  switch (type) {
    case 'url':
      return {
        url: sanitizeString(obj.url, payload),
      } as QrFormStateMap[T];
    case 'text':
      return {
        text: sanitizeString(obj.text, payload),
      } as QrFormStateMap[T];
    case 'wifi': {
      const rawSec = sanitizeString(obj.security, 'WPA') as WifiSecurity;
      return {
        ssid: sanitizeString(obj.ssid, ''),
        password: sanitizeString(obj.password, ''),
        security: VALID_WIFI_SECURITIES.has(rawSec) ? rawSec : 'WPA',
        hidden: typeof obj.hidden === 'boolean' ? obj.hidden : false,
      } as QrFormStateMap[T];
    }
    case 'email':
      return {
        address: sanitizeString(obj.address, ''),
        subject: sanitizeString(obj.subject, ''),
        body: sanitizeString(obj.body, ''),
      } as QrFormStateMap[T];
    case 'phone':
      return {
        phone: sanitizeString(obj.phone, payload.replace(/^tel:/i, '')),
      } as QrFormStateMap[T];
    case 'sms':
      return {
        phone: sanitizeString(obj.phone, ''),
        message: sanitizeString(obj.message, ''),
      } as QrFormStateMap[T];
    case 'location':
      return {
        latitude: sanitizeString(obj.latitude, ''),
        longitude: sanitizeString(obj.longitude, ''),
      } as QrFormStateMap[T];
    default:
      return defaults[type];
  }
}

function sanitizeCustomization(raw: unknown): QrCustomizationState {
  const obj = isRecordObject(raw) ? raw : {};
  const rawColors = isRecordObject(obj.colors) ? obj.colors : {};
  const rawPattern = isRecordObject(obj.pattern) ? obj.pattern : {};
  const rawCorners = isRecordObject(obj.corners) ? obj.corners : {};
  const rawLogo = isRecordObject(obj.logo) ? obj.logo : {};
  const rawFrame = isRecordObject(obj.frame) ? obj.frame : {};

  const foreground =
    normalizeHexColor(sanitizeString(rawColors.foreground)) ??
    DEFAULT_COLORS.foreground;
  const background =
    normalizeHexColor(sanitizeString(rawColors.background)) ??
    DEFAULT_COLORS.background;
  const cornerSquare =
    normalizeHexColor(sanitizeString(rawColors.cornerSquare)) ?? foreground;
  const cornerDot =
    normalizeHexColor(sanitizeString(rawColors.cornerDot)) ?? foreground;

  const rawDotStyle = sanitizeString(rawPattern.dotStyle);
  const dotStyle: QrDotStyle = VALID_DOT_STYLES.has(rawDotStyle)
    ? (rawDotStyle as QrDotStyle)
    : DEFAULT_PATTERN.dotStyle;

  const rawSquareStyle = sanitizeString(rawCorners.squareStyle);
  const squareStyle: QrCornerSquareStyle = VALID_CORNER_SQUARES.has(
    rawSquareStyle
  )
    ? (rawSquareStyle as QrCornerSquareStyle)
    : DEFAULT_CORNERS.squareStyle;

  const rawCornerDotStyle = sanitizeString(rawCorners.dotStyle);
  const cornerDotStyle: QrCornerDotStyle = VALID_CORNER_DOTS.has(
    rawCornerDotStyle
  )
    ? (rawCornerDotStyle as QrCornerDotStyle)
    : DEFAULT_CORNERS.dotStyle;

  // Only keep persisted data: URLs (discard stale ephemeral blob: URLs safely)
  const rawLogoUrl =
    typeof rawLogo.url === 'string' && rawLogo.url.startsWith('data:image/')
      ? rawLogo.url
      : null;

  const rawLogoSize =
    typeof rawLogo.size === 'number' && Number.isFinite(rawLogo.size)
      ? Math.min(LOGO_SIZE_MAX, Math.max(LOGO_SIZE_MIN, rawLogo.size))
      : DEFAULT_LOGO.size;

  const rawFramePreset = sanitizeString(rawFrame.preset);
  const framePreset: QrFramePresetId = VALID_FRAME_PRESETS.has(rawFramePreset)
    ? (rawFramePreset as QrFramePresetId)
    : DEFAULT_FRAME.preset;

  return {
    colors: {
      foreground,
      background,
      cornerSquare,
      cornerDot,
    },
    pattern: {
      dotStyle,
    },
    corners: {
      squareStyle,
      dotStyle: cornerDotStyle,
    },
    logo: {
      url: rawLogoUrl,
      fileName:
        rawLogoUrl && typeof rawLogo.fileName === 'string'
          ? rawLogo.fileName
          : null,
      fileSize:
        rawLogoUrl &&
        typeof rawLogo.fileSize === 'number' &&
        Number.isFinite(rawLogo.fileSize)
          ? rawLogo.fileSize
          : null,
      size: rawLogoSize,
      whiteBackground:
        typeof rawLogo.whiteBackground === 'boolean'
          ? rawLogo.whiteBackground
          : DEFAULT_LOGO.whiteBackground,
    },
    frame: {
      preset: framePreset,
      label: sanitizeString(rawFrame.label, DEFAULT_FRAME.label).slice(
        0,
        MAX_FRAME_LABEL_LENGTH
      ),
    },
  };
}

/**
 * Validates and normalizes a raw IndexedDB record with backward-compatible defaults.
 * Returns null if the record is fundamentally corrupted (missing id, invalid type, or empty payload).
 */
export function sanitizeSavedQrRecord(raw: unknown): SavedQrRecord | null {
  if (!isRecordObject(raw)) return null;

  const id = typeof raw.id === 'string' ? raw.id.trim() : '';
  const type = typeof raw.type === 'string' ? raw.type : '';
  const payload = typeof raw.payload === 'string' ? raw.payload : '';

  if (!id || !VALID_QR_TYPES.has(type) || !payload.trim()) {
    return null;
  }

  const validType = type as QrType;
  const nowIso = new Date().toISOString();
  const createdAt = sanitizeIsoTimestamp(raw.createdAt, nowIso);
  const updatedAt = sanitizeIsoTimestamp(raw.updatedAt, createdAt);

  const rawName = typeof raw.name === 'string' ? raw.name.trim() : '';
  const fallbackName = `${QR_TYPE_MAP[validType].shortLabel} QR Code`;
  const name = (rawName || fallbackName).slice(0, MAX_SAVED_QR_NAME_LENGTH);

  const summary =
    typeof raw.summary === 'string' && raw.summary.trim()
      ? raw.summary.trim()
      : payload.slice(0, 96);

  const thumbnailDataUrl =
    typeof raw.thumbnailDataUrl === 'string' &&
    raw.thumbnailDataUrl.startsWith('data:image/')
      ? raw.thumbnailDataUrl
      : null;

  return {
    id,
    schemaVersion: 1,
    name,
    type: validType,
    formData: sanitizeFormData(validType, raw.formData, payload),
    payload,
    summary,
    customization: sanitizeCustomization(raw.customization),
    thumbnailDataUrl,
    createdAt,
    updatedAt,
  };
}

export function buildSuggestedQrName(
  type: QrType,
  payload: string | null,
  summary: string | null
): string {
  const typeLabel = QR_TYPE_MAP[type].shortLabel;
  if (!payload) return `Untitled ${typeLabel} QR`;

  if (type === 'url') {
    try {
      const parsed = new URL(payload);
      const host = parsed.hostname.replace(/^www\./, '');
      return `${host} Link`.slice(0, MAX_SAVED_QR_NAME_LENGTH);
    } catch {
      return 'Website Link';
    }
  }

  if (type === 'wifi') {
    const ssid = summary?.split(' (')[0]?.trim();
    return ssid ? `${ssid} Wi-Fi`.slice(0, MAX_SAVED_QR_NAME_LENGTH) : 'Wi-Fi Network';
  }

  if (type === 'email') {
    const address = payload.replace(/^mailto:/i, '').split('?')[0];
    return address ? `Email · ${address}`.slice(0, MAX_SAVED_QR_NAME_LENGTH) : 'Email QR';
  }

  if (type === 'phone') {
    return `Call · ${summary ?? payload.replace(/^tel:/i, '')}`.slice(
      0,
      MAX_SAVED_QR_NAME_LENGTH
    );
  }

  if (type === 'sms') {
    const recipient = payload.replace(/^SMSTO:/i, '').split(':')[0];
    return recipient ? `SMS · ${recipient}`.slice(0, MAX_SAVED_QR_NAME_LENGTH) : 'SMS QR';
  }

  if (type === 'location') {
    return `Location · ${summary ?? payload.replace(/^geo:/i, '')}`.slice(
      0,
      MAX_SAVED_QR_NAME_LENGTH
    );
  }

  const snippet = (summary ?? payload).trim().replace(/\s+/g, ' ');
  return snippet.length > 36 ? `${snippet.slice(0, 36)}…` : snippet;
}

export async function listSavedQrCodes(): Promise<ListSavedQrResult> {
  const db = await openLibraryDb();

  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(SAVED_QR_STORE_NAME, 'readonly');
      const store = tx.objectStore(SAVED_QR_STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => {
        const rawItems = Array.isArray(request.result) ? request.result : [];
        const items: SavedQrRecord[] = [];
        let skippedCorruptedCount = 0;

        for (const raw of rawItems) {
          const valid = sanitizeSavedQrRecord(raw);
          if (valid) {
            items.push(valid);
          } else {
            skippedCorruptedCount += 1;
          }
        }

        items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        resolve({ items, skippedCorruptedCount });
      };

      request.onerror = () =>
        reject(new Error(formatStorageError(request.error)));
      tx.oncomplete = () => db.close();
      tx.onerror = () => {
        db.close();
        reject(new Error(formatStorageError(tx.error)));
      };
    } catch (err) {
      db.close();
      reject(new Error(formatStorageError(err)));
    }
  });
}

export async function getSavedQrCode(id: string): Promise<SavedQrRecord | null> {
  if (!id.trim()) return null;
  const db = await openLibraryDb();

  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(SAVED_QR_STORE_NAME, 'readonly');
      const store = tx.objectStore(SAVED_QR_STORE_NAME);
      const request = store.get(id);

      request.onsuccess = () => {
        resolve(sanitizeSavedQrRecord(request.result));
      };
      request.onerror = () =>
        reject(new Error(formatStorageError(request.error)));
      tx.oncomplete = () => db.close();
      tx.onerror = () => {
        db.close();
        reject(new Error(formatStorageError(tx.error)));
      };
    } catch (err) {
      db.close();
      reject(new Error(formatStorageError(err)));
    }
  });
}

async function putRecord(record: SavedQrRecord): Promise<SavedQrRecord> {
  const db = await openLibraryDb();

  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(SAVED_QR_STORE_NAME, 'readwrite');
      const store = tx.objectStore(SAVED_QR_STORE_NAME);
      const request = store.put(record);

      request.onerror = () =>
        reject(new Error(formatStorageError(request.error)));
      tx.oncomplete = () => {
        db.close();
        resolve(record);
      };
      tx.onerror = () => {
        db.close();
        reject(new Error(formatStorageError(tx.error)));
      };
      tx.onabort = () => {
        db.close();
        reject(new Error(formatStorageError(tx.error)));
      };
    } catch (err) {
      db.close();
      reject(new Error(formatStorageError(err)));
    }
  });
}

export async function saveNewQrCode<T extends QrType>(
  input: SaveQrInput<T>
): Promise<SavedQrRecord<T>> {
  const nowIso = new Date().toISOString();
  const cleanName =
    input.name.trim().slice(0, MAX_SAVED_QR_NAME_LENGTH) ||
    buildSuggestedQrName(input.type, input.payload, input.summary);

  const [persistedCustomization, compactThumbnail] = await Promise.all([
    prepareCustomizationForStorage(input.customization),
    compressThumbnailDataUrl(input.thumbnailDataUrl),
  ]);

  const record: SavedQrRecord<T> = {
    id: generateUniqueId(),
    schemaVersion: 1,
    name: cleanName,
    type: input.type,
    formData: { ...input.formData },
    payload: input.payload,
    summary: input.summary,
    customization: persistedCustomization,
    thumbnailDataUrl: compactThumbnail,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  await putRecord(record);
  return record;
}

export async function updateSavedQrCode<T extends QrType>(
  id: string,
  input: SaveQrInput<T>
): Promise<SavedQrRecord<T>> {
  const existing = await getSavedQrCode(id);
  const nowIso = new Date().toISOString();

  const cleanName =
    input.name.trim().slice(0, MAX_SAVED_QR_NAME_LENGTH) ||
    existing?.name ||
    buildSuggestedQrName(input.type, input.payload, input.summary);

  const [persistedCustomization, compactThumbnail] = await Promise.all([
    prepareCustomizationForStorage(input.customization),
    compressThumbnailDataUrl(input.thumbnailDataUrl),
  ]);

  const updated: SavedQrRecord<T> = {
    id,
    schemaVersion: 1,
    name: cleanName,
    type: input.type,
    formData: { ...input.formData },
    payload: input.payload,
    summary: input.summary,
    customization: persistedCustomization,
    thumbnailDataUrl: compactThumbnail,
    createdAt: existing?.createdAt ?? nowIso,
    updatedAt: nowIso,
  };

  await putRecord(updated);
  return updated;
}

export async function renameSavedQrCode(
  id: string,
  nextName: string
): Promise<SavedQrRecord> {
  const existing = await getSavedQrCode(id);
  if (!existing) {
    throw new Error('This saved QR code could not be found.');
  }

  const trimmed = nextName.trim().slice(0, MAX_SAVED_QR_NAME_LENGTH);
  if (!trimmed) {
    throw new Error('Please enter a name for this QR code.');
  }

  const updated: SavedQrRecord = {
    ...existing,
    name: trimmed,
    updatedAt: new Date().toISOString(),
  };

  return putRecord(updated);
}

export async function duplicateSavedQrCode(id: string): Promise<SavedQrRecord> {
  const existing = await getSavedQrCode(id);
  if (!existing) {
    throw new Error('Could not find the saved QR code to duplicate.');
  }

  const nowIso = new Date().toISOString();
  const baseCopyName = existing.name.endsWith('(Copy)')
    ? existing.name
    : `${existing.name} (Copy)`;

  const duplicated: SavedQrRecord = {
    ...existing,
    id: generateUniqueId(),
    name: baseCopyName.slice(0, MAX_SAVED_QR_NAME_LENGTH),
    formData: { ...existing.formData },
    customization: {
      colors: { ...existing.customization.colors },
      pattern: { ...existing.customization.pattern },
      corners: { ...existing.customization.corners },
      logo: { ...existing.customization.logo },
      frame: { ...existing.customization.frame },
    },
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  return putRecord(duplicated);
}

export async function deleteSavedQrCode(id: string): Promise<void> {
  const db = await openLibraryDb();

  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(SAVED_QR_STORE_NAME, 'readwrite');
      const store = tx.objectStore(SAVED_QR_STORE_NAME);
      const request = store.delete(id);

      request.onerror = () =>
        reject(new Error(formatStorageError(request.error)));
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(new Error(formatStorageError(tx.error)));
      };
    } catch (err) {
      db.close();
      reject(new Error(formatStorageError(err)));
    }
  });
}

export function filterAndSortSavedQrs(
  items: readonly SavedQrRecord[],
  options: {
    query: string;
    typeFilter: 'all' | QrType;
    sortBy: LibrarySortOption;
  }
): SavedQrRecord[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (options.typeFilter !== 'all' && item.type !== options.typeFilter) {
      return false;
    }

    if (!normalizedQuery) return true;

    const typeLabel = QR_TYPE_MAP[item.type].label.toLowerCase();
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.summary.toLowerCase().includes(normalizedQuery) ||
      item.payload.toLowerCase().includes(normalizedQuery) ||
      typeLabel.includes(normalizedQuery)
    );
  });

  const sorted = [...filtered];
  switch (options.sortBy) {
    case 'newest':
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
    case 'oldest':
      sorted.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      break;
    case 'updated':
      sorted.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      break;
    case 'name':
      sorted.sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
      );
      break;
  }

  return sorted;
}

export function formatShortDate(iso: string): string {
  const timestamp = Date.parse(iso);
  if (Number.isNaN(timestamp)) return 'Saved locally';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(timestamp));
}
