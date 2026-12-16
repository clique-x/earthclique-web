"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import MagneticTitle from "@/components/motion/MagneticTitle";
import StylizedQ from "@/components/decor/StylizedQ";
import StylizedI from "@/components/decor/StylizedI";
import HeroFallback from "@/components/three/HeroFallback";
import { work } from "@/content/work";

const DeviceStage = dynamic(() => import("@/components/three/DeviceStage"), {
  ssr: false,
});

const EASE = [0.16, 1, 0.3, 1] as const;
/** Seconds each client site stays on the devices. */
const DWELL = 9;

function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"pending" | "3d" | "static">("pending");
  const [stageReady, setStageReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [active, setActive] = useState(0);
  /** Bumped on a manual pick so the dwell timer restarts from zero. */
  const [cycle, setCycle] = useState(0);

  const projects = useMemo(
    () =>
      work.map((p) => {
        const base = p.cover.replace("/work/", "/work/screens/").replace(".jpg", "");
        return {
          title: p.title,
          tag: p.industryTag,
          url: p.url,
          host: host(p.url),
          cover: p.cover,
          desktopSrc: `${base}-desktop.webp`,
          mobileSrc: `${base}-mobile.webp`,
        };
      }),
    []
  );

  // Decide once whether this device gets the WebGL stage.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const slow =
      !!conn?.saveData ||
      conn?.effectiveType === "slow-2g" ||
      conn?.effectiveType === "2g";
    const next = reduced || slow || !hasWebGL() ? "static" : "3d";
    const id = requestAnimationFrame(() => setMode(next));
    return () => cancelAnimationFrame(id);
  }, []);

  // Stop rendering the scene once the hero has scrolled away.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.02 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Rotate through the client sites.
  useEffect(() => {
    if (mode !== "3d" || !inView) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((i) => (i + 1) % projects.length);
    }, DWELL * 1000);
    return () => window.clearInterval(id);
  }, [mode, inView, projects.length, cycle]);

  const pick = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  const current = projects[active];

  return (
    /**
     * `100svh` on mobile keeps the hero at the smallest visible height so
     * the section does not grow as the URL bar collapses mid-scroll.
     */
    <section
      ref={sectionRef}
      className="relative h-[100svh] min-h-[620px] w-full sm:h-screen sm:min-h-[680px]"
    >
      <div className="relative h-full w-full overflow-hidden">
        {/* Ambient glow — also the whole background when WebGL is off */}
        <div className="absolute inset-0 bg-bg">
          <HeroFallback />
        </div>

        {/* 3D stage */}
        {mode === "3d" && (
          <div
            aria-hidden
            className={`absolute inset-x-0 top-0 h-[74%] transition-opacity duration-1000 sm:h-full ${
              stageReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <DeviceStage
              projects={projects}
              active={active}
              paused={!inView}
              onReady={() => setStageReady(true)}
            />
          </div>
        )}

        {/* Static stand-in for reduced motion, data saver or no WebGL */}
        {mode === "static" && (
          <div
            aria-hidden
            className="absolute right-[6%] top-[16%] hidden w-[46%] max-w-[720px] overflow-hidden rounded-xl border border-line-strong shadow-2xl sm:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.cover} alt="" className="block w-full" />
          </div>
        )}

        {/* Noise + legibility gradient */}
        <div
          aria-hidden
          className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.4] mix-blend-overlay"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-bg"
        />

        {/* Now-showing switcher */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          className="absolute inset-x-5 top-[4.5rem] z-10 sm:inset-x-auto sm:left-7 sm:top-28 md:left-10"
        >
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage" />
            </span>
            Live client sites
          </div>

          <ul className="mt-3 flex gap-1.5 sm:mt-4 sm:flex-col sm:gap-0.5">
            {projects.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.url} className="min-w-0 flex-1 sm:flex-none">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={on}
                    aria-label={`Show ${p.title}`}
                    className="group relative block w-full py-2 text-left sm:w-60 sm:py-2.5"
                  >
                    <span
                      className={`font-hanken hidden items-baseline gap-3 text-sm transition-colors duration-300 sm:flex ${
                        on ? "text-text" : "text-faint group-hover:text-dim"
                      }`}
                    >
                      <span className="font-mono text-[10px] tracking-[0.14em]">
                        0{i + 1}
                      </span>
                      {p.title}
                    </span>
                    <span className="absolute inset-x-0 bottom-0 block h-px overflow-hidden bg-line-strong sm:bg-line">
                      {on && mode === "3d" && (
                        <span
                          key={`${active}-${cycle}`}
                          className="hero-dwell block h-full origin-left bg-amber"
                          style={{ animationDuration: `${DWELL}s` }}
                        />
                      )}
                      {on && mode !== "3d" && (
                        <span className="block h-full bg-amber" />
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-text/85 transition-colors hover:text-amber sm:mt-5"
          >
            <span className="font-hanken text-sm font-medium sm:hidden">
              {current.title}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim sm:text-[11px]">
              {current.host}
            </span>
            <ArrowUpRight size={13} strokeWidth={1.6} />
          </a>
          <p className="font-mono mt-1 hidden text-[10px] uppercase tracking-[0.16em] text-faint sm:block">
            {current.tag}
          </p>
        </motion.div>

        {/* Bottom content row: 8/4 grid */}
        <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-12 items-end gap-4 px-5 pb-8 sm:px-7 sm:pb-8 md:px-10 md:pb-10 lg:gap-8">
          <h1
            className="col-span-12 lg:col-span-8"
            style={{
              fontSize: "clamp(3.5rem, 14vw, 16rem)",
              lineHeight: 0.85,
              letterSpacing: "-0.05em",
              fontWeight: 350,
            }}
          >
            <MagneticTitle
              text="Earthclique"
              className="font-fraunces block text-text"
              glyphOverrides={{
                i: <StylizedI />,
                q: <StylizedQ />,
              }}
            />
          </h1>

          <div className="col-span-12 flex flex-col gap-5 pb-2 lg:col-span-4 lg:gap-6">
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.5, ease: EASE }}
              className="font-hanken max-w-sm text-sm leading-snug text-text/75 sm:text-base"
            >
              Earthclique is a digital growth studio shipping AI-powered
              websites, SEO, and performance marketing for ambitious brands
              across India and worldwide.
            </motion.p>

            <motion.a
              href="#contact"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.7, ease: EASE }}
              className="font-hanken group inline-flex w-fit items-center gap-2 rounded-full bg-text py-1.5 pl-5 pr-1.5 text-sm font-medium text-bg transition-[gap] duration-300 hover:gap-3 sm:text-base"
            >
              Free Growth Audit
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-bg text-text transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10">
                <ArrowRight size={16} strokeWidth={1.7} />
              </span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
