import type { JSX } from "react";

type IconProps = { className?: string };
export type IconComponent = (props: IconProps) => JSX.Element;

const base = "w-5 h-5";

export function RocketIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.75c3.5 1 6 4.5 5.7 9.3-1.9.4-3.7 1.4-5.1 2.8l-2.7 2.7-3-3 2.7-2.7c1.4-1.4 2.4-3.2 2.8-5.1.3-1.5.3-3.1-.4-4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.4 14.6l-2 .5c-.6.15-1.05.6-1.2 1.2l-1.1 4.5 4.5-1.1c.6-.15 1.05-.6 1.2-1.2l.5-2M6 18l-2.2 2.2" />
    </svg>
  );
}

export function BriefcaseIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 8.25A2.25 2.25 0 016 6h12a2.25 2.25 0 012.25 2.25v9A2.25 2.25 0 0118 19.5H6a2.25 2.25 0 01-2.25-2.25v-9z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 6V5.25A2.25 2.25 0 0111.25 3h1.5A2.25 2.25 0 0115 5.25V6M3.75 12.75h16.5" />
    </svg>
  );
}

export function LaptopCodeIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="3.75" y="5.25" width="16.5" height="10.5" rx="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 19.5h19.5M9.5 8.5L7.75 10.5l1.75 2M14.5 8.5l1.75 2-1.75 2" />
    </svg>
  );
}

export function ClipboardListIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3.75h6a.75.75 0 01.75.75v1.5H8.25v-1.5A.75.75 0 019 3.75z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h12a1.5 1.5 0 011.5 1.5v11.25a1.5 1.5 0 01-1.5 1.5H6a1.5 1.5 0 01-1.5-1.5V7.5A1.5 1.5 0 016 6z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 11.25h7.5M8.25 14.5h7.5M8.25 17.75h4.5" />
    </svg>
  );
}

export function UserIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 8.25a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 20.25a7.5 7.5 0 0115 0" />
    </svg>
  );
}

export function CreditCardIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="2.75" y="5.75" width="18.5" height="12.5" rx="2" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.75 9.75h18.5M6 14.25h4" />
    </svg>
  );
}

export function ShieldCheckIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7.5 3v5.25c0 4.5-3 8.25-7.5 9.75-4.5-1.5-7.5-5.25-7.5-9.75V6L12 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.25l2 2 4-4.5" />
    </svg>
  );
}

export function QuestionMarkCircleIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <circle cx="12" cy="12" r="9" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 9.25a2.5 2.5 0 114 2c-.6.5-1.5.9-1.5 2M12 16.5h.01" />
    </svg>
  );
}

export function SearchIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
    </svg>
  );
}

export function HandshakeIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 10.5l3.5-2.25a2 2 0 012.1 0l2.4 1.5M21.5 10.5L18 8.25a2 2 0 00-2.1 0l-2.4 1.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 8.25L10.5 13a1.6 1.6 0 002.25 0l.25-.25a1.6 1.6 0 000-2.25L11 8.5M18 8.25L13.5 13" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 10.5l1.75 4.5a2 2 0 001.85 1.25H8M21.5 10.5l-1.75 4.5a2 2 0 01-1.85 1.25H16" />
    </svg>
  );
}

export function LockIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="5.25" y="10.5" width="13.5" height="9.75" rx="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 10.5V7.5a3.75 3.75 0 117.5 0v3M12 14.5v2.25" />
    </svg>
  );
}

export function NoSymbolIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <circle cx="12" cy="12" r="9" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12" />
    </svg>
  );
}

export function ScrollTextIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 3.75h10.5a1.5 1.5 0 011.5 1.5V18a2.25 2.25 0 01-2.25 2.25H8.25A2.25 2.25 0 016 18V3.75z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6.75A1.5 1.5 0 004.5 8.25V18a2.25 2.25 0 002.25 2.25M9 8.25h6M9 11.25h6M9 14.25h3.5" />
    </svg>
  );
}

export function AlertTriangleIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.5l9.5 16.5h-19L12 3.5z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75v4.25M12 16.75h.01" />
    </svg>
  );
}

export function StarIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.5l2.6 5.4 5.9.75-4.3 4.1 1.1 5.9L12 16.9l-5.3 2.75 1.1-5.9-4.3-4.1 5.9-.75L12 3.5z" />
    </svg>
  );
}

export function PencilIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 4.5l3 3L8.25 18.75l-4 1 1-4L16.5 4.5z" />
    </svg>
  );
}

export function IdCardIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="2.75" y="5.25" width="18.5" height="13.5" rx="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="11" r="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 16c.5-1.5 1.7-2.25 3-2.25s2.5.75 3 2.25M14 9.75h4.5M14 12.75h4.5" />
    </svg>
  );
}

export function EnvelopeIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="2.75" y="5.25" width="18.5" height="13.5" rx="2" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 6.5l8.5 6.5 8.5-6.5" />
    </svg>
  );
}

export function CheckCircleIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <circle cx="12" cy="12" r="9" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 12.25l2.5 2.5 5-5.5" />
    </svg>
  );
}

export function ZapIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 2.5L4.5 13.75h6l-1.25 7.75 9-12.5h-6.5l1-6.5z" />
    </svg>
  );
}

export function ChatBubbleIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 5.25h16a1 1 0 011 1v9.5a1 1 0 01-1 1H9l-4.5 3.5v-3.5H4a1 1 0 01-1-1v-9.5a1 1 0 011-1z" />
    </svg>
  );
}

export function BookOpenIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5c-1.5-1.2-3.6-1.75-6-1.75v13c2.4 0 4.5.55 6 1.75V6.5zM12 6.5c1.5-1.2 3.6-1.75 6-1.75v13c-2.4 0-4.5.55-6 1.75" />
    </svg>
  );
}

export function BarChartIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5v-6M12 19.5V5.5M19.5 19.5v-10" />
    </svg>
  );
}

export function DocumentAlertIcon({ className = base }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 3.75h8l4.25 4.25V18.5A1.75 1.75 0 0116.5 20.25h-9A1.75 1.75 0 015.75 18.5V5.5A1.75 1.75 0 016 3.75z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 4v4h4M12 10.5v3.5M12 16.5h.01" />
    </svg>
  );
}
