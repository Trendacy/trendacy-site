"use client";

import { motion, type MotionValue } from "framer-motion";

export type Pose = "wave" | "point" | "flag" | "scout" | "fly";

type Props = {
  pose?: Pose;
  pupilX?: MotionValue<number>;
  pupilY?: MotionValue<number>;
  blink?: boolean;
  intense?: boolean;
  className?: string;
};

const I = "#241324";

export default function Trendy({ pose = "wave", pupilX, pupilY, blink = false, intense = false, className }: Props) {
  const glowR = intense ? 22 : 17;
  const glowO = intense ? 0.9 : 0.5;
  return (
    <svg viewBox="0 0 200 230" className={className} role="img" aria-label="Trendy, le robot éclaireur de Trendacy">
      <defs>
        <radialGradient id="eye" cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#B4FFF1" />
          <stop offset="55%" stopColor="#2FE6C8" />
          <stop offset="100%" stopColor="#15B89F" />
        </radialGradient>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
      </defs>

      {/* Antenne + onde */}
      <line x1="100" y1="52" x2="100" y2="22" stroke={I} strokeWidth="7" strokeLinecap="round" />
      <circle cx="100" cy="16" r="10" fill="#FF6B3D" stroke={I} strokeWidth="5" />
      <motion.g
        style={{ originX: "100px", originY: "16px" }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        <path d="M118 8 a 22 22 0 0 1 6 16" fill="none" stroke="#FFB23E" strokeWidth="5" strokeLinecap="round" />
        <path d="M128 0 a 34 34 0 0 1 9 24" fill="none" stroke="#FFB23E" strokeWidth="5" strokeLinecap="round" opacity=".55" />
      </motion.g>

      {/* Bras gauche (varie selon la pose) */}
      {pose === "point" ? (
        <rect x="150" y="150" width="34" height="15" rx="7" fill="#FFB23E" stroke={I} strokeWidth="6" />
      ) : pose === "wave" ? (
        <g transform="rotate(-28 158 158)">
          <rect x="150" y="130" width="16" height="36" rx="8" fill="#FFB23E" stroke={I} strokeWidth="6" />
        </g>
      ) : pose === "flag" ? (
        <g>
          <line x1="160" y1="170" x2="170" y2="120" stroke={I} strokeWidth="5" strokeLinecap="round" />
          <path d="M170 122 L196 130 L170 140 Z" fill="#2FE6C8" stroke={I} strokeWidth="4" strokeLinejoin="round" />
          <rect x="150" y="152" width="16" height="34" rx="8" fill="#FFB23E" stroke={I} strokeWidth="6" />
        </g>
      ) : (
        <rect x="150" y="152" width="16" height="34" rx="8" fill="#FFB23E" stroke={I} strokeWidth="6" />
      )}
      {/* Bras droit */}
      <rect x="34" y="152" width="16" height="34" rx="8" fill="#FFB23E" stroke={I} strokeWidth="6" />

      {/* Tête */}
      <rect x="38" y="48" width="124" height="96" rx="36" fill="#FFFDF8" stroke={I} strokeWidth="7" />
      {/* Visière */}
      <rect x="54" y="66" width="92" height="56" rx="24" fill="#1A0F26" />

      {/* Lueur + yeux (intensifiables) */}
      {intense && (
        <>
          <circle cx="83" cy="94" r="30" fill="#2FE6C8" opacity=".28" filter="url(#soft)" />
          <circle cx="117" cy="94" r="30" fill="#2FE6C8" opacity=".28" filter="url(#soft)" />
        </>
      )}
      <circle cx="83" cy="94" r={glowR} fill="#2FE6C8" opacity={glowO} filter="url(#soft)" />
      <circle cx="117" cy="94" r={glowR} fill="#2FE6C8" opacity={glowO} filter="url(#soft)" />
      <motion.g animate={blink ? { scaleY: [1, 0.1, 1] } : {}} transition={{ duration: 0.18 }} style={{ originY: "94px" }}>
        <circle cx="83" cy="94" r="13" fill="url(#eye)" />
        <circle cx="117" cy="94" r="13" fill="url(#eye)" />
        <motion.circle cx="83" cy="92" r="4.6" fill="#fff" style={{ x: pupilX, y: pupilY }} />
        <motion.circle cx="117" cy="92" r="4.6" fill="#fff" style={{ x: pupilX, y: pupilY }} />
      </motion.g>

      {/* Jumelles (pose scout) */}
      {pose === "scout" && (
        <g stroke={I} strokeWidth="4">
          <circle cx="83" cy="94" r="11" fill="#241324" opacity=".75" />
          <circle cx="117" cy="94" r="11" fill="#241324" opacity=".75" />
          <line x1="94" y1="94" x2="106" y2="94" />
        </g>
      )}

      {/* Joues */}
      <circle cx="58" cy="112" r="6" fill="#FF6B3D" opacity=".5" />
      <circle cx="142" cy="112" r="6" fill="#FF6B3D" opacity=".5" />

      {/* Corps */}
      <rect x="56" y="146" width="88" height="52" rx="22" fill="#FF6B3D" stroke={I} strokeWidth="7" />
      {/* Hublot radar (le projecteur) */}
      <circle cx="100" cy="172" r="15" fill="#FFFDF8" stroke={I} strokeWidth="5" />
      {intense && <circle cx="100" cy="172" r="13" fill="#2FE6C8" opacity=".6" filter="url(#soft)" />}
      <motion.line
        x1="100" y1="172" x2="109" y2="165" stroke="#19C2A8" strokeWidth="4" strokeLinecap="round"
        style={{ originX: "100px", originY: "172px" }}
        animate={{ rotate: 360 }} transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
      />
      <circle cx="100" cy="172" r="2.6" fill={I} />

      {/* Pieds / réacteur selon la pose */}
      {pose === "fly" ? (
        <motion.g animate={{ opacity: [0.5, 1, 0.5], scaleY: [0.8, 1.2, 0.8] }} transition={{ duration: 0.4, repeat: Infinity }} style={{ originY: "210px" }}>
          <path d="M82 200 Q100 232 118 200 Z" fill="#FFB23E" opacity=".9" />
          <path d="M90 200 Q100 220 110 200 Z" fill="#FF6B3D" />
        </motion.g>
      ) : (
        <>
          <rect x="68" y="198" width="26" height="16" rx="8" fill={I} />
          <rect x="106" y="198" width="26" height="16" rx="8" fill={I} />
        </>
      )}
    </svg>
  );
}
