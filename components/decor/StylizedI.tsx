import type { CSSProperties } from "react";

/**
 * StylizedI — the "i" in the Earthclique wordmark with an amber dot.
 *
 * The standard 'i' has a dot in the font's text color (cream on dark). To
 * make just the dot amber, we render the dotless 'ı' (U+0131) from the
 * font, then overlay a small amber circle positioned where the dot would
 * naturally sit.
 *
 * Everything scales with parent font-size (em units throughout).
 */

type Props = {
  /** Amber dot color (defaults to brand amber). */
  accent?: string;
};

const AMBER_DEFAULT = "#e8b44a";

export default function StylizedI({ accent = AMBER_DEFAULT }: Props) {
  return (
    <span
      role="img"
      aria-label="i"
      className="stylized-i relative inline-block align-baseline"
    >
      {/* Dotless 'i' — the bare stem */}
      <span>{"ı"}</span>

      {/* Amber dot overlay — positioned over the natural i-dot location */}
      <span
        aria-hidden
        className="pointer-events-none absolute"
        style={
          {
            top: "0.15em",
            left: "50%",
            width: "0.18em",
            height: "0.18em",
            background: accent,
            borderRadius: "50%",
            transform: "translateX(-50%)",
          } as CSSProperties
        }
      />
    </span>
  );
}
