import type { CornerDotType, CornerSquareType, DotType } from 'qr-code-styling';

export type QrDotStyle = DotType;
export type QrCornerSquareStyle = 'square' | 'extra-rounded' | 'dot' | 'rounded';
export type QrCornerDotStyle = 'square' | 'dot' | 'rounded' | 'extra-rounded';

export type QrFramePresetId =
  | 'none'
  | 'scan-me'
  | 'scan-to-connect'
  | 'open-link'
  | 'custom';

export interface QrColorSettings {
  foreground: string;
  background: string;
  cornerSquare: string;
  cornerDot: string;
}

export interface QrPatternSettings {
  dotStyle: QrDotStyle;
}

export interface QrCornerSettings {
  squareStyle: QrCornerSquareStyle;
  dotStyle: QrCornerDotStyle;
}

export interface QrLogoSettings {
  url: string | null;
  fileName: string | null;
  fileSize: number | null;
  /** Ratio of QR width (0.18 - 0.36) */
  size: number;
  whiteBackground: boolean;
}

export interface QrFrameSettings {
  preset: QrFramePresetId;
  label: string;
}

export interface QrCustomizationState {
  colors: QrColorSettings;
  pattern: QrPatternSettings;
  corners: QrCornerSettings;
  logo: QrLogoSettings;
  frame: QrFrameSettings;
}

export interface ColorPreset {
  id: string;
  name: string;
  colors: QrColorSettings;
}

export interface StyleOption<T extends string> {
  id: T;
  label: string;
  description: string;
}

export interface FramePresetOption {
  id: QrFramePresetId;
  name: string;
  defaultLabel: string;
  description: string;
}

export const DEFAULT_COLORS: QrColorSettings = {
  foreground: '#0F1014',
  background: '#FFFFFF',
  cornerSquare: '#0F1014',
  cornerDot: '#0F1014',
};

export const DEFAULT_PATTERN: QrPatternSettings = {
  dotStyle: 'square',
};

export const DEFAULT_CORNERS: QrCornerSettings = {
  squareStyle: 'square',
  dotStyle: 'square',
};

export const DEFAULT_LOGO: QrLogoSettings = {
  url: null,
  fileName: null,
  fileSize: null,
  size: 0.26,
  whiteBackground: true,
};

export const DEFAULT_FRAME: QrFrameSettings = {
  preset: 'none',
  label: 'SCAN ME',
};

export function createDefaultCustomization(): QrCustomizationState {
  return {
    colors: { ...DEFAULT_COLORS },
    pattern: { ...DEFAULT_PATTERN },
    corners: { ...DEFAULT_CORNERS },
    logo: { ...DEFAULT_LOGO },
    frame: { ...DEFAULT_FRAME },
  };
}

export const COLOR_PRESETS: readonly ColorPreset[] = [
  {
    id: 'classic-black',
    name: 'Classic Black',
    colors: {
      foreground: '#0F1014',
      background: '#FFFFFF',
      cornerSquare: '#0F1014',
      cornerDot: '#0F1014',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight',
    colors: {
      foreground: '#0F172A',
      background: '#F1F5F9',
      cornerSquare: '#1E1B4B',
      cornerDot: '#4338CA',
    },
  },
  {
    id: 'royal-purple',
    name: 'Royal Purple',
    colors: {
      foreground: '#3B0764',
      background: '#FAF5FF',
      cornerSquare: '#5B21B6',
      cornerDot: '#7C3AED',
    },
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    colors: {
      foreground: '#0C4A6E',
      background: '#F0F9FF',
      cornerSquare: '#0369A1',
      cornerDot: '#0284C7',
    },
  },
  {
    id: 'emerald',
    name: 'Emerald',
    colors: {
      foreground: '#064E3B',
      background: '#ECFDF5',
      cornerSquare: '#047857',
      cornerDot: '#059669',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    colors: {
      foreground: '#7C2D12',
      background: '#FFF7ED',
      cornerSquare: '#C2410C',
      cornerDot: '#EA580C',
    },
  },
  {
    id: 'rose',
    name: 'Rose',
    colors: {
      foreground: '#881337',
      background: '#FFF1F2',
      cornerSquare: '#BE123C',
      cornerDot: '#E11D48',
    },
  },
  {
    id: 'minimal-light',
    name: 'Minimal Light',
    colors: {
      foreground: '#334155',
      background: '#FFFFFF',
      cornerSquare: '#1E293B',
      cornerDot: '#4F46E5',
    },
  },
] as const;

export const DOT_STYLE_OPTIONS: readonly StyleOption<QrDotStyle>[] = [
  { id: 'square', label: 'Square', description: 'Crisp classic grid' },
  { id: 'dots', label: 'Dots', description: 'Circular precision dots' },
  { id: 'rounded', label: 'Rounded', description: 'Softly joined modules' },
  {
    id: 'extra-rounded',
    label: 'Extra-rounded',
    description: 'Fluid pill contours',
  },
  { id: 'classy', label: 'Classy', description: 'Chiseled organic edges' },
  {
    id: 'classy-rounded',
    label: 'Classy-rounded',
    description: 'Sculpted smooth corners',
  },
] as const;

export const CORNER_SQUARE_OPTIONS: readonly StyleOption<QrCornerSquareStyle>[] = [
  { id: 'square', label: 'Square', description: 'Sharp 90° outer eye' },
  { id: 'rounded', label: 'Rounded', description: 'Subtle curved corners' },
  {
    id: 'extra-rounded',
    label: 'Extra-rounded',
    description: 'Modern soft squircle',
  },
  { id: 'dot', label: 'Circle', description: 'Circular finder ring' },
] as const;

export const CORNER_DOT_OPTIONS: readonly StyleOption<QrCornerDotStyle>[] = [
  { id: 'square', label: 'Square', description: 'Crisp square center' },
  { id: 'rounded', label: 'Rounded', description: 'Softened center eye' },
  {
    id: 'extra-rounded',
    label: 'Extra-rounded',
    description: 'Rounded pill pupil',
  },
  { id: 'dot', label: 'Dot', description: 'Circular center eye' },
] as const;

export const FRAME_PRESETS: readonly FramePresetOption[] = [
  {
    id: 'none',
    name: 'No Frame',
    defaultLabel: '',
    description: 'Clean standalone QR card',
  },
  {
    id: 'scan-me',
    name: 'Scan Me',
    defaultLabel: 'SCAN ME',
    description: 'Bottom accent pill banner',
  },
  {
    id: 'scan-to-connect',
    name: 'Scan to Connect',
    defaultLabel: 'SCAN TO CONNECT',
    description: 'Framed card with bottom bar',
  },
  {
    id: 'open-link',
    name: 'Open Link',
    defaultLabel: 'OPEN LINK',
    description: 'Top eyebrow badge + subtle border',
  },
  {
    id: 'custom',
    name: 'Custom Label',
    defaultLabel: 'SCAN WITH CAMERA',
    description: 'Elevated frame with custom caption',
  },
] as const;

export const MAX_LOGO_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB
export const ALLOWED_LOGO_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
] as const;
export const LOGO_SIZE_MIN = 0.18;
export const LOGO_SIZE_MAX = 0.36;
export const MAX_FRAME_LABEL_LENGTH = 32;

const FULL_HEX_PATTERN = /^#[0-9A-Fa-f]{6}$/;

export function isValidHexColor(value: string): boolean {
  return FULL_HEX_PATTERN.test(value.trim());
}

export function normalizeHexColor(value: string): string | null {
  const trimmed = value.trim();
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
  if (/^#[0-9A-Fa-f]{3}$/.test(withHash)) {
    const [, r, g, b] = withHash;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  if (FULL_HEX_PATTERN.test(withHash)) {
    return withHash.toUpperCase();
  }
  return null;
}

function hexToRgb(hex: string): [number, number, number] {
  const normalized = normalizeHexColor(hex) ?? '#000000';
  const r = parseInt(normalized.slice(1, 3), 16);
  const g = parseInt(normalized.slice(3, 5), 16);
  const b = parseInt(normalized.slice(5, 7), 16);
  return [r, g, b];
}

export function getRelativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const sRgb = channel / 255;
    return sRgb <= 0.03928
      ? sRgb / 12.92
      : Math.pow((sRgb + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(colorA: string, colorB: string): number {
  const lumA = getRelativeLuminance(colorA);
  const lumB = getRelativeLuminance(colorB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

export interface ScannabilityAssessment {
  contrastRatio: number;
  cornerContrastRatio: number;
  level: 'excellent' | 'good' | 'caution';
  warnings: string[];
}

export function assessScannability(
  customization: QrCustomizationState
): ScannabilityAssessment {
  const { colors, pattern, logo } = customization;
  const fgContrast = getContrastRatio(colors.foreground, colors.background);
  const cornerSqContrast = getContrastRatio(
    colors.cornerSquare,
    colors.background
  );
  const cornerDotContrast = getContrastRatio(
    colors.cornerDot,
    colors.background
  );
  const minCornerContrast = Math.min(cornerSqContrast, cornerDotContrast);

  const fgLum = getRelativeLuminance(colors.foreground);
  const bgLum = getRelativeLuminance(colors.background);

  const warnings: string[] = [];

  if (fgContrast < 4.5) {
    warnings.push(
      `Low foreground/background contrast (${fgContrast.toFixed(1)}:1). Aim for at least 4.5:1 for reliable scanning.`
    );
  } else if (minCornerContrast < 3.5) {
    warnings.push(
      `Finder corner contrast is low (${minCornerContrast.toFixed(1)}:1). Darken corner colors so cameras detect alignment markers quickly.`
    );
  }

  if (fgLum > bgLum + 0.05) {
    warnings.push(
      'Foreground is lighter than the background. Some older QR scanners require dark modules on a light background.'
    );
  }

  if (logo.url && logo.size > 0.3) {
    warnings.push(
      'Larger logos cover more QR modules. Test scanning on multiple devices before sharing or printing.'
    );
  } else if (
    logo.url &&
    (pattern.dotStyle === 'dots' || pattern.dotStyle === 'classy')
  ) {
    warnings.push(
      'Combining stylized dot patterns with a center logo can reduce scan speed in low light. Verify with a camera scan.'
    );
  }

  const level: ScannabilityAssessment['level'] =
    fgContrast < 4.5 || minCornerContrast < 3.5 || fgLum > bgLum + 0.05
      ? 'caution'
      : warnings.length > 0
        ? 'good'
        : 'excellent';

  return {
    contrastRatio: fgContrast,
    cornerContrastRatio: minCornerContrast,
    level,
    warnings,
  };
}

export function validateLogoFile(file: File): string | null {
  const mime = file.type.toLowerCase();
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const allowedExts = ['png', 'jpg', 'jpeg', 'webp'];

  const isAllowedType =
    (ALLOWED_LOGO_MIME_TYPES as readonly string[]).includes(mime) ||
    (mime === '' && allowedExts.includes(ext));

  if (!isAllowedType) {
    return 'Unsupported file format. Please upload a PNG, JPG, JPEG, or WebP image.';
  }

  if (file.size > MAX_LOGO_SIZE_BYTES) {
    return 'Logo file exceeds the 2 MB size limit. Please choose a smaller image.';
  }

  if (file.size === 0) {
    return 'The selected image file appears to be empty.';
  }

  return null;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function colorsEqual(a: QrColorSettings, b: QrColorSettings): boolean {
  return (
    a.foreground.toUpperCase() === b.foreground.toUpperCase() &&
    a.background.toUpperCase() === b.background.toUpperCase() &&
    a.cornerSquare.toUpperCase() === b.cornerSquare.toUpperCase() &&
    a.cornerDot.toUpperCase() === b.cornerDot.toUpperCase()
  );
}

/**
 * Composes an uploaded logo onto a clean local rounded-white plate so
 * "White logo background" works reliably on tinted or dark QR backgrounds.
 */
export async function composeLogoWithWhitePlate(sourceUrl: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => {
      try {
        const canvasSize = 256;
        const padding = 24;
        const cornerRadius = 32;

        const canvas = document.createElement('canvas');
        canvas.width = canvasSize;
        canvas.height = canvasSize;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          resolve(sourceUrl);
          return;
        }

        // Rounded white backing plate
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(cornerRadius, 0);
        ctx.lineTo(canvasSize - cornerRadius, 0);
        ctx.quadraticCurveTo(canvasSize, 0, canvasSize, cornerRadius);
        ctx.lineTo(canvasSize, canvasSize - cornerRadius);
        ctx.quadraticCurveTo(
          canvasSize,
          canvasSize,
          canvasSize - cornerRadius,
          canvasSize
        );
        ctx.lineTo(cornerRadius, canvasSize);
        ctx.quadraticCurveTo(0, canvasSize, 0, canvasSize - cornerRadius);
        ctx.lineTo(0, cornerRadius);
        ctx.quadraticCurveTo(0, 0, cornerRadius, 0);
        ctx.closePath();
        ctx.fill();

        // Scale logo preserving aspect ratio inside padded square
        const innerSize = canvasSize - padding * 2;
        const scale = Math.min(innerSize / img.naturalWidth, innerSize / img.naturalHeight);
        const drawWidth = img.naturalWidth * scale;
        const drawHeight = img.naturalHeight * scale;
        const drawX = (canvasSize - drawWidth) / 2;
        const drawY = (canvasSize - drawHeight) / 2;

        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
        resolve(canvas.toDataURL('image/png'));
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error('Could not decode uploaded logo image.'));
    img.src = sourceUrl;
  });
}

export type QrEngineCornerSquareType = CornerSquareType;
export type QrEngineCornerDotType = CornerDotType;
