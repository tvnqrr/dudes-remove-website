"use client";

import { motion } from "framer-motion";
import { useId } from "react";

/** Cutaway junk truck. The pile inside is revealed bottom-up to `fill` (0–1). */
export default function Truck({ fill, label, className = "" }: { fill: number; label?: string; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const top = 82;
  const bottom = 222;
  const h = (bottom - top) * fill;
  const lineY = bottom - h;
  const spring = { type: "spring", stiffness: 120, damping: 20 } as const;
  const S = "var(--accent-lime)";
  const D = "#0d100c";

  return (
    <svg viewBox="0 0 640 290" className={`w-full ${className}`} role="img" aria-label={`Junk truck, ${label ?? ""} load`}>
      <defs>
        <clipPath id={`pile-${uid}`}>
          <motion.rect x="40" width="360" initial={false} animate={{ y: lineY - 14, height: h + 14 }} transition={spring} />
        </clipPath>
        <pattern id={`hatch-${uid}`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <path d="M0 0v10" stroke="rgba(163,230,53,0.08)" strokeWidth="2" />
        </pattern>
      </defs>

      {/* speed lines */}
      <g stroke={S} strokeLinecap="round" opacity=".55">
        <path d="M2 120h18M8 150h22M0 180h16" strokeWidth="3" />
      </g>

      {/* bed interior */}
      <rect x="44" y="70" width="354" height="158" rx="6" fill="#0a0c09" />
      <rect x="44" y="70" width="354" height="158" rx="6" fill={`url(#hatch-${uid})`} />

      {/* the pile */}
      <g clipPath={`url(#pile-${uid})`} stroke={S} strokeWidth="1.8" strokeLinejoin="round">
        {/* couch */}
        <rect x="56" y="178" width="128" height="22" rx="6" fill={D} />
        <rect x="50" y="196" width="140" height="20" rx="5" fill="rgba(163,230,53,0.14)" />
        <path d="M60 216v6M180 216v6" />
        {/* boxes */}
        <rect x="196" y="186" width="48" height="36" fill={D} />
        <path d="M196 196h48M220 186v10" opacity=".7" />
        <rect x="248" y="198" width="46" height="24" fill="rgba(163,230,53,0.1)" />
        {/* washer */}
        <rect x="300" y="174" width="46" height="48" rx="4" fill={D} />
        <circle cx="323" cy="201" r="13" fill="none" />
        <path d="M306 182h12" />
        {/* bag */}
        <path d="M354 222c-6-14-2-30 12-36l-4-6 10 2 8-4-2 8c10 8 10 24 4 36z" fill="rgba(163,230,53,0.14)" />
        {/* fridge on its side */}
        <rect x="196" y="148" width="132" height="36" rx="5" fill={D} />
        <path d="M244 148v36M206 158v16" />
        {/* office chair */}
        <path d="M70 176l8-38h40l-6 38" fill={D} />
        <path d="M94 138v-8M80 130h30" />
        {/* branches */}
        <path d="M332 176c10-20 24-34 50-48M350 152l-12-16M366 140l10-18M342 166l-20 4" fill="none" />
        <path d="M384 126c4-6 9-8 14-7-1 6-6 9-14 7zM336 134c-6-4-8-9-6-14 6 2 8 7 6 14z" fill="rgba(163,230,53,0.3)" />
        {/* mattress, leaning */}
        <path d="M120 176 150 110l46 8-26 58z" fill="rgba(163,230,53,0.12)" />
        <path d="M134 150l38 6M142 132l36 6" opacity=".6" />
        {/* drywall sheets */}
        <path d="M200 146l20-50 70 10-18 40z" fill={D} />
        <path d="M214 146l18-44 62 9" fill="none" opacity=".6" />
        {/* tire */}
        <circle cx="318" cy="124" r="20" fill={D} />
        <circle cx="318" cy="124" r="8" fill="none" />
        {/* top boxes */}
        <rect x="60" y="96" width="44" height="40" fill="rgba(163,230,53,0.1)" />
        <path d="M60 108h44" opacity=".6" />
        <rect x="350" y="92" width="36" height="34" fill={D} />
        <path d="M250 84c8-4 18-3 24 4l-6 14h-16z" fill="rgba(163,230,53,0.14)" />
      </g>

      {/* fill line */}
      <motion.g initial={false} animate={{ y: lineY }} transition={spring}>
        <path d="M44 0h354" stroke={S} strokeWidth="1.5" strokeDasharray="6 6" />
        {label && (
          <g transform="translate(398 0)">
            <rect x="-118" y="-26" width="112" height="20" rx="4" fill={S} />
            <text x="-62" y="-12" textAnchor="middle" fontSize="11" fontWeight="700" fill="#070807" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>
              {label}
            </text>
          </g>
        )}
      </motion.g>

      {/* bed frame: stake sides */}
      <rect x="40" y="66" width="362" height="166" rx="8" fill="none" stroke={S} strokeWidth="3" />
      <g stroke={S} strokeWidth="1.5" opacity=".35">
        <path d="M130 68v162M220 68v162M310 68v162" />
      </g>

      {/* cab */}
      <path d="M412 232V118q0-12 12-12h96l52 52h26q12 0 12 12v62z" fill="#111411" stroke={S} strokeWidth="3" strokeLinejoin="round" />
      <path d="M430 122h84l38 38H430z" fill="rgba(163,230,53,0.12)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      <path d="M492 166v54M500 178h12" stroke={S} strokeWidth="2" strokeLinecap="round" opacity=".7" />
      <text x="436" y="190" fontSize="17" fill="#f8fafc" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontStyle: "italic" }}>DUDES</text>
      <rect x="434" y="196" width="52" height="14" rx="2" fill={S} />
      <text x="438" y="207.5" fontSize="12" fill="#070807" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontStyle: "italic", letterSpacing: "0.06em" }}>REMOVE</text>
      <rect x="596" y="172" width="12" height="14" rx="3" fill={S} />

      {/* chassis + wheels */}
      <rect x="30" y="230" width="586" height="12" rx="4" fill="#1a1f18" />
      {[120, 318, 520].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="246" r="36" fill="#070807" />
          <circle cx={cx} cy="246" r="30" fill="#151914" stroke={S} strokeWidth="2.5" />
          <circle cx={cx} cy="246" r="11" fill="none" stroke={S} strokeWidth="2" opacity=".7" />
        </g>
      ))}
      <path d="M0 282h640" stroke="rgba(248,250,252,0.12)" strokeWidth="1.5" strokeDasharray="2 8" />
    </svg>
  );
}
