import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ScrollTargetBridge } from './ScrollTargetBridge';

interface ScrubbedWordProps {
  readonly word: string;
  readonly progress: MotionValue<number>;
  readonly range: readonly [number, number];
  readonly reducedMotion: boolean;
}

function ScrubbedWord({
  word,
  progress,
  range,
  reducedMotion,
}: ScrubbedWordProps) {
  const opacity = useTransform(progress, [range[0], range[1]], [0.65, 1]);

  if (reducedMotion) {
    return <span className="inline-block mr-1">{word} </span>;
  }

  return (
    <motion.span style={{ opacity }} className="inline-block mr-1">
      {word}{' '}
    </motion.span>
  );
}

export interface ScrubbedParagraphProps {
  readonly text: string;
  readonly className?: string;
}

export function ScrubbedParagraph({ text, className = '' }: ScrubbedParagraphProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const progress = useMotionValue(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const words = text.split(' ');
  const total = words.length;

  return (
    <p ref={containerRef} className={`relative text-fg ${className}`.trim()}>
      {mounted && !prefersReducedMotion && (
        <ScrollTargetBridge
          targetRef={containerRef}
          offset={['start 85%', 'end 45%']}
          progress={progress}
        />
      )}
      {words.map((word, index) => {
        const start = (index / total) * 0.72;
        const end = Math.min(1, start + 0.28);
        return (
          <ScrubbedWord
            key={`${word}-${index}`}
            word={word}
            progress={progress}
            range={[start, end]}
            reducedMotion={prefersReducedMotion}
          />
        );
      })}
    </p>
  );
}
