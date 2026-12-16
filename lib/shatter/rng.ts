/**
 * Mulberry32 — a tiny seedable pseudo-random number generator.
 *
 * Used so every click's shatter is unique *and* deterministic for the lifetime
 * of that click (consistent across the stress, fragment, and physics phases).
 * Avoids Math.random() drift between phases that would desync the visual.
 */
export function mulberry32(seed: number): () => number {
  let a = seed | 0 || 0x12345678;
  return function rng(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashClickSeed(x: number, y: number, t: number): number {
  // Mix client coords with timestamp so two consecutive clicks differ
  return (
    (Math.floor(x * 73856093) ^
      Math.floor(y * 19349663) ^
      Math.floor(t * 83492791)) >>>
    0
  );
}
