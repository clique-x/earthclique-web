"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { DottedMap, type Marker } from "@/components/magicui/dotted-map";

/**
 * Where Earthclique is, and where its work lands.
 *
 * Story: one origin in Dehradun, eight destinations across India + GCC + UK
 * + US + SEA, with an animated arc cycling one-by-one through them. The
 * user can also **interact** — clicking or hovering any city locks it as
 * the active destination, pauses the auto-cycle for ~5s, and the status
 * bar updates live. This turns a decorative map into something explorable.
 *
 * Why dotted map, not 3D globe: ~80KB + GPU cost for a section users
 * scroll past in seconds isn't worth the marginal "wow". Dotted gets 90%
 * of the feel and composes cleanly with the editorial dark theme.
 */

type City = {
  id: string;
  /** URL slug for the dedicated location landing page at `/locations/[slug]`. */
  slug: string;
  name: string;
  country: string;
  flag: string;
  bucket: "india" | "global";
  lat: number;
  lng: number;
  blurb: string;
};

const ORIGIN: City = {
  id: "hq",
  slug: "dehradun",
  name: "Dehradun",
  country: "India",
  flag: "🇮🇳",
  bucket: "india",
  lat: 30.32,
  lng: 78.03,
  blurb: "Home studio — design + dev + ops",
};

const DESTINATIONS: ReadonlyArray<City> = [
  { id: "blr", slug: "bangalore", name: "Bangalore", country: "India", flag: "🇮🇳", bucket: "india", lat: 12.97, lng: 77.59, blurb: "D2C & SaaS founders, Shopify Plus" },
  { id: "bom", slug: "mumbai", name: "Mumbai", country: "India", flag: "🇮🇳", bucket: "india", lat: 19.07, lng: 72.87, blurb: "Brand-led D2C, performance media" },
  { id: "del", slug: "delhi", name: "Delhi NCR", country: "India", flag: "🇮🇳", bucket: "india", lat: 28.61, lng: 77.21, blurb: "Enterprise + hospitality" },
  { id: "cjb", slug: "coimbatore", name: "Coimbatore", country: "India", flag: "🇮🇳", bucket: "india", lat: 11.01, lng: 76.96, blurb: "B2B export & manufacturing" },
  { id: "dxb", slug: "dubai", name: "Dubai", country: "UAE", flag: "🇦🇪", bucket: "global", lat: 25.2, lng: 55.27, blurb: "GCC retail & D2C, Arabic + English" },
  { id: "lon", slug: "london", name: "London", country: "UK", flag: "🇬🇧", bucket: "global", lat: 51.5, lng: -0.13, blurb: "Diaspora D2C, premium hospitality" },
  { id: "nyc", slug: "new-york", name: "New York", country: "USA", flag: "🇺🇸", bucket: "global", lat: 40.71, lng: -74.0, blurb: "Shopify Plus + NRI-owned brands" },
  { id: "sin", slug: "singapore", name: "Singapore", country: "Singapore", flag: "🇸🇬", bucket: "global", lat: 1.35, lng: 103.82, blurb: "APAC fintech & SaaS" },
];

const MAP_WIDTH = 150;
const MAP_HEIGHT = 75;
const AUTO_CYCLE_MS = 2600;
const MANUAL_PAUSE_MS = 5500;

function project(lat: number, lng: number) {
  const x = ((lng + 180) / 360) * MAP_WIDTH;
  const y = ((90 - lat) / 180) * MAP_HEIGHT;
  return { x, y };
}

type AmberMarker = Marker & {
  city: City;
  isOrigin?: boolean;
};

export default function LiveReachMap() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const pauseTimeoutRef = useRef<number | null>(null);

  // Auto-cycle; respects pause
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setActiveIdx((i) => (i + 1) % DESTINATIONS.length),
      AUTO_CYCLE_MS
    );
    return () => window.clearInterval(id);
  }, [paused]);

  const pauseAuto = useCallback(() => {
    setPaused(true);
    if (pauseTimeoutRef.current) window.clearTimeout(pauseTimeoutRef.current);
    pauseTimeoutRef.current = window.setTimeout(
      () => setPaused(false),
      MANUAL_PAUSE_MS
    );
  }, []);

  const focusCity = useCallback(
    (idx: number) => {
      setActiveIdx(idx);
      pauseAuto();
    },
    [pauseAuto]
  );

  // What city is "active" for rendering — hover beats activeIdx
  const focusedIdx = hoverIdx ?? activeIdx;
  const focusedCity = DESTINATIONS[focusedIdx];

  const markers: AmberMarker[] = useMemo(
    () => [
      {
        lat: ORIGIN.lat,
        lng: ORIGIN.lng,
        size: 1.2,
        pulse: true,
        city: ORIGIN,
        isOrigin: true,
      },
      ...DESTINATIONS.map<AmberMarker>((d) => ({
        lat: d.lat,
        lng: d.lng,
        size: 0.7,
        pulse: false,
        city: d,
      })),
    ],
    []
  );

  const origin = useMemo(() => project(ORIGIN.lat, ORIGIN.lng), []);
  const destPoints = useMemo(
    () => DESTINATIONS.map((d) => ({ id: d.id, ...project(d.lat, d.lng) })),
    []
  );
  const focusedDestPoint = destPoints[focusedIdx];

  const arcPath = useMemo(() => {
    const a = origin;
    const b = focusedDestPoint;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy);
    const midX = (a.x + b.x) / 2;
    const midY = (a.y + b.y) / 2;
    const nx = -dy / dist;
    const ny = dx / dist;
    const arcHeight = Math.min(18, dist * 0.45);
    const cx = midX + nx * arcHeight;
    const cy = midY + ny * arcHeight - arcHeight * 0.2;
    return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
  }, [origin, focusedDestPoint]);

  // Filter — show India only / Global only / All
  const [filter, setFilter] = useState<"all" | "india" | "global">("all");
  const filteredIndices = useMemo(
    () =>
      DESTINATIONS.map((d, i) => ({ d, i }))
        .filter(({ d }) => filter === "all" || d.bucket === filter)
        .map(({ i }) => i),
    [filter]
  );

  // When filter changes, snap active to first filtered city
  useEffect(() => {
    if (filteredIndices.length === 0) return;
    if (!filteredIndices.includes(activeIdx)) {
      setActiveIdx(filteredIndices[0]);
    }
    // Skip cycling outside the filtered set
  }, [filter, filteredIndices, activeIdx]);

  // When auto-cycling, also clamp to filtered
  useEffect(() => {
    if (paused) return;
    if (filteredIndices.length === 0) return;
    const id = window.setInterval(() => {
      setActiveIdx((cur) => {
        const idxInFiltered = filteredIndices.indexOf(cur);
        const nextIdx =
          filteredIndices[(idxInFiltered + 1) % filteredIndices.length];
        return nextIdx;
      });
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [paused, filteredIndices]);

  return (
    <div className="relative w-full">
      {/* Mild glass shell — pushes the busy mandala behind a soft veil so the
          map is the focal point, without flattening the section. Full-bleed
          panoramic strip: wide, short, like a flight-tracker banner. */}
      <div className="liquid-glass-mild relative w-full overflow-hidden">
        {/* Filter pills */}
        <div className="absolute left-4 top-4 z-10 flex items-center gap-1.5 rounded-full border border-line bg-bg/70 p-1 backdrop-blur sm:left-6 sm:top-6">
          {(["all", "india", "global"] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                setFilter(opt);
                pauseAuto();
              }}
              className={`font-mono rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] transition-colors sm:text-xs ${
                filter === opt
                  ? "bg-amber/15 text-amber"
                  : "text-faint hover:text-text"
              }`}
            >
              {opt === "all" ? "All reach" : opt}
            </button>
          ))}
        </div>

        {/* Map viewport — panoramic aspect.
            Mobile uses `2/1` (was 16/11) so the visible viewBox window is
            wide enough to fit the easternmost city labels (Dubai, Mumbai,
            Singapore) without cropping the text. `slice` still preserves
            the "flight tracker" feel; we just give the labels room to live.
        */}
        <div className="relative aspect-[2/1] min-h-[220px] w-full overflow-hidden sm:aspect-[2.4/1] md:aspect-[3.2/1] lg:aspect-[3.6/1]">
          {/* Spotlight behind map */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[65%] top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(232,180,74,0.35), transparent 70%)",
            }}
          />

          <DottedMap<AmberMarker>
            markers={markers}
            width={MAP_WIDTH}
            height={MAP_HEIGHT}
            viewBox="0 12 150 46"
            preserveAspectRatio="xMidYMid slice"
            dotColor="rgba(232, 180, 74, 0.22)"
            markerColor="#e8b44a"
            dotRadius={0.28}
            renderOverlay={() => (
              <g pointerEvents="none">
                <path
                  key={focusedCity.id}
                  d={arcPath}
                  fill="none"
                  stroke="url(#arc-gradient)"
                  strokeWidth="0.5"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 200,
                    strokeDashoffset: 200,
                    animation: "arc-draw 1.6s ease-out forwards",
                  }}
                />
                <circle
                  key={`${focusedCity.id}-land`}
                  cx={focusedDestPoint.x}
                  cy={focusedDestPoint.y}
                  r="1"
                  fill="#f1c977"
                  opacity="0"
                  style={{
                    animation: "arc-land 1.6s ease-out forwards 0.8s",
                  }}
                />
                <defs>
                  <linearGradient
                    id="arc-gradient"
                    gradientUnits="userSpaceOnUse"
                    x1={origin.x}
                    y1={origin.y}
                    x2={focusedDestPoint.x}
                    y2={focusedDestPoint.y}
                  >
                    <stop offset="0%" stopColor="#e8b44a" stopOpacity="0" />
                    <stop offset="20%" stopColor="#e8b44a" stopOpacity="0.9" />
                    <stop offset="80%" stopColor="#f1c977" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#f1c977" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </g>
            )}
            renderMarkerOverlay={({ marker, x, y, r, index }) => {
              /**
               * Label-side rule: cities in the eastern half of the viewBox
               * (x > 90 ≈ longitude > 36°E, which catches Dubai, all of
               * India, Singapore) place their label to the LEFT of the
               * marker with `text-anchor="end"`. Everything else (NYC,
               * London) keeps the default right-side label. Without this,
               * eastern labels clip off the right edge of the visible
               * viewBox window on narrow phones — exactly the "MUMBAI →
               * MU" cropping the user reported.
               */
              const labelOnLeft = x > 90;
              const labelDX = (labelOnLeft ? -1 : 1) * r * 1.8;
              const textAnchor = labelOnLeft ? "end" : "start";

              if (marker.isOrigin) {
                return (
                  <g pointerEvents="none">
                    <text
                      x={x + (labelOnLeft ? -r * 2.2 : r * 2.2)}
                      y={y + 0.4}
                      textAnchor={textAnchor}
                      fontSize="2"
                      fontFamily="ui-monospace, monospace"
                      fill="#f1c977"
                      fontWeight="600"
                      letterSpacing="0.2"
                    >
                      HQ — DEHRADUN
                    </text>
                  </g>
                );
              }
              // index here is the position in the markers array; the destination
              // index is `index - 1` because origin is at 0.
              const destIdx = index - 1;
              const isFocused = destIdx === focusedIdx;
              const isInFilter = filteredIndices.includes(destIdx);
              const opacity = isInFilter ? 1 : 0.25;

              return (
                <g
                  style={{ cursor: "pointer", opacity }}
                  onMouseEnter={() => isInFilter && setHoverIdx(destIdx)}
                  onMouseLeave={() => setHoverIdx(null)}
                  onClick={() => isInFilter && focusCity(destIdx)}
                >
                  {/* Expanded hit area — invisible larger circle so tiny markers are tappable */}
                  <circle cx={x} cy={y} r={r * 4.5} fill="transparent" />
                  {isFocused && (
                    <circle
                      cx={x}
                      cy={y}
                      r={r * 2.2}
                      fill="none"
                      stroke="#f1c977"
                      strokeWidth="0.25"
                      strokeOpacity="0.7"
                    />
                  )}
                  <text
                    x={x + labelDX}
                    y={y + 0.4}
                    textAnchor={textAnchor}
                    fontSize="1.6"
                    fontFamily="ui-monospace, monospace"
                    fill={
                      isFocused
                        ? "#f1c977"
                        : "rgba(168, 159, 142, 0.65)"
                    }
                    letterSpacing="0.1"
                    style={{ transition: "fill 300ms ease" }}
                    pointerEvents="none"
                  >
                    {marker.city.name.toUpperCase()}
                  </text>
                </g>
              );
            }}
          />

          <style jsx global>{`
            @keyframes arc-draw {
              to {
                stroke-dashoffset: 0;
              }
            }
            @keyframes arc-land {
              0% {
                opacity: 0;
                r: 0.5;
              }
              40% {
                opacity: 1;
                r: 1.8;
              }
              100% {
                opacity: 0;
                r: 3;
              }
            }
          `}</style>
        </div>

        {/* Status bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line/70 bg-bg-2/40 px-5 py-5 backdrop-blur sm:px-6">
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
              {paused ? "Focused on" : hoverIdx !== null ? "Hover" : "Now reaching"}
            </span>
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={focusedCity.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
                  className="font-fraunces flex min-w-0 items-baseline gap-3 text-xl font-medium text-text sm:text-2xl"
                >
                  <span className="truncate">
                    {focusedCity.flag} {focusedCity.name}
                  </span>
                  <span className="font-mono shrink-0 text-xs font-normal uppercase tracking-[0.18em] text-faint">
                    {focusedCity.country}
                  </span>
                </motion.span>
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={`${focusedCity.id}-blurb`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.28 }}
                className="font-hanken ml-5 max-w-[42ch] text-[0.85rem] leading-relaxed text-dim"
              >
                {focusedCity.blurb}
              </motion.p>
            </AnimatePresence>
            {/* Live link to the focused city's dedicated landing page. Keeps
                the map exploratory (auto-cycle + tap-to-focus) but always
                gives a one-tap path into the deep-content page that drives
                local SEO + lead capture. */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${focusedCity.id}-cta`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.32, delay: 0.05 }}
                className="ml-5 mt-1.5"
              >
                <Link
                  href={`/locations/${focusedCity.slug}`}
                  className="font-mono group inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-amber transition-colors hover:text-amber-soft sm:text-[11px]"
                >
                  Explore {focusedCity.name}
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="font-mono flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-faint sm:gap-6 sm:text-xs">
            <span>
              <span className="text-text">9</span> cities
            </span>
            <span className="h-3 w-px bg-line" />
            <span>
              <span className="text-text">5</span> countries
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" />
            <span className="hidden sm:inline">
              <span className="text-text">2</span> continents
            </span>
          </div>
        </div>
      </div>

      {/* Hint */}
      <p className="font-mono mt-4 text-center text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
        Tap a city to lock the route ·{" "}
        <span className="text-dim">auto-cycles every 2.6s</span>
      </p>
    </div>
  );
}
