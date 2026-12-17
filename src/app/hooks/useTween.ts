import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useMotion.ts";

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Smoothly animates toward `target` (instant when reduced motion is on).
 * `from` sets the value on the first render, so a number can count up as it appears.
 */
export function useTween(target: number, ms = 900, from?: number): number {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(from ?? target);
  const current = useRef(from ?? target);
  useEffect(() => {
    if (reduce || typeof requestAnimationFrame === "undefined") {
      current.current = target;
      return;
    }
    const from = current.current;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      current.current = from + (target - from) * ease(t);
      setValue(current.current);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms, reduce]);
  return reduce ? target : value;
}
