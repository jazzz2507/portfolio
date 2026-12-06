import { motion, useReducedMotion } from 'framer-motion';

const VIEWPORT = { once: true, margin: '-10%' } as const;

export function BuyOrWaitDiagram() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <svg
      role="img"
      aria-label="Buy or Wait decoupled architecture: Gemini 1.5 Flash OCR feeding Python Pandas Engine and 90-day projection timeline"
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
        NEURO-SYMBOLIC DECOUPLING
      </text>

      <motion.rect
        x="16"
        y="48"
        width="176"
        height="72"
        pathLength={1}
        strokeDasharray="1"
        fill="var(--bg)"
        stroke="var(--fg-3)"
        strokeWidth="1"
        initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
      <rect x="24" y="56" width="6" height="6" fill="var(--accent)" />
      <text
        x="104"
        y="80"
        textAnchor="middle"
        fill="var(--fg)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
      >
        GEMINI 1.5 FLASH
      </text>
      <text
        x="104"
        y="98"
        textAnchor="middle"
        fill="var(--fg-2)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
      >
        MULTIMODAL OCR
      </text>

      <motion.path
        d="M 192 84 L 266 84"
        pathLength={1}
        strokeDasharray="1"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1"
        initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.45, delay: 0.25, ease: 'easeOut' }}
      />
      <path d="M 260 80 L 267 84 L 260 88" fill="none" stroke="var(--accent)" strokeWidth="1" />

      <motion.rect
        x="268"
        y="48"
        width="176"
        height="72"
        pathLength={1}
        strokeDasharray="1"
        fill="var(--bg)"
        stroke="var(--fg-3)"
        strokeWidth="1"
        initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
      />
      <rect x="276" y="56" width="6" height="6" fill="var(--fg)" />
      <text
        x="356"
        y="80"
        textAnchor="middle"
        fill="var(--fg)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
      >
        PYTHON / PANDAS
      </text>
      <text
        x="356"
        y="98"
        textAnchor="middle"
        fill="var(--fg-2)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
      >
        DETERMINISTIC ENGINE
      </text>

      <text
        x="16"
        y="150"
        fill="var(--fg-2)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
        letterSpacing="1.2"
      >
        90-DAY PROJECTION
      </text>

      <motion.path
        d="M 16 176 L 444 176"
        pathLength={1}
        strokeDasharray="1"
        fill="none"
        stroke="var(--fg-3)"
        strokeWidth="1"
        initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
      />

      {[
        { x: 16, label: '0D' },
        { x: 158, label: '30D' },
        { x: 300, label: '60D' },
        { x: 444, label: '90D' },
      ].map((tick, idx) => (
        <g key={tick.label}>
          <line
            x1={tick.x}
            y1="170"
            x2={tick.x}
            y2="182"
            stroke={idx === 3 ? 'var(--accent)' : 'var(--fg-3)'}
            strokeWidth="1"
          />
          <text
            x={tick.x}
            y="198"
            textAnchor={idx === 0 ? 'start' : idx === 3 ? 'end' : 'middle'}
            fill={idx === 3 ? 'var(--accent)' : 'var(--fg-2)'}
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
          >
            {tick.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
