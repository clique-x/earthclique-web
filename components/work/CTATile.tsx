"use client";

import { motion } from "motion/react";
import { ThreeDMarquee } from "@/components/ui/three-d-marquee";

const EASE = [0.2, 0.7, 0.2, 1] as const;

const SITES = ["zivayu", "lush-pods", "tri-mounts", "swastik"] as const;
/** 16 crops, ordered so neighbouring tiles never come from the same site. */
const TILES = [1, 2, 3, 4].flatMap((n, row) =>
  SITES.map((_, i) => `/work/wall/${SITES[(i + row) % SITES.length]}-${n}.webp`)
);
/** Two passes (the second offset) fill the columns without visible repeats. */
const WALL = [...TILES, ...TILES.slice(6), ...TILES.slice(0, 6)];

export default function CTATile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative mx-auto mt-16 overflow-hidden rounded-[28px] border border-line-strong bg-bg sm:mt-20 sm:rounded-[36px] md:rounded-[44px]"
    >
      {/* Isometric wall of shipped work */}
      <ThreeDMarquee
        images={WALL}
        className="absolute inset-0 opacity-80"
      />
      {/* Vignette so the copy always reads */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 62% at 50% 50%, rgba(14,13,11,0.92) 0%, rgba(14,13,11,0.6) 50%, rgba(14,13,11,0.05) 100%), linear-gradient(to bottom, rgba(14,13,11,0.55), transparent 30%, transparent 70%, rgba(14,13,11,0.7))",
        }}
      />

      <div className="relative flex min-h-[460px] flex-col items-center justify-center gap-5 p-10 text-center sm:min-h-[560px] sm:p-12 md:p-14">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim sm:text-xs">
          Room for one more
        </span>
        <h3
          className="font-fraunces italic leading-[1.05] text-text"
          style={{ fontSize: "clamp(2.2rem, 5.5vw, 4rem)", fontWeight: 300 }}
        >
          Your brand,{" "}
          <em className="font-medium not-italic text-amber">next</em>.
        </h3>
        <p className="font-hanken max-w-[36ch] text-sm leading-relaxed text-text/75 sm:text-base">
          We&apos;ve got more work in the studio — and room for one more
          ambitious brand.
        </p>
        <a
          href="#contact"
          className="font-hanken mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber px-6 py-3 text-sm font-medium text-bg transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-amber-soft hover:shadow-[0_10px_30px_-10px_rgba(232,180,74,0.55)]"
        >
          Start a project
          <span aria-hidden>↗</span>
        </a>
      </div>
    </motion.div>
  );
}
