"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Bot,
  Layout,
  type LucideIcon,
  Search,
  Smartphone,
  Target,
  Workflow,
} from "lucide-react";
import { MagicCard } from "@/components/magicui/magic-card";
import { BorderBeam } from "@/components/magicui/border-beam";
import { decorationByNum } from "@/components/services/decorations";
import PremiumShatter from "@/components/services/PremiumShatter";
import { hashClickSeed } from "@/lib/shatter/rng";
import { playShatterSound } from "@/lib/shatter/sound";

const SHATTER_NAV_DELAY_DESKTOP_MS = 900;
const SHATTER_NAV_DELAY_MOBILE_MS = 720;

const iconMap: Record<string, LucideIcon> = {
  Layout,
  Search,
  Target,
  Smartphone,
  Bot,
  Workflow,
};

type Props = {
  num: string;
  icon: string;
  title: string;
  description: string;
  href: string;
  isProduct?: boolean;
  index: number;
};

export default function KineticCard({
  num,
  icon,
  title,
  description,
  href,
  isProduct,
  index,
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const Icon = iconMap[icon] ?? Layout;
  const Decoration = decorationByNum[num];

  const [canTilt, setCanTilt] = useState(false);
  const [shatter, setShatter] = useState<{
    rect: DOMRect;
    impact: readonly [number, number];
    seed: number;
    lite: boolean;
  } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanTilt(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanTilt(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    // Prefetch destination so navigation after shatter is instant
    router.prefetch(href);
  }, [router, href]);

  /**
   * Captured at the outer wrapper (not on the Link) so a click *anywhere*
   * inside the card — border, padding, watermark, the "Read more" text, the
   * MagicCard chrome — triggers the shatter. Using onClickCapture lets us
   * preventDefault on the Link's own anchor activation *before* its bubble
   * handler runs, so we control nav timing instead of Next.js Link.
   */
  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isShattering) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const el = cardRef.current;
    if (!el) return;
    e.preventDefault();

    const rect = el.getBoundingClientRect();
    // If e.clientX/Y is 0 (some synthetic / keyboard activations), fall back
    // to the card center so the impact still looks intentional.
    const clientX = e.clientX || rect.left + rect.width / 2;
    const clientY = e.clientY || rect.top + rect.height / 2;
    const impact: readonly [number, number] = [clientX, clientY];
    const seed = hashClickSeed(clientX, clientY, performance.now());
    const lite = !canTilt; // touch / coarse pointer → lighter run

    setShatter({ rect, impact, seed, lite });
    try {
      playShatterSound(lite ? 0.24 : 0.32);
    } catch {
      // audio blocked — fail silently, visual carries the moment
    }
    window.setTimeout(
      () => router.push(href),
      lite ? SHATTER_NAV_DELAY_MOBILE_MS : SHATTER_NAV_DELAY_DESKTOP_MS
    );
  };

  const isShattering = shatter !== null;

  // Mouse-driven tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 220, damping: 22, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 22, mass: 0.5 });

  const rotateX = useTransform(springY, [-1, 1], [6, -6]);
  const rotateY = useTransform(springX, [-1, 1], [-6, 6]);
  const liftZ = useTransform(springX, (v) => Math.abs(v) * 6);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    mouseX.set(nx * 2);
    mouseY.set(ny * 2);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClickCapture={handleCardClick}
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{
        type: "spring",
        stiffness: 110,
        damping: 18,
        mass: 0.9,
        delay: index * 0.08,
      }}
      style={{
        perspective: canTilt ? "1200px" : undefined,
        transformStyle: "preserve-3d",
      }}
      className="relative flex min-h-[300px] cursor-pointer flex-col rounded-2xl sm:min-h-[320px] lg:min-h-[340px]"
    >
      <motion.div
        style={
          canTilt
            ? {
                rotateX,
                rotateY,
                z: liftZ,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        animate={{ opacity: isShattering ? 0 : 1 }}
        transition={{ duration: 0.14, ease: "easeOut" }}
        className="relative flex flex-1 rounded-2xl will-change-transform"
      >
        <MagicCard
          className="flex h-full w-full flex-1 rounded-2xl"
          gradientSize={260}
          gradientColor="rgba(232, 180, 74, 0.14)"
          gradientFrom="#e8b44a"
          gradientTo="#cc6b3e"
        >
          <Link
            href={href}
            aria-label={`Read more about ${title}`}
            className="group/tile relative block h-full w-full overflow-hidden p-7 sm:p-8"
          >
            {/* Watermark numeral */}
            <span
              aria-hidden
              className="font-fraunces pointer-events-none absolute -bottom-4 -right-2 select-none leading-none text-text/[0.045] sm:-bottom-6 sm:-right-3"
              style={{
                fontSize: "clamp(8rem, 16vw, 14rem)",
                fontWeight: 300,
              }}
            >
              {num}
            </span>

            {/* Animated decoration */}
            {Decoration && (
              <div
                aria-hidden
                className="pointer-events-none absolute right-5 top-5 h-12 w-12 opacity-70 transition-opacity duration-500 group-hover/tile:opacity-100 sm:h-14 sm:w-14"
              >
                <Decoration />
              </div>
            )}

            {/* "Our product" badge */}
            {isProduct && (
              <span className="font-mono absolute right-7 top-[88px] z-10 rounded-full bg-amber px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#1A1303] sm:right-8 sm:top-[96px]">
                Our product
              </span>
            )}

            {/* Content */}
            <div className="relative flex h-full flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-wider text-faint">
                {num}
              </span>

              <div className="mt-2 flex items-center gap-3">
                <motion.div
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: -6, scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 280, damping: 14 }}
                  className="relative"
                >
                  <Icon className="h-6 w-6 text-amber" aria-hidden />
                </motion.div>
                <h3 className="font-fraunces text-2xl font-medium leading-tight tracking-tight text-text">
                  {title}
                </h3>
              </div>

              <p className="font-hanken mt-1 max-w-[36ch] text-[0.95rem] leading-relaxed text-dim">
                {description}
              </p>

              <span
                aria-hidden
                className="font-mono mt-auto inline-flex items-center gap-2 pt-6 text-[10px] uppercase tracking-[0.18em] text-faint transition-colors group-hover/tile:text-amber"
              >
                {isProduct ? "See product" : "Read more"}
                <span className="inline-block transition-transform duration-300 group-hover/tile:translate-x-[3px]">
                  →
                </span>
              </span>
            </div>
          </Link>

          {isProduct && (
            <>
              <BorderBeam
                size={80}
                duration={7}
                colorFrom="#e8b44a"
                colorTo="#cc6b3e"
                borderWidth={1.5}
              />
              <BorderBeam
                size={80}
                duration={7}
                delay={3.5}
                colorFrom="#f1c977"
                colorTo="#e8b44a"
                borderWidth={1.5}
              />
            </>
          )}
        </MagicCard>
      </motion.div>

      {shatter && (
        <PremiumShatter
          rect={shatter.rect}
          impactClient={shatter.impact}
          seed={shatter.seed}
          lite={shatter.lite}
        />
      )}
    </motion.div>
  );
}
