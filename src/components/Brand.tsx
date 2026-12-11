import type { SVGProps } from "react";
import type { ServiceId } from "@/lib/site";

/** Dry-brush lime swipe: ragged ends + streaks, stretches to its box. */
export function Brush({ className = "", color = "var(--accent-lime)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 400 60" preserveAspectRatio="none" className={className} aria-hidden>
      <path
        fill={color}
        d="M6 22c3-5 1-9 9-10 30-3 62-6 96-6 50 0 98 1 146-1 38-2 77-3 118 0 9 1 18 2 21 7 2 4-3 6-1 9 3 4 4 9-2 12-3 2 1 6-3 9-6 5-21 4-31 5-56 4-112 6-168 6-49 0-99 1-147-1-14-1-30 0-41-4-6-2-2-6-5-9-4-4 1-6 0-9-2-4 6-5 3-8z"
      />
      <path fill={color} opacity=".55" d="M28 53c60 2 120 3 180 1 50-1 100-3 150-1l-2 3c-60-1-120 1-180 2-50 0-100-1-148-2z" />
      <path fill="var(--bg-canvas)" opacity=".28" d="M60 18c80-3 160-3 250-1l-1 2c-80-1-160-1-248 1zM90 38c70-2 140-2 220 0l-1 2c-70-1-140-1-218 0z" />
    </svg>
  );
}

/** The mark: a slanted lime tile with junk getting kicked out of a bin. */
export function Mark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M9 4h34l-4 40H5z" fill="var(--accent-lime)" />
      <path d="M12 23h18l-2.2 15H14.2z" fill="none" stroke="#070807" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M10.5 23h21" stroke="#070807" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M22 18 33 9m0 0h-7m7 0v7" fill="none" stroke="#070807" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 29v5m5-5v5" stroke="#070807" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/** DUDES / REMOVE wordmark, REMOVE knocked out of a brush swipe. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex flex-col leading-none ${className}`}>
      <span className="display text-[22px] tracking-tight text-ink">Dudes</span>
      <span className="relative -mt-[2px] inline-block px-1.5">
        <Brush className="absolute inset-0 h-full w-full" />
        <span className="display relative text-[15px] tracking-[0.08em] text-ink-dark">Remove</span>
      </span>
    </span>
  );
}

export function Logo({ className = "", size = 52 }: { className?: string; size?: number }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/logo-round.png" alt="Dudes Remove" width={size} height={size} style={{ width: size, height: size }} className="rounded-full shadow-[0_0_24px_-6px_rgba(163,230,53,0.7)]" />
      <span className="hidden sm:block"><Wordmark /></span>
    </span>
  );
}

type P = SVGProps<SVGSVGElement>;
const base = { width: 28, height: 28, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const IconFurniture = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 15v-3.5A2.5 2.5 0 0 1 7.5 9h9a2.5 2.5 0 0 1 2.5 2.5V15" />
    <path d="M3 15.5a2 2 0 0 1 4 0V18h12v-2.5a2 2 0 0 1 4 0V22H3z" />
    <path d="M5 22v2.5M21 22v2.5" />
    <rect x="24.5" y="5" width="5" height="20" rx="1.2" />
    <path d="M24.5 12h5M26.5 8v2M26.5 14.5v3" />
  </svg>
);
export const IconHousehold = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 13h16v13H4z" />
    <path d="m4 13 3-4h16l-3 4M20 13l3-4v13l-3 4" />
    <path d="M10 17h4" />
    <path d="M21 7.5c1-2.6 3.2-3.8 6-3.5-.3 2.3-1.5 4-3.6 4.6" />
    <circle cx="26.5" cy="24" r="3" />
  </svg>
);
export const IconYard = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 27c3-8 9-14 20-21" />
    <path d="M11 20c-4 .5-6.5-1-7-4 3-.8 5.6.2 7 4zM15.5 15.5c-.5-3.8.8-6.6 3.8-7.8 1.1 3 0 5.8-3.8 7.8zM19 20.5c3.5-1.6 6.5-1 8.4 1.5-2.7 1.8-5.7 1.4-8.4-1.5zM21 11c1.5-3 4-4.3 7-3.9-.6 3-3 4.4-7 3.9z" />
  </svg>
);
export const IconReno = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 26h26" />
    <path d="M4 26v-5h9v5M13 26v-5h9v5M8.5 21v-5h9v5" />
    <path d="m19 14 7.5-7.5M24 4l5 5-2.5 2.5-5-5z" />
  </svg>
);
export const IconOffice = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="15" height="10" rx="1.5" />
    <path d="M10.5 15v3M7 18h7" />
    <path d="M22 12h6v7h-6zM21 19h8M25 19v5M21.5 27l3.5-3 3.5 3" />
    <path d="M3 22h15M5 22v5M16 22v5" />
  </svg>
);

export const SERVICE_ICON: Record<ServiceId, (p: P) => React.JSX.Element> = {
  furniture: IconFurniture,
  household: IconHousehold,
  yard: IconYard,
  reno: IconReno,
  office: IconOffice,
};

export const IconTikTok = (p: P) => (
  <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden {...p}>
    <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 0 0-.8-.1 5.8 5.8 0 1 0 5.8 5.8V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4s-1.9.1-3.3-1.6z" />
  </svg>
);
export const IconInstagram = (p: P) => (
  <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
  </svg>
);
