"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { Market } from "@/content/markets";

type Props = { market: Market };

const EASE = [0.2, 0.7, 0.2, 1] as const;

/**
 * Self-explorable card.
 *
 * Three things make it feel alive instead of "just a card":
 *  1. An animated count-up at the top — gives the studio an active heartbeat.
 *  2. Segment tabs that morph the whole content panel with a crossfade.
 *  3. A featured-work chip + contextual CTA that carry the chosen segment
 *     forward in the URL hash, so the contact form can pre-fill context.
 */
export default function InteractiveMarketCard({ market }: Props) {
  const [activeId, setActiveId] = useState(market.segments[0].id);
  const active =
    market.segments.find((s) => s.id === activeId) ?? market.segments[0];

  const cardRef = useRef<HTMLElement>(null);
  const inView = useInView(cardRef, { once: true, margin: "-15%" });

  return (
    <article
      ref={cardRef}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-500 hover:border-line-strong"
    >
      {/* Soft amber glow on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, rgba(232,180,74,0.08), transparent 70%)",
        }}
      />

      {/* Top: eyebrow + live counter */}
      <div className="flex items-start justify-between gap-4 border-b border-line/70 px-7 pb-5 pt-7 sm:px-8">
        <span className="font-mono text-xs uppercase tracking-wider text-amber">
          {market.flag}
        </span>
        <ActiveCounter
          value={market.activeCount}
          label={market.activeLabel}
          start={inView}
        />
      </div>

      {/* Title + description */}
      <div className="px-7 pt-6 sm:px-8">
        <h3 className="font-fraunces text-[1.6rem] font-medium leading-tight tracking-tight text-text sm:text-[1.8rem]">
          {market.title}
        </h3>
        <p className="font-hanken mt-3 text-[0.95rem] leading-relaxed text-dim">
          {market.description}
        </p>
      </div>

      {/* Segment tabs */}
      <div className="mt-6 px-7 sm:px-8">
        <div
          role="tablist"
          aria-label={`${market.title} segments`}
          className="-mb-px flex flex-wrap gap-1 border-b border-line"
        >
          {market.segments.map((seg) => {
            const isActive = seg.id === activeId;
            return (
              <button
                key={seg.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${market.id}-${seg.id}`}
                onClick={() => setActiveId(seg.id)}
                className={`font-mono relative -mb-px px-3 py-2.5 text-[10px] uppercase tracking-[0.18em] transition-colors sm:text-xs ${
                  isActive
                    ? "text-amber"
                    : "text-faint hover:text-text"
                }`}
              >
                {seg.label}
                {isActive && (
                  <motion.span
                    layoutId={`tab-underline-${market.id}`}
                    className="absolute inset-x-2 bottom-0 h-px bg-amber"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Crossfade panel */}
      <div className="relative flex-1 px-7 pb-7 pt-6 sm:px-8 sm:pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id={`panel-${market.id}-${active.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="flex flex-col gap-5"
          >
            <p className="font-hanken text-[0.95rem] leading-relaxed text-text">
              {active.blurb}
            </p>

            {/* Stat tiles */}
            <div className="grid grid-cols-3 gap-2">
              {active.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-line bg-bg-2 px-3 py-3"
                >
                  <span className="font-mono block text-[9px] uppercase tracking-[0.18em] text-faint">
                    {s.label}
                  </span>
                  <span className="font-fraunces mt-1 block text-base font-medium text-amber sm:text-lg">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Bullets */}
            <ul className="flex flex-col gap-2.5">
              {active.bullets.map((b) => (
                <li
                  key={b}
                  className="font-hanken flex gap-2.5 text-[0.92rem] leading-relaxed text-text"
                >
                  <span aria-hidden className="mt-1.5 text-clay">
                    —
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* Featured work chip */}
            {active.featured && (
              <Link
                href={active.featured.href}
                className="group/chip mt-1 inline-flex items-center justify-between gap-3 rounded-xl border border-line bg-bg-2 px-4 py-3 transition-colors hover:border-amber/40 hover:bg-surface"
              >
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                    Featured
                  </span>
                  <span className="font-fraunces mt-0.5 text-sm font-medium text-text">
                    {active.featured.label}
                  </span>
                </div>
                <span
                  aria-hidden
                  className="font-mono inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-xs text-dim transition-all group-hover/chip:border-amber/50 group-hover/chip:text-amber"
                >
                  →
                </span>
              </Link>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Contextual CTA */}
      <div className="border-t border-line/70 bg-bg-2/40 px-7 py-5 sm:px-8">
        <Link
          href={`/#contact?segment=${market.id}-${active.id}`}
          className="font-mono group/cta inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-text transition-colors hover:text-amber sm:text-xs"
        >
          Start a project in {active.label.replace(/[\u{1F1E6}-\u{1F1FF}]{2}/gu, "").trim()}
          <span
            aria-hidden
            className="inline-block transition-transform duration-300 group-hover/cta:translate-x-[3px]"
          >
            →
          </span>
        </Link>
      </div>
    </article>
  );
}

function ActiveCounter({
  value,
  label,
  start,
}: {
  value: number;
  label: string;
  start: boolean;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = 1400;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);

  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
      </span>
      <div className="flex flex-col items-end leading-tight">
        <span className="font-fraunces text-base font-medium tabular-nums text-text">
          {n}
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
          {label}
        </span>
      </div>
    </div>
  );
}
