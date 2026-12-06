import { motion, useReducedMotion } from 'framer-motion';

const VIEWPORT = { once: true, margin: '-10%' } as const;

export function SkillMatchDiagram() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <svg
      role="img"
      aria-label="SkillMatch relational schema Users, Skills, and Teams connected to Flask API and Vercel / Render deployment"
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
        RELATIONAL SCHEMA // DECOUPLED DEPLOY
      </text>

      {[
        { title: 'USERS', x: 16, y: 46 },
        { title: 'SKILLS', x: 16, y: 102 },
        { title: 'TEAMS', x: 16, y: 158 },
      ].map((table, idx) => (
        <g key={table.title}>
          <rect
            x={table.x}
            y={table.y}
            width="112"
            height="36"
            fill="var(--bg)"
            stroke="var(--fg-3)"
            strokeWidth="1"
          />
          <rect x={table.x + 8} y={table.y + 15} width="5" height="5" fill="var(--accent)" />
          <text
            x={table.x + 22}
            y={table.y + 22}
            fill="var(--fg)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            {table.title}
          </text>
          <motion.path
            d={`M 128 ${table.y + 18} L 194 120`}
            pathLength={1}
            strokeDasharray="1"
            fill="none"
            stroke={idx === 1 ? 'var(--accent)' : 'var(--fg-3)'}
            strokeWidth="1"
            initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
            whileInView={{ strokeDashoffset: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
          />
        </g>
      ))}

      <line x1="72" y1="82" x2="72" y2="102" stroke="var(--fg-3)" strokeWidth="1" />
      <line x1="72" y1="138" x2="72" y2="158" stroke="var(--fg-3)" strokeWidth="1" />

      <rect
        x="194"
        y="94"
        width="106"
        height="52"
        fill="var(--bg)"
        stroke="var(--fg-3)"
        strokeWidth="1"
      />
      <text
        x="247"
        y="117"
        textAnchor="middle"
        fill="var(--fg)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
      >
        FLASK API
      </text>
      <text
        x="247"
        y="134"
        textAnchor="middle"
        fill="var(--fg-2)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
      >
        MYSQL · AIVEN
      </text>

      <motion.path
        d="M 300 120 L 342 120"
        pathLength={1}
        strokeDasharray="1"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1"
        initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.45, delay: 0.35, ease: 'easeOut' }}
      />
      <path d="M 336 116 L 343 120 L 336 124" fill="none" stroke="var(--accent)" strokeWidth="1" />

      <rect
        x="344"
        y="84"
        width="100"
        height="72"
        fill="var(--bg)"
        stroke="var(--accent)"
        strokeWidth="1"
      />
      <text
        x="394"
        y="114"
        textAnchor="middle"
        fill="var(--fg)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
      >
        VERCEL /
      </text>
      <text
        x="394"
        y="132"
        textAnchor="middle"
        fill="var(--fg)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
      >
        RENDER
      </text>
    </svg>
  );
}
