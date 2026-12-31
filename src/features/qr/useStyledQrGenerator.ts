import { useCallback, useEffect, useRef, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
import {
  composeLogoWithWhitePlate,
  type QrCustomizationState,
} from './customization';
import type { QrGenerationStatus } from './useQrGenerator';

export interface UseStyledQrGeneratorResult {
  dataUrl: string | null;
  status: QrGenerationStatus;
  error: string | null;
  regenerate: () => void;
}

const RENDER_SIZE = 640;
const QUIET_ZONE_PX = 28;
const DEBOUNCE_MS = 90;

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to encode styled QR preview image.'));
      }
    };
    reader.onerror = () =>
      reject(new Error('Failed to read generated QR image data.'));
    reader.readAsDataURL(blob);
  });
}

export function useStyledQrGenerator(
  payload: string | null,
  customization: QrCustomizationState
): UseStyledQrGeneratorResult {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<QrGenerationStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [regenerationNonce, setRegenerationNonce] = useState(0);

  const requestIdRef = useRef(0);
  // Memoize white-plate logo composition so rapid color/pattern tweaks don't re-decode the logo canvas
  const composedLogoCacheRef = useRef<{
    sourceUrl: string;
    dataUrl: string;
  } | null>(null);

  const { colors, pattern, corners, logo } = customization;

  const regenerate = useCallback(() => {
    setRegenerationNonce((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const activeRequestId = ++requestIdRef.current;

    if (!payload) {
      setDataUrl(null);
      setError(null);
      setStatus('idle');
      return;
    }

    setStatus('generating');
    setError(null);

    let cancelled = false;

    const timer = window.setTimeout(async () => {
      try {
        let resolvedImage: string | undefined;

        if (logo.url) {
          if (logo.whiteBackground) {
            if (composedLogoCacheRef.current?.sourceUrl === logo.url) {
              resolvedImage = composedLogoCacheRef.current.dataUrl;
            } else {
              const composed = await composeLogoWithWhitePlate(logo.url);
              composedLogoCacheRef.current = {
                sourceUrl: logo.url,
                dataUrl: composed,
              };
              resolvedImage = composed;
            }
          } else {
            resolvedImage = logo.url;
          }
        } else {
          composedLogoCacheRef.current = null;
        }

        if (cancelled || requestIdRef.current !== activeRequestId) {
          return;
        }

        const qrCode = new QRCodeStyling({
          type: 'canvas',
          width: RENDER_SIZE,
          height: RENDER_SIZE,
          margin: QUIET_ZONE_PX,
          data: payload,
          image: resolvedImage,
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
            margin: logo.whiteBackground ? 4 : 6,
          },
        });

        const raw = await qrCode.getRawData('png');

        if (cancelled || requestIdRef.current !== activeRequestId) {
          return;
        }

        if (!raw || !(raw instanceof Blob)) {
          throw new Error('Styled QR rendering returned empty output.');
        }

        const nextDataUrl = await blobToDataUrl(raw);

        if (cancelled || requestIdRef.current !== activeRequestId) {
          return;
        }

        setDataUrl(nextDataUrl);
        setError(null);
        setStatus('ready');
      } catch (err) {
        if (cancelled || requestIdRef.current !== activeRequestId) {
          return;
        }

        const message =
          err instanceof Error
            ? err.message
            : 'Unable to render styled QR code.';

        setDataUrl(null);
        setError(message);
        setStatus('error');
      }
    }, regenerationNonce === 0 ? DEBOUNCE_MS : 40);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    payload,
    colors.foreground,
    colors.background,
    colors.cornerSquare,
    colors.cornerDot,
    pattern.dotStyle,
    corners.squareStyle,
    corners.dotStyle,
    logo.url,
    logo.size,
    logo.whiteBackground,
    regenerationNonce,
  ]);

  return {
    dataUrl,
    status,
    error,
    regenerate,
  };
}
