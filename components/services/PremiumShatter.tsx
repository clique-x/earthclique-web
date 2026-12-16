"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  generateShards,
  generateStressLines,
  type DustParticle,
  type Shard,
} from "@/lib/shatter/voronoi";
import { mulberry32 } from "@/lib/shatter/rng";

/**
 * Phases of the shatter — timeline in ms:
 *
 *   t=0       click captured, stress cracks start drawing
 *   t=140     cracks fully drawn, shards spawn (still at rest)
 *   t=160     impulse applied, physics simulation begins
 *   t=160+    gravity + drag + angular damping per shard
 *   t=900     shards mostly off-frame / faded
 *   t=1100    component unmount window
 *
 * Why a single rAF loop driving every shard's transform via setAttribute:
 *   - 60fps is trivial because per-frame work is ~20 string concatenations
 *   - transforms compile to GPU compositor layers automatically
 *   - no React re-renders per frame; React only owns the *initial* mount
 */

const STRESS_PHASE_MS = 140;
const PHYSICS_PHASE_MS = 1000;
const TOTAL_DURATION_MS = STRESS_PHASE_MS + PHYSICS_PHASE_MS;

const GRAVITY = 1900; // px/s²
const DRAG_LIN = 0.65; // per-second velocity multiplier exponent
const DRAG_ROT = 0.5; // per-second angular damping

type Props = {
  rect: DOMRect;
  /** Screen-space click point (clientX/clientY) */
  impactClient: readonly [number, number];
  seed: number;
  /**
   * Touch / mobile / coarse-pointer mode: fewer shards, fewer dust,
   * shorter physics tail, no body shake (mobile addressbar/layout jitter is bad).
   */
  lite?: boolean;
  onComplete?: () => void;
};

type LiveShard = {
  shard: Shard;
  // current state
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  alpha: number;
};

type LiveDust = {
  dust: DustParticle;
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
};

export default function PremiumShatter({
  rect,
  impactClient,
  seed,
  lite = false,
  onComplete,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState<"stress" | "physics">("stress");

  const physicsMs = lite ? 720 : PHYSICS_PHASE_MS;
  const totalMs = STRESS_PHASE_MS + physicsMs;

  // Local-to-card impact coords
  const impact = useMemo<readonly [number, number]>(
    () => [impactClient[0] - rect.left, impactClient[1] - rect.top],
    [impactClient, rect.left, rect.top]
  );

  const { shards, dust } = useMemo(
    () =>
      generateShards(rect.width, rect.height, impact, seed, {
        primaryCount: lite ? 5 : 7,
        secondaryGridX: lite ? 3 : 4,
        secondaryGridY: lite ? 2 : 3,
        dustCount: lite ? 14 : 28,
      }),
    [rect.width, rect.height, impact, seed, lite]
  );

  const stressLines = useMemo(
    () =>
      generateStressLines(
        rect.width,
        rect.height,
        impact,
        seed,
        lite ? 8 : 11
      ),
    [rect.width, rect.height, impact, seed, lite]
  );

  const shardGroupRefs = useRef<Array<SVGGElement | null>>([]);
  const dustRefs = useRef<Array<SVGCircleElement | null>>([]);
  const liveShardsRef = useRef<LiveShard[]>([]);
  const liveDustRef = useRef<LiveDust[]>([]);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Trigger screen shake at impact moment (desktop only — mobile layout
  // chokes on body transforms because of urlbar collapse + viewport jank)
  useEffect(() => {
    if (lite) return;
    if (typeof document === "undefined") return;
    const body = document.body;
    const start = performance.now();
    const duration = 220;
    const intensity = 7; // px peak

    let active = true;
    const tick = () => {
      const now = performance.now();
      const t = (now - start) / duration;
      if (t >= 1 || !active) {
        body.style.transform = "";
        return;
      }
      const decay = Math.pow(1 - t, 2.3);
      const phase = t * 60;
      const dx = Math.sin(phase * 1.9) * intensity * decay;
      const dy = Math.cos(phase * 2.4) * intensity * decay * 0.6;
      body.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return () => {
      active = false;
      body.style.transform = "";
    };
  }, [lite]);

  // Transition from stress to physics, then start the physics loop
  useEffect(() => {
    const rng = mulberry32(seed ^ 0xdeadbeef);

    const tStress = window.setTimeout(() => {
      // Seed each shard with an outward impulse from the impact point
      liveShardsRef.current = shards.map((s) => {
        const dx = s.centroid[0] - impact[0];
        const dy = s.centroid[1] - impact[1];
        const dist = Math.max(8, Math.hypot(dx, dy));
        const dirX = dx / dist;
        const dirY = dy / dist;

        // Closer shards launch faster; primary cells get extra kick
        const proximityBoost = 1 / Math.max(0.4, dist / 80);
        const baseSpeed =
          (s.generation === "primary" ? 540 : 380) * proximityBoost;
        const tangential = (rng() - 0.5) * 240;

        return {
          shard: s,
          x: 0,
          y: 0,
          vx: dirX * baseSpeed + (-dirY) * tangential,
          vy: dirY * baseSpeed + dirX * tangential,
          rot: 0,
          vrot: (rng() - 0.5) * 980,
          alpha: 1,
        };
      });

      liveDustRef.current = dust.map((d) => {
        const dx = d.x - impact[0];
        const dy = d.y - impact[1];
        const dist = Math.max(6, Math.hypot(dx, dy));
        const speed = 280 + rng() * 360;
        return {
          dust: d,
          x: 0,
          y: 0,
          vx: (dx / dist) * speed + (rng() - 0.5) * 120,
          vy: (dy / dist) * speed + (rng() - 0.5) * 120,
          alpha: 0.85,
        };
      });

      setPhase("physics");
      startTimeRef.current = performance.now();

      let prev = startTimeRef.current;
      const loop = (now: number) => {
        const dt = Math.min(0.033, (now - prev) / 1000);
        prev = now;
        const elapsed = (now - startTimeRef.current) / 1000;
        const lifeT = elapsed / (physicsMs / 1000);

        const liveShards = liveShardsRef.current;
        for (let i = 0; i < liveShards.length; i++) {
          const ls = liveShards[i];
          ls.vy += GRAVITY * dt;
          const linDrag = Math.exp(-DRAG_LIN * dt);
          ls.vx *= linDrag;
          ls.vy *= linDrag;
          ls.vrot *= Math.exp(-DRAG_ROT * dt);
          ls.x += ls.vx * dt;
          ls.y += ls.vy * dt;
          ls.rot += ls.vrot * dt;
          // Hold opacity for first 50% of life, then ease out
          ls.alpha = lifeT < 0.5 ? 1 : Math.max(0, 1 - (lifeT - 0.5) / 0.5);

          const node = shardGroupRefs.current[i];
          if (node) {
            node.setAttribute(
              "transform",
              `translate(${ls.x.toFixed(2)} ${ls.y.toFixed(2)}) rotate(${ls.rot.toFixed(2)} ${ls.shard.centroid[0].toFixed(2)} ${ls.shard.centroid[1].toFixed(2)})`
            );
            node.style.opacity = ls.alpha.toFixed(3);
          }
        }

        const liveDust = liveDustRef.current;
        for (let i = 0; i < liveDust.length; i++) {
          const ld = liveDust[i];
          ld.vy += GRAVITY * 0.7 * dt; // lighter "dust" feel
          const linDrag = Math.exp(-1.4 * dt);
          ld.vx *= linDrag;
          ld.vy *= linDrag;
          ld.x += ld.vx * dt;
          ld.y += ld.vy * dt;
          ld.alpha = Math.max(0, 0.85 - lifeT * 1.1);

          const node = dustRefs.current[i];
          if (node) {
            node.setAttribute(
              "transform",
              `translate(${ld.x.toFixed(2)} ${ld.y.toFixed(2)})`
            );
            node.style.opacity = ld.alpha.toFixed(3);
          }
        }

        if (elapsed * 1000 < physicsMs) {
          rafRef.current = requestAnimationFrame(loop);
        }
      };
      rafRef.current = requestAnimationFrame(loop);
    }, STRESS_PHASE_MS);

    const tDone = window.setTimeout(() => {
      onComplete?.();
    }, totalMs);

    return () => {
      clearTimeout(tStress);
      clearTimeout(tDone);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [shards, dust, impact, seed, physicsMs, totalMs, onComplete]);

  if (!mounted) return null;

  const gradId = `shard-fill-${seed}`;
  const reflId = `shard-refl-${seed}`;

  return createPortal(
    <div
      aria-hidden
      className="pointer-events-none fixed z-[90]"
      style={{
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      }}
    >
      <svg
        width={rect.width}
        height={rect.height}
        viewBox={`0 0 ${rect.width} ${rect.height}`}
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Dark glass body fill — radial from the centroid to give depth */}
          <radialGradient id={gradId} cx="50%" cy="40%" r="80%">
            <stop offset="0%" stopColor="rgba(35, 30, 22, 0.95)" />
            <stop offset="55%" stopColor="rgba(22, 19, 14, 0.92)" />
            <stop offset="100%" stopColor="rgba(12, 11, 9, 0.96)" />
          </radialGradient>
          {/* Animated specular sweep — fakes light catching the glass face */}
          <linearGradient
            id={reflId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="rgba(241, 201, 119, 0)" />
            <stop offset="45%" stopColor="rgba(241, 201, 119, 0)" />
            <stop offset="50%" stopColor="rgba(241, 201, 119, 0.45)" />
            <stop offset="55%" stopColor="rgba(241, 201, 119, 0)" />
            <stop offset="100%" stopColor="rgba(241, 201, 119, 0)" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              from="-1 -1"
              to="1 1"
              dur="0.9s"
              begin="0s"
              repeatCount="1"
              fill="freeze"
            />
          </linearGradient>
        </defs>

        {/* Phase 1 — stress fracture lines radiating from impact */}
        {phase === "stress" && (
          <g>
            {stressLines.map((l, i) => {
              const len = Math.hypot(l.x2 - l.x1, l.y2 - l.y1);
              return (
                <line
                  key={i}
                  x1={l.x1}
                  y1={l.y1}
                  x2={l.x2}
                  y2={l.y2}
                  stroke="rgba(241, 201, 119, 0.85)"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeDasharray={len}
                  strokeDashoffset={len}
                  style={{
                    animation: `shatter-crack 110ms ease-out forwards`,
                    animationDelay: `${l.delay}ms`,
                  }}
                />
              );
            })}
            {/* Tiny bright impact pulse at the click point */}
            <circle
              cx={impact[0]}
              cy={impact[1]}
              r={4}
              fill="rgba(241, 201, 119, 0.9)"
              style={{ animation: `shatter-impact 220ms ease-out forwards` }}
            />
          </g>
        )}

        {/* Phase 2 — individual shards with physics */}
        {phase === "physics" && (
          <g>
            {shards.map((s, i) => {
              const pointsStr = s.polygon
                .map((p) => `${p[0]},${p[1]}`)
                .join(" ");
              return (
                <g
                  key={s.id}
                  ref={(el) => {
                    shardGroupRefs.current[i] = el;
                  }}
                  style={{ willChange: "transform, opacity" }}
                >
                  <polygon
                    points={pointsStr}
                    fill={`url(#${gradId})`}
                    stroke="rgba(232, 180, 74, 0.55)"
                    strokeWidth="0.7"
                    strokeLinejoin="round"
                  />
                  {/* specular highlight on top */}
                  <polygon
                    points={pointsStr}
                    fill={`url(#${reflId})`}
                    style={{ mixBlendMode: "screen" }}
                  />
                  {/* thin inner edge highlight for a "cut glass" look */}
                  <polygon
                    points={pointsStr}
                    fill="none"
                    stroke="rgba(255, 220, 160, 0.18)"
                    strokeWidth="0.35"
                    strokeLinejoin="round"
                  />
                </g>
              );
            })}

            {dust.map((d, i) => (
              <circle
                key={d.id}
                ref={(el) => {
                  dustRefs.current[i] = el;
                }}
                cx={d.x}
                cy={d.y}
                r={d.size}
                fill="rgba(241, 201, 119, 0.85)"
                style={{ willChange: "transform, opacity" }}
              />
            ))}
          </g>
        )}
      </svg>

      <style jsx global>{`
        @keyframes shatter-crack {
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes shatter-impact {
          0% {
            r: 0;
            opacity: 1;
          }
          60% {
            r: 14;
            opacity: 0.6;
          }
          100% {
            r: 22;
            opacity: 0;
          }
        }
      `}</style>
    </div>,
    document.body
  );
}
