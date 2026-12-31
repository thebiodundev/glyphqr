/**
 * GlyphQR Design System Tokens
 *
 * Typed source of truth mirroring the Tailwind v4 @theme tokens in src/styles/index.css.
 * Enables consistent programmatic access across components, docs, and future QR canvas themes.
 */

export const brand = {
  name: 'GlyphQR',
  tagline: 'Create. Customize. Connect.',
  repository: 'glyphqr',
  githubUrl: 'https://github.com/thebiodundev/glyphqr',
  licenseUrl: 'https://github.com/thebiodundev/glyphqr/blob/main/LICENSE',
  issuesUrl: 'https://github.com/thebiodundev/glyphqr/issues',
  license: 'MIT',
} as const;

export const colors = {
  brand: {
    50: '#eef0ff',
    100: '#e0e3ff',
    200: '#c6ccff',
    300: '#a2acff',
    400: '#7b85ff',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
    950: '#1e1b4b',
  },
  accent: {
    violet: '#7c3aed',
  },
  surface: {
    canvas: '#fafafb',
    elevated: '#ffffff',
    subtle: '#f4f4f6',
    muted: '#ececf0',
    inverse: '#0f1014',
  },
  ink: {
    primary: '#0f1014',
    secondary: '#525566',
    muted: '#7e8294',
    subtle: '#9ca0b0',
    inverse: '#ffffff',
  },
  border: {
    subtle: '#e6e7ec',
    default: '#d8dae3',
    strong: '#c2c5d1',
  },
  semantic: {
    success: '#059669',
    warning: '#d97706',
    danger: '#dc2626',
    info: '#2563eb',
  },
} as const;

export const typography = {
  fontFamily: {
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
  },
  scale: {
    display: { size: '2.75rem', lineHeight: '1.1', tracking: '-0.035em', weight: 700 },
    h1: { size: '2rem', lineHeight: '1.18', tracking: '-0.03em', weight: 700 },
    h2: { size: '1.375rem', lineHeight: '1.28', tracking: '-0.02em', weight: 600 },
    h3: { size: '1.0625rem', lineHeight: '1.4', tracking: '-0.015em', weight: 600 },
    body: { size: '0.9375rem', lineHeight: '1.6', tracking: '-0.005em', weight: 400 },
    small: { size: '0.8125rem', lineHeight: '1.5', tracking: '0em', weight: 400 },
    caption: { size: '0.75rem', lineHeight: '1.4', tracking: '0.02em', weight: 500 },
  },
} as const;

export const spacing = {
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
} as const;

export const radii = {
  xs: '0.375rem',
  sm: '0.5rem',
  md: '0.625rem',
  lg: '0.875rem',
  xl: '1.125rem',
  '2xl': '1.5rem',
  full: '9999px',
} as const;

export const shadows = {
  xs: '0 1px 2px 0 rgb(15 16 20 / 0.04)',
  sm: '0 1px 3px 0 rgb(15 16 20 / 0.06), 0 1px 2px -1px rgb(15 16 20 / 0.04)',
  md: '0 4px 12px -2px rgb(15 16 20 / 0.07), 0 2px 4px -2px rgb(15 16 20 / 0.04)',
  lg: '0 12px 32px -6px rgb(15 16 20 / 0.1), 0 4px 10px -4px rgb(15 16 20 / 0.05)',
  brand:
    '0 1px 2px 0 rgb(79 70 229 / 0.35), 0 4px 12px -2px rgb(79 70 229 / 0.28), inset 0 1px 0 0 rgb(255 255 255 / 0.18)',
  card: '0 1px 2px 0 rgb(15 16 20 / 0.03), 0 4px 16px -4px rgb(15 16 20 / 0.04)',
} as const;

export const tokens = {
  brand,
  colors,
  typography,
  spacing,
  radii,
  shadows,
} as const;

export type DesignTokens = typeof tokens;
