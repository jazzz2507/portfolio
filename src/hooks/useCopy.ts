import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyStatus = 'idle' | 'copied' | 'failed';

export interface UseCopyResult {
  readonly status: CopyStatus;
  readonly announcement: string;
  readonly copy: (value: string) => Promise<void>;
}

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function useCopy(resetDelayMs = 3000): UseCopyResult {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const [announcement, setAnnouncement] = useState<string>('');
  const timerRef = useRef<number | null>(null);
  const lastAnnouncementRef = useRef<string>('');

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const report = useCallback(
    (nextStatus: 'copied' | 'failed') => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }

      let message = nextStatus === 'copied' ? 'Copied' : 'Copy failed';
      if (message === lastAnnouncementRef.current) {
        message += '\u00A0';
      }
      lastAnnouncementRef.current = message;

      setStatus(nextStatus);
      setAnnouncement('');
      window.requestAnimationFrame(() => {
        setAnnouncement(message);
      });

      timerRef.current = window.setTimeout(() => {
        setStatus('idle');
        setAnnouncement('');
        timerRef.current = null;
      }, resetDelayMs);
    },
    [resetDelayMs],
  );

  const copy = useCallback(
    async (value: string) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
          report('copied');
          return;
        }
        if (legacyCopy(value)) {
          report('copied');
          return;
        }
        report('failed');
      } catch {
        if (legacyCopy(value)) {
          report('copied');
          return;
        }
        report('failed');
      }
    },
    [report],
  );

  return { status, announcement, copy };
}
