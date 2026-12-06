import { motion, useReducedMotion } from 'framer-motion';

const VIEWPORT = { once: true, margin: '-10%' } as const;

const INPUTS = [
  { label: 'VOICE', y: 56 },
  { label: 'IMAGE', y: 112 },
  { label: 'VIDEO', y: 168 },
] as const;

const ENGINES = [
  { label: 'wav2vec2', y: 46 },
  { label: 'ViT / SigLIP', y: 90 },
  { label: 'OpenCV FRAME AGG', y: 134 },
  { label: 'SCAM NLP EN/HI/TA', y: 178 },
] as const;

export function DeepTraceDiagram() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <svg
      role="img"
      aria-label="DeepTrace architecture: Voice, Image, and Video lanes feeding four detection engines into a Confidence output"
      viewBox="0 0 460 220"
      className="w-full h-auto block"
    >
      <text
        x="16"
        y="24"
        fill="var(--fg-2)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        letterSpacing="1.2"
      >
        3 INPUTS → 4 ENGINES → CONFIDENCE
      </text>

      {INPUTS.map((input, idx) => (
        <g key={input.label}>
          <rect
            x="16"
            y={input.y - 14}
            width="68"
            height="28"
            fill="var(--bg)"
            stroke="var(--fg-3)"
            strokeWidth="1"
          />
          <text
            x="50"
            y={input.y + 3}
            textAnchor="middle"
            fill="var(--fg)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
          >
            {input.label}
          </text>
          <motion.path
            d={`M 84 ${input.y} L 148 ${ENGINES[idx].y}`}
            pathLength={1}
            strokeDasharray="1"
            fill="none"
            stroke="var(--fg-3)"
            strokeWidth="1"
            initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
            whileInView={{ strokeDashoffset: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
          />
        </g>
      ))}

      <motion.path
        d="M 84 56 L 148 178"
        pathLength={1}
        strokeDasharray="1"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1"
        initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.65, delay: 0.2, ease: 'easeOut' }}
      />

      {ENGINES.map((engine, idx) => (
        <g key={engine.label}>
          <rect
            x="148"
            y={engine.y - 14}
            width="162"
            height="28"
            fill="var(--bg)"
            stroke="var(--fg-3)"
            strokeWidth="1"
          />
          <text
            x="229"
            y={engine.y + 3}
            textAnchor="middle"
            fill="var(--fg-2)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
          >
            {engine.label}
          </text>
          <motion.path
            d={`M 310 ${engine.y} L 358 112`}
            pathLength={1}
            strokeDasharray="1"
            fill="none"
            stroke={idx === 0 ? 'var(--accent)' : 'var(--fg-3)'}
            strokeWidth="1"
            initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
            whileInView={{ strokeDashoffset: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, delay: 0.3 + idx * 0.08, ease: 'easeOut' }}
          />
        </g>
      ))}

      <motion.rect
        x="358"
        y="84"
        width="86"
        height="56"
        fill="var(--bg)"
        stroke="var(--accent)"
        strokeWidth="1"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0.3 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.4, delay: 0.5 }}
      />
      <rect x="366" y="92" width="6" height="6" fill="var(--accent)" />
      <text
        x="401"
        y="116"
        textAnchor="middle"
        fill="var(--fg)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
      >
        CONFIDENCE
      </text>
    </svg>
  );
}
