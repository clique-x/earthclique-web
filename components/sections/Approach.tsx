"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { approach, type ApproachItem } from "@/content/approach";

const STEP_COUNT = approach.length;

export default function Approach() {
  return (
    <div id="approach">
      {/* Desktop: pinned scroll-scrub journey */}
      <ApproachDesktop />
      {/* Mobile: simple sequential reveal */}
      <ApproachMobile />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Desktop — pinned scroll-scrub
// ─────────────────────────────────────────────────────────────────────
function ApproachDesktop() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.5,
  });

  // Map scroll progress to active step index, leaving headroom at top & bottom
  const activeIndex = useTransform(
    smoothProgress,
    [0.08, 0.92],
    [0, STEP_COUNT - 1]
  );

  // For progress beam: scales horizontally with scroll
  const beamScale = useTransform(smoothProgress, [0.05, 0.95], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative hidden md:block"
      style={{ height: `${STEP_COUNT * 90}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {/* Soft ambient amber wash following the journey */}
        <BackgroundGlow progress={smoothProgress} />

        <div className="relative mx-auto w-full max-w-6xl px-6 md:px-8">
          {/* Header */}
          <div className="mb-14 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
              How we work
            </span>
            <h2
              className="font-fraunces max-w-[24ch] leading-tight tracking-tight text-text"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.6rem)",
                fontWeight: 350,
              }}
            >
              Four steps from idea to{" "}
              <em className="font-medium italic text-amber">income</em>.
            </h2>
          </div>

          {/* Progress beam with nodes */}
          <div className="relative mb-10">
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
            <motion.div
              style={{ scaleX: beamScale }}
              className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 origin-left bg-gradient-to-r from-amber via-amber-soft to-amber shadow-[0_0_12px_2px_rgba(232,180,74,0.35)]"
            />
            <div className="relative grid grid-cols-4">
              {approach.map((_, i) => (
                <div key={i} className="flex justify-center">
                  <ProgressNode index={i} activeIndex={activeIndex} />
                </div>
              ))}
            </div>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-4 gap-4">
            {approach.map((step, i) => (
              <ApproachCard
                key={step.num}
                step={step}
                index={i}
                activeIndex={activeIndex}
              />
            ))}
          </div>

          {/* Step counter */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <StepLabel activeIndex={activeIndex} total={STEP_COUNT} />
          </div>
        </div>
      </div>
    </section>
  );
}

function BackgroundGlow({ progress }: { progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 1], ["10%", "90%"]);
  return (
    <motion.div
      aria-hidden
      style={{ left: x }}
      className="pointer-events-none absolute top-1/2 -z-10 h-[70vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[140px]"
    >
      <div className="h-full w-full rounded-full bg-amber/30" />
    </motion.div>
  );
}

function ProgressNode({
  index,
  activeIndex,
}: {
  index: number;
  activeIndex: MotionValue<number>;
}) {
  const reached = useTransform(activeIndex, (v) =>
    v >= index - 0.3 ? 1 : 0.25
  );
  const scale = useTransform(activeIndex, (v) =>
    Math.abs(v - index) < 0.4 ? 1.4 : 1
  );
  return (
    <motion.span
      style={{ opacity: reached, scale }}
      className="relative block h-3 w-3 rounded-full bg-amber shadow-[0_0_14px_3px_rgba(232,180,74,0.45)] transition-shadow"
    >
      <motion.span
        style={{ opacity: scale }}
        className="absolute inset-0 -m-2 rounded-full border border-amber/40"
      />
    </motion.span>
  );
}

function ApproachCard({
  step,
  index,
  activeIndex,
}: {
  step: ApproachItem;
  index: number;
  activeIndex: MotionValue<number>;
}) {
  const distance = useTransform(activeIndex, (v) => Math.abs(v - index));
  const opacity = useTransform(distance, [0, 0.4, 1.2], [1, 0.85, 0.3]);
  const scale = useTransform(distance, [0, 0.5, 1.5], [1.05, 1, 0.96]);
  const blur = useTransform(distance, [0, 0.5, 1.5], [0, 0.5, 2.5]);
  const borderOpacity = useTransform(distance, [0, 0.4], [0.7, 0.12]);
  const numberY = useTransform(distance, [0, 1], [0, 6]);

  return (
    <motion.div
      style={{
        opacity,
        scale,
        filter: useTransform(blur, (v) => `blur(${v}px)`),
      }}
      className="relative flex h-full flex-col rounded-2xl border bg-surface p-7 transition-shadow md:p-8"
    >
      {/* Animated amber border overlay */}
      <motion.div
        aria-hidden
        style={{ opacity: borderOpacity }}
        className="pointer-events-none absolute inset-0 rounded-2xl border border-amber/60 shadow-[0_0_30px_-8px_rgba(232,180,74,0.5)]"
      />
      <motion.span
        style={{
          y: numberY,
          fontWeight: 300,
          fontSize: "clamp(3rem, 5vw, 4.5rem)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          display: "inline-block",
        }}
        className="font-fraunces relative text-amber"
      >
        {step.num}
      </motion.span>
      <h3 className="font-fraunces relative mt-5 text-xl font-medium tracking-tight text-text">
        {step.title}
      </h3>
      <p className="font-hanken relative mt-3 text-[0.95rem] leading-relaxed text-dim">
        {step.description}
      </p>
    </motion.div>
  );
}

function StepLabel({
  activeIndex,
  total,
}: {
  activeIndex: MotionValue<number>;
  total: number;
}) {
  const current = useTransform(activeIndex, (v) =>
    String(Math.min(total, Math.max(1, Math.round(v + 1)))).padStart(2, "0")
  );
  const title = useTransform(activeIndex, (v) => {
    const i = Math.min(approach.length - 1, Math.max(0, Math.round(v)));
    return approach[i]?.title ?? "";
  });
  return (
    <div className="font-mono flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-faint">
      <motion.span className="text-amber">{current}</motion.span>
      <span aria-hidden>/</span>
      <span>{String(total).padStart(2, "0")}</span>
      <span aria-hidden className="mx-2 h-px w-6 bg-line" />
      <motion.span className="text-dim">{title}</motion.span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Mobile — simple sequential reveal (no pin)
// ─────────────────────────────────────────────────────────────────────
function ApproachMobile() {
  return (
    <section className="block py-24 md:hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
            How we work
          </span>
          <h2
            className="font-fraunces leading-tight tracking-tight text-text"
            style={{ fontSize: "clamp(2rem, 7vw, 2.6rem)", fontWeight: 350 }}
          >
            Four steps from idea to{" "}
            <em className="font-medium italic text-amber">income</em>.
          </h2>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-amber/40 via-amber/15 to-transparent"
          />
          <ol className="flex flex-col gap-8">
            {approach.map((step, i) => (
              <motion.li
                key={step.num}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.12,
                  ease: [0.2, 0.7, 0.2, 1],
                }}
                className="relative flex gap-5 rounded-2xl border border-line bg-surface p-6"
              >
                <span
                  aria-hidden
                  className="absolute -left-[3px] top-9 h-3 w-3 rounded-full bg-amber shadow-[0_0_12px_2px_rgba(232,180,74,0.45)]"
                />
                <span
                  className="font-fraunces shrink-0 text-amber"
                  style={{
                    fontWeight: 300,
                    fontSize: "clamp(2.6rem, 11vw, 3.2rem)",
                    lineHeight: 0.9,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {step.num}
                </span>
                <div className="flex flex-col gap-3 pt-1">
                  <h3 className="font-fraunces text-xl font-medium tracking-tight text-text">
                    {step.title}
                  </h3>
                  <p className="font-hanken text-[0.95rem] leading-relaxed text-dim">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
