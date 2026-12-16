"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  type MotionValue,
  type SpringOptions,
} from "motion/react";

/**
 * MagneticTitle
 * =================================================================
 * Per-character magnetic typography with energy-field cursor reactions.
 *
 * Architecture (why it stays at 60fps)
 *  - One mousemove listener on `window` writes the cursor position into a
 *    pair of MotionValues. NO React state, NO re-renders per frame.
 *  - The text is split into <MagneticChar> sub-components. Each char owns
 *    five MotionValues (x, y, rotY, scale, lift) that are wired through
 *    individual `useSpring` instances for natural smoothing/decay.
 *  - Each char runs its OWN `requestAnimationFrame` loop that:
 *      1. reads the shared cursor MV (no re-render trigger),
 *      2. computes distance from the char's cached center,
 *      3. derives a single `intensity ∈ [0, 1]` from that distance,
 *      4. multiplies into all five outputs (translate, scale, rotateY,
 *         rotateX, translateZ) — *one signal, five expressions* —
 *      5. calls `mv.set()` on the raw MVs; springs smooth the rest.
 *  - Char centers are cached and only recomputed on ResizeObserver firing.
 *  - When cursor leaves the window, MVs target 0 — springs decay naturally
 *    over ~600 ms (no abrupt snap).
 *
 * Sensory layers
 *  - A separate `<MagneticLight>` absolute div follows the cursor with a
 *    softer spring and renders a radial amber gradient via `mix-blend-mode:
 *    overlay`. It reveals the type's stroke texture without recoloring it.
 *  - A periodic conic gradient sweep moves diagonally across the wordmark
 *    every ~9 s — the "reflective shimmer" — via CSS keyframe.
 *
 * Responsive
 *  - Desktop with fine pointer → full effect.
 *  - Touch / coarse pointer / `<md` → static elegant render, ZERO JS
 *    overhead (no rAF loops, no listeners attached).
 *
 * Entry animation
 *  - Each char rises from y:30 / opacity:0 / scale:0.92 with index-staggered
 *    delay. Once the entry completes, the magnetic interaction takes over.
 */

type Props = {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  /**
   * Replace specific characters with custom React nodes — the override
   * still participates in the per-character magnetic physics because
   * we just swap the *content* of the MagneticChar, not the wrapper.
   * Example: `{ q: <StylizedQ /> }`.
   */
  glyphOverrides?: Record<string, React.ReactNode>;
  /** Energy field radius in px — characters inside react. */
  radius?: number;
  /** Max px each char pulls toward cursor. */
  pullStrength?: number;
  /** Max scale boost when cursor is at char center (0.05 = +5%). */
  scaleBoost?: number;
  /** Max degrees of horizontal lean toward cursor. */
  maxTiltY?: number;
  /** Max degrees of vertical lean toward cursor. */
  maxTiltX?: number;
  /** Max px to translate toward viewer (translateZ). */
  maxLift?: number;
};

const CHAR_SPRING: SpringOptions = {
  stiffness: 220,
  damping: 22,
  mass: 0.6,
};

const LIGHT_SPRING: SpringOptions = {
  stiffness: 160,
  damping: 24,
  mass: 0.7,
};

const ENTRY_EASE = [0.16, 1, 0.3, 1] as const;

export default function MagneticTitle({
  text,
  className = "",
  showAsterisk = false,
  glyphOverrides,
  radius = 380,
  pullStrength = 14,
  scaleBoost = 0.05,
  maxTiltY = 18,
  maxTiltX = 10,
  maxLift = 28,
}: Props) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [canInteract, setCanInteract] = useState(false);

  // Cursor position in container-local coords. Initialized far off-screen
  // so the initial intensity is zero everywhere.
  const cursorX = useMotionValue(-99999);
  const cursorY = useMotionValue(-99999);
  // Smoothed cursor for the radial light overlay
  const lightX = useSpring(cursorX, LIGHT_SPRING);
  const lightY = useSpring(cursorY, LIGHT_SPRING);

  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px)"
    );
    setCanInteract(mq.matches);
    const update = (e: MediaQueryListEvent) => setCanInteract(e.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!canInteract) return;
    const el = containerRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      cursorX.set(e.clientX - r.left);
      cursorY.set(e.clientY - r.top);
    };
    const reset = () => {
      cursorX.set(-99999);
      cursorY.set(-99999);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, [canInteract, cursorX, cursorY]);

  const chars = useMemo(() => Array.from(text), [text]);

  // Total entry duration so the asterisk follows the last char
  const charDelay = (i: number) => 0.42 + i * 0.045;

  return (
    <span
      ref={containerRef}
      className={`magnetic-title relative inline-block ${className}`}
      style={{
        perspective: "1400px",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Cursor radial light — overlay layer, blends amber into the strokes */}
      {canInteract && (
        <MagneticLight x={lightX} y={lightY} />
      )}

      {/* Letters */}
      <span className="relative z-10 inline-block">
        {chars.map((c, i) => {
          const isSpace = c === " ";
          if (isSpace) {
            return (
              <span key={`s-${i}`} aria-hidden className="inline-block">
                {" "}
              </span>
            );
          }
          const override = glyphOverrides?.[c];
          return canInteract ? (
            <MagneticChar
              key={i}
              char={c}
              index={i}
              entryDelay={charDelay(i)}
              cursorX={cursorX}
              cursorY={cursorY}
              radius={radius}
              pullStrength={pullStrength}
              scaleBoost={scaleBoost}
              maxTiltY={maxTiltY}
              maxTiltX={maxTiltX}
              maxLift={maxLift}
            >
              {override ?? c}
            </MagneticChar>
          ) : (
            <StaticChar
              key={i}
              char={c}
              entryDelay={charDelay(i)}
            >
              {override ?? c}
            </StaticChar>
          );
        })}

        {showAsterisk && (
          <motion.span
            aria-hidden
            initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: 0.9,
              delay: charDelay(chars.length) + 0.1,
              ease: ENTRY_EASE,
            }}
            className="font-fraunces ml-[0.05em] inline-block align-top text-amber"
            style={{ fontSize: "0.55em", lineHeight: 1 }}
          >
            *
          </motion.span>
        )}
      </span>

      {/* Reflective shimmer sweep — a separate layer that masks to the text */}
      {canInteract && (
        <span
          aria-hidden
          className="magnetic-shimmer pointer-events-none absolute inset-0 z-20"
          style={
            {
              background:
                "linear-gradient(120deg, transparent 30%, rgba(255, 232, 184, 0.45) 50%, transparent 70%)",
              backgroundSize: "300% 100%",
              WebkitMaskImage:
                "linear-gradient(120deg, transparent 30%, #000 50%, transparent 70%)",
              mixBlendMode: "overlay",
            } as CSSProperties
          }
        />
      )}

      <style jsx>{`
        @keyframes magnetic-shimmer-keyframe {
          0% {
            background-position: 200% 0;
            opacity: 0;
          }
          30% {
            opacity: 1;
          }
          60% {
            opacity: 1;
          }
          100% {
            background-position: -200% 0;
            opacity: 0;
          }
        }
        .magnetic-shimmer {
          animation: magnetic-shimmer-keyframe 9s ease-in-out infinite;
          animation-delay: 2.5s;
        }
        @media (prefers-reduced-motion: reduce) {
          .magnetic-shimmer {
            animation: none;
          }
        }
      `}</style>
    </span>
  );
}

// ──────────────────────────────────────────────────────────────────────
// Per-character physics
// ──────────────────────────────────────────────────────────────────────

type CharProps = {
  char: string;
  index: number;
  entryDelay: number;
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
  radius: number;
  pullStrength: number;
  scaleBoost: number;
  maxTiltY: number;
  maxTiltX: number;
  maxLift: number;
  children?: React.ReactNode;
};

function MagneticChar({
  index,
  entryDelay,
  cursorX,
  cursorY,
  radius,
  pullStrength,
  scaleBoost,
  maxTiltY,
  maxTiltX,
  maxLift,
  children,
}: CharProps) {
  void index;
  const ref = useRef<HTMLSpanElement>(null);

  // Raw targets (no smoothing yet)
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const rotY = useMotionValue(0);
  const rotX = useMotionValue(0);
  const scl = useMotionValue(1);
  const lift = useMotionValue(0);
  const intensity = useMotionValue(0);

  // Smoothed values driven by springs — these are what the DOM sees
  const txSpring = useSpring(tx, CHAR_SPRING);
  const tySpring = useSpring(ty, CHAR_SPRING);
  const rotYSpring = useSpring(rotY, CHAR_SPRING);
  const rotXSpring = useSpring(rotX, CHAR_SPRING);
  const sclSpring = useSpring(scl, CHAR_SPRING);
  const liftSpring = useSpring(lift, CHAR_SPRING);

  // Cache the character's CENTER in container-local coords. Updated on
  // mount + on ResizeObserver firing. Avoid touching layout inside the
  // rAF loop.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const parent = el.parentElement?.parentElement; // <span container>
    if (!parent) return;

    let centerX = 0;
    let centerY = 0;

    const updateCenter = () => {
      const r = el.getBoundingClientRect();
      const pr = parent.getBoundingClientRect();
      centerX = r.left + r.width / 2 - pr.left;
      centerY = r.top + r.height / 2 - pr.top;
    };
    updateCenter();

    const ro = new ResizeObserver(updateCenter);
    ro.observe(el);
    ro.observe(parent);
    window.addEventListener("scroll", updateCenter, { passive: true });
    window.addEventListener("resize", updateCenter, { passive: true });

    let mounted = true;
    let raf = 0;

    const tick = () => {
      if (!mounted) return;
      const cx = cursorX.get();
      const cy = cursorY.get();
      const dx = cx - centerX;
      const dy = cy - centerY;
      const dist = Math.hypot(dx, dy);

      // Smooth-step easing for the energy field: 1 at dist=0, 0 at dist>=radius
      let i = 0;
      if (dist < radius) {
        const t = 1 - dist / radius;
        i = t * t; // ease-out
      }
      intensity.set(i);

      // One signal → five expressions
      const norm = Math.max(1, dist);
      // Translate: pull toward cursor (positive dx → move +tx)
      tx.set((dx / norm) * i * pullStrength);
      ty.set((dy / norm) * i * pullStrength);
      // Rotate: lean toward cursor on each axis
      rotY.set((dx / radius) * maxTiltY * i);
      rotX.set(-(dy / radius) * maxTiltX * i);
      // Scale + lift
      scl.set(1 + i * scaleBoost);
      lift.set(i * maxLift);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", updateCenter);
      window.removeEventListener("resize", updateCenter);
    };
  }, [
    cursorX,
    cursorY,
    radius,
    pullStrength,
    scaleBoost,
    maxTiltY,
    maxTiltX,
    maxLift,
    intensity,
    tx,
    ty,
    rotY,
    rotX,
    scl,
    lift,
  ]);

  // Drop-shadow glow that grows with intensity. We compose the string
  // outside `style` so React reconciles less, but useMotionTemplate would
  // also work — sticking with useTransform-ish derivation via subscription.
  const filterStyle = useMotionValue("none");
  useEffect(() => {
    return intensity.on("change", (v) => {
      if (v <= 0.02) {
        filterStyle.set("none");
        return;
      }
      const r1 = (4 + v * 14).toFixed(1);
      const r2 = (12 + v * 22).toFixed(1);
      filterStyle.set(
        `drop-shadow(0 0 ${r1}px rgba(241, 201, 119, ${(0.4 * v).toFixed(2)})) drop-shadow(0 0 ${r2}px rgba(232, 180, 74, ${(0.18 * v).toFixed(2)}))`
      );
    });
  }, [intensity, filterStyle]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 36, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.95,
        delay: entryDelay,
        ease: ENTRY_EASE,
      }}
      style={{
        x: txSpring,
        y: tySpring,
        rotateY: rotYSpring,
        rotateX: rotXSpring,
        scale: sclSpring,
        z: liftSpring,
        filter: filterStyle,
        display: "inline-block",
        transformStyle: "preserve-3d",
        willChange: "transform, filter",
      }}
    >
      {children}
    </motion.span>
  );
}

function StaticChar({
  entryDelay,
  children,
}: {
  char: string;
  entryDelay: number;
  children?: React.ReactNode;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.85,
        delay: entryDelay,
        ease: ENTRY_EASE,
      }}
      className="inline-block"
    >
      {children}
    </motion.span>
  );
}

// ──────────────────────────────────────────────────────────────────────
// Cursor light overlay
// ──────────────────────────────────────────────────────────────────────

function MagneticLight({
  x,
  y,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
}) {
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute -inset-32 z-0"
      style={{
        background: "transparent",
        mixBlendMode: "overlay",
        willChange: "transform",
      }}
    >
      <motion.span
        className="absolute"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          width: 520,
          height: 520,
          borderRadius: 9999,
          background:
            "radial-gradient(closest-side, rgba(241, 201, 119, 0.28) 0%, rgba(232, 180, 74, 0.12) 35%, transparent 75%)",
          filter: "blur(20px)",
        }}
      />
    </motion.span>
  );
}
