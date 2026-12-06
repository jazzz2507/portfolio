import type { ReactNode } from 'react';
import { Icon } from './Icon';

export interface EditorialLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly external?: boolean;
  readonly arrow?: 'up-right' | 'external' | 'none';
  readonly className?: string;
  readonly dataProjectLink?: boolean;
  readonly onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function EditorialLink({
  href,
  children,
  external = false,
  arrow = 'none',
  className = '',
  dataProjectLink = false,
  onClick,
}: EditorialLinkProps) {
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <a
      href={href}
      onClick={onClick}
      data-project-link={dataProjectLink ? 'true' : undefined}
      className={`editorial-link group gap-2 text-fg transition-colors duration-150 ease-out ${className}`.trim()}
      {...externalProps}
    >
      <span className="min-w-0">{children}</span>
      {arrow === 'up-right' && (
        <Icon
          name="arrow-up-right"
          className="h-3 w-3 shrink-0 transition-transform duration-150 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none"
        />
      )}
      {arrow === 'external' && (
        <Icon
          name="external-link"
          className="h-3 w-3 shrink-0 transition-transform duration-150 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none"
        />
      )}
      {external && <span className="visually-hidden"> (opens in new tab)</span>}
    </a>
  );
}
