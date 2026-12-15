import { useEffect, useState } from "react";

/** Current time, refreshed every `ms` while `active`. */
export function useNow(ms = 100, active = true): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, ms);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [ms, active]);
  return now;
}
