/** Tiny synthesized sound effects (no audio files). Off by default; toggled in Settings. */
import { useSettings } from "../state/settings.ts";

let ctx: AudioContext | null = null;
function ac(): AudioContext | null {
  if (typeof window === "undefined" || !useSettings.getState().sound) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, at: number, dur: number, type: OscillatorType = "sine", gain = 0.12) {
  const c = ac();
  if (!c) return;
  const t = c.currentTime + at;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

let noiseBuf: AudioBuffer | null = null;
/** A short filtered noise burst: steel on steel, a bolt gun, a hook settling. */
function noise(at: number, dur: number, gain: number, freq: number, q = 6) {
  const c = ac();
  if (!c) return;
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, Math.round(c.sampleRate * 0.5), c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = c.currentTime + at;
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.setValueAtTime(freq, t);
  f.Q.setValueAtTime(q, t);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + dur + 0.02);
}

/** Rising arpeggio: more notes for rarer tiers. */
export function playTier(tier: number) {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568];
  for (let i = 0; i <= Math.min(tier + 1, 5); i++) tone(notes[i]!, i * 0.075, 0.22, "triangle", 0.1);
  if (tier >= 4) tone(2093, 0.5, 0.45, "sine", 0.06);
}
export const playWrong = () => tone(150, 0, 0.22, "square", 0.05);
export const playTick = () => tone(880, 0, 0.06, "square", 0.03);
export function playTimeUp() {
  tone(330, 0, 0.18, "sawtooth", 0.05);
  tone(220, 0.16, 0.3, "sawtooth", 0.05);
}
export function playLoseLife() {
  tone(392, 0, 0.15, "square", 0.05);
  tone(311, 0.14, 0.15, "square", 0.05);
  tone(247, 0.28, 0.35, "square", 0.05);
}
/**
 * Floors going up over `ms`: a steel clank as each few floors land (more for a bigger answer), a bolt-gun rattle
 * now and then, and a low thud as the last floor sets down.
 */
export function playBuild(floors: number, ms = 1100) {
  const n = Math.max(2, Math.min(10, Math.round(floors / 2.5)));
  const span = (ms / 1000) * 0.9;
  for (let i = 0; i < n; i++) {
    // the same in-out pace as the floors (a cosine ease): close together mid-rise, spread at the ends
    const u = (i + 0.5) / n;
    const at = 0.1 + (span * Math.acos(1 - 2 * u)) / Math.PI;
    noise(at, 0.07, 0.07, 2200 + (i % 2) * 500, 9);
    tone(170 + (i % 3) * 18, at, 0.09, "triangle", 0.035);
    if (i % 3 === 1) for (let k = 0; k < 4; k++) noise(at + 0.08 + k * 0.035, 0.025, 0.035, 3400, 4);
  }
  tone(92, 0.1 + span, 0.28, "sine", 0.08);
  noise(0.1 + span, 0.12, 0.05, 500, 2);
}
/** The tower passes a landmark: a clear two-note chime once it has risen. */
export function playMilestone(at = 1) {
  tone(784, at, 0.55, "sine", 0.06);
  tone(1174.66, at + 0.1, 0.7, "sine", 0.05);
}
/** Results: the spire goes on. A small bell over a last clank. */
export function playToppingOut() {
  noise(1.7, 0.1, 0.08, 1600, 7);
  for (const [i, f] of [523.25, 659.25, 783.99, 1046.5].entries()) {
    tone(f, 1.85 + i * 0.11, 1.1, "sine", 0.05);
    tone(f * 2.76, 1.85 + i * 0.11, 0.35, "sine", 0.012);
  }
}
