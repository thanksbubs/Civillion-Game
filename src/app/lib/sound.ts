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
