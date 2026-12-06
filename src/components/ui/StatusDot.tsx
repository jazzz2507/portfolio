export interface StatusDotProps {
  readonly className?: string;
}

export function StatusDot({ className = '' }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      className={`status-dot inline-block h-2 w-2 shrink-0 rounded-full bg-bar-accent ${className}`.trim()}
    />
  );
}
