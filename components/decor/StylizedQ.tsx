import type { CSSProperties } from "react";

/**
 * StylizedQ — the brand-mark "q" used inside the Earthclique wordmark.
 *
 * Matches the actual logo file in `/logo/` exactly: a normal serif "q" from
 * the parent font (Fraunces), with its natural descender masked away and
 * replaced by two amber decorations:
 *   1. A small filled amber dot at the base of the stem.
 *   2. A long amber swash curling out to the right.
 *
 * Why this approach
 *  - Using the font's own 'q' keeps the bowl + stem visually consistent
 *    with the rest of the wordmark — same metrics, same weight, same
 *    optical adjustments. Drawing the whole glyph by hand can never match
 *    the rendered font perfectly.
 *  - A CSS mask on the lower portion of the line box fades the natural
 *    descender to transparent without disturbing the bowl.
 *  - An absolute-positioned SVG overlay sits where the descender used to
 *    be, painting only the amber dot + swash.
 *  - Sized in `em` so it scales from the tiny Nav wordmark up to the
 *    massive Hero wordmark without per-breakpoint tuning.
 */

type Props = {
  /** Amber accent color (defaults to brand amber). */
  accent?: string;
};

const AMBER_DEFAULT = "#e8b44a";

export default function StylizedQ({ accent = AMBER_DEFAULT }: Props) {
  return (
    <span
      role="img"
      aria-label="q"
      className="stylized-q relative inline-block align-baseline"
    >
      {/* Natural 'q' from the parent font — descender faded out via mask */}
      <span
        className="inline-block"
        style={
          {
            // Show bowl + stem (top 70%), fade to transparent through the
            // descender region — leaves the bowl crisp, removes the tail.
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 0%, #000 70%, transparent 84%)",
            maskImage:
              "linear-gradient(to bottom, #000 0%, #000 70%, transparent 84%)",
          } as CSSProperties
        }
      >
        q
      </span>

      {/* Amber decoration: dot + swash, positioned where the descender was */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ color: accent }}
      >
        <svg
          viewBox="0 0 100 60"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          style={{
            position: "absolute",
            top: "60%",
            left: "-5%",
            width: "130%",
            height: "65%",
            overflow: "visible",
          }}
        >
          {/* Amber dot — small filled circle at the descender root */}
          <circle cx="46" cy="18" r="5.5" fill="currentColor" />

          {/* Amber swash — long curl going down and to the right, looping
              back with a soft terminal */}
          <path
            d="M 58 14 C 58 30, 66 42, 80 42 C 92 42, 94 32, 86 32"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </span>
    </span>
  );
}
