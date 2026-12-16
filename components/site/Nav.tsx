"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useLenis } from "lenis/react";
import StylizedQ from "@/components/decor/StylizedQ";
import StylizedI from "@/components/decor/StylizedI";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Nexus AI", href: "#nexus" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
] as const;

const EASE = [0.2, 0.7, 0.2, 1] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  /**
   * Mobile-only smart-hide: header is always visible at the top of the
   * page, hides when the user scrolls *down* (so it gets out of the way
   * while reading), and re-appears the moment they scroll *up* (when
   * they likely want navigation). Modelled on zivayu.com's mobile nav.
   *
   * Why a ref for the last position (not a state): the change handler
   * fires on every frame Lenis emits, so deriving `delta` from a state
   * would require a re-render per frame just to read a stale value.
   * A ref reads synchronously without triggering renders.
   */
  const [hidden, setHidden] = useState(false);
  /**
   * Sections can opt to force-hide the mobile nav pill while they're in
   * view (e.g. the work showcase wants every vertical pixel for its
   * floating phone). They broadcast a `section-hide-nav` window event;
   * we honour it as an additional hide signal alongside the scroll-
   * direction heuristic.
   */
  const [sectionHide, setSectionHide] = useState(false);
  const lastY = useRef(0);
  const lenis = useLenis();
  const { scrollY } = useScroll();

  useEffect(() => {
    const onSectionHide = (e: Event) => {
      const detail = (e as CustomEvent<{ hide: boolean }>).detail;
      setSectionHide(!!detail?.hide);
    };
    window.addEventListener("section-hide-nav", onSectionHide);
    return () =>
      window.removeEventListener("section-hide-nav", onSectionHide);
  }, []);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24);

    const delta = v - lastY.current;
    // Always show near the top — nothing to hide for yet.
    if (v < 80) {
      setHidden(false);
    } else if (delta > 4) {
      // Scrolling down (small threshold to ignore micro-jitter).
      setHidden(true);
    } else if (delta < -4) {
      // Scrolling up.
      setHidden(false);
    }
    lastY.current = v;
  });

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open, lenis]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto absolute hidden sm:left-6 sm:top-5 md:left-10 md:top-7 min-[900px]:block">
        <a
          href="/"
          className="font-fraunces flex items-baseline gap-1.5 text-base font-semibold text-text sm:text-lg md:text-xl"
          aria-label="Earthclique home"
        >
          <span aria-label="Earthclique">
            Earthcl<StylizedI /><StylizedQ />ue
          </span>
        </a>
      </div>

      <nav
        aria-label="Primary"
        className="pointer-events-auto absolute left-1/2 top-0 hidden -translate-x-1/2 items-center gap-3 rounded-b-2xl bg-black px-4 py-3 sm:gap-6 md:gap-12 md:rounded-b-3xl md:px-8 md:py-3.5 lg:gap-14 min-[900px]:flex"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-hanken text-[10px] uppercase tracking-[0.18em] transition-colors duration-200 sm:text-xs md:text-sm"
            style={{ color: "rgba(225, 224, 204, 0.78)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "#E1E0CC")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(225, 224, 204, 0.78)")
            }
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a
        href="#contact"
        className="font-hanken pointer-events-auto absolute right-4 top-4 hidden rounded-full bg-amber px-5 py-2.5 text-xs font-medium text-bg transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-amber-soft hover:shadow-[0_10px_30px_-10px_rgba(232,180,74,0.55)] sm:right-6 sm:top-5 sm:text-sm md:right-10 md:top-7 min-[900px]:inline-flex"
      >
        Start a project
      </a>

      <div
        data-hidden={(hidden || sectionHide) && !open ? "" : undefined}
        className="pointer-events-auto absolute inset-x-3 top-[calc(env(safe-area-inset-top)+8px)] transform-gpu transition-transform duration-300 ease-out data-[hidden]:-translate-y-[160%] sm:inset-x-4 min-[900px]:hidden"
      >
        <div
          data-scrolled={scrolled || undefined}
          aria-label="Site header"
          className="mobile-pill relative mx-auto flex h-[52px] max-w-[480px] items-center justify-between rounded-full pl-5 pr-2"
        >
          <a
            href="/"
            className="font-fraunces relative flex items-baseline gap-1.5 text-lg font-semibold text-text"
            aria-label="Earthclique home"
          >
            <span aria-label="Earthclique">
              Earthcl<StylizedI /><StylizedQ />ue
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="pill-button relative inline-flex h-11 w-11 items-center justify-center rounded-full text-text"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="mobile-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="fixed inset-0 z-[60] flex flex-col bg-[#0E0D0B] min-[900px]:hidden"
              >
                <div className="flex h-16 items-center justify-between px-6">
                  <a
                    href="/"
                    onClick={() => setOpen(false)}
                    className="font-fraunces flex items-baseline gap-1.5 text-xl font-semibold text-text"
                  >
                    <span aria-label="Earthclique">
                      Earthcl<StylizedI /><StylizedQ />ue
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-text transition-colors hover:border-line-strong"
                  >
                    <X size={20} />
                  </button>
                </div>

                <nav
                  aria-label="Mobile"
                  className="flex flex-1 flex-col items-start justify-center gap-6 px-8"
                >
                  {NAV_LINKS.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.36,
                        delay: 0.08 + i * 0.05,
                        ease: EASE,
                      }}
                      className="font-fraunces text-4xl font-light text-text"
                    >
                      {link.label}
                    </motion.a>
                  ))}

                  <motion.a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.36,
                      delay: 0.08 + NAV_LINKS.length * 0.05,
                      ease: EASE,
                    }}
                    className="font-hanken mt-4 rounded-full bg-amber px-6 py-3 text-base font-medium text-bg shadow-[0_10px_30px_-10px_rgba(232,180,74,0.55)]"
                  >
                    Start a project
                  </motion.a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </header>
  );
}
