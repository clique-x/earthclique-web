"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import type { Project } from "@/content/work";
import PhoneFrame from "@/components/work/PhoneFrame";

type Props = {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

function renderBoldMarkdown(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-amber-soft">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function getDisplayUrl(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function ProjectCard({ project, index, total, progress }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [frameHeight, setFrameHeight] = useState(0);
  /**
   * The sticky-stacking effect with scale-down only works on viewports tall
   * enough to fit the whole card. On mobile, cards are ~1400px of content;
   * sticking + clipping = cropped frames. So we switch animation strategy
   * per viewport: sticky stack on ≥sm, whileInView fade-in on mobile.
   */
  const [isStackViewport, setIsStackViewport] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px) and (min-height: 720px)");
    setIsStackViewport(mq.matches);
    const update = (e: MediaQueryListEvent) => setIsStackViewport(e.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const rangeStart = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  /**
   * Click on the phone preview opens the project's live site:
   *  - **Desktop / laptop**: opens a popup window sized to mobile dimensions
   *    (420 × min(900, screen-100)px). Most responsive sites render their
   *    mobile layout at that viewport width, so the user gets the closest
   *    thing to "inspect mode mobile view" without leaving the page.
   *  - **Touch / coarse pointer**: regular new tab — the user's phone will
   *    naturally render the mobile layout anyway.
   *  - If a popup is blocked, falls back to a plain new tab.
   */
  const openLiveMobile = useCallback(() => {
    const url = project.url;
    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!isDesktop) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    const w = 420;
    const h = Math.min(900, window.screen.availHeight - 80);
    const screenLeft = window.screenX ?? window.screenLeft ?? 0;
    const screenTop = window.screenY ?? window.screenTop ?? 0;
    const left = screenLeft + Math.max(0, (window.innerWidth - w) / 2);
    const top = screenTop + 60;
    const features = `width=${w},height=${h},left=${left},top=${top},toolbar=no,location=yes,resizable=yes,scrollbars=yes,status=no,noopener,noreferrer`;
    const popup = window.open(url, `mobile-preview-${project.slug}`, features);
    if (popup) {
      popup.focus();
    } else {
      // Popup blocked — fall back to a normal new tab
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }, [project.url, project.slug]);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.2 }
    );
    io.observe(node);

    const ro = new ResizeObserver(() => setFrameHeight(node.clientHeight));
    ro.observe(node);
    setFrameHeight(node.clientHeight);

    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const stickyTop = `calc(6rem + ${index * 28}px)`;

  return (
    <div
      ref={cardRef}
      className="relative mb-6 sm:sticky sm:mb-0 sm:h-[88vh] md:h-[90vh]"
      style={{ top: stickyTop }}
    >
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={
          isStackViewport ? { scale, transformOrigin: "center top" } : undefined
        }
        className="relative flex flex-col rounded-[28px] border border-line-strong bg-surface p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.7)] sm:h-full sm:overflow-hidden sm:rounded-[36px] sm:p-6 md:rounded-[44px] md:p-8"
      >
        {/* Top row: number + meta + ghost button */}
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
          <div className="flex items-start gap-5 md:gap-7">
            <span
              className="font-fraunces leading-[0.85] text-text"
              style={{
                fontSize: "clamp(3rem, 8vw, 7rem)",
                fontWeight: 300,
              }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-2 pt-1 sm:gap-3 sm:pt-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
                {project.industryTag}
              </span>
              <h3
                className="font-fraunces leading-[1.05] tracking-tight text-text"
                style={{
                  fontSize: "clamp(1.6rem, 3.4vw, 2.6rem)",
                  fontWeight: 350,
                }}
              >
                {project.title}
              </h3>
            </div>
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line-strong px-5 py-2.5 text-[10px] uppercase tracking-[0.18em] text-text transition-colors duration-300 hover:border-amber hover:text-amber sm:px-6 sm:py-3 sm:text-xs md:self-center"
          >
            Live site
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
            >
              ↗
            </span>
          </a>
        </div>

        {/* Result paragraph */}
        <p className="font-hanken mt-5 max-w-[62ch] text-[0.95rem] leading-relaxed text-dim sm:mt-6 sm:text-base">
          {renderBoldMarkdown(project.result)}
        </p>

        {/* Bottom row: 40/60 — both columns share the same explicit height
            so the phone tile and browser frame sit perfectly aligned */}
        <div className="mt-6 grid flex-1 grid-cols-1 gap-3 sm:mt-7 sm:grid-cols-5 sm:gap-3.5 md:mt-8 md:gap-4">
          {/* Left column (40%) — phone preview, centered */}
          <div
            className="flex items-center justify-center rounded-[20px] border border-line bg-bg-2 p-4 sm:col-span-2 sm:rounded-[28px] sm:p-5 md:rounded-[36px] md:p-6"
            style={{ height: "clamp(280px, 40vw, 600px)" }}
          >
            <PhoneFrame
              src={project.mobile}
              imageHeight={project.mobileHeight}
              alt={project.title}
              scrollDuration={project.mobileScrollDuration ?? 26}
              onClick={openLiveMobile}
              className="w-[180px] sm:w-[200px] md:w-[230px] lg:w-[250px]"
            />
          </div>

          {/* Right column (60%) — browser frame at the same height */}
          <div
            className="relative flex flex-col overflow-hidden rounded-[20px] border border-line-strong bg-bg-2 sm:col-span-3 sm:rounded-[28px] md:rounded-[36px]"
            style={{ height: "clamp(280px, 40vw, 600px)" }}
          >
            {/* Mac-style chrome */}
            <div className="flex shrink-0 items-center gap-3 border-b border-line bg-surface-2 px-3.5 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e36a5a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#e2b341]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#7bb96f]" />
              </div>
              <div className="font-mono mx-auto flex items-center gap-1.5 rounded-md border border-line bg-bg px-2.5 py-1 text-[10px] tracking-wide text-dim sm:text-[11px]">
                <span aria-hidden className="text-[8px] text-faint">
                  ●
                </span>
                {getDisplayUrl(project.url)}
              </div>
              <span className="font-mono ml-auto hidden text-[9px] uppercase tracking-[0.18em] text-faint sm:inline">
                {String(index + 1).padStart(2, "0")} · Live
              </span>
            </div>

            {/* Viewport with scrolling page */}
            <div
              ref={frameRef}
              data-in-view={inView ? "true" : "false"}
              className="project-frame relative flex-1 overflow-hidden"
              style={
                {
                  "--scroll-duration": `${project.scrollDuration ?? 24}s`,
                  "--frame-h": `${frameHeight}px`,
                } as React.CSSProperties
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.heroTall}
                alt={`${project.title} — full site preview`}
                width={1440}
                height={project.heroTallHeight}
                loading="lazy"
                decoding="async"
                className="project-page-scroller"
                style={{ aspectRatio: `1440 / ${project.heroTallHeight}` }}
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[rgba(20,18,13,0.55)] to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[rgba(20,18,13,0.55)] to-transparent" />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
