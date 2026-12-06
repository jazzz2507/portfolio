import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export interface StatusScrambleProps {
  readonly text: string;
  readonly className?: string;
}

export function StatusScramble({ text, className = '' }: StatusScrambleProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [displayText, setDisplayText] = useState(text);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion || hasPlayedRef.current) {
      setDisplayText(text);
      return;
    }

    hasPlayedRef.current = true;
    const durationMs = 600;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const settledCount = Math.floor(progress * text.length);

      let next = '';
      for (let i = 0; i < text.length; i += 1) {
        const targetChar = text[i];
        if (i < settledCount || !/[A-Z]/i.test(targetChar)) {
          next += targetChar;
        } else {
          const randomIndex = Math.floor(Math.random() * ALPHABET.length);
          next += ALPHABET[randomIndex];
        }
      }

      setDisplayText(next);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayText(text);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [text, prefersReducedMotion]);

  return (
    <span aria-label={text} className={className}>
      {displayText}
    </span>
  );
}
