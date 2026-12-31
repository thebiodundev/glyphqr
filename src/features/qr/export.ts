import QRCodeStyling from 'qr-code-styling';
import {
  composeLogoWithWhitePlate,
  type QrCustomizationState,
  type QrFramePresetId,
} from './customization';
import type { QrType } from './types';

export type QrExportFormat = 'png' | 'svg' | 'jpeg';
export type QrExportQualityPresetId = 'standard' | 'high' | 'print';

export interface ExportFormatOption {
  id: QrExportFormat;
  label: string;
  extension: string;
  mimeType: string;
  kind: 'Raster' | 'Vector';
  description: string;
}

export interface ExportQualityOption {
  id: QrExportQualityPresetId;
  label: string;
  shortLabel: string;
  sizePx: number;
  description: string;
}

export interface ExportDimensions {
  width: number;
  height: number;
  label: string;
}

export interface ExportExecutionResult {
  blob: Blob;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  dimensions: ExportDimensions;
}

export const EXPORT_FORMAT_OPTIONS: readonly ExportFormatOption[] = [
  {
    id: 'png',
    label: 'PNG',
    extension: '.png',
    mimeType: 'image/png',
    kind: 'Raster',
    description: 'Lossless high-resolution image for web, apps, and slides.',
  },
  {
    id: 'svg',
    label: 'SVG',
    extension: '.svg',
    mimeType: 'image/svg+xml',
    kind: 'Vector',
    description: 'Infinitely scalable vector markup for design tools and print.',
  },
  {
    id: 'jpeg',
    label: 'JPEG',
    extension: '.jpg',
    mimeType: 'image/jpeg',
    kind: 'Raster',
    description: 'Compact photo-friendly format on a solid background.',
  },
] as const;

export const EXPORT_QUALITY_OPTIONS: readonly ExportQualityOption[] = [
  {
    id: 'standard',
    label: 'Standard',
    shortLabel: '1000 px',
    sizePx: 1000,
    description: 'Fast sharing, chat, and standard digital embeds.',
  },
  {
    id: 'high',
    label: 'High Resolution',
    shortLabel: '2000 px',
    sizePx: 2000,
    description: 'Retina screens, slide decks, and crisp flyers.',
  },
  {
    id: 'print',
    label: 'Print Quality',
    shortLabel: '3200 px',
    sizePx: 3200,
    description: 'Posters, packaging, and large-format signage.',
  },
] as const;

const JPEG_QUALITY = 0.95;
const SVG_BASE_SIZE = 1000;
const QUIET_ZONE_RATIO = 0.045;

export function getExportFormatOption(
  format: QrExportFormat
): ExportFormatOption {
  return (
    EXPORT_FORMAT_OPTIONS.find((item) => item.id === format) ??
    EXPORT_FORMAT_OPTIONS[0]
  );
}

export function getExportQualityOption(
  quality: QrExportQualityPresetId
): ExportQualityOption {
  return (
    EXPORT_QUALITY_OPTIONS.find((item) => item.id === quality) ??
    EXPORT_QUALITY_OPTIONS[1]
  );
}

/**
 * Computes exact output pixel dimensions (or vector viewBox size) including
 * any active QR frame geometry so preview metadata matches the downloaded file.
 */
export function getExportDimensions(
  format: QrExportFormat,
  quality: QrExportQualityPresetId,
  framePreset: QrFramePresetId
): ExportDimensions {
  const baseWidth =
    format === 'svg'
      ? SVG_BASE_SIZE
      : getExportQualityOption(quality).sizePx;

  if (framePreset === 'none') {
    return {
      width: baseWidth,
      height: baseWidth,
      label:
        format === 'svg'
          ? 'Scalable Vector (1:1)'
          : `${baseWidth} × ${baseWidth} px`,
    };
  }

  const padding = Math.round(baseWidth * 0.06);
  const labelBand = Math.round(baseWidth * 0.145);
  const qrSize = baseWidth - padding * 2;
  const totalHeight = padding + qrSize + labelBand + Math.round(padding * 0.65);

  return {
    width: baseWidth,
    height: totalHeight,
    label:
      format === 'svg'
        ? `Scalable Vector (${baseWidth} × ${totalHeight})`
        : `${baseWidth} × ${totalHeight} px`,
  };
}

/**
 * Builds a clean, filesystem-safe default filename (without extension)
 * derived from the active QR type and user content.
 */
export function buildDefaultFilename(
  type: QrType,
  payload: string | null,
  summary: string | null
): string {
  const prefix = `glyphqr-${type}`;
  if (!payload) return prefix;

  let descriptor = '';

  if (type === 'url') {
    try {
      const parsed = new URL(payload);
      descriptor = parsed.hostname.replace(/^www\./, '');
    } catch {
      descriptor = payload;
    }
  } else if (type === 'wifi') {
    descriptor = summary?.split(' (')[0] ?? '';
  } else if (type === 'email') {
    descriptor = payload.replace(/^mailto:/i, '').split('?')[0] ?? '';
  } else if (type === 'phone') {
    descriptor = payload.replace(/^tel:/i, '');
  } else if (type === 'sms') {
    descriptor = payload.replace(/^SMSTO:/i, '').split(':')[0] ?? '';
  } else if (type === 'location') {
    descriptor = payload.replace(/^geo:/i, '');
  } else {
    descriptor = (summary ?? payload).slice(0, 28);
  }

  const slug = descriptor
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);

  return slug ? `${prefix}-${slug}` : prefix;
}

/**
 * Sanitizes a user-edited filename (stripping extension and unsafe path chars).
 */
export function sanitizeExportFilename(
  rawName: string,
  fallback: string
): string {
  const stripped = rawName
    .trim()
    .replace(/\.(png|svg|jpe?g)$/i, '')
    .replace(/[<>:"/\\|?*\u0000-\u001F]+/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[.-]+|[.-]+$/g, '')
    .slice(0, 64);

  return stripped || fallback;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function resolveBlobUrlToDataUrl(url: string): Promise<string> {
  if (url.startsWith('data:')) return url;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Could not read uploaded logo data for export.');
  }
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to embed uploaded logo into export.'));
      }
    };
    reader.onerror = () =>
      reject(new Error('Failed to read uploaded logo image.'));
    reader.readAsDataURL(blob);
  });
}

async function resolveExportLogoDataUrl(
  customization: QrCustomizationState
): Promise<string | undefined> {
  const { logo } = customization;
  if (!logo.url) return undefined;
  if (logo.whiteBackground) {
    return composeLogoWithWhitePlate(logo.url);
  }
  return resolveBlobUrlToDataUrl(logo.url);
}

function createStyledQrInstance(
  type: 'canvas' | 'svg',
  sizePx: number,
  payload: string,
  customization: QrCustomizationState,
  embeddedLogoUrl: string | undefined
): QRCodeStyling {
  const { colors, pattern, corners, logo } = customization;
  const quietZone = Math.max(16, Math.round(sizePx * QUIET_ZONE_RATIO));

  return new QRCodeStyling({
    type,
    width: sizePx,
    height: sizePx,
    margin: quietZone,
    data: payload,
    image: embeddedLogoUrl,
    qrOptions: {
      errorCorrectionLevel: 'H',
    },
    dotsOptions: {
      type: pattern.dotStyle,
      color: colors.foreground,
    },
    cornersSquareOptions: {
      type: corners.squareStyle,
      color: colors.cornerSquare,
    },
    cornersDotOptions: {
      type: corners.dotStyle,
      color: colors.cornerDot,
    },
    backgroundOptions: {
      color: colors.background,
    },
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: logo.size,
      margin: Math.max(
        4,
        Math.round(sizePx * (logo.whiteBackground ? 0.007 : 0.01))
      ),
    },
  });
}

function loadImageFromBlob(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(blob);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Failed to decode rendered QR canvas image.'));
    };
    img.src = objectUrl;
  });
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Browser failed to encode export image.'));
        }
      },
      mimeType,
      quality
    );
  });
}

async function renderFramedRasterExport(
  format: 'png' | 'jpeg',
  sizePx: number,
  payload: string,
  customization: QrCustomizationState,
  embeddedLogoUrl: string | undefined
): Promise<{ blob: Blob; dimensions: ExportDimensions }> {
  const { frame, colors } = customization;
  const dimensions = getExportDimensions(
    format,
    sizePx >= 3000 ? 'print' : sizePx >= 1800 ? 'high' : 'standard',
    frame.preset
  );
  const labelText = frame.label.trim() || 'SCAN ME';

  const padding = Math.round(sizePx * 0.06);
  const qrSize = sizePx - padding * 2;
  const labelBand = Math.round(sizePx * 0.145);

  const qrInstance = createStyledQrInstance(
    'canvas',
    qrSize,
    payload,
    customization,
    embeddedLogoUrl
  );
  const rawQr = await qrInstance.getRawData('png');
  if (!rawQr || !(rawQr instanceof Blob)) {
    throw new Error('Failed to render styled QR image for framed export.');
  }
  const qrImg = await loadImageFromBlob(rawQr);

  const canvas = document.createElement('canvas');
  canvas.width = dimensions.width;
  canvas.height = dimensions.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize canvas 2D context for export.');
  }

  // Ensure JPEG always has a clean solid white backdrop (JPEG has no alpha channel)
  if (format === 'jpeg') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  const cardRadius = Math.round(sizePx * 0.048);
  const innerRadius = Math.round(sizePx * 0.026);
  const borderWidth = Math.max(2, Math.round(sizePx * 0.004));
  const fontSize = Math.round(sizePx * 0.038);

  if (frame.preset === 'scan-to-connect') {
    // Dark obsidian architectural card with bottom solid banner
    drawRoundedRectPath(ctx, 0, 0, canvas.width, canvas.height, cardRadius);
    ctx.fillStyle = '#0F1014';
    ctx.fill();

    // Inner QR well
    const wellHeight = qrSize + padding * 2;
    drawRoundedRectPath(
      ctx,
      borderWidth * 2,
      borderWidth * 2,
      canvas.width - borderWidth * 4,
      wellHeight - borderWidth * 2,
      cardRadius - borderWidth * 2
    );
    ctx.fillStyle = colors.background;
    ctx.fill();

    ctx.drawImage(qrImg, padding, padding, qrSize, qrSize);

    // Label in bottom dark band
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `600 ${fontSize}px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      labelText.toUpperCase(),
      canvas.width / 2,
      wellHeight + (canvas.height - wellHeight) / 2,
      canvas.width - padding * 2
    );
  } else if (frame.preset === 'open-link') {
    // White card with top indigo eyebrow pill
    drawRoundedRectPath(
      ctx,
      borderWidth / 2,
      borderWidth / 2,
      canvas.width - borderWidth,
      canvas.height - borderWidth,
      cardRadius
    );
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = borderWidth;
    ctx.strokeStyle = '#C6CCFF';
    ctx.stroke();

    // Top eyebrow pill
    ctx.font = `600 ${Math.round(fontSize * 0.92)}px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    const upperLabel = labelText.toUpperCase();
    const textWidth = Math.min(
      ctx.measureText(upperLabel).width,
      canvas.width - padding * 3.5
    );
    const pillHeight = Math.round(labelBand * 0.58);
    const pillWidth = textWidth + Math.round(sizePx * 0.11);
    const pillX = (canvas.width - pillWidth) / 2;
    const pillY = Math.round((padding + labelBand - pillHeight) / 2);

    drawRoundedRectPath(ctx, pillX, pillY, pillWidth, pillHeight, pillHeight / 2);
    ctx.fillStyle = '#EEF0FF';
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, borderWidth * 0.75);
    ctx.strokeStyle = '#C6CCFF';
    ctx.stroke();

    ctx.fillStyle = '#4338CA';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      upperLabel,
      canvas.width / 2,
      pillY + pillHeight / 2 + 1,
      pillWidth - Math.round(sizePx * 0.06)
    );

    // QR image placed cleanly below header band
    const qrY = padding + labelBand;
    ctx.save();
    drawRoundedRectPath(ctx, padding, qrY, qrSize, qrSize, innerRadius);
    ctx.clip();
    ctx.fillStyle = colors.background;
    ctx.fillRect(padding, qrY, qrSize, qrSize);
    ctx.drawImage(qrImg, padding, qrY, qrSize, qrSize);
    ctx.restore();

    drawRoundedRectPath(ctx, padding, qrY, qrSize, qrSize, innerRadius);
    ctx.lineWidth = Math.max(1.5, borderWidth * 0.7);
    ctx.strokeStyle = '#E6E7EC';
    ctx.stroke();
  } else if (frame.preset === 'scan-me') {
    // Elevated white card + bottom indigo gradient pill
    drawRoundedRectPath(
      ctx,
      borderWidth / 2,
      borderWidth / 2,
      canvas.width - borderWidth,
      canvas.height - borderWidth,
      cardRadius
    );
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = borderWidth;
    ctx.strokeStyle = '#D8DAE3';
    ctx.stroke();

    ctx.save();
    drawRoundedRectPath(ctx, padding, padding, qrSize, qrSize, innerRadius);
    ctx.clip();
    ctx.fillStyle = colors.background;
    ctx.fillRect(padding, padding, qrSize, qrSize);
    ctx.drawImage(qrImg, padding, padding, qrSize, qrSize);
    ctx.restore();

    const upperLabel = labelText.toUpperCase();
    ctx.font = `600 ${Math.round(fontSize * 0.94)}px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    const textWidth = Math.min(
      ctx.measureText(upperLabel).width,
      canvas.width - padding * 3.5
    );
    const pillHeight = Math.round(labelBand * 0.62);
    const pillWidth = textWidth + Math.round(sizePx * 0.14);
    const pillX = (canvas.width - pillWidth) / 2;
    const bandTop = padding + qrSize;
    const pillY = bandTop + Math.round((canvas.height - bandTop - pillHeight) / 2);

    const grad = ctx.createLinearGradient(0, pillY, 0, pillY + pillHeight);
    grad.addColorStop(0, '#6366F1');
    grad.addColorStop(1, '#4F46E5');

    drawRoundedRectPath(ctx, pillX, pillY, pillWidth, pillHeight, pillHeight / 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      upperLabel,
      canvas.width / 2,
      pillY + pillHeight / 2 + 1,
      pillWidth - Math.round(sizePx * 0.08)
    );
  } else {
    // 'custom' frame preset: gallery card + divider + centered caption
    drawRoundedRectPath(
      ctx,
      borderWidth / 2,
      borderWidth / 2,
      canvas.width - borderWidth,
      canvas.height - borderWidth,
      cardRadius
    );
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = borderWidth;
    ctx.strokeStyle = '#C2C5D1';
    ctx.stroke();

    ctx.save();
    drawRoundedRectPath(ctx, padding, padding, qrSize, qrSize, innerRadius);
    ctx.clip();
    ctx.fillStyle = colors.background;
    ctx.fillRect(padding, padding, qrSize, qrSize);
    ctx.drawImage(qrImg, padding, padding, qrSize, qrSize);
    ctx.restore();

    drawRoundedRectPath(ctx, padding, padding, qrSize, qrSize, innerRadius);
    ctx.lineWidth = Math.max(1.5, borderWidth * 0.7);
    ctx.strokeStyle = '#E6E7EC';
    ctx.stroke();

    const dividerY = padding + qrSize + Math.round(padding * 0.65);
    ctx.beginPath();
    ctx.moveTo(padding, dividerY);
    ctx.lineTo(canvas.width - padding, dividerY);
    ctx.lineWidth = Math.max(1.5, borderWidth * 0.65);
    ctx.strokeStyle = '#E6E7EC';
    ctx.stroke();

    ctx.fillStyle = '#0F1014';
    ctx.font = `600 ${Math.round(fontSize * 1.02)}px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      labelText,
      canvas.width / 2,
      dividerY + (canvas.height - dividerY) / 2,
      canvas.width - padding * 2
    );
  }

  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const blob = await canvasToBlob(
    canvas,
    mimeType,
    format === 'jpeg' ? JPEG_QUALITY : undefined
  );

  return { blob, dimensions };
}

function buildFramedSvgMarkup(
  innerQrSvg: string,
  customization: QrCustomizationState
): { svg: string; dimensions: ExportDimensions } {
  const { frame, colors } = customization;
  const dimensions = getExportDimensions('svg', 'standard', frame.preset);
  const { width, height } = dimensions;
  const labelText = frame.label.trim() || 'SCAN ME';
  const escapedLabel = escapeXml(labelText);
  const escapedUpperLabel = escapeXml(labelText.toUpperCase());

  const padding = Math.round(width * 0.06);
  const qrSize = width - padding * 2;
  const labelBand = Math.round(width * 0.145);
  const cardRadius = Math.round(width * 0.048);
  const innerRadius = Math.round(width * 0.026);

  // Extract inner SVG body cleanly so the composed file is a single valid W3C SVG document
  const parser = new DOMParser();
  const parsedDoc = parser.parseFromString(innerQrSvg, 'image/svg+xml');
  const parsedSvg = parsedDoc.querySelector('svg');
  const innerContent = parsedSvg ? parsedSvg.innerHTML : innerQrSvg;
  const innerViewBox =
    parsedSvg?.getAttribute('viewBox') ?? `0 0 ${SVG_BASE_SIZE} ${SVG_BASE_SIZE}`;

  const renderNestedQr = (x: number, y: number) =>
    `<svg x="${x}" y="${y}" width="${qrSize}" height="${qrSize}" viewBox="${innerViewBox}">${innerContent}</svg>`;

  let body = '';

  if (frame.preset === 'scan-to-connect') {
    const wellHeight = qrSize + padding * 2;
    const textY = Math.round(wellHeight + (height - wellHeight) / 2);
    body = `
  <rect x="0" y="0" width="${width}" height="${height}" rx="${cardRadius}" fill="#0F1014" />
  <rect x="8" y="8" width="${width - 16}" height="${wellHeight - 8}" rx="${cardRadius - 8}" fill="${escapeXml(colors.background)}" />
  ${renderNestedQr(padding, padding)}
  <text x="${width / 2}" y="${textY}" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-family="Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="38" font-weight="600" letter-spacing="3">${escapedUpperLabel}</text>`;
  } else if (frame.preset === 'open-link') {
    const qrY = padding + labelBand;
    const pillHeight = Math.round(labelBand * 0.58);
    const pillWidth = Math.min(
      width - padding * 2,
      Math.max(280, labelText.length * 24 + 120)
    );
    const pillX = Math.round((width - pillWidth) / 2);
    const pillY = Math.round((padding + labelBand - pillHeight) / 2);
    body = `
  <defs>
    <clipPath id="glyphqr-clip">
      <rect x="${padding}" y="${qrY}" width="${qrSize}" height="${qrSize}" rx="${innerRadius}" />
    </clipPath>
  </defs>
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="${cardRadius}" fill="#FFFFFF" stroke="#C6CCFF" stroke-width="4" />
  <rect x="${pillX}" y="${pillY}" width="${pillWidth}" height="${pillHeight}" rx="${Math.round(pillHeight / 2)}" fill="#EEF0FF" stroke="#C6CCFF" stroke-width="3" />
  <text x="${width / 2}" y="${Math.round(pillY + pillHeight / 2)}" text-anchor="middle" dominant-baseline="central" fill="#4338CA" font-family="Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="34" font-weight="600" letter-spacing="2.5">${escapedUpperLabel}</text>
  <g clip-path="url(#glyphqr-clip)">
    <rect x="${padding}" y="${qrY}" width="${qrSize}" height="${qrSize}" fill="${escapeXml(colors.background)}" />
    ${renderNestedQr(padding, qrY)}
  </g>
  <rect x="${padding}" y="${qrY}" width="${qrSize}" height="${qrSize}" rx="${innerRadius}" fill="none" stroke="#E6E7EC" stroke-width="3" />`;
  } else if (frame.preset === 'scan-me') {
    const pillHeight = Math.round(labelBand * 0.62);
    const pillWidth = Math.min(
      width - padding * 2,
      Math.max(300, labelText.length * 25 + 140)
    );
    const pillX = Math.round((width - pillWidth) / 2);
    const bandTop = padding + qrSize;
    const pillY = Math.round(bandTop + (height - bandTop - pillHeight) / 2);
    body = `
  <defs>
    <linearGradient id="glyphqr-pill-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6366F1" />
      <stop offset="100%" stop-color="#4F46E5" />
    </linearGradient>
    <clipPath id="glyphqr-clip">
      <rect x="${padding}" y="${padding}" width="${qrSize}" height="${qrSize}" rx="${innerRadius}" />
    </clipPath>
  </defs>
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="${cardRadius}" fill="#FFFFFF" stroke="#D8DAE3" stroke-width="4" />
  <g clip-path="url(#glyphqr-clip)">
    <rect x="${padding}" y="${padding}" width="${qrSize}" height="${qrSize}" fill="${escapeXml(colors.background)}" />
    ${renderNestedQr(padding, padding)}
  </g>
  <rect x="${pillX}" y="${pillY}" width="${pillWidth}" height="${pillHeight}" rx="${Math.round(pillHeight / 2)}" fill="url(#glyphqr-pill-grad)" />
  <text x="${width / 2}" y="${Math.round(pillY + pillHeight / 2)}" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-family="Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="35" font-weight="600" letter-spacing="2.8">${escapedUpperLabel}</text>`;
  } else {
    const dividerY = padding + qrSize + Math.round(padding * 0.65);
    const textY = Math.round(dividerY + (height - dividerY) / 2);
    body = `
  <defs>
    <clipPath id="glyphqr-clip">
      <rect x="${padding}" y="${padding}" width="${qrSize}" height="${qrSize}" rx="${innerRadius}" />
    </clipPath>
  </defs>
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="${cardRadius}" fill="#FFFFFF" stroke="#C2C5D1" stroke-width="4" />
  <g clip-path="url(#glyphqr-clip)">
    <rect x="${padding}" y="${padding}" width="${qrSize}" height="${qrSize}" fill="${escapeXml(colors.background)}" />
    ${renderNestedQr(padding, padding)}
  </g>
  <rect x="${padding}" y="${padding}" width="${qrSize}" height="${qrSize}" rx="${innerRadius}" fill="none" stroke="#E6E7EC" stroke-width="3" />
  <line x1="${padding}" y1="${dividerY}" x2="${width - padding}" y2="${dividerY}" stroke="#E6E7EC" stroke-width="3" />
  <text x="${width / 2}" y="${textY}" text-anchor="middle" dominant-baseline="central" fill="#0F1014" font-family="Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="38" font-weight="600" letter-spacing="1">${escapedLabel}</text>`;
  }

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}
</svg>`;

  return { svg, dimensions };
}

/**
 * Generates an export-ready Blob reflecting the full GlyphQR customization
 * (colors, dot pattern, corners, embedded logo, and optional frame + label).
 */
export async function generateQrExportBlob(options: {
  payload: string;
  customization: QrCustomizationState;
  format: QrExportFormat;
  quality: QrExportQualityPresetId;
  fileNameBase: string;
}): Promise<ExportExecutionResult> {
  const { payload, customization, format, quality, fileNameBase } = options;
  const formatOption = getExportFormatOption(format);
  const qualityOption = getExportQualityOption(quality);
  const safeBase = sanitizeExportFilename(fileNameBase, 'glyphqr-code');
  const fullFileName = `${safeBase}${formatOption.extension}`;

  // Resolve any uploaded logo to an embedded data URI so SVG and high-res exports are 100% self-contained
  const embeddedLogoUrl = await resolveExportLogoDataUrl(customization);

  if (format === 'svg') {
    const qrInstance = createStyledQrInstance(
      'svg',
      SVG_BASE_SIZE,
      payload,
      customization,
      embeddedLogoUrl
    );
    const rawSvg = await qrInstance.getRawData('svg');
    if (!rawSvg || !(rawSvg instanceof Blob)) {
      throw new Error('Failed to generate SVG vector QR code.');
    }

    const rawText = await rawSvg.text();

    if (customization.frame.preset === 'none') {
      const normalizedSvg = rawText.startsWith('<?xml')
        ? rawText
        : `<?xml version="1.0" encoding="UTF-8"?>\n${rawText}`;
      const blob = new Blob([normalizedSvg], { type: 'image/svg+xml;charset=utf-8' });
      const dimensions = getExportDimensions('svg', quality, 'none');

      return {
        blob,
        fileName: fullFileName,
        mimeType: formatOption.mimeType,
        sizeBytes: blob.size,
        dimensions,
      };
    }

    const { svg, dimensions } = buildFramedSvgMarkup(rawText, customization);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });

    return {
      blob,
      fileName: fullFileName,
      mimeType: formatOption.mimeType,
      sizeBytes: blob.size,
      dimensions,
    };
  }

  // Raster formats: PNG or JPEG
  if (customization.frame.preset !== 'none') {
    const { blob, dimensions } = await renderFramedRasterExport(
      format,
      qualityOption.sizePx,
      payload,
      customization,
      embeddedLogoUrl
    );

    return {
      blob,
      fileName: fullFileName,
      mimeType: formatOption.mimeType,
      sizeBytes: blob.size,
      dimensions,
    };
  }

  // Unframed PNG or JPEG via native qr-code-styling
  const qrInstance = createStyledQrInstance(
    'canvas',
    qualityOption.sizePx,
    payload,
    customization,
    embeddedLogoUrl
  );

  if (format === 'png') {
    const rawPng = await qrInstance.getRawData('png');
    if (!rawPng || !(rawPng instanceof Blob)) {
      throw new Error('Failed to generate PNG QR image.');
    }
    const dimensions = getExportDimensions('png', quality, 'none');

    return {
      blob: rawPng,
      fileName: fullFileName,
      mimeType: formatOption.mimeType,
      sizeBytes: rawPng.size,
      dimensions,
    };
  }

  // JPEG without frame: composite onto guaranteed solid background so transparency never turns black
  const rawPng = await qrInstance.getRawData('png');
  if (!rawPng || !(rawPng instanceof Blob)) {
    throw new Error('Failed to render QR canvas for JPEG export.');
  }
  const qrImg = await loadImageFromBlob(rawPng);
  const canvas = document.createElement('canvas');
  canvas.width = qualityOption.sizePx;
  canvas.height = qualityOption.sizePx;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize canvas context for JPEG export.');
  }

  ctx.fillStyle = customization.colors.background || '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(qrImg, 0, 0, canvas.width, canvas.height);

  const jpegBlob = await canvasToBlob(canvas, 'image/jpeg', JPEG_QUALITY);
  const dimensions = getExportDimensions('jpeg', quality, 'none');

  return {
    blob: jpegBlob,
    fileName: fullFileName,
    mimeType: formatOption.mimeType,
    sizeBytes: jpegBlob.size,
    dimensions,
  };
}

/**
 * Triggers a local browser file download and guarantees temporary object URL cleanup.
 */
export function triggerBlobDownload(blob: Blob, fileName: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = fileName;
  link.rel = 'noopener';
  link.style.display = 'none';

  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    document.body.removeChild(link);
    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 1000);
  }
}
