"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Isometric wall of images that drifts in alternating columns.
 * Adapted from the "3D Marquee" component on 21st.dev (Aceternity UI) —
 * re-toned for the dark brand canvas and made purely decorative.
 */
export function ThreeDMarquee({
  images,
  className,
}: {
  images: readonly string[];
  className?: string;
}) {
  const COLS = 4;
  const chunkSize = Math.ceil(images.length / COLS);
  const chunks = Array.from({ length: COLS }, (_, c) =>
    images.slice(c * chunkSize, c * chunkSize + chunkSize)
  );

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none block overflow-hidden", className)}
    >
      <div className="flex size-full items-center justify-center">
        <div className="size-[1720px] shrink-0 scale-[0.42] sm:scale-[0.62] lg:scale-[0.8]">
          <div
            style={{ transform: "rotateX(55deg) rotateY(0deg) rotateZ(-45deg)" }}
            className="relative right-[50%] top-96 grid size-full origin-top-left grid-cols-4 gap-8 transform-3d"
          >
            {chunks.map((column, c) => (
              <motion.div
                key={c}
                animate={{ y: c % 2 === 0 ? 110 : -110 }}
                transition={{
                  duration: c % 2 === 0 ? 11 : 16,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
                className="flex flex-col items-start gap-8"
              >
                {column.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src + i}
                    src={src}
                    alt=""
                    decoding="async"
                    width={720}
                    height={520}
                    className="aspect-[720/520] w-full rounded-xl object-cover object-top shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
                  />
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
