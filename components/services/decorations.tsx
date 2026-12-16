"use client";

import { motion } from "motion/react";

/**
 * Per-service animated SVG decorations. Each component returns a self-contained
 * looping SVG suitable for placement in the top-right of a card. Pure SVG,
 * GPU-friendly transforms, designed for low-distraction premium feel.
 */

const STROKE = "rgba(232, 180, 74, 0.55)";
const STROKE_DIM = "rgba(232, 180, 74, 0.22)";
const FILL_DIM = "rgba(232, 180, 74, 0.12)";

// 01 — Web Dev: mini browser bar with blinking cursor
export function WebDevDeco() {
  return (
    <svg
      viewBox="0 0 100 60"
      fill="none"
      className="h-full w-full"
      aria-hidden
    >
      <rect
        x="2"
        y="2"
        width="96"
        height="56"
        rx="6"
        stroke={STROKE}
        strokeWidth="1"
      />
      <circle cx="9" cy="10" r="1.5" fill={STROKE} />
      <circle cx="15" cy="10" r="1.5" fill={STROKE_DIM} />
      <circle cx="21" cy="10" r="1.5" fill={STROKE_DIM} />
      <rect
        x="30"
        y="6"
        width="62"
        height="8"
        rx="3"
        stroke={STROKE_DIM}
        strokeWidth="0.6"
      />
      <line
        x1="8"
        y1="24"
        x2="56"
        y2="24"
        stroke={STROKE}
        strokeWidth="0.8"
      />
      <motion.rect
        x="56"
        y="20"
        width="1.4"
        height="8"
        fill={STROKE}
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{
          duration: 1,
          times: [0, 0.49, 0.5, 1],
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <line
        x1="8"
        y1="34"
        x2="76"
        y2="34"
        stroke={STROKE_DIM}
        strokeWidth="0.8"
      />
      <line
        x1="8"
        y1="42"
        x2="42"
        y2="42"
        stroke={STROKE_DIM}
        strokeWidth="0.8"
      />
      <line
        x1="8"
        y1="50"
        x2="62"
        y2="50"
        stroke={STROKE_DIM}
        strokeWidth="0.8"
      />
    </svg>
  );
}

// 02 — SEO: scanning radar sweep
export function SeoDeco() {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className="h-full w-full"
      aria-hidden
    >
      <circle cx="40" cy="40" r="36" stroke={STROKE_DIM} strokeWidth="0.6" />
      <circle cx="40" cy="40" r="24" stroke={STROKE_DIM} strokeWidth="0.6" />
      <circle cx="40" cy="40" r="12" stroke={STROKE_DIM} strokeWidth="0.6" />
      <line
        x1="40"
        y1="40"
        x2="76"
        y2="40"
        stroke={STROKE_DIM}
        strokeWidth="0.6"
      />
      <line
        x1="40"
        y1="40"
        x2="4"
        y2="40"
        stroke={STROKE_DIM}
        strokeWidth="0.6"
      />
      <line
        x1="40"
        y1="4"
        x2="40"
        y2="76"
        stroke={STROKE_DIM}
        strokeWidth="0.6"
      />
      <motion.g
        style={{ originX: "40px", originY: "40px" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
      >
        <path
          d="M 40 40 L 76 40 A 36 36 0 0 0 65.5 14.5 Z"
          fill="url(#radar-grad)"
          opacity="0.85"
        />
        <line
          x1="40"
          y1="40"
          x2="76"
          y2="40"
          stroke={STROKE}
          strokeWidth="1"
        />
      </motion.g>
      <defs>
        <radialGradient id="radar-grad" cx="0" cy="0.5" r="1">
          <stop offset="0%" stopColor="rgba(232,180,74,0.4)" />
          <stop offset="100%" stopColor="rgba(232,180,74,0)" />
        </radialGradient>
      </defs>
      <circle cx="58" cy="32" r="1.6" fill={STROKE} />
      <circle cx="28" cy="48" r="1.6" fill={STROKE} opacity="0.7" />
    </svg>
  );
}

// 03 — Performance Marketing: target reticule with pulse
export function PerformanceDeco() {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className="h-full w-full"
      aria-hidden
    >
      <line x1="40" y1="2" x2="40" y2="14" stroke={STROKE} strokeWidth="1" />
      <line x1="40" y1="66" x2="40" y2="78" stroke={STROKE} strokeWidth="1" />
      <line x1="2" y1="40" x2="14" y2="40" stroke={STROKE} strokeWidth="1" />
      <line x1="66" y1="40" x2="78" y2="40" stroke={STROKE} strokeWidth="1" />
      <circle cx="40" cy="40" r="28" stroke={STROKE_DIM} strokeWidth="0.6" />
      <circle cx="40" cy="40" r="18" stroke={STROKE_DIM} strokeWidth="0.6" />
      <motion.circle
        cx="40"
        cy="40"
        r="8"
        stroke={STROKE}
        strokeWidth="0.8"
        animate={{ r: [8, 22, 8], opacity: [0.9, 0, 0.9] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
      />
      <circle cx="40" cy="40" r="3" fill={STROKE} />
    </svg>
  );
}

// 04 — App Dev: signal bars rising in a phone outline
export function AppDevDeco() {
  return (
    <svg
      viewBox="0 0 60 80"
      fill="none"
      className="h-full w-full"
      aria-hidden
    >
      <rect
        x="6"
        y="4"
        width="48"
        height="72"
        rx="8"
        stroke={STROKE}
        strokeWidth="1"
      />
      <rect
        x="22"
        y="8"
        width="16"
        height="3"
        rx="1.5"
        fill={STROKE}
        opacity="0.6"
      />
      {[0, 1, 2, 3].map((i) => (
        <motion.rect
          key={i}
          x={14 + i * 8}
          width="5"
          rx="1"
          fill={STROKE}
          animate={{
            height: [6 + i * 6, 18 + i * 8, 6 + i * 6],
            y: [60 - (6 + i * 6) / 2, 60 - (18 + i * 8) / 2, 60 - (6 + i * 6) / 2],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
        />
      ))}
    </svg>
  );
}

// 05 — AI Agents: typing dots
export function AiAgentsDeco() {
  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      className="h-full w-full"
      aria-hidden
    >
      <rect
        x="4"
        y="10"
        width="72"
        height="36"
        rx="14"
        stroke={STROKE}
        strokeWidth="1"
      />
      <path
        d="M 22 46 L 18 54 L 32 46 Z"
        fill={STROKE}
        opacity="0.4"
      />
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={i}
          cx={26 + i * 14}
          cy="28"
          r="3"
          fill={STROKE}
          animate={{ opacity: [0.3, 1, 0.3], cy: [28, 24, 28] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ))}
    </svg>
  );
}

// 06 — Nexus AI: orbiting nodes
export function NexusDeco() {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className="h-full w-full"
      aria-hidden
    >
      <circle cx="40" cy="40" r="30" stroke={STROKE_DIM} strokeWidth="0.6" />
      <circle cx="40" cy="40" r="18" stroke={STROKE_DIM} strokeWidth="0.6" />
      <motion.g
        style={{ originX: "40px", originY: "40px" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="70" cy="40" r="3.5" fill={STROKE} />
        <line
          x1="40"
          y1="40"
          x2="70"
          y2="40"
          stroke={STROKE_DIM}
          strokeWidth="0.6"
        />
      </motion.g>
      <motion.g
        style={{ originX: "40px", originY: "40px" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="58" cy="40" r="2.5" fill={STROKE} opacity="0.7" />
        <line
          x1="40"
          y1="40"
          x2="58"
          y2="40"
          stroke={STROKE_DIM}
          strokeWidth="0.6"
        />
      </motion.g>
      <motion.g
        style={{ originX: "40px", originY: "40px" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="50" cy="40" r="2" fill={STROKE} opacity="0.5" />
      </motion.g>
      <circle cx="40" cy="40" r="5" fill={FILL_DIM} stroke={STROKE} />
    </svg>
  );
}

export const decorationByNum: Record<string, () => React.JSX.Element> = {
  "01": WebDevDeco,
  "02": SeoDeco,
  "03": PerformanceDeco,
  "04": AppDevDeco,
  "05": AiAgentsDeco,
  "06": NexusDeco,
};
