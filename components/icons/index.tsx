import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 24, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    focusable: false,
    ...props,
  } as const;
}

/** Gear-shift (H pattern) icon used for gearbox specs. */
export function GearboxIcon(props: IconProps) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" {...base(props)}>
      <circle cx="5" cy="4" r="1.6" />
      <circle cx="12" cy="4" r="1.6" />
      <circle cx="19" cy="4" r="1.6" />
      <circle cx="5" cy="20" r="1.6" />
      <circle cx="12" cy="20" r="1.6" />
      <path d="M5 5.6v12.8M12 5.6v12.8M19 5.6V12H5" />
    </svg>
  );
}

/** Car door icon. */
export function DoorIcon(props: IconProps) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" {...base(props)}>
      <path d="M4 13.5 10.5 5H19a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="M4.5 13H20M14 16.5h3" />
    </svg>
  );
}

/** Map pin standing on a base, for the Availability feature. */
export function PinOnBaseIcon(props: IconProps) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...base(props)}>
      <path d="M12 19.5s-5.5-5-5.5-9.6a5.5 5.5 0 0 1 11 0c0 4.6-5.5 9.6-5.5 9.6z" />
      <circle cx="12" cy="9.8" r="2" />
      <path d="M8 17.2c-2.7.4-4.5 1.2-4.5 2.1 0 1.3 3.8 2.2 8.5 2.2s8.5-.9 8.5-2.2c0-.9-1.8-1.7-4.5-2.1" />
    </svg>
  );
}

/** Wallet icon for the Savings feature. */
export function WalletIcon(props: IconProps) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" {...base(props)}>
      <path d="M4.5 5.5h12.5a1.5 1.5 0 0 1 1.5 1.5v2.5M3 7a1.5 1.5 0 0 1 1.5-1.5M3 7v11a1.5 1.5 0 0 0 1.5 1.5H19a1.5 1.5 0 0 0 1.5-1.5v-8.5H4.5A1.5 1.5 0 0 1 3 7z" />
      <path d="M20.5 12h-3.5a1.75 1.75 0 0 0 0 3.5h3.5z" />
    </svg>
  );
}

/** Side view car outline for the Comfort feature and the vehicle tabs. */
export function CarSideIcon(props: IconProps) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" {...base(props)}>
      <path d="M3 15.5v-2.2c0-.8.5-1.4 1.3-1.6l2.2-.5 2.3-3a2 2 0 0 1 1.6-.7h4.2a2 2 0 0 1 1.5.7l2.6 3 1.6.4c.8.2 1.2.9 1.2 1.6v2.3a.8.8 0 0 1-.8.8h-1.2M3 15.5a.8.8 0 0 0 .8.8H5M9 16.3h6" />
      <circle cx="7" cy="16.3" r="2" />
      <circle cx="17" cy="16.3" r="2" />
      <path d="M6.5 11.2h11.8M12 7.5v3.7" />
    </svg>
  );
}

/** Filled purple circle with a white check. */
export function CheckCircleIcon({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable={false} className={className}>
      <circle cx="12" cy="12" r="12" fill="#5937E0" />
      <path d="m7.2 12.3 3.1 3.1 6.5-6.6" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Opening quotation mark (“) for review cards. */
export function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg width="40" height="32" viewBox="0 0 40 32" aria-hidden focusable={false} className={className} fill="currentColor">
      <path d="M8.6 31.5a8.1 8.1 0 0 1-8.1-8.1C.5 13.3 5.6 5.1 13.9.5l2 3.1C11.1 6.6 8.6 10 8.1 14.3a8.1 8.1 0 1 1 .5 17.2z" />
      <path d="M30.6 31.5a8.1 8.1 0 0 1-8.1-8.1c0-10.1 5.1-18.3 13.4-22.9l2 3.1c-4.8 3-7.3 6.4-7.8 10.7a8.1 8.1 0 1 1 .5 17.2z" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path
        fill="#fff"
        d="M13.4 24v-9h3l.45-3.5H13.4V9.3c0-1 .28-1.7 1.72-1.7h1.84V4.47a24.6 24.6 0 0 0-2.68-.14c-2.65 0-4.47 1.62-4.47 4.6v2.57H6.8V15h3.01v8.8z"
      />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <rect x="6.4" y="6.4" width="11.2" height="11.2" rx="3.2" fill="none" stroke="#fff" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.7" fill="none" stroke="#fff" strokeWidth="1.5" />
      <circle cx="15.2" cy="8.8" r="0.85" fill="#fff" />
    </svg>
  );
}

export function XLogoIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path
        fill="#fff"
        transform="translate(6.6 6.8) scale(0.45)"
        d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
      />
    </svg>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <rect x="6" y="7.8" width="12" height="8.4" rx="2.4" fill="#fff" />
      <path d="M10.6 10.1v4l3.5-2z" fill="currentColor" />
    </svg>
  );
}

/** Thin wide chevron used in the booking form selects (16 × 16). */
export function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden focusable={false} className={className} fill="none">
      <path d="M1 5.5 8 11l7-5.5" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Table-style calendar icon used in the booking form date fields (18 × 18). */
export function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden focusable={false} className={className} fill="none">
      <rect x="2" y="2.5" width="14" height="13.5" rx="1.2" stroke="currentColor" strokeWidth={1.4} />
      <path d="M2 3.7c0-.66.54-1.2 1.2-1.2h11.6c.66 0 1.2.54 1.2 1.2V6.5H2z" fill="currentColor" />
      <path d="M6.7 6.5V16M11.3 6.5V16M2 11.2h14" stroke="currentColor" strokeWidth={1.2} />
    </svg>
  );
}
