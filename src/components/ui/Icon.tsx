export type IconName =
  | 'arrow-up-right'
  | 'external-link'
  | 'github'
  | 'linkedin'
  | 'mail';

export interface IconProps {
  readonly name: IconName;
  readonly className?: string;
}

export function Icon({ name, className = 'w-4 h-4' }: IconProps) {
  switch (name) {
    case 'arrow-up-right':
      return (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className={className}
        >
          <path d="M4.5 11.5L11.5 4.5" />
          <path d="M5.5 4.5H11.5V10.5" />
        </svg>
      );
    case 'external-link':
      return (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className={className}
        >
          <path d="M6.5 3.5H3.5V12.5H12.5V9.5" />
          <path d="M9 2.5H13.5V7" />
          <path d="M7.5 8.5L13.5 2.5" />
        </svg>
      );
    case 'github':
      return (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
          className={className}
        >
          <path d="M8 1.2a6.8 6.8 0 0 0-2.15 13.25c.34.06.46-.15.46-.33v-1.17c-1.88.41-2.28-.91-2.28-.91-.31-.78-.75-.99-.75-.99-.61-.42.05-.41.05-.41.68.05 1.03.7 1.03.7.6 1.03 1.58.73 1.96.56.06-.44.24-.73.43-.9-1.5-.17-3.08-.75-3.08-3.34 0-.74.26-1.34.7-1.81-.07-.17-.3-.86.07-1.8 0 0 .57-.18 1.87.69a6.5 6.5 0 0 1 3.4 0c1.3-.87 1.87-.69 1.87-.69.37.94.14 1.63.07 1.8.43.47.7 1.07.7 1.81 0 2.6-1.58 3.17-3.09 3.34.24.21.46.62.46 1.25v1.85c0 .18.12.39.47.33A6.8 6.8 0 0 0 8 1.2Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
          className={className}
        >
          <path d="M2.5 1.5A1 1 0 0 0 1.5 2.5v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-11ZM4.7 6.3v6.2H3V6.3h1.7Zm.1-1.9a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm7.7 4.4v3.7h-1.7V9.1c0-.8-.3-1.4-1.1-1.4-.6 0-.9.4-1.1.8-.1.2-.1.4-.1.6v3.4H6.8V6.3h1.6v.9c.2-.4.7-1 1.7-1 1.3 0 2.4.8 2.4 2.6Z" />
        </svg>
      );
    case 'mail':
      return (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className={className}
        >
          <rect x="2" y="3.5" width="12" height="9" />
          <path d="M2.5 4L8 8.5L13.5 4" />
        </svg>
      );
  }
}
