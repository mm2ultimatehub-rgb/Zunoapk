import { useId } from 'react';

interface ZunoLogoMarkProps {
  className?: string;
}

export function ZunoLogoMark({ className = 'h-7 w-7' }: ZunoLogoMarkProps) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--zuno-accent)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E4E4E7" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="18" fill="#12171D" stroke={`url(#${gradId})`} strokeWidth="1.5" />
      <circle cx="20" cy="20" r="13.5" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      <path
        d="M9.5 22.5 C12.5 14.5, 16.2 14.5, 19.5 20.5 C22.5 26, 26.2 26, 30.5 17.5"
        stroke="var(--zuno-accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="22.5" r="1.8" fill="#FFFFFF" />
      <circle cx="30.5" cy="17.5" r="1.8" fill="var(--zuno-accent)" />
    </svg>
  );
}
