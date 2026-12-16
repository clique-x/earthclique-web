"use client";

import { useCallback, useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import { cn } from "@/lib/cn";

type Props = {
  children?: React.ReactNode;
  className?: string;
  gradientSize?: number;
  gradientColor?: string;
  gradientOpacity?: number;
  gradientFrom?: string;
  gradientTo?: string;
};

export function MagicCard({
  children,
  className,
  gradientSize = 240,
  gradientColor = "rgba(232, 180, 74, 0.16)",
  gradientOpacity = 1,
  gradientFrom = "#e8b44a",
  gradientTo = "#cc6b3e",
}: Props) {
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);

  const reset = useCallback(() => {
    mouseX.set(-gradientSize);
    mouseY.set(-gradientSize);
  }, [mouseX, mouseY, gradientSize]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY]
  );

  useEffect(() => {
    reset();
    const onGlobalOut = (e: PointerEvent) => {
      if (!e.relatedTarget) reset();
    };
    const onBlur = () => reset();
    window.addEventListener("pointerout", onGlobalOut);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("pointerout", onGlobalOut);
      window.removeEventListener("blur", onBlur);
    };
  }, [reset]);

  const borderBackground = useMotionTemplate`
    linear-gradient(var(--surface) 0 0) padding-box,
    radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
      ${gradientFrom},
      ${gradientTo},
      var(--line) 100%
    ) border-box
  `;

  const innerGradient = useMotionTemplate`
    radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
      ${gradientColor},
      transparent 100%
    )
  `;

  return (
    <motion.div
      className={cn(
        "group relative isolate overflow-hidden rounded-[inherit] border border-transparent",
        className
      )}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={{ background: borderBackground }}
    >
      <div
        className="absolute inset-px z-20 rounded-[inherit]"
        style={{ background: "var(--surface)" }}
      />
      <motion.div
        suppressHydrationWarning
        className="pointer-events-none absolute inset-px z-30 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: innerGradient, opacity: gradientOpacity }}
      />
      <div className="relative z-40 h-full w-full">{children}</div>
    </motion.div>
  );
}
