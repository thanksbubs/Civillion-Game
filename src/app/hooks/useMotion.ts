import { useEffect, useState } from "react";
import { useSettings } from "../state/settings.ts";

/** True when animations should be minimized (OS setting or the in-app override). */
export function useReducedMotion(): boolean {
  const pref = useSettings((s) => s.motion);
  const [os, setOs] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setOs(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return pref === "reduce" || (pref === "system" && os);
}
