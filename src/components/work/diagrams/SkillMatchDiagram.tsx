import { motion, useReducedMotion } from 'framer-motion';

const VIEWPORT = { once: true, margin: '-10%' } as const;

export function SkillMatchDiagram() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <svg
      role="img"
      aria-label="SkillMatch relational schema Users, Skills, and Teams connected to Flask API and Vercel / Render deployment"
      viewBox="0 0 460 166"
      className="w-full h-auto block"
    >
      <text
        x="16"
        y="20"
        fill="var(--fg-2)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        letterSpacing="1.2"
      >
        RELATIONAL SCHEMA // DECOUPLED DEPLOY
      </text>

      {[
        { title: 'USERS', x: 16, y: 36 },
        { title: 'SKILLS', x: 16, y: 78 },
        { title: 'TEAMS', x: 16, y: 120 },
      ].map((table, idx) => (
        <g key={table.title}>
          <rect
            x={table.x}
            y={table.y}
            width="112"
            height="30"
            fill="var(--bg)"
            stroke="var(--fg-3)"
            strokeWidth="1"
          />
          <rect x={table.x + 8} y={table.y + 12.5} width="5" height="5" fill="var(--accent)" />
          <text
            x={table.x + 22}
            y={table.y + 18.5}
            fill="var(--fg)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            {table.title}
          </text>
          <motion.path
            d={`M 128 ${table.y + 15} L 194 93`}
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

      <line x1="72" y1="66" x2="72" y2="78" stroke="var(--fg-3)" strokeWidth="1" />
      <line x1="72" y1="108" x2="72" y2="120" stroke="var(--fg-3)" strokeWidth="1" />

      <rect
        x="194"
        y="67"
        width="106"
        height="52"
        fill="var(--bg)"
        stroke="var(--fg-3)"
        strokeWidth="1"
      />
      <text
        x="247"
        y="90"
        textAnchor="middle"
        fill="var(--fg)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
      >
        FLASK API
      </text>
      <text
        x="247"
        y="107"
        textAnchor="middle"
        fill="var(--fg-2)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
      >
        MYSQL · AIVEN
      </text>

      <motion.path
        d="M 300 93 L 342 93"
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
      <path d="M 336 89 L 343 93 L 336 97" fill="none" stroke="var(--accent)" strokeWidth="1" />

      <rect
        x="344"
        y="61"
        width="100"
        height="64"
        fill="var(--bg)"
        stroke="var(--accent)"
        strokeWidth="1"
      />
      <text
        x="394"
        y="89"
        textAnchor="middle"
        fill="var(--fg)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
      >
        VERCEL /
      </text>
      <text
        x="394"
        y="106"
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
