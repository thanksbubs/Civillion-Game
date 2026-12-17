import { useEffect, useState } from "react";

/**
 * Height of the visible viewport while an on-screen keyboard covers part of the page
 * (iOS and Android both shrink visualViewport), or null when nothing covers it.
 */
export function useVisibleHeight(): number | null {
  const [h, setH] = useState<number | null>(null);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const on = () => setH(vv.height < window.innerHeight - 80 ? Math.round(vv.height) : null);
    on();
    vv.addEventListener("resize", on);
    return () => vv.removeEventListener("resize", on);
  }, []);
  return h;
}
