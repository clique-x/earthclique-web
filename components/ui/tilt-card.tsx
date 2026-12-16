"use client";

import { useCallback, useRef } from "react";
import { cn } from "@/lib/cn";

type Props = {
  /** Maximum tilt in degrees. */
  tiltLimit?: number;
  /** Scale on hover. */
  scale?: number;
  perspective?: number;
  className?: string;
  children?: React.ReactNode;
};

/**
 * Pointer-tracked 3D tilt with a warm spotlight.
 * Adapted from "Tilt Card" on 21st.dev (Spell UI): this version writes the
 * transform straight to the DOM instead of React state, so moving the
 * pointer never re-renders the card's children, and it stays flat for touch
 * and reduced-motion users.
 */
export function TiltCard({
  tiltLimit = 7,
  scale = 1.015,
  perspective = 1100,
  className,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  const flat = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)`;

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      const el = ref.current;
      if (!el || e.pointerType !== "mouse") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * tiltLimit * 2;
      const ry = (px - 0.5) * tiltLimit * 2;
      el.style.transform = `perspective(${perspective}px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(${scale},${scale},${scale})`;
      if (glow.current) {
        glow.current.style.opacity = "1";
        glow.current.style.background = `radial-gradient(520px circle at ${px * 100}% ${py * 100}%, rgba(232,180,74,0.14), transparent 55%)`;
      }
    },
    [tiltLimit, scale, perspective]
  );

  const onLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = flat;
    if (glow.current) glow.current.style.opacity = "0";
  }, [flat]);

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn("relative will-change-transform", className)}
      style={{
        transform: flat,
        transition: "transform 0.25s ease-out",
        transformStyle: "preserve-3d",
      }}
    >
      {children}
      <div
        ref={glow}
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
