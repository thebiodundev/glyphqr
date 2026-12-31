import type { QrFormStateMap, QrType, QrTypeDefinition } from './types';

export const QR_TYPES: readonly QrTypeDefinition[] = [
  {
    id: 'url',
    label: 'Website / URL',
    shortLabel: 'URL',
    description: 'Link directly to a website, product page, or portfolio.',
    emptyHint: 'Enter a website address to generate a scannable link QR code.',
  },
  {
    id: 'text',
    label: 'Plain Text',
    shortLabel: 'Text',
    description: 'Encode notes, snippets, serial numbers, or multiline text.',
    emptyHint: 'Type any text or multiline note to see your QR code appear live.',
  },
  {
    id: 'wifi',
    label: 'Wi-Fi',
    shortLabel: 'Wi-Fi',
    description: 'Let guests join a wireless network with a single scan.',
    emptyHint: 'Enter a network name (SSID) and security settings to build a Wi-Fi QR code.',
  },
  {
    id: 'email',
    label: 'Email',
    shortLabel: 'Email',
    description: 'Pre-fill recipient, subject, and message for quick outreach.',
    emptyHint: 'Add an email address to generate a ready-to-send mailto QR code.',
  },
  {
    id: 'phone',
    label: 'Phone Number',
    shortLabel: 'Phone',
    description: 'Start a phone call immediately when scanned on mobile.',
    emptyHint: 'Enter a valid phone number to generate a direct dial QR code.',
  },
  {
    id: 'sms',
    label: 'SMS',
    shortLabel: 'SMS',
    description: 'Open a text message pre-addressed with an optional message.',
    emptyHint: 'Enter a recipient phone number to create an SMS QR code.',
  },
  {
    id: 'location',
    label: 'Location',
    shortLabel: 'Location',
    description: 'Share exact GPS latitude and longitude coordinates.',
    emptyHint: 'Enter valid latitude and longitude coordinates to generate a map QR code.',
  },
] as const;

export const QR_TYPE_MAP: Record<QrType, QrTypeDefinition> = QR_TYPES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<QrType, QrTypeDefinition>
);

export function createInitialFormState(): QrFormStateMap {
  return {
    url: {
      url: '',
    },
    text: {
      text: '',
    },
    wifi: {
      ssid: '',
      password: '',
      security: 'WPA',
      hidden: false,
    },
    email: {
      address: '',
      subject: '',
      body: '',
    },
    phone: {
      phone: '',
    },
    sms: {
      phone: '',
      message: '',
    },
    location: {
      latitude: '',
      longitude: '',
    },
  };
}
