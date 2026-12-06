export interface CrosshairMarksProps {
  readonly variant?: 'rule' | 'accent';
}

function Crosshair({ colorClass }: { readonly colorClass: string }) {
  return (
    <svg
      aria-hidden="true"
      width="11"
      height="11"
      viewBox="0 0 11 11"
      fill="none"
      className={colorClass}
    >
      <path d="M5.5 0V11M0 5.5H11" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function CrosshairMarks({ variant = 'rule' }: CrosshairMarksProps) {
  const colorClass = variant === 'accent' ? 'text-accent' : 'text-fg-3';

  return (
    <div aria-hidden="true" className="pointer-events-none">
      <span className="absolute -top-1 -left-1">
        <Crosshair colorClass={colorClass} />
      </span>
      <span className="absolute -top-1 -right-1">
        <Crosshair colorClass={colorClass} />
      </span>
      <span className="absolute -bottom-1 -left-1">
        <Crosshair colorClass={colorClass} />
      </span>
      <span className="absolute -bottom-1 -right-1">
        <Crosshair colorClass={colorClass} />
      </span>
    </div>
  );
}
