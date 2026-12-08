import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

const base = (props: IconProps): IconProps => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

/** شعار رأس الثعلب الخاص ببراند FOX */
export function FoxMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M11.5 13.5 23.6 27 32 21.6 40.4 27 52.5 13.5 48.8 38.6C45.2 48.4 38.6 52.4 32 52.4S18.8 48.4 15.2 38.6Z"
        fill="#FF4A1C"
      />
      <path
        d="M11.5 13.5 23.6 27 20 30.5 14.8 24.6Z"
        fill="#D6360C"
        opacity="0.55"
      />
      <path
        d="M52.5 13.5 40.4 27 44 30.5 49.2 24.6Z"
        fill="#D6360C"
        opacity="0.55"
      />
      <circle cx="25.2" cy="32.6" r="2.7" fill="#17150E" />
      <circle cx="38.8" cy="32.6" r="2.7" fill="#17150E" />
      <path d="M30.1 38.2 32 40l1.9-1.8c-.4 1.7-1.1 2.6-1.9 2.6s-1.5-.9-1.9-2.6Z" fill="#17150E" />
      <path
        d="M25.4 43.4c2 2.3 4.2 3.5 6.6 3.5s4.6-1.2 6.6-3.5c-1.9 1.2-4.1 1.8-6.6 1.8s-4.7-.6-6.6-1.8Z"
        fill="#FFF6F0"
      />
    </svg>
  );
}

export const SearchIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.6-3.6" />
  </svg>
);

export const BagIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 8h12l-1 12.2a1.8 1.8 0 0 1-1.8 1.8H8.8A1.8 1.8 0 0 1 7 20.2Z" />
    <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
  </svg>
);

export const CloseIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const MenuIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronLeftIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m15 6-6 6 6 6" />
  </svg>
);

export const ChevronRightIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const ArrowLeftIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
);

export const PlusIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
  </svg>
);

export const TrashIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-1 13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 7" />
    <path d="M10 11v6M14 11v6" />
  </svg>
);

export const HeartIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 20s-7.5-4.6-9.6-9.2C1 7.4 3 4.5 6.2 4.5c1.9 0 3.4 1 4.3 2.4.9-1.4 2.4-2.4 4.3-2.4 3.2 0 5.2 2.9 3.8 6.3C19.5 15.4 12 20 12 20Z" />
  </svg>
);

export const BoltIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
  </svg>
);

export const RulerIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 15 15 3l6 6L9 21Z" />
    <path d="m7 11 2 2M10 8l2 2M13 5l2 2M4 14l2 2" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m4 12.5 5 5L20 6.5" />
  </svg>
);

export const ShieldIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3 5 6v5c0 4.6 3 8.4 7 10 4-1.6 7-5.4 7-10V6Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const TruckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 6.5h11v10H3z" />
    <path d="M14 10h4l3 3v3.5h-7" />
    <circle cx="7" cy="18" r="1.8" />
    <circle cx="17.5" cy="18" r="1.8" />
  </svg>
);

export const RefreshIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 11a8 8 0 0 0-14-5.3L4 8" />
    <path d="M4 4v4h4" />
    <path d="M4 13a8 8 0 0 0 14 5.3L20 16" />
    <path d="M16 16h4v4" />
  </svg>
);

export const StarIcon = ({ className = "h-4 w-4", ...rest }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...rest}>
    <path d="M12 2.6l2.85 5.78 6.38.93-4.62 4.5 1.09 6.35L12 17.16l-5.7 3 1.09-6.35-4.62-4.5 6.38-.93Z" />
  </svg>
);

export const PhoneIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);

export const PinIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const NoteIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 4h14a1 1 0 0 1 1 1v12l-4 4H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
    <path d="M16 21v-4h4M8 9h8M8 13h5" />
  </svg>
);

export const UserIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
  </svg>
);

export const FilterIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 6h16M7 12h10M10 18h4" />
  </svg>
);

export const CopyIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </svg>
);

export const BoxIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" />
    <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
  </svg>
);

export const SparklesIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
  </svg>
);

export const WhatsAppIcon = ({ className = "h-5 w-5", ...rest }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...rest}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.13c-.24.68-1.4 1.31-1.93 1.39-.49.07-1.1.1-1.77-.11-.41-.13-.94-.31-1.62-.6-2.85-1.23-4.71-4.11-4.85-4.3-.14-.19-1.16-1.55-1.16-2.96 0-1.4.74-2.09 1-2.38.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.57.81 1.97.88 2.11.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.38-.41.51-.14.14-.28.29-.12.57.16.29.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.22 1.37.28.14.44.12.6-.07.16-.19.69-.8.87-1.08.18-.28.36-.23.61-.14.25.09 1.59.75 1.86.89.28.14.46.21.53.32.07.1.07.61-.17 1.29Z" />
  </svg>
);

export const InstagramIcon = ({ className = "h-5 w-5", ...rest }: IconProps) => (
  <svg {...base({ className, ...rest })}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </svg>
);

export const FacebookIcon = ({ className = "h-5 w-5", ...rest }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...rest}>
    <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.26-1.5 1.55-1.5h1.65V4.3c-.29-.04-1.27-.12-2.42-.12-2.4 0-4.04 1.47-4.04 4.16v2.46H7.5V14h2.74v8Z" />
  </svg>
);

export const TikTokIcon = ({ className = "h-5 w-5", ...rest }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...rest}>
    <path d="M16.6 3c.4 2 1.7 3.5 3.9 3.7v2.8c-1.4.1-2.7-.3-3.9-1v6.1c0 3.6-2.5 6-5.8 5.7-3-.3-5-2.7-4.6-5.7.4-2.9 3-4.9 6.1-4.5v2.9c-.5-.2-1-.2-1.6-.1-1.2.2-2 1.2-1.9 2.4.1 1.3 1.2 2.2 2.5 2.1 1.4-.1 2.3-1.1 2.3-2.7V3Z" />
  </svg>
);
