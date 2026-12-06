import type { ReactNode } from 'react';

export interface ContainerProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-content px-4 sm:px-6 lg:pl-32 lg:pr-12 2xl:px-12 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
