/**
 * Synthesized glass-shatter sound via Web Audio.
 *
 * No external file needed — generates a short noise burst with a quick
 * exponential decay, low-passed to feel ceramic rather than synthetic.
 * Designed to layer over the visual without being obnoxious.
 *
 * Why no real sample: the user wanted "sound hooks" and didn't supply an
 * asset, so we synthesize. Trivial to swap in `new Audio(url)` later.
 */
let cachedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (cachedCtx && cachedCtx.state !== "closed") return cachedCtx;
  type WindowWithWebkit = Window &
    typeof globalThis & {
      webkitAudioContext?: typeof AudioContext;
    };
  const w = window as WindowWithWebkit;
  const Ctor = w.AudioContext ?? w.webkitAudioContext;
  if (!Ctor) return null;
  cachedCtx = new Ctor();
  return cachedCtx;
}

function noiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const len = Math.floor(sampleRate * durationSec);
  const buf = ctx.createBuffer(1, len, sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    // Mostly white noise with a small low-freq sine sweep — gives "crack" body
    data[i] = (Math.random() * 2 - 1) * 0.9 + Math.sin(i * 0.04) * 0.1;
  }
  return buf;
}

export function playShatterSound(volume = 0.35): void {
  const ctx = getCtx();
  if (!ctx) return;

  // Resume if suspended (some browsers require user gesture — we have one)
  if (ctx.state === "suspended") {
    void ctx.resume();
  }

  const now = ctx.currentTime;

  // Layer 1: short noise burst (the "tinkle")
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer(ctx, 0.45);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(volume * 0.9, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

  const highpass = ctx.createBiquadFilter();
  highpass.type = "highpass";
  highpass.frequency.value = 2200;
  highpass.Q.value = 0.6;

  const peakFilter = ctx.createBiquadFilter();
  peakFilter.type = "peaking";
  peakFilter.frequency.value = 5500;
  peakFilter.Q.value = 3;
  peakFilter.gain.value = 4;

  noise.connect(highpass);
  highpass.connect(peakFilter);
  peakFilter.connect(noiseGain);
  noiseGain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + 0.5);

  // Layer 2: brief low thump for impact (the "crack")
  const thump = ctx.createOscillator();
  thump.type = "sine";
  thump.frequency.setValueAtTime(140, now);
  thump.frequency.exponentialRampToValueAtTime(40, now + 0.08);
  const thumpGain = ctx.createGain();
  thumpGain.gain.setValueAtTime(volume * 0.6, now);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
  thump.connect(thumpGain);
  thumpGain.connect(ctx.destination);
  thump.start(now);
  thump.stop(now + 0.14);
}
