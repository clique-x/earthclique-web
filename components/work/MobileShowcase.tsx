"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLenis } from "lenis/react";
import PhoneFrame from "@/components/work/PhoneFrame";
import type { Project } from "@/content/work";

/**
 * MobileShowcase
 * =================================================================
 * Mobile-only, scroll-pinned floating-phones portfolio experience.
 *
 * What you scroll:
 *   - The outer wrapper is `N × 100vh` tall, so the user has exactly one
 *     viewport of scroll per project transition.
 *   - The inner `sticky top-0 h-screen` stage stays parked for the full
 *     duration of the outer scroll, then releases naturally at the end.
 *   - When the user reaches the bottom of the outer wrapper, page scroll
 *     resumes and they continue past the section.
 *
 * What you see:
 *   - One stage shared by N <FloatingPhone /> instances, absolutely
 *     positioned and centered. Each owns a `stage` motion value (∈ ℝ):
 *     `stage = projectIndex − activeProgress`. `stage = 0` means the phone
 *     is centered and at full scale; `stage < 0` means it has already
 *     passed (slides left, blurs, dims); `stage > 0` means it's queued
 *     (slides in from the right, smaller, dimmer).
 *
 * Why motion values instead of state:
 *   - Driving the per-frame transforms through `useTransform` means **zero**
 *     React re-renders per scroll frame. The scroll loop only writes into
 *     motion values; springs/transforms read them and update the DOM via
 *     style mutation. State (and React render passes) only fire when the
 *     active *index* changes, which we use to swap the project info copy.
 *
 * Why CSS keyframes for the idle float:
 *   - The scroll-driven transform lives on the *outer* wrapper of each
 *     phone (x, scale, rotateY, translateZ, opacity, filter). The idle
 *     float (small Y bob + Z roll) lives on the *inner* wrapper as a
 *     CSS keyframe — both compose without fighting for the same matrix.
 *
 * Reduced motion:
 *   - When `prefers-reduced-motion: reduce` is set we drop the idle float
 *     and shorten transition distances. Pinning stays (it's structural).
 *
 * Responsive:
 *   - Mobile (`< sm`): full experience.
 *   - Tablet / desktop: this component is `sm:hidden`; the desktop sticky
 *     stack in `Work.tsx` handles those breakpoints instead.
 */

type Props = {
  projects: readonly Project[];
};

const SECTION_VH_PER_PROJECT = 110;
const SWIPE_PX_THRESHOLD = 50;
const SWIPE_RATIO_THRESHOLD = 1.4; // horizontal delta must be 1.4× vertical to count

export default function MobileShowcase({ projects }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  /**
   * While the showcase is in view, broadcast a `section-hide-nav` event so
   * the mobile nav pill can slide off-screen. The phone is large; the pill
   * eats ~70 vertical px we'd rather give back to the phone, especially on
   * Android Chrome where the URL bar already takes a 90px chunk.
   */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let lastState = false;
    const emit = (hide: boolean) => {
      if (hide === lastState) return;
      lastState = hide;
      window.dispatchEvent(
        new CustomEvent("section-hide-nav", { detail: { hide } }),
      );
    };
    const io = new IntersectionObserver(
      ([entry]) => emit(entry.intersectionRatio > 0.25),
      { threshold: [0, 0.25, 0.5] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      emit(false);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /**
   * Active project (continuous): scrollYProgress 0 → 1 mapped to
   * 0 → (N − 1). Clamped at the edges so the first and last phones
   * "park" at center for a short pause before/after their transitions.
   */
  const activeProgress = useTransform(
    scrollYProgress,
    (p) => p * (projects.length - 1),
  );

  // Discrete active index for swapping the project info copy.
  const [activeIndex, setActiveIndex] = useState(0);
  useMotionValueEvent(activeProgress, "change", (p) => {
    const idx = Math.round(p);
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const active = projects[activeIndex];

  /**
   * Programmatic scroll to a specific project's pinned position. Used by
   * the swipe handler below and the pagination dots: compute the scrollY
   * that puts `projects[i]` at stage 0 (centered), then either ask Lenis
   * for a smooth scroll (if present) or fall back to a native one.
   *
   *   targetProgress = i / (N − 1)
   *   targetY = showcase.top + targetProgress × (showcase.height − vp.height)
   *
   * This matches the inverse of the `useScroll({ offset: ["start start",
   * "end end"] })` mapping above so progress and scrollY round-trip.
   */
  const scrollToProject = useCallback(
    (idx: number) => {
      const showcase = containerRef.current;
      if (!showcase) return;
      const clamped = Math.max(0, Math.min(projects.length - 1, idx));
      const targetProgress = clamped / (projects.length - 1 || 1);
      const showcaseTop = showcase.getBoundingClientRect().top + window.scrollY;
      const scrollRange = showcase.offsetHeight - window.innerHeight;
      const targetY = showcaseTop + targetProgress * scrollRange;
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 0.8 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    },
    [lenis, projects.length],
  );

  /**
   * Horizontal-swipe navigation on the phone stage. We capture touchstart
   * passively, then on touchend check whether the gesture was clearly
   * horizontal (|Δx| ≥ 50px AND |Δx| ≥ 1.4 × |Δy|). If so, navigate to the
   * next/prev project; otherwise let the touch bubble through to the
   * native vertical scroll. Pointer events are not used because pointer
   * cancel handling on iOS is unreliable for this pattern.
   */
  const touchStart = useRef<{ x: number; y: number; t: number } | null>(null);
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    touchStart.current = { x: t.clientX, y: t.clientY, t: Date.now() };
  }, []);
  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const start = touchStart.current;
      touchStart.current = null;
      if (!start) return;
      const end = e.changedTouches[0];
      if (!end) return;
      const dx = end.clientX - start.x;
      const dy = end.clientY - start.y;
      if (Math.abs(dx) < SWIPE_PX_THRESHOLD) return;
      if (Math.abs(dx) < Math.abs(dy) * SWIPE_RATIO_THRESHOLD) return;
      const dir = dx > 0 ? -1 : 1;
      scrollToProject(activeIndex + dir);
    },
    [activeIndex, scrollToProject],
  );

  return (
    <section
      ref={containerRef}
      className="mobile-showcase relative sm:hidden"
      /**
       * `dvh` for the outer so the scroll range tracks the visible
       * viewport. When iOS Safari / Android Chrome collapses its URL bar
       * on scroll, both the outer container *and* the sticky inner grow
       * together — no stranded gap below the sticky stage.
       */
      style={{ height: `${projects.length * SECTION_VH_PER_PROJECT}dvh` }}
      aria-label="Selected work showcase"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100dvh] w-full flex-col overflow-hidden"
      >
        {/* Background — soft radial gradient + noise + ambient particles */}
        <ShowcaseBackground />

        {/* Project number + section label, top — kept tight (1rem padding
            instead of 4.5rem) because the mobile nav pill is hidden while
            this section is in view, so we don't need to clear it. */}
        <div className="relative z-20 flex shrink-0 items-center justify-between px-6 pt-[calc(env(safe-area-inset-top)+1rem)]">
          <div className="font-mono flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-faint">
            <span>Selected work</span>
          </div>
          <div className="font-mono flex items-baseline gap-1 text-[10px] uppercase tracking-[0.18em] text-faint">
            <span className="text-text">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span>/ {String(projects.length).padStart(2, "0")}</span>
          </div>
        </div>

        {/* Phone stage — phones float over each other, transformed by stage.
            `min-h-0` is critical so the flex child can actually shrink to
            fit the available space; without it, `overflow-hidden` on the
            parent stage doesn't clip the phone. Touch handlers turn this
            area into a horizontal swipe target: |Δx| ≥ 50px and clearly
            horizontal navigates to the next/prev project. Anything else
            falls through to native vertical scroll. */}
        <div
          className="relative z-10 flex min-h-0 flex-1 items-center justify-center overflow-hidden [perspective:1200px]"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {projects.map((p, i) => (
            <FloatingPhone
              key={p.slug}
              project={p}
              index={i}
              activeProgress={activeProgress}
            />
          ))}
        </div>

        {/* Project info — title, blurb, CTA. Tightened to fit on short
            Android viewports (~600px visible). The "scroll to explore"
            hint that used to live here is removed: pagination dots are
            the cue, and the swipe gesture is the affordance. */}
        <div className="relative z-20 flex shrink-0 flex-col gap-2 px-6 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.36, ease: [0.2, 0.7, 0.2, 1] }}
              className="flex flex-col gap-1.5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                {active.industryTag}
              </span>
              <h3
                className="font-fraunces leading-[1.05] tracking-tight text-text"
                style={{
                  fontSize: "clamp(1.5rem, 6.5vw, 2rem)",
                  fontWeight: 350,
                }}
              >
                {active.title}
              </h3>
              <p className="font-hanken line-clamp-2 max-w-[42ch] text-[0.88rem] leading-snug text-dim">
                {stripBold(active.result)}
              </p>
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono group mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-text transition-colors hover:border-amber hover:text-amber"
              >
                Live site
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
                >
                  ↗
                </span>
              </a>
            </motion.div>
          </AnimatePresence>

          {/* Pagination dots — also act as a manual selector. */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                aria-label={`Go to project ${i + 1}`}
                onClick={() => scrollToProject(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "w-6 bg-amber"
                    : "w-1.5 bg-line-strong"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating idle animation lives in a styled-jsx block so it's scoped
          to this component and never bleeds into the desktop sticky stack. */}
      <style jsx global>{`
        .mobile-showcase .phone-float {
          animation: mobile-showcase-float 6s ease-in-out infinite;
          will-change: transform;
        }
        @keyframes mobile-showcase-float {
          0%,
          100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(0, -8px, 0) rotate(0.6deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .mobile-showcase .phone-float {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// FloatingPhone — one phone per project. All transforms are derived
// from a single `stage` motion value (no React state). The inner
// `phone-float` wrapper carries the idle bob via CSS keyframe.
// ─────────────────────────────────────────────────────────────────
function FloatingPhone({
  project,
  index,
  activeProgress,
}: {
  project: Project;
  index: number;
  activeProgress: MotionValue<number>;
}) {
  // stage ∈ ℝ; sign indicates direction, magnitude indicates distance.
  const stage = useTransform(activeProgress, (p) => index - p);

  /**
   * x: slides phones across the viewport.
   *   stage  0  → centered (0%)
   *   stage  1  → next, parked at +50% (off-stage right)
   *   stage -1  → previous, parked at -50% (off-stage left)
   *   |stage| > 1 → fully out of frame
   */
  const x = useTransform(stage, (s) => `${s * 50}%`);

  /** scale: peak at stage 0, falls off for neighbours; never below 0.55 */
  const scale = useTransform(stage, (s) =>
    Math.max(0.55, 1 - Math.abs(s) * 0.16),
  );

  /** rotateY: subtle 3D tilt — neighbours angle inward toward the viewer. */
  const rotateY = useTransform(stage, (s) => `${s * -22}deg`);

  /** Z translation: neighbours sit "further back" in space. */
  const z = useTransform(stage, (s) => -Math.abs(s) * 120);

  /** Opacity falloff with distance — only the centered phone is fully lit. */
  const opacity = useTransform(stage, (s) =>
    Math.max(0, 1 - Math.abs(s) * 0.55),
  );

  /** Motion-blur on transit — sharpest at stage 0, soft when in motion. */
  const filter = useTransform(
    stage,
    (s) => `blur(${Math.min(6, Math.abs(s) * 5)}px)`,
  );

  const openLive = () => {
    window.open(project.url, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      style={{
        x,
        scale,
        rotateY,
        z,
        opacity,
        filter,
        transformStyle: "preserve-3d",
        willChange: "transform, opacity, filter",
      }}
      className="absolute inset-0 flex items-center justify-center"
      // Phones behind the active one shouldn't catch taps.
      // We use opacity to derive `pointerEvents` so the active one (which
      // has high opacity) is tappable and neighbours pass through.
      onPointerDown={(e) => {
        if (opacity.get() < 0.85) e.preventDefault();
      }}
    >
      {/* Phone width is the smallest of three constraints:
            1. 220px — absolute ceiling; phones never exceed this.
            2. 50vw — half the viewport width (looks balanced on any phone).
            3. (100svh − 360px) × 0.4615 — derived from the available
               vertical stage room (svh minus the realistic top labels +
               bottom project info heights of ~340–360px combined) and the
               phone's 9/19.5 aspect ratio. This is the constraint that
               actually fires on shorter Android Chrome viewports where
               vertical fit, not width, is the limit.
          `svh` (not dvh) on the height term means the phone size locks at
          first paint and *doesn't* grow when the URL bar collapses —
          which would otherwise read visually as the page "zooming". */}
      <div
        className="phone-float"
        style={{
          width:
            "min(220px, 50vw, calc((100svh - 360px) * 0.4615))",
          minWidth: "140px",
        }}
      >
        <PhoneFrame
          src={project.mobile}
          imageHeight={project.mobileHeight}
          alt={project.title}
          scrollDuration={project.mobileScrollDuration ?? 26}
          onClick={openLive}
          className="block w-full"
        />
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────
// ShowcaseBackground — soft radial gradient + dotted noise + ambient
// floating particles. No cards, no borders — pure atmosphere.
// ─────────────────────────────────────────────────────────────────
function ShowcaseBackground() {
  return (
    <>
      {/* Radial spotlight from upper-centre — amber haze over the stage. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(70% 55% at 50% 35%, rgba(232,180,74,0.10) 0%, rgba(232,180,74,0.04) 35%, transparent 75%)",
        }}
      />

      {/* Bottom fade — pushes attention up toward the centred phone. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[55%]"
        style={{
          background:
            "linear-gradient(to top, rgba(10,9,7,0.85) 0%, rgba(10,9,7,0.5) 50%, transparent 100%)",
        }}
      />

      {/* Subtle film-grain noise. */}
      <div
        aria-hidden
        className="noise-overlay pointer-events-none absolute inset-0 z-0 opacity-[0.18] mix-blend-overlay"
      />

      {/* Ambient particles — pure CSS, GPU-only, no JS. */}
      <ShowcaseParticles />
    </>
  );
}

function ShowcaseParticles() {
  // Pre-computed positions / sizes so SSR & client match.
  const particles = [
    { left: "10%", top: "12%", size: 3, delay: 0, dur: 18 },
    { left: "82%", top: "20%", size: 2, delay: 3, dur: 22 },
    { left: "25%", top: "70%", size: 2.5, delay: 6, dur: 16 },
    { left: "70%", top: "78%", size: 2, delay: 1.5, dur: 20 },
    { left: "50%", top: "8%", size: 1.5, delay: 4.5, dur: 24 },
    { left: "8%", top: "55%", size: 1.5, delay: 7, dur: 19 },
    { left: "92%", top: "62%", size: 1.5, delay: 2.5, dur: 21 },
    { left: "60%", top: "30%", size: 1, delay: 8, dur: 25 },
  ] as const;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-amber/60 mix-blend-screen"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `mobile-showcase-particle ${p.dur}s ease-in-out ${p.delay}s infinite`,
            willChange: "transform, opacity",
          }}
        />
      ))}
      <style jsx>{`
        @keyframes mobile-showcase-particle {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.2;
          }
          50% {
            transform: translate3d(0, -40px, 0);
            opacity: 0.6;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          span {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────

/**
 * Strips the `**bold**` markers used in `result` copy. The result string
 * is shared across desktop and mobile; the desktop card renders the bold
 * spans with a custom colour, but the mobile showcase wants a single
 * uninterrupted paragraph, so we just flatten the markers here.
 */
function stripBold(text: string): string {
  return text.replace(/\*\*(.*?)\*\*/g, "$1");
}
