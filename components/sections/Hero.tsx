"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import MagneticTitle from "@/components/motion/MagneticTitle";
import StylizedQ from "@/components/decor/StylizedQ";
import StylizedI from "@/components/decor/StylizedI";
import HeroFallback from "@/components/three/HeroFallback";

const BG_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [useStaticFallback, setUseStaticFallback] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const isSlow =
      !!conn?.saveData ||
      conn?.effectiveType === "slow-2g" ||
      conn?.effectiveType === "2g";
    const update = () => setUseStaticFallback(mqReduced.matches || isSlow);
    update();
    mqReduced.addEventListener("change", update);
    return () => {
      mqReduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (useStaticFallback) return;
    const v = videoRef.current;
    if (!v) return;
    const onCanPlay = () => setVideoReady(true);
    v.addEventListener("canplay", onCanPlay);
    return () => v.removeEventListener("canplay", onCanPlay);
  }, [useStaticFallback]);

  return (
    /**
     * Mobile uses `100svh` (small viewport height) — locks the hero at the
     * *smallest possible* visible height (URL bar showing). Why not `dvh`?
     * `dvh` updates live as iOS Safari's URL bar collapses on scroll, which
     * makes the hero section *grow* mid-scroll; the `object-cover` video
     * inside scales up with the section, and the whole hero appears to
     * "zoom in" as the user scrolls. `svh` stays constant — section keeps
     * its size, background stays still, no perceived zoom. Content at
     * `bottom: 0` is also guaranteed visible on first paint because svh
     * is by definition ≤ the current visible viewport.
     *
     * `100vh` would do the opposite: it reports the *large* viewport on
     * mobile, pushing bottom-aligned content below the first-paint fold.
     *
     * Desktop keeps `h-screen` — no collapsing chrome, no difference.
     */
    <section className="relative h-[100svh] w-full sm:h-screen">
      <div className="relative h-full w-full overflow-hidden">
        {/* Background layer */}
        <div className="absolute inset-0 bg-bg">
          <HeroFallback />
          {!useStaticFallback && (
            <video
              ref={videoRef}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
              src={BG_VIDEO}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
            />
          )}
        </div>

        {/* Noise overlay */}
        <div
          aria-hidden
          className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.55] mix-blend-overlay"
        />

        {/* Vertical gradient for legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70"
        />

        {/* Bottom content row: 8/4 grid.
            Mobile gets `pb-8` (was pb-6) so the CTA pill has breathing room
            above the bottom edge — desktop pb-8/pb-10 unchanged. */}
        <div className="absolute inset-x-0 bottom-0 grid grid-cols-12 items-end gap-4 px-5 pb-8 sm:px-7 sm:pb-8 md:px-10 md:pb-10 lg:gap-8">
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
