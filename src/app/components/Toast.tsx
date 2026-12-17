import { useCallback, useEffect, useState } from "react";

/** A short confirmation ("Copied"). Lives in a polite live region; clears itself after 2.5 s. */
export function useToast(ms = 2500) {
  const [msg, setMsg] = useState("");
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(""), ms);
    return () => clearTimeout(t);
  }, [msg, ms]);
  const show = useCallback((m: string) => setMsg(m), []);
  return [msg, show] as const;
}

export function Toast({ message, tone = "info" }: { message: string; tone?: "info" | "good" | "bad" }) {
  // The region is always mounted so screen readers announce changes to it.
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {message && <div className={`toast toast-${tone}`}>{message}</div>}
    </div>
  );
}
