"use client";

import { motion } from "motion/react";

const EASE = [0.2, 0.7, 0.2, 1] as const;

export default function CTATile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative mx-auto mt-16 flex max-w-3xl flex-col items-center gap-5 rounded-[28px] border border-dashed border-line-strong bg-gradient-to-br from-surface-2 to-bg p-10 text-center sm:mt-20 sm:rounded-[36px] sm:p-12 md:rounded-[44px] md:p-14"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
        Room for one more
      </span>
      <h3
        className="font-fraunces italic leading-[1.05] text-text"
        style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 300 }}
      >
        Your brand,{" "}
        <em className="font-medium not-italic text-amber">next</em>.
      </h3>
      <p className="font-hanken max-w-[36ch] text-sm leading-relaxed text-dim sm:text-base">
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
    </motion.div>
  );
}
