import { motion, useReducedMotion } from 'framer-motion';

const STAGES = ['01', '02', '03', '04', '05', '06', '07'] as const;
const VIEWPORT = { once: true, margin: '-10%' } as const;

export function BrandCrucibleDiagram() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <svg
      role="img"
      aria-label="BrandCrucible 7-stage generative pipeline with SSE streaming and backoff retry loop"
      viewBox="0 0 460 220"
      className="w-full h-auto block"
    >
      <text
        x="16"
        y="26"
        fill="var(--fg-2)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        letterSpacing="1.2"
      >
        7-STAGE PROMPT PIPELINE // SSE STREAM
      </text>

      <motion.path
        d="M 42 96 L 418 96"
        pathLength={1}
        strokeDasharray="1"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1"
        initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />

      <motion.path
        d="M 358 118 L 358 156 L 102 156 L 102 122"
        fill="none"
        stroke="var(--fg-3)"
        strokeWidth="1"
        strokeDasharray="3 3"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
      />
      <path d="M 98 126 L 102 119 L 106 126" fill="none" stroke="var(--fg-3)" strokeWidth="1" />

      <text
        x="230"
        y="174"
        textAnchor="middle"
        fill="var(--fg-2)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
        letterSpacing="1.4"
      >
        BACKOFF RETRY LOOP
      </text>

      {STAGES.map((stage, index) => {
        const cx = 42 + index * 62;
        const delay = reducedMotion ? 0 : 0.1 + index * 0.1;
        return (
          <g key={stage}>
            <motion.rect
              x={cx - 18}
              y={74}
              width="36"
              height="44"
              fill="var(--bg)"
              stroke="var(--fg-3)"
              strokeWidth="1"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0.25 }}
              whileInView={{ opacity: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.3, delay }}
            />
            <motion.rect
              x={cx - 3}
              y={93}
              width="6"
              height="6"
              fill="var(--accent)"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.25, delay }}
            />
            <text
              x={cx}
              y={64}
              textAnchor="middle"
              fill="var(--fg-2)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
            >
              S{stage}
            </text>
          </g>
        );
      })}

      <motion.g
        animate={
          reducedMotion
            ? undefined
            : { x: [0, 376], opacity: [1, 1, 0.2] }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 2.8, repeat: Infinity, ease: 'linear' }
        }
      >
        <circle cx="42" cy="96" r="3" fill="var(--accent)" />
      </motion.g>

      <text
        x="16"
        y="204"
        fill="var(--fg-2)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
        letterSpacing="1"
      >
        SCHEMA: PYDANTIC + ZOD // TRANSPORT: SSE
      </text>
    </svg>
  );
}
