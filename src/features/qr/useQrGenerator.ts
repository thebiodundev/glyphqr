import { useCallback, useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';

export type QrGenerationStatus = 'idle' | 'generating' | 'ready' | 'error';

export interface UseQrGeneratorResult {
  dataUrl: string | null;
  status: QrGenerationStatus;
  error: string | null;
  generatedAt: number | null;
  regenerate: () => void;
}

const DEBOUNCE_MS = 100;

export function useQrGenerator(payload: string | null): UseQrGeneratorResult {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<QrGenerationStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [generatedAt, setGeneratedAt] = useState<number | null>(null);
  const [regenerationNonce, setRegenerationNonce] = useState(0);

  // Monotonically increasing counter prevents stale async completions from overwriting newer input
  const requestIdRef = useRef(0);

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
        const nextDataUrl = await QRCode.toDataURL(payload, {
          errorCorrectionLevel: 'H',
          margin: 4,
          width: 512,
          color: {
            dark: '#0F1014',
            light: '#FFFFFF',
          },
        });

        if (cancelled || requestIdRef.current !== activeRequestId) {
          return;
        }

        setDataUrl(nextDataUrl);
        setError(null);
        setStatus('ready');
        setGeneratedAt(Date.now());
      } catch (err) {
        if (cancelled || requestIdRef.current !== activeRequestId) {
          return;
        }

        const message =
          err instanceof Error
            ? err.message
            : 'Unable to generate QR code for the provided content.';

        setDataUrl(null);
        setError(message);
        setStatus('error');
      }
    }, regenerationNonce === 0 ? DEBOUNCE_MS : 60);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [payload, regenerationNonce]);

  return {
    dataUrl,
    status,
    error,
    generatedAt,
    regenerate,
  };
}
