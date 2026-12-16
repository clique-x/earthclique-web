import { Delaunay } from "d3-delaunay";
import { mulberry32 } from "@/lib/shatter/rng";

export type Shard = {
  id: number;
  polygon: ReadonlyArray<readonly [number, number]>;
  centroid: readonly [number, number];
  generation: "primary" | "secondary";
};

export type DustParticle = {
  id: number;
  x: number;
  y: number;
  size: number;
};

/**
 * Build a Voronoi tessellation biased toward the impact point so that:
 *  - small/dense shards cluster near the impact (more fracture energy there)
 *  - large slow shards live on the outskirts
 *
 * Coordinates are in card pixels (0,0 = top-left, W,H = bottom-right).
 */
export type ShardConfig = {
  primaryCount?: number;
  secondaryGridX?: number;
  secondaryGridY?: number;
  dustCount?: number;
};

export function generateShards(
  width: number,
  height: number,
  impact: readonly [number, number],
  seed: number,
  config: ShardConfig = {}
): {
  shards: Shard[];
  dust: DustParticle[];
} {
  const primaryCount = config.primaryCount ?? 7;
  const secondaryGridX = config.secondaryGridX ?? 4;
  const secondaryGridY = config.secondaryGridY ?? 3;
  const dustCount = config.dustCount ?? 28;

  const rng = mulberry32(seed);
  const points: Array<{
    pt: [number, number];
    generation: "primary" | "secondary";
  }> = [];

  // The impact point itself acts as a Voronoi seed so cells radiate from it
  points.push({ pt: [impact[0], impact[1]], generation: "primary" });

  // Primary seeds: tight ring around the impact, generates small shards
  for (let i = 0; i < primaryCount; i++) {
    const angle = (i / primaryCount) * Math.PI * 2 + rng() * 0.6;
    const radius = (0.08 + rng() * 0.12) * Math.min(width, height);
    points.push({
      pt: [
        impact[0] + Math.cos(angle) * radius,
        impact[1] + Math.sin(angle) * radius,
      ],
      generation: "primary",
    });
  }

  // Secondary seeds: spread further, jittered grid for organic fill
  for (let gx = 0; gx < secondaryGridX; gx++) {
    for (let gy = 0; gy < secondaryGridY; gy++) {
      const baseX = ((gx + 0.5) / secondaryGridX) * width;
      const baseY = ((gy + 0.5) / secondaryGridY) * height;
      const jitterX = (rng() - 0.5) * (width / secondaryGridX) * 0.7;
      const jitterY = (rng() - 0.5) * (height / secondaryGridY) * 0.7;
      points.push({
        pt: [baseX + jitterX, baseY + jitterY],
        generation: "secondary",
      });
    }
  }

  // Clamp all seeds into the rect
  const clamped = points.map((p) => ({
    ...p,
    pt: [
      Math.max(2, Math.min(width - 2, p.pt[0])),
      Math.max(2, Math.min(height - 2, p.pt[1])),
    ] as [number, number],
  }));

  const delaunay = Delaunay.from(clamped.map((p) => p.pt));
  const voronoi = delaunay.voronoi([0, 0, width, height]);

  const shards: Shard[] = [];
  for (let i = 0; i < clamped.length; i++) {
    const poly = voronoi.cellPolygon(i);
    if (!poly || poly.length < 4) continue;
    // The d3-delaunay polygon repeats first vertex at the end — drop it
    const ring = (poly as Array<[number, number]>).slice(0, -1);
    if (ring.length < 3) continue;

    const cx =
      ring.reduce((s, p) => s + p[0], 0) / ring.length;
    const cy =
      ring.reduce((s, p) => s + p[1], 0) / ring.length;

    shards.push({
      id: i,
      polygon: ring,
      centroid: [cx, cy],
      generation: clamped[i].generation,
    });
  }

  // Dust particles seeded near the impact — small fragments that puff outward
  const dust: DustParticle[] = [];
  for (let i = 0; i < dustCount; i++) {
    const angle = rng() * Math.PI * 2;
    const r = rng() * Math.min(width, height) * 0.18;
    dust.push({
      id: i,
      x: impact[0] + Math.cos(angle) * r,
      y: impact[1] + Math.sin(angle) * r,
      size: 0.8 + rng() * 1.6,
    });
  }

  return { shards, dust };
}

/**
 * Generate the radial stress-crack lines that appear in the first ~120ms,
 * before the shards separate. These are the "tempered glass spider-cracks"
 * that anticipate the break.
 */
export function generateStressLines(
  width: number,
  height: number,
  impact: readonly [number, number],
  seed: number,
  count = 10
): Array<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
}> {
  const rng = mulberry32(seed ^ 0xa5a5a5);
  const lines = [];
  const baseLen = Math.hypot(width, height) * 0.55;

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (rng() - 0.5) * 0.4;
    const len = baseLen * (0.55 + rng() * 0.55);
    lines.push({
      x1: impact[0],
      y1: impact[1],
      x2: impact[0] + Math.cos(angle) * len,
      y2: impact[1] + Math.sin(angle) * len,
      delay: rng() * 50, // ms — staggered fracture timing
    });
  }
  return lines;
}
